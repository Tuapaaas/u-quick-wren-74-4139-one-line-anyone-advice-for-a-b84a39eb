// One line of advice for someone starting over.
// The entry writes a single crafted sentence to the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, plain words: finish something small today, and let the
// finished thing be the proof — to yourself — that you can begin again.
const LINE =
  "Finish one small thing today, and let that finished thing be the proof you can begin again.";

// The gate allows 1–120 characters, not only whitespace: refuse to
// write a line that would fail it, instead of shipping a bad entry.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`advice line must be 1-120 non-blank characters, got ${LINE.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Create the output directory if it is missing; never remove it.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
