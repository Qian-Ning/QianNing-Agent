//! Bounded whole-file scan shared by Read and Grep. Only the snapshot and
//! the caller's display window survive a block boundary.
use super::{store::MAX_SINGLE_FILE_BYTES, tag};
use sha2::{Digest, Sha256};
use std::borrow::Cow;
use std::fs::File;
use std::io::{self, Read};
use std::path::Path;

const BLOCK: usize = 64 * 1024;

pub(super) struct Scan {
    pub tag: String,
    pub total: usize,
    pub snapshot: Option<String>,
    pub bytes: u64,
}

pub(super) fn file(path: &Path, visit: impl FnMut(usize, &str, bool)) -> io::Result<Option<Scan>> {
    let file = File::open(path)?;
    let meta = file.metadata()?;
    if !meta.is_file() {
        return Err(io::Error::other("expected a regular file"));
    }
    scan(file, meta.len(), visit)
}

// If a block ends with spaces or tabs, keep both possible digest states.
// The next nonblank byte commits the suffix; newline or EOF discards it.
#[derive(Default)]
struct LineHash {
    digest: Sha256,
    with_spaces: Option<Sha256>,
}

impl LineHash {
    fn push(&mut self, part: &str, newline: bool) {
        let trimmed = tag::rtrim_hash_line(part);
        if !trimmed.is_empty() {
            if let Some(full) = self.with_spaces.take() {
                self.digest = full;
            }
            self.digest.update(trimmed);
        }
        if newline {
            self.with_spaces = None;
            self.digest.update(b"\n");
        } else if trimmed.len() < part.len() {
            self.with_spaces
                .get_or_insert_with(|| self.digest.clone())
                .update(&part[trimmed.len()..]);
        }
    }
}

/// Visit normalized line fragments (1-based number, text without LF, end of line).
/// None denotes binary input. Never publish partial results on a short read.
fn scan(
    mut reader: impl Read,
    bytes: u64,
    mut visit: impl FnMut(usize, &str, bool),
) -> io::Result<Option<Scan>> {
    let mut remaining = bytes;
    let mut buf = vec![0; BLOCK + 3];
    let mut carry = 0;
    let mut utf16 = None;
    let mut previous_cr = false;
    let mut snapshot = Some(String::new());
    let mut hash = LineHash::default();
    let mut total = 0;
    let mut open_line = false;
    while remaining > 0 {
        let n = remaining.min(BLOCK as u64) as usize;
        reader.read_exact(&mut buf[carry..carry + n])?;
        let mut raw = &buf[..carry + n];
        if remaining == bytes {
            if raw.starts_with(tag::UTF16LE_BOM) || raw.starts_with(tag::UTF16BE_BOM) {
                utf16 = Some(raw.starts_with(tag::UTF16LE_BOM));
                raw = &raw[2..];
            } else if tag::looks_binary_bytes(raw) {
                return Ok(None);
            } else if let Some(rest) = raw.strip_prefix(tag::UTF8_BOM) {
                raw = rest;
            }
        }
        remaining -= n as u64;
        let Some((text, pending)) = decode(raw, utf16, remaining == 0) else {
            return Ok(None);
        };
        let text = if previous_cr {
            text.strip_prefix('\n').unwrap_or(&text)
        } else {
            &text
        };
        previous_cr = text.ends_with('\r');
        let lf;
        let text = if text.contains('\r') {
            lf = tag::to_lf(text);
            &lf
        } else {
            text
        };
        if let Some(saved) = &mut snapshot {
            if saved.len() + text.len() <= MAX_SINGLE_FILE_BYTES {
                saved.push_str(text);
            } else {
                snapshot = None;
            }
        }
        for fragment in text.split_inclusive('\n') {
            let line = fragment.strip_suffix('\n');
            let part = line.unwrap_or(fragment);
            hash.push(part, line.is_some());
            visit(total + 1, part, line.is_some());
            open_line = line.is_none();
            total += usize::from(line.is_some());
        }
        buf.copy_within(carry + n - pending..carry + n, 0);
        carry = pending;
    }
    if open_line {
        total += 1;
        visit(total, "", true);
    }
    Ok(Some(Scan {
        tag: tag::format_tag(&hash.digest.finalize().into()),
        total,
        snapshot,
        bytes,
    }))
}

