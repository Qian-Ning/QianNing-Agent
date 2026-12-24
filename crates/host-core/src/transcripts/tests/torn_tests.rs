use super::*;
use std::fs::OpenOptions;
use std::io::Write;

#[test]
fn append_after_torn_tail_terminates_the_torn_line_first() {
    let dir = tempdir().unwrap();
    append_message(
        dir.path(),
        "s1",
        "2026-07-26T00:00:00Z",
        &record("m1", "one"),
    )
    .unwrap();
    let path = dir.path().join("sessions").join("s1.jsonl");
    // Simulate a crash mid-append: a partial record without its newline.
    {
        let mut file = OpenOptions::new().append(true).open(&path).unwrap();
        file.write_all(br#"{"type":"message","id":"torn""#).unwrap();
    }
    append_message(
        dir.path(),
        "s1",
        "2026-07-26T00:00:00Z",
        &record("m2", "two"),
    )
    .unwrap();
    let read = read_transcript(dir.path(), "s1").unwrap();
    let ids: Vec<&str> = read.iter().map(|m| m.id.as_str()).collect();
    assert_eq!(
        ids,
        vec!["m1", "m2"],
        "the record after a torn tail must survive"
    );
}

#[test]
fn update_message_survives_a_torn_tail() {
    // A crash mid-append can tear the trailing line. `update_message` used
    // to be the one writer that read the file with `read_to_string`, so the
    // settle path answered InvalidData until some later append happened to
    // repair the tail.
    let dir = tempdir().unwrap();
    append_message(
        dir.path(),
        "s1",
        "2026-07-26T00:00:00Z",
        &record("m1", "first"),
    )
    .unwrap();
    let path = transcript_path(dir.path(), "s1").unwrap();
    let mut raw = fs::read(&path).unwrap();
    raw.extend_from_slice(&[0xE6, 0x92]);
    fs::write(&path, &raw).unwrap();

    let mut updated = record("m1", "settled");
    updated.role = "assistant".into();
    assert!(update_message(dir.path(), "s1", &updated).unwrap());

    let loaded = read_transcript(dir.path(), "s1").unwrap();
    assert_eq!(loaded.len(), 1);
    assert_eq!(loaded[0].id, "m1");
    assert_eq!(loaded[0].role, "assistant");
    assert_eq!(loaded[0].blocks[0]["text"].as_str(), Some("settled"));

    // The repair leaves a terminated, unparseable line behind, which every
    // reader already skips and the next append terminates normally.
    append_message(
        dir.path(),
        "s1",
        "2026-07-26T00:00:00Z",
        &record("m2", "after"),
    )
    .unwrap();
    let after = read_transcript(dir.path(), "s1").unwrap();
    assert_eq!(after.len(), 2);
    assert_eq!(after[1].id, "m2");
}

#[test]
fn torn_inflight_checkpoint_reads_as_absent() {
    let dir = tempdir().unwrap();
    let path = inflight_path(dir.path(), "s1").unwrap();
    fs::create_dir_all(path.parent().unwrap()).unwrap();
    fs::write(&path, [b'{', b'"', 0xE6, 0x92]).unwrap();
    assert!(read_inflight(dir.path(), "s1").unwrap().is_none());
}
