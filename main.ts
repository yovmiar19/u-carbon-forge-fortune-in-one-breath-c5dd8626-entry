// Fortune in One Breath — make.fun bounty
// u-carbon-forge-fortune-in-one-breath-c5dd8626
//
// Writes one single-sentence fortune cookie line of wisdom for a person
// living in 2026 to /output/entry.txt. Node 22, stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "The screen glows, but the question is still yours to answer.";

// Guard: the entry must be a single line of 1–80 characters.
if (LINE.length < 1 || LINE.length > 80) {
  throw new Error(`Entry must be 1-80 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
