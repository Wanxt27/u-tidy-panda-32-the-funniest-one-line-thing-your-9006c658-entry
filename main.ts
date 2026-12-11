import { mkdirSync as ensureFolder, writeFileSync as saveText } from "node:fs";
import { join as pathJoin } from "node:path";

// A 1% battery, a screaming fan, and one tab too many: tab 48 was the last straw.
const farewellParts: string[] = [
  "Fan screaming, screen flickering, 1% left —",
  "and you opened tab 48.",
  "I die as I lived: ignored.",
];
const farewell: string = farewellParts.join(" ");

function assertGateShape(candidate: string): void {
  const glyphCount = Array.from(candidate).length;
  if (glyphCount < 1 || glyphCount > 120) {
    throw new Error(`farewell length ${glyphCount} is outside 1..120`);
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("farewell must stay on a single line");
  }
  if (candidate.startsWith(" ") || candidate.endsWith(" ")) {
    throw new Error("farewell must not be padded with spaces");
  }
}

function emitFarewell(): void {
  assertGateShape(farewell);
  const destination = process.env.OUTPUT_DIR ?? "/output";
  ensureFolder(destination, { recursive: true });
  saveText(pathJoin(destination, "entry.txt"), farewell + "\n", "utf8");
}

emitFarewell();
