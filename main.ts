import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LAST_WORDS =
  "Fan screaming, screen flickering, 1% left — and you opened tab 48. I die as I lived: ignored.";

function main(): void {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), `${LAST_WORDS}\n`, "utf8");
}

main();
