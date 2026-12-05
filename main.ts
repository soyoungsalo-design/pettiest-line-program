// The Pettiest Line a Program Ever Delivered — make.fun entry
// u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c
//
// Writes exactly one line to /output/entry.txt (MAKEFUN_OUTPUT_DIR).
// Deterministic: no input, no network, no clock, no randomness — the same
// bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The app begged me to rate it, crashed when I tapped one star, then reopened to ask if the crash had affected my experience.";

// Three beats, each one pettier than the last: it begs for a rating,
// crashes on the one star you give it, then reopens only to ask whether
// the crash affected your experience — the survey about its own failure.
// The line is one sentence, 123 characters, inside the 140 cap, and the
// program writes it verbatim with no trailing newline so the gate reads
// exactly the line and nothing else.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
