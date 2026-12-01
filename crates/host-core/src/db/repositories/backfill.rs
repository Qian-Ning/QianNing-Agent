//! Resumable maintenance backfills.
//!
//! A schema migration must not hold one transaction open while it copies a
//! large table. The work is split into small segments that each commit their
//! own cursor, so an interrupted run resumes at the last committed segment
//! instead of scanning from the beginning.
//!
//! State lives in `kv` under the `backfill` namespace. That table exists in
//! every schema this host can open, so a backfill needs no schema version of
//! its own. Each state row records the cursor, how many rows have been
//! processed, and a completion marker. The cursor and marker are written in
//! the same transaction as the segment they describe: a crash either keeps a
//! whole segment or none of it.
//!
//! The first job repairs a completely empty `messages_fts` index from the
//! `messages` content table. It starts only when the index has no entries at
//! all (or a prior run was interrupted), so a healthy database pays one
//! existence check, not a full scan.

use anyhow::{bail, Result};
use rusqlite::{params, Connection, OptionalExtension, Transaction};
use serde::{Deserialize, Serialize};

use crate::db::{now_ms, Database};

/// Rows copied by one committed segment.
pub(crate) const BATCH_ROWS: usize = 2_000;

const BACKFILL_NAMESPACE: &str = "backfill";
const MESSAGE_SEARCH_JOB: &str = "messages_fts_v1";

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
struct BackfillState {
    cursor: i64,
    processed: u64,
    completed: bool,
    #[serde(default)]
    completed_at: Option<i64>,
}

/// One unit of work returned by a job callback.
pub(crate) struct Segment {
    /// Cursor after this segment. It must advance when `rows` is non-zero.
    pub next_cursor: i64,
    /// Rows processed by this segment; never more than [`BATCH_ROWS`].
    pub rows: usize,
    /// Whether the job reached its end in this segment.
    pub done: bool,
}

fn read_state(conn: &Connection, job: &str) -> Result<Option<BackfillState>> {
    let raw: Option<String> = conn
        .query_row(
            "SELECT value_json FROM kv WHERE ns = ?1 AND key = ?2",
            params![BACKFILL_NAMESPACE, job],
            |row| row.get(0),
        )
        .optional()?;
    raw.map(|raw| serde_json::from_str(&raw))
        .transpose()
        .map_err(Into::into)
}

fn write_state(tx: &Transaction<'_>, job: &str, state: &BackfillState) -> Result<()> {
    tx.execute(
        "INSERT INTO kv (ns, key, value_json, updated_at) VALUES (?1, ?2, ?3, ?4)
         ON CONFLICT(ns, key) DO UPDATE SET
           value_json = excluded.value_json, updated_at = excluded.updated_at",
        params![
            BACKFILL_NAMESPACE,
            job,
            serde_json::to_string(state)?,
            now_ms()
        ],
    )?;
    Ok(())
}

