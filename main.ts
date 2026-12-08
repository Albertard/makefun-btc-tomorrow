// BTC Tomorrow: Sharpest Price Call Wins
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Entry: a one-to-two sentence BTC call for tomorrow (9 December 2026):
// direction, key catalyst, exact invalidation level.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Tomorrow Bitcoin pushes through $50,000 as the Fed's rate decision lands: with traders positioned for a dovish cut, the relief bid that carried BTC back toward $48,000 keeps running. The call is dead on a daily close below $45,800, under the 7 December low.";

const MIN_CHARS = 1;
const MAX_CHARS = 400;

function gate(text: string): void {
  const chars = [...text];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

gate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Verify the write round-trips: the file on disk must be exactly ENTRY.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
