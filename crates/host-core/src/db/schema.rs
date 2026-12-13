pub(crate) const SCHEMA_LATEST: &str = r#"
CREATE TABLE kv (
  ns         TEXT NOT NULL,
  key        TEXT NOT NULL,
  value_json TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (ns, key)
) WITHOUT ROWID;

CREATE TABLE projects (
  id             INTEGER PRIMARY KEY,
  path           TEXT NOT NULL UNIQUE,
  name           TEXT NOT NULL,
  pinned         INTEGER NOT NULL DEFAULT 0,
  created_at     INTEGER NOT NULL,
  last_opened_at INTEGER NOT NULL
);

CREATE TABLE providers (
  id               TEXT PRIMARY KEY,
  name             TEXT NOT NULL,
  vendor_key       TEXT NOT NULL DEFAULT 'custom',
  type             TEXT NOT NULL DEFAULT 'openai_compatible',
  protocol         TEXT NOT NULL DEFAULT 'openai_compatible',
  api_style        TEXT,
  auth_kind        TEXT NOT NULL DEFAULT 'api_key_and_base_url',
  base_url         TEXT,
  enabled          INTEGER NOT NULL DEFAULT 1,
  secret_ref       TEXT,
  default_model_id TEXT,
  config_json      TEXT NOT NULL DEFAULT '{}',
  created_at       INTEGER NOT NULL,
  updated_at       INTEGER NOT NULL,
  -- Owning plugin id for a row a plugin declared in `contributes.providers`
  -- (schema v17, ADR 0259). NULL is a user-owned row: the plugin refreshes its
  -- own fields on every load, while the user path may edit or delete only the
  -- rows it owns.
  owner_plugin_id  TEXT
);
CREATE INDEX idx_providers_owner ON providers(owner_plugin_id)
  WHERE owner_plugin_id IS NOT NULL;

CREATE TABLE models (
  provider_id       TEXT NOT NULL REFERENCES providers(id) ON DELETE CASCADE,
  model_id          TEXT NOT NULL,
  display_name      TEXT NOT NULL,
  source            TEXT NOT NULL DEFAULT 'user',
  capabilities_json TEXT NOT NULL DEFAULT '[]',
  context_window    INTEGER,
  max_output_tokens INTEGER,
  deprecated        INTEGER NOT NULL DEFAULT 0,
  updated_at        INTEGER NOT NULL,
  PRIMARY KEY (provider_id, model_id)
) WITHOUT ROWID;

