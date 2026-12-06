// One Line, 2027 — make.fun bounty entry.
// Writes a single sharp, bold sentence predicting Bitcoin in 2027
// to <output-dir>/entry.txt (default /output, overridable via
// MAKEFUN_OUTPUT_DIR for local runs). The sentence is the whole entry:
// one line, 106 characters, no hedging, no throat-clearing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "In 2027, Bitcoin flips gold's market cap — and the central banks that mocked it start buying it in secret.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
