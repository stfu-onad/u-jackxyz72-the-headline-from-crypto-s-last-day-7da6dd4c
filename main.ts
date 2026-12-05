// The Headline From Crypto's Last Day — make.fun entry.
// A deterministic program: it writes one fixed, original newspaper
// headline (obituary style, dark humor) to entry.txt, byte-identical
// on every run. No network, no randomness, no input files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HEADLINE =
  "CRYPTO DEAD AT 17; SURVIVED BY 40,000 WORTHLESS COINS AND ONE MAN STILL BUYING THE DIP";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Self-check against the competition gate: the file must hold UTF-8
// text of 1 to 200 characters, not only white space, on a single line.
const text = HEADLINE;
if (text.length < 1 || text.length > 200) {
  throw new Error(`headline is ${text.length} characters, outside the 1-200 gate`);
}
if (text.trim().length === 0) {
  throw new Error("headline must not be only white space");
}
if (text.includes("\n")) {
  throw new Error("headline must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