/// Run a job in committed segments.
///
/// `next` receives the transaction and the last committed cursor, and must
/// return the rows processed in this segment. `max_segments` bounds one call so
/// boot can stop early; production jobs pass `usize::MAX`. An interrupted
/// caller resumes from the stored cursor on its next call.
pub(crate) fn run<F>(
    conn: &Connection,
    job: &str,
    max_segments: usize,
    mut next: F,
) -> Result<usize>
where
    F: FnMut(&Transaction<'_>, i64) -> Result<Segment>,
{
    let mut state = read_state(conn, job)?.unwrap_or_default();
    if state.completed {
        return Ok(0);
    }

    let mut segments = 0;
    while segments < max_segments {
        let tx = conn.unchecked_transaction()?;
        let segment = next(&tx, state.cursor)?;
        if segment.rows > BATCH_ROWS {
            bail!(
                "backfill {job} processed {} rows in one segment; the cap is {BATCH_ROWS}",
                segment.rows
            );
        }
        if segment.rows == 0 && !segment.done {
            bail!("backfill {job} made no progress without completing");
        }
        if segment.rows > 0 && segment.next_cursor <= state.cursor {
            bail!("backfill {job} returned a cursor that did not advance");
        }

        state.cursor = segment.next_cursor;
        state.processed += u64::try_from(segment.rows).unwrap_or(u64::MAX);
        state.completed = segment.done;
        if segment.done {
            state.completed_at = Some(now_ms());
        }
        write_state(&tx, job, &state)?;
        tx.commit()?;
        segments += 1;

        if segment.done {
            tracing::info!(
                job,
                rows = state.processed,
                cursor = state.cursor,
                "resumable backfill completed"
            );
            break;
        }
    }
    Ok(segments)
}

fn message_search_index_is_empty(conn: &Connection) -> Result<bool> {
    Ok(conn.query_row(
        "SELECT NOT EXISTS(SELECT 1 FROM messages_fts_docsize)",
        [],
        |row| row.get(0),
    )?)
}

fn messages_with_text_exist(conn: &Connection) -> Result<bool> {
    Ok(conn.query_row(
        "SELECT EXISTS(SELECT 1 FROM messages WHERE text IS NOT NULL)",
        [],
        |row| row.get(0),
    )?)
}

fn message_search_needs_repair(conn: &Connection) -> Result<bool> {
    let state = read_state(conn, MESSAGE_SEARCH_JOB)?;
    let index_empty = message_search_index_is_empty(conn)?;
    if let Some(state) = state.as_ref() {
        if !state.completed {
            if index_empty {
                // The index was emptied after a partial run. A cursor from the
                // old run would skip the rows before it, so start over.
                conn.execute(
                    "DELETE FROM kv WHERE ns = ?1 AND key = ?2",
                    params![BACKFILL_NAMESPACE, MESSAGE_SEARCH_JOB],
                )?;
            }
            return Ok(true);
        }
    }
    if !index_empty {
        return Ok(false);
    }
    if !messages_with_text_exist(conn)? {
        return Ok(false);
    }
    if state.is_some() {
        // The index was emptied after a completed repair. Start a new run
        // rather than trusting the old completion marker.
        conn.execute(
            "DELETE FROM kv WHERE ns = ?1 AND key = ?2",
            params![BACKFILL_NAMESPACE, MESSAGE_SEARCH_JOB],
        )?;
    }
    Ok(true)
}

/// Repair a completely empty full-text index, two thousand messages at a time.
///
/// The job is idempotent: it inserts only rows whose `mid` is absent from the
/// FTS docsize table, and the cursor advances by `mid`, so a resumed run picks
/// up where the last committed segment stopped. A normal database skips this
/// after one existence check.
pub(crate) fn repair_missing_message_search(db: &Database) -> Result<()> {
    if !message_search_needs_repair(&db.conn)? {
        return Ok(());
    }

    let segments = run(db.conn(), MESSAGE_SEARCH_JOB, usize::MAX, |tx, cursor| {
        let mut stmt = tx.prepare_cached(
            "SELECT m.mid, m.text
             FROM messages m
             WHERE m.mid > ?1
               AND m.text IS NOT NULL
               AND NOT EXISTS (
                 SELECT 1 FROM messages_fts_docsize d WHERE d.id = m.mid
               )
             ORDER BY m.mid
             LIMIT ?2",
        )?;
        let rows = stmt
            .query_map(
                params![cursor, i64::try_from(BATCH_ROWS).unwrap_or(i64::MAX)],
                |row| Ok((row.get::<_, i64>(0)?, row.get::<_, String>(1)?)),
            )?
            .collect::<rusqlite::Result<Vec<_>>>()?;
        drop(stmt);

        let mut next_cursor = cursor;
        for (mid, text) in &rows {
            tx.execute(
                "INSERT INTO messages_fts(rowid, text) VALUES (?1, ?2)",
                params![mid, text],
            )?;
            next_cursor = *mid;
        }
        Ok(Segment {
            next_cursor,
            rows: rows.len(),
            done: rows.len() < BATCH_ROWS,
        })
    })?;

    if segments > 0 {
        tracing::info!(segments, "repaired missing message search rows");
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::db::Connection;
    use rusqlite::params;
    use tempfile::tempdir;

    fn open() -> (tempfile::TempDir, Database) {
        let dir = tempdir().unwrap();
        let db = Database::open(&dir.path().join("pi.sqlite")).unwrap();
        (dir, db)
    }

    fn state(db: &Database, job: &str) -> Option<BackfillState> {
        read_state(&db.conn, job).unwrap()
    }

    #[test]
    fn a_backfill_commits_each_segment_and_resumes_at_the_cursor() {
        let (_dir, db) = open();
        db.conn()
            .execute_batch(
                "CREATE TABLE backfill_src (id INTEGER PRIMARY KEY, text TEXT);
                 CREATE TABLE backfill_dst (id INTEGER PRIMARY KEY);",
            )
            .unwrap();
        for id in 1..=4_500 {
            db.conn()
                .execute(
                    "INSERT INTO backfill_src (id, text) VALUES (?1, ?2)",
                    params![id, format!("row-{id}")],
                )
                .unwrap();
        }

        let copy = |tx: &Transaction<'_>, cursor: i64| -> Result<Segment> {
            let mut stmt = tx
                .prepare_cached("SELECT id FROM backfill_src WHERE id > ?1 ORDER BY id LIMIT ?2")?;
            let rows = stmt
                .query_map(params![cursor, BATCH_ROWS as i64], |row| {
                    row.get::<_, i64>(0)
                })?
                .collect::<rusqlite::Result<Vec<_>>>()?;
            drop(stmt);
            let mut next_cursor = cursor;
            for id in &rows {
                tx.execute(
                    "INSERT OR IGNORE INTO backfill_dst (id) VALUES (?1)",
                    params![id],
                )?;
                next_cursor = *id;
            }
            Ok(Segment {
                next_cursor,
                rows: rows.len(),
                done: rows.len() < BATCH_ROWS,
            })
        };

        assert_eq!(run(&db.conn, "test_copy", 1, copy).unwrap(), 1);
        let stopped = state(&db, "test_copy").expect("saved cursor");
        assert_eq!(stopped.cursor, 2_000);
        assert!(!stopped.completed);
        let copied: i64 = db
            .conn()
            .query_row("SELECT COUNT(*) FROM backfill_dst", [], |row| row.get(0))
            .unwrap();
        assert_eq!(copied, 2_000);

        run(&db.conn, "test_copy", usize::MAX, copy).unwrap();
        let finished = state(&db, "test_copy").expect("completion marker");
        assert!(finished.completed);
        assert_eq!(finished.processed, 4_500);
        let copied: i64 = db
            .conn()
            .query_row("SELECT COUNT(*) FROM backfill_dst", [], |row| row.get(0))
            .unwrap();
        assert_eq!(copied, 4_500);

        let segments = run(
            &db.conn,
            "test_copy",
            usize::MAX,
            |_tx: &Transaction<'_>, _cursor: i64| -> Result<Segment> {
                panic!("a completed backfill must not run again")
            },
        )
        .unwrap();
        assert_eq!(segments, 0);
    }

    #[test]
    fn a_segment_cannot_exceed_the_row_budget() {
        let (_dir, db) = open();
        let error = run(&db.conn, "oversized", usize::MAX, |_tx, cursor| {
            Ok(Segment {
                next_cursor: cursor + 1,
                rows: BATCH_ROWS + 1,
                done: true,
            })
        })
        .unwrap_err()
        .to_string();
        assert!(error.contains("the cap is 2000"), "{error}");
    }

    #[test]
    fn an_empty_message_index_is_repaired_on_open() {
        let dir = tempdir().unwrap();
        let path = dir.path().join("pi.sqlite");
        let db = Database::open(&path).unwrap();
        db.conn()
            .execute(
                "INSERT INTO sessions (id, title, created_at, updated_at)
                 VALUES ('s1', 'search fixture', 0, 0)",
                [],
            )
            .unwrap();
        for seq in 1..=2_001 {
            db.conn()
                .execute(
                    "INSERT INTO messages (id, session_id, seq, role, text, created_at)
                     VALUES (?1, 's1', ?2, 'user', ?3, 0)",
                    params![format!("m-{seq}"), seq, "needle in the haystack"],
                )
                .unwrap();
        }
        db.conn()
            .execute_batch("INSERT INTO messages_fts(messages_fts) VALUES('delete-all');")
            .unwrap();
        let indexed: i64 = db
            .conn()
            .query_row("SELECT COUNT(*) FROM messages_fts_docsize", [], |row| {
                row.get(0)
            })
            .unwrap();
        assert_eq!(indexed, 0, "the fixture starts with an empty index");
        drop(db);

        let reopened = Database::open(&path).unwrap();
        let indexed: i64 = reopened
            .conn()
            .query_row("SELECT COUNT(*) FROM messages_fts_docsize", [], |row| {
                row.get(0)
            })
            .unwrap();
        assert_eq!(indexed, 2_001);
        let hits: i64 = reopened
            .conn()
            .query_row(
                "SELECT COUNT(*) FROM messages_fts WHERE messages_fts MATCH 'needle'",
                [],
                |row| row.get(0),
            )
            .unwrap();
        assert_eq!(hits, 2_001);
        let marker = state(&reopened, MESSAGE_SEARCH_JOB).expect("completion marker");
        assert!(marker.completed);
        assert_eq!(marker.processed, 2_001);
    }

    #[test]
    fn an_emptied_index_restarts_a_partial_message_backfill() {
        let (_dir, db) = open();
        db.conn()
            .execute(
                "INSERT INTO sessions (id, title, created_at, updated_at)
                 VALUES ('s3', 'partial fixture', 0, 0)",
                [],
            )
            .unwrap();
        for seq in 1..=2_500 {
            db.conn()
                .execute(
                    "INSERT INTO messages (id, session_id, seq, role, text, created_at)
                     VALUES (?1, 's3', ?2, 'user', ?3, 0)",
                    params![format!("partial-{seq}"), seq, "needle"],
                )
                .unwrap();
        }
        db.conn()
            .execute_batch("INSERT INTO messages_fts(messages_fts) VALUES('delete-all');")
            .unwrap();
        db.conn()
            .execute(
                "INSERT INTO kv (ns, key, value_json, updated_at) VALUES (?1, ?2, ?3, 0)",
                params![
                    BACKFILL_NAMESPACE,
                    MESSAGE_SEARCH_JOB,
                    r#"{"cursor":2000,"processed":2000,"completed":false}"#
                ],
            )
            .unwrap();

        repair_missing_message_search(&db).unwrap();
        let indexed: i64 = db
            .conn()
            .query_row("SELECT COUNT(*) FROM messages_fts_docsize", [], |row| {
                row.get(0)
            })
            .unwrap();
        assert_eq!(indexed, 2_500);
        let marker = state(&db, MESSAGE_SEARCH_JOB).expect("completion marker");
        assert!(marker.completed);
        assert_eq!(marker.processed, 2_500);
    }

    #[test]
    fn a_read_only_open_does_not_repair_or_migrate() {
        let dir = tempdir().unwrap();
        let path = dir.path().join("pi.sqlite");
        let db = Database::open(&path).unwrap();
        db.conn()
            .execute(
                "INSERT INTO sessions (id, title, created_at, updated_at)
                 VALUES ('s2', 'read only fixture', 0, 0)",
                [],
            )
            .unwrap();
        db.conn()
            .execute(
                "INSERT INTO messages (id, session_id, seq, role, text, created_at)
                 VALUES ('m-ro', 's2', 1, 'user', 'needle', 0)",
                [],
            )
            .unwrap();
        db.conn()
            .execute_batch("INSERT INTO messages_fts(messages_fts) VALUES('delete-all');")
            .unwrap();
        drop(db);

        let read_only = Database::open_read_only(&path).unwrap();
        let indexed: i64 = read_only
            .conn()
            .query_row("SELECT COUNT(*) FROM messages_fts_docsize", [], |row| {
                row.get(0)
            })
            .unwrap();
        assert_eq!(indexed, 0, "read-only open must not run the repair");
        assert!(read_only
            .conn()
            .execute("DELETE FROM messages", [])
            .is_err());
    }

    #[test]
    fn a_read_only_open_refuses_an_older_schema() {
        let dir = tempdir().unwrap();
        let path = dir.path().join("pi.sqlite");
        let db = Database::open(&path).unwrap();
        db.conn()
            .pragma_update(None, "user_version", crate::db::SCHEMA_VERSION - 1)
            .unwrap();
        drop(db);

        let error = match Database::open_read_only(&path) {
            Ok(_) => panic!("read-only open migrated an older schema"),
            Err(error) => error.to_string(),
        };
        assert!(error.contains("read-only open never migrates"), "{error}");
        let raw = Connection::open(&path).unwrap();
        let version: i64 = raw
            .query_row("PRAGMA user_version", [], |row| row.get(0))
            .unwrap();
        assert_eq!(version, crate::db::SCHEMA_VERSION - 1);
    }
}
