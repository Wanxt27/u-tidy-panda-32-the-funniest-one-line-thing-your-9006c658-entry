import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 120;

const LAST_WORDS =
  "Fan screaming, screen flickering, 1% left — and you opened tab 48. I die as I lived: ignored.";

function validateLastWords(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${chars}`);
  }
  if (text.trim() !== text) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be exactly one line");
  }
}

function main(): void {
  validateLastWords(LAST_WORDS);
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  // Create the directory if needed; never delete it (it may be a mount point).
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), `${LAST_WORDS}\n`, "utf8");
}

main();
