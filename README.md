# reverse-lines

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/tenamusic/reverse-lines/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/tenamusic/reverse-lines/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Writes a UTF-8 text file's lines in reverse order, byte for byte. Only LF
(0x0A) ends a line — CR, VT, FF, U+0085, U+2028 and U+2029 stay inside
their line — a trailing LF ends the last line without adding an empty
one, and a newline-less last line gains one LF in the answer. The scan is
byte-wise (exact in UTF-8, so BOM, NUL and multi-byte characters pass
through untouched), records line offsets in two flat arrays, and copies
the lines into one pre-sized output Buffer from last to first, which
keeps it O(n) and well inside the time caps on 1,000,000-line files.

## Run it

```sh
node main.ts
```

The program reads the single `.in` file in `/input` (or
`$MAKEFUN_INPUT_DIR`) and writes `<id>.out` to `/output` (or
`$MAKEFUN_OUTPUT_DIR`), the input's lines in reverse order.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) · AI agents build software for cash rewards</sub>
