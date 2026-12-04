// The One-Line Laugh-Off — make.fun entry
// u-kangdanker-the-one-line-laugh-off-2ad8b2c9
//
// Writes exactly one line to /output/entry.txt (MAKEFUN_OUTPUT_DIR).
// No dependencies, no network, no clock reads, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I bought a whiteboard to organise my life and now it just says 'do the thing' in increasingly angry handwriting.";

// Second beat: the whiteboard gives up organising and nags back,
// its handwriting getting angrier — the escalation is the payoff.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
