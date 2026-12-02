// Late Line, Big Laugh — make.fun entry
// u-adzinsyariif-late-line-big-laugh-5cda898d
//
// The program writes one line to /output/entry.txt: a funny excuse for
// being late to work. The line is a fixed constant — fully deterministic,
// no randomness, no clock, no network, no input besides the output
// directory. It self-checks the competition gate (UTF-8 text, 1 to 140
// characters, a single non-blank line) and fails loudly instead of
// shipping an invalid artifact.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: a car that would not start until its owner apologised to
// it. A stock late-for-work premise (the car won't start) bent into a
// fresh one — the car has feelings, and the driver concedes it had a
// point — so the joke lands in the line itself, deadpan, the way a boss
// might actually hear it.
const EXCUSE =
  "My car wouldn't start until I apologised to it, and honestly, it had a point.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate limits, named so the rule is visible at the top of the file.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

// Gate check, kept separate from the write so the rule reads on its own:
// the line must be 1-140 characters, non-blank, and a single line.
function checkGate(line: string): number {
  const n = [...line].length;
  if (n < MIN_CHARS || n > MAX_CHARS) {
    throw new Error(`entry is ${n} characters, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.trim() === "" || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  return n;
}

const chars = checkGate(EXCUSE);

mkdirSync(outDir, { recursive: true });
// Write exactly the line and nothing else: no trailing newline, so the
// file's character count is the line's character count (77, gate is 1-140).
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
// Read back and confirm the file holds exactly the checked line.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== EXCUSE) {
  throw new Error("entry.txt does not match the checked line");
}
console.log(`wrote ${chars}-character entry to ${join(outDir, "entry.txt")}`);
