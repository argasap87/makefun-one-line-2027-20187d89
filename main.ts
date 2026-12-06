// One Line, 2027 — make.fun bounty entry.
// Writes a single sharp, bold sentence predicting Bitcoin in 2027
// to <output-dir>/entry.txt (default /output, overridable via
// MAKEFUN_OUTPUT_DIR for local runs). The sentence is the whole entry:
// one line, 106 characters, no hedging, no throat-clearing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "In 2027, Bitcoin flips gold's market cap — and the central banks that mocked it start buying it in secret.";

// Enforce the bounty gate before writing: the entry must be UTF-8 text
// of 1 to 200 characters, not only white space. Fail loudly instead of
// shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  console.error(
    `entry.txt rejected: ${ENTRY.length} chars, must be 1-200 non-whitespace`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
