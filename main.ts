// The Self-Checkout Is Judging You
// One funny line in the voice of a smug self-checkout machine.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it to stdout. Refuses to run if the line breaks the gate:
// it must be 1-200 characters, a single line, and not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Twelve yoghurts, no spoon, no plan — I've seen meal prep, and this is a cry for help.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(
      `entry must be 1-200 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Round-trip check: what landed on disk must be exactly the line.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt on disk does not match the line");
}

console.log(LINE);