CREATE TABLE sessions (
  id          TEXT PRIMARY KEY,
  title       TEXT NOT NULL DEFAULT '',
  project_id  INTEGER REFERENCES projects(id) ON DELETE SET NULL,
  provider_id TEXT,
  model_id    TEXT,
  mode        TEXT NOT NULL DEFAULT 'agent',
  thinking_level TEXT NOT NULL DEFAULT 'off'
                CHECK (thinking_level IN ('off', 'minimal', 'low', 'medium',
                                          'high', 'xhigh', 'max', 'omit')),
  permission_mode TEXT NOT NULL DEFAULT 'inherit'
                CHECK (permission_mode IN ('inherit', 'ask', 'accept-edits', 'auto')),
  system_prompt TEXT,
  skills_revision TEXT,                        -- fingerprint of the shipped skills at creation
  owner       TEXT,                            -- owning principal subject; NULL = host-local (ADR 0325)
  source      TEXT,
  deleted_at  INTEGER,
  pinned      INTEGER NOT NULL DEFAULT 0,
  last_seq    INTEGER NOT NULL DEFAULT 0,
  created_at  INTEGER NOT NULL,
  updated_at  INTEGER NOT NULL
);
CREATE TABLE session_grants (
  session_id  TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  tool_name   TEXT NOT NULL,
  -- Who answered the confirmation: the person, a chat channel, or a policy.
  origin      TEXT NOT NULL DEFAULT 'user',
  granted_at  INTEGER NOT NULL,
  PRIMARY KEY (session_id, tool_name)
);
-- One row per conversation whose files live in an opt-in git worktree
-- (ADR 0353). `root` stays the real project for grouping and project context;
-- `path` is the checkout the agent runs in. `state` is active, merged,
-- discarded, or orphaned; the row is kept after cleanup as an audit trail.
CREATE TABLE session_worktrees (
  session_id  TEXT PRIMARY KEY REFERENCES sessions(id) ON DELETE CASCADE,
  root        TEXT NOT NULL,
  path        TEXT NOT NULL,
  branch      TEXT NOT NULL,
  base_branch TEXT NOT NULL,
  base_commit TEXT NOT NULL,
  state       TEXT NOT NULL DEFAULT 'active',
  created_at  INTEGER NOT NULL,
  merged_at   INTEGER
);
CREATE INDEX idx_session_worktrees_path ON session_worktrees(path);
-- The external Codex thread bound to a first-class session (ADR 0354). The
-- transcript stays in the session's normal JSONL/index; only the opaque Codex
-- thread id lives here so a prompt can resume with `codex exec resume`.
CREATE TABLE session_codex_threads (
  session_id TEXT PRIMARY KEY REFERENCES sessions(id) ON DELETE CASCADE,
  thread_id  TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX idx_sessions_updated ON sessions(updated_at DESC);
CREATE INDEX idx_sessions_project ON sessions(project_id) WHERE project_id IS NOT NULL;
CREATE INDEX idx_sessions_deleted ON sessions(deleted_at) WHERE deleted_at IS NOT NULL;

CREATE TABLE session_import_origins (
  plugin_id    TEXT NOT NULL,
  source_id    TEXT NOT NULL,
  external_id  TEXT NOT NULL,
  session_id   TEXT NOT NULL UNIQUE REFERENCES sessions(id) ON DELETE CASCADE,
  source_label TEXT,
  origin_json  TEXT,
  created_at   INTEGER NOT NULL,
  UNIQUE(plugin_id, source_id, external_id)
);
CREATE INDEX idx_session_import_origins_plugin
  ON session_import_origins(plugin_id, source_id, created_at DESC);

CREATE TABLE turns (
  id            TEXT PRIMARY KEY,
  session_id    TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  status        TEXT NOT NULL DEFAULT 'running',
  provider_id     TEXT,
  model_id        TEXT,
  permission_mode TEXT CHECK (permission_mode IS NULL OR permission_mode IN ('ask', 'accept-edits', 'auto')),
  error_code      TEXT,
  input_tokens  INTEGER NOT NULL DEFAULT 0,
  output_tokens INTEGER NOT NULL DEFAULT 0,
  usage_json    TEXT,
  started_at    INTEGER NOT NULL,
  ended_at      INTEGER
);
CREATE INDEX idx_turns_session ON turns(session_id, started_at DESC);
CREATE INDEX idx_turns_ended_at ON turns(ended_at DESC);
CREATE UNIQUE INDEX idx_turns_one_running_session
  ON turns(session_id) WHERE status = 'running';

CREATE TABLE turn_queue (
  id               TEXT PRIMARY KEY,
  session_id       TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  principal        TEXT NOT NULL,
  idempotency_key  TEXT,
  input_hash       TEXT NOT NULL,
  content          TEXT NOT NULL,
  attachments_json TEXT,
  session_message_id TEXT,
  permission_mode  TEXT NOT NULL,
  position         INTEGER NOT NULL,
  priority         INTEGER,
  created_at       INTEGER NOT NULL
);
CREATE INDEX idx_turn_queue_session ON turn_queue(session_id, position);
CREATE UNIQUE INDEX idx_turn_queue_idempotency
  ON turn_queue(session_id, principal, idempotency_key)
  WHERE idempotency_key IS NOT NULL;

CREATE TABLE notifications (
  id         TEXT PRIMARY KEY,
  kind       TEXT NOT NULL CHECK (kind IN ('task.completed', 'task.failed')),
  session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  session_title TEXT NOT NULL,
  turn_id    TEXT NOT NULL UNIQUE,
  error_code TEXT,
  created_at INTEGER NOT NULL,
  read_at    INTEGER
);
CREATE INDEX idx_notifications_created ON notifications(created_at DESC);
CREATE INDEX idx_notifications_unread
  ON notifications(created_at DESC) WHERE read_at IS NULL;

CREATE TABLE messages (
  mid          INTEGER PRIMARY KEY,
  id           TEXT NOT NULL UNIQUE,
  session_id   TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  turn_id      TEXT REFERENCES turns(id) ON DELETE SET NULL,
  seq          INTEGER NOT NULL,
  role         TEXT NOT NULL,
  tool_name    TEXT,
  is_error     INTEGER NOT NULL DEFAULT 0,
  text         TEXT,
  created_at   INTEGER NOT NULL,
  UNIQUE (session_id, seq)
);

CREATE VIRTUAL TABLE messages_fts USING fts5(
  text,
  content='messages', content_rowid='mid',
  tokenize='trigram'
);
CREATE TRIGGER messages_ai AFTER INSERT ON messages WHEN new.text IS NOT NULL
  BEGIN INSERT INTO messages_fts(rowid, text) VALUES (new.mid, new.text); END;
CREATE TRIGGER messages_ad AFTER DELETE ON messages WHEN old.text IS NOT NULL
  BEGIN INSERT INTO messages_fts(messages_fts, rowid, text)
        VALUES ('delete', old.mid, old.text); END;
CREATE TRIGGER messages_au AFTER UPDATE OF text ON messages
  BEGIN
    INSERT INTO messages_fts(messages_fts, rowid, text)
      SELECT 'delete', old.mid, old.text WHERE old.text IS NOT NULL;
    INSERT INTO messages_fts(rowid, text)
      SELECT new.mid, new.text WHERE new.text IS NOT NULL;
  END;

CREATE TABLE artifacts (
  session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  path       TEXT NOT NULL,
  op         TEXT NOT NULL,
  turn_id    TEXT,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (session_id, path)
) WITHOUT ROWID;
CREATE INDEX idx_artifacts_time ON artifacts(updated_at DESC);

CREATE TABLE message_revisions (
  id              TEXT PRIMARY KEY,
  session_id      TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  root_user_id    TEXT NOT NULL,
  revision_index  INTEGER NOT NULL,
  is_active       INTEGER NOT NULL DEFAULT 0,
  message_count   INTEGER NOT NULL DEFAULT 0,
  created_at      INTEGER NOT NULL,
  UNIQUE (session_id, root_user_id, revision_index)
);
CREATE INDEX idx_message_revisions_root
  ON message_revisions(session_id, root_user_id, revision_index);

CREATE TABLE scheduled_tasks (
  id          TEXT PRIMARY KEY,
  title       TEXT NOT NULL,
  prompt      TEXT NOT NULL,
  cadence     TEXT NOT NULL DEFAULT 'manual',
  enabled     INTEGER NOT NULL DEFAULT 1,
  project_id  INTEGER REFERENCES projects(id) ON DELETE SET NULL,
  config_json TEXT NOT NULL DEFAULT '{}',
  last_run_at INTEGER,
  created_at  INTEGER NOT NULL,
  updated_at  INTEGER NOT NULL
);

CREATE TABLE task_runs (
  id         TEXT PRIMARY KEY,
  task_id    TEXT NOT NULL REFERENCES scheduled_tasks(id) ON DELETE CASCADE,
  session_id TEXT REFERENCES sessions(id) ON DELETE SET NULL,
  status     TEXT NOT NULL DEFAULT 'running',
  error_code TEXT,
  started_at INTEGER NOT NULL,
  ended_at   INTEGER
);
CREATE INDEX idx_task_runs ON task_runs(task_id, started_at DESC);

CREATE TABLE secrets_meta (
  secret_ref TEXT PRIMARY KEY,
  owner_kind TEXT NOT NULL DEFAULT 'provider',
  owner_id   TEXT,
  kind       TEXT NOT NULL DEFAULT 'api_key',
  backend    TEXT NOT NULL,
  updated_at INTEGER NOT NULL
) WITHOUT ROWID;

CREATE TABLE audit_log (
  id           INTEGER PRIMARY KEY,
  ts           INTEGER NOT NULL,
  kind         TEXT NOT NULL,
  session_id   TEXT,
  payload_json TEXT NOT NULL DEFAULT '{}'
);
CREATE INDEX idx_audit_ts ON audit_log(ts);
CREATE INDEX idx_audit_session ON audit_log(session_id, ts) WHERE session_id IS NOT NULL;

"#;

/// Approval storage is kept in one batch so fresh databases and migrations
/// cannot drift in table names, checks, or indexes.
pub(crate) const PLAN_APPROVALS_SCHEMA: &str = r#"
CREATE TABLE IF NOT EXISTS plan_approvals (
  request_id             TEXT PRIMARY KEY,
  session_id            TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  turn_id               TEXT NOT NULL,
  tool_call_id          TEXT NOT NULL UNIQUE,
  kind                  TEXT NOT NULL DEFAULT 'plan' CHECK (kind IN ('plan', 'goal')),
  plan_json             TEXT NOT NULL,
  title                 TEXT NOT NULL DEFAULT '',
  question              TEXT NOT NULL DEFAULT '',
  status                TEXT NOT NULL CHECK (status IN (
    'pending', 'approved', 'changes_requested', 'rejected',
    'expired', 'interrupted'
  )),
  action                TEXT CHECK (action IN ('approve', 'request_changes', 'reject')),
  target_permission_mode TEXT CHECK (target_permission_mode IN ('ask', 'accept-edits', 'auto')),
  feedback              TEXT,
  created_at            INTEGER NOT NULL,
  updated_at            INTEGER NOT NULL,
  expires_at            INTEGER,
  resolved_at           INTEGER,
  error_code            TEXT,
  artifact_relative_path TEXT,
  artifact_sha256       TEXT,
  artifact_size_bytes   INTEGER,
  version               INTEGER NOT NULL DEFAULT 1,
  execution_id          TEXT UNIQUE,
  execution_state       TEXT CHECK (execution_state IN (
    'queued', 'running', 'completed', 'interrupted'
  ))
);
CREATE INDEX IF NOT EXISTS idx_plan_approvals_session
  ON plan_approvals(session_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_plan_approvals_pending
  ON plan_approvals(status, created_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS idx_plan_approvals_one_pending_session
  ON plan_approvals(session_id) WHERE status = 'pending';
CREATE INDEX IF NOT EXISTS idx_plan_approvals_execution_queue
  ON plan_approvals(execution_state, created_at DESC)
  WHERE execution_state IN ('queued', 'running');
CREATE INDEX IF NOT EXISTS idx_plan_approvals_execution_id
  ON plan_approvals(execution_id) WHERE execution_id IS NOT NULL;
"#;

/// Connection profiles (ADR 0320). Kept in one batch so a fresh database and
/// the v21→v22 migration cannot drift in table names, checks, or indexes.
///
/// `enabled` is a plain integer rather than a boolean because SQLite has no
/// boolean type; the `CHECK` is what keeps a stray `2` out. The unique index on
/// `label` is case-insensitive because a label is what the user reads, and two
/// targets that differ only in case are two targets the user cannot tell apart.
pub(crate) const CONNECTIONS_SCHEMA: &str = r#"
CREATE TABLE IF NOT EXISTS connection_profiles (
  id                   TEXT PRIMARY KEY,
  label                TEXT NOT NULL,
  kind                 TEXT NOT NULL CHECK (kind IN ('ssh', 'serial', 'telnet', 'raw-tcp')),
  enabled              INTEGER NOT NULL DEFAULT 0 CHECK (enabled IN (0, 1)),
  target_json          TEXT NOT NULL,
  credential_ref       TEXT,
  host_key_policy      TEXT NOT NULL DEFAULT 'strict'
                         CHECK (host_key_policy IN ('strict', 'accept-new', 'pinned')),
  host_key_fingerprint TEXT,
  multiplex            TEXT NOT NULL DEFAULT 'per-call'
                         CHECK (multiplex IN ('per-call', 'multiplex')),
  limits_json          TEXT NOT NULL DEFAULT '{}',
  last_probe_json      TEXT,
  created_at           INTEGER NOT NULL,
  updated_at           INTEGER NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_connection_profiles_label
  ON connection_profiles(label COLLATE NOCASE);
CREATE INDEX IF NOT EXISTS idx_connection_profiles_enabled
  ON connection_profiles(enabled, label COLLATE NOCASE);
"#;

/// The durable outbound-delivery ledger (ADR 0205 D375 item 9, milestone R3).
/// Kept in one batch so a fresh database and the v22→v23 migration cannot drift
/// in table names, checks, or indexes.
///
/// This table is the reliability substrate every outbound channel (webhook,
/// Telegram, Slack) sits on. It records one row per pending outbound delivery
/// and owns the `pending → attempting → delivered | failed` state machine so a
/// delivery is never silently lost: an attempt that the Host crashes through is
/// reclaimed at startup instead of staying stuck in `attempting` forever.
///
/// `state` is the single source of truth for where a delivery is; the `CHECK`
/// is what keeps a stray value out, exactly as `connection_profiles.kind` does.
/// `attempts` counts attempts *started* (incremented when a worker claims the
/// row), and the cap is `attempts >= max_attempts` evaluated in Rust so the
/// backoff schedule has one owner. `next_attempt_at` is the backoff gate a
/// retry waits behind; `lease_owner`/`lease_expires_at` are the claim lease that
/// keeps two workers off the same row and lets an expired lease be reclaimed.
/// `redelivery` is persisted (not derived at read time) so a receiver can be
/// told an attempt is a duplicate of one it may already have seen.
pub(crate) const DELIVERY_LEDGER_SCHEMA: &str = r#"
CREATE TABLE IF NOT EXISTS delivery_ledger (
  id               TEXT PRIMARY KEY,
  channel          TEXT NOT NULL,
  payload_json     TEXT NOT NULL,
  state            TEXT NOT NULL DEFAULT 'pending'
                     CHECK (state IN ('pending', 'attempting', 'delivered', 'failed')),
  attempts         INTEGER NOT NULL DEFAULT 0 CHECK (attempts >= 0),
  max_attempts     INTEGER NOT NULL DEFAULT 5 CHECK (max_attempts >= 1),
  redelivery       INTEGER NOT NULL DEFAULT 0 CHECK (redelivery IN (0, 1)),
  next_attempt_at  INTEGER,
  lease_owner      TEXT,
  lease_expires_at INTEGER,
  last_error       TEXT,
  created_at       INTEGER NOT NULL,
  updated_at       INTEGER NOT NULL,
  delivered_at     INTEGER,
  failed_at        INTEGER,
  operation        TEXT NOT NULL DEFAULT 'send',
  remote_id        TEXT,
  card_of          TEXT
);
CREATE INDEX IF NOT EXISTS idx_delivery_ledger_claim
  ON delivery_ledger(state, next_attempt_at);
CREATE INDEX IF NOT EXISTS idx_delivery_ledger_channel
  ON delivery_ledger(channel, created_at DESC);
"#;