fn decode(raw: &[u8], utf16: Option<bool>, last: bool) -> Option<(Cow<'_, str>, usize)> {
    if let Some(le) = utf16 {
        // Blocks and the BOM have even length. An odd final byte is binary.
        if !raw.len().is_multiple_of(2) {
            return None;
        }
        let mut units: Vec<_> = raw
            .chunks_exact(2)
            .map(|p| {
                if le {
                    u16::from_le_bytes([p[0], p[1]])
                } else {
                    u16::from_be_bytes([p[0], p[1]])
                }
            })
            .collect();
        let pending = !last && matches!(units.last(), Some(0xd800..=0xdbff));
        if pending {
            units.pop();
        }
        let text = String::from_utf16(&units).ok()?;
        return (!text.contains('\0')).then_some((Cow::Owned(text), usize::from(pending) * 2));
    }
    // Only an incomplete sequence can change lossy UTF-8 decoding across blocks.
    let mut end = raw.len();
    if !last {
        if let Some(i) = raw.iter().rposition(|b| b & 0xc0 != 0x80) {
            if std::str::from_utf8(&raw[i..]).is_err_and(|e| e.error_len().is_none()) {
                end = i;
            }
        }
    }
    Some((String::from_utf8_lossy(&raw[..end]), raw.len() - end))
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::tools::hashline::tag;

    fn compare(raw: &[u8]) {
        let mut lines = Vec::new();
        let mut line = String::new();
        let result = scan(raw, raw.len() as u64, |n, part, end| {
            assert_eq!(n, lines.len() + 1);
            line.push_str(part);
            if end {
                lines.push(std::mem::take(&mut line));
            }
        })
        .unwrap();
        if tag::looks_binary_bytes(raw) {
            assert!(result.is_none());
            return;
        }
        let file = tag::normalize_file(raw);
        let result = result.unwrap();
        assert_eq!(result.tag, tag::tag_of_lf_text(&file.text));
        assert_eq!(lines, tag::split_lines(&file.text));
        assert_eq!(result.total, lines.len());
    }

    #[test]
    fn matches_whole_file_decoding_and_tags_across_blocks() {
        for raw in [
            b"".as_slice(),
            b"\n",
            b"a\r\nb\rc\n\n",
            b"\xef\xbb\xbf",
            b"\0",
            b"\x01\x02a",
            b"\xff\xfe\0",
            b"\xfe\xff\xd8\0",
            b"\xff\xfe\0\0",
        ] {
            compare(raw);
        }
        for tail in ["\r\nend", "\u{1f680} \t\r", " \t\n\t", "\r\r\n"] {
            for gap in 1..=4 {
                let mut raw = vec![b'x'; BLOCK - gap];
                raw.extend_from_slice(tail.as_bytes());
                compare(&raw);
                raw.truncate(BLOCK - gap);
                raw.extend_from_slice(b"\xf0\x9f\x80\xff\xe2\x82");
                compare(&raw);
            }
            for le in [true, false] {
                let text = format!("{}{tail}", "x".repeat(BLOCK / 2 - 2));
                let mut raw = tag::encode_bytes(&text, tag::LineEnding::Lf, false, Some(le));
                compare(&raw);
                raw.extend([0, 0]);
                compare(&raw);
            }
        }
        let spaces = " \t".repeat(BLOCK * 2);
        compare(format!("\u{feff}a{spaces}b{spaces}\r\nc{spaces}").as_bytes());
    }

    #[test]
    fn reads_only_initial_extent_and_rejects_short_reads() {
        use std::io::Write;
        let mut log = tempfile::NamedTempFile::new().unwrap();
        log.write_all(&vec![b'a'; BLOCK * 2]).unwrap();
        let path = log.path().to_owned();
        let result = file(&path, |_, _, _| log.write_all(b"appended\n").unwrap())
            .unwrap()
            .unwrap();
        assert!(log.as_file().metadata().unwrap().len() > result.bytes);
        assert_eq!(result.total, 1);
        let err = scan(&b"abc"[..], 4, |_, _, _| {}).err().unwrap();
        assert_eq!(err.kind(), io::ErrorKind::UnexpectedEof);
    }
}
