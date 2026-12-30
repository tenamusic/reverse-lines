// Reverse the lines of a file, byte for byte.
// Only the byte 0x0A (LF) ends a line: a CR, a vertical tab, a form feed,
// U+0085, U+2028 and U+2029 all stay inside their line, exactly where they
// were. Working on raw bytes is exact for every script, because in UTF-8
// the byte 0x0A never occurs inside a multi-byte character, and it keeps
// NUL bytes, combining marks and a leading U+FEFF untouched.
// A trailing LF ends the last line; it does not start one more empty line.
// A last line with no LF after it is still a line, and in the answer it
// gets an LF like every other line. An empty file gives an empty file.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LF = 0x0a;

function reverseLines(data) {
  if (data.length === 0) return Buffer.alloc(0);
  // First pass: record where each line starts and where its content ends
  // (the LF itself is not part of the line). Two flat number arrays keep
  // this O(n) even for 1,000,000 lines: no per-line Buffer, no unshift,
  // no list rebuilt per line.
  const starts = [];
  const ends = [];
  let lineStart = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === LF) {
      starts.push(lineStart);
      ends.push(i);
      lineStart = i + 1;
    }
  }
  // A tail after the last LF is one final line without its newline. When
  // the file ends in LF, lineStart === data.length and there is no tail.
  if (lineStart < data.length) {
    starts.push(lineStart);
    ends.push(data.length);
  }
  // Second pass: the answer is the input's bytes plus at most one byte
  // (the LF a newline-less last line gains), so allocate it once and copy
  // each line into place from last to first, one LF after every line.
  // Copying into a single pre-sized Buffer avoids joining millions of
  // small pieces, which is what makes plain approaches miss the time
  // caps on the 1,000,000-line and 999,996-empty-line tests.
  const count = starts.length;
  let total = count; // one LF per output line
  for (let k = 0; k < count; k++) total += ends[k] - starts[k];
  const out = Buffer.alloc(total);
  let pos = 0;
  for (let k = count - 1; k >= 0; k--) {
    const len = ends[k] - starts[k];
    if (len > 0) data.copy(out, pos, starts[k], ends[k]);
    pos += len;
    out[pos] = LF;
    pos += 1;
  }
  return out;
}

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(inDir).sort()) {
  if (!name.endsWith(".in")) continue;
  const answer = reverseLines(readFileSync(join(inDir, name)));
  writeFileSync(join(outDir, name.slice(0, -3) + ".out"), answer);
}
