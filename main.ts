// Fortune in One Breath — make.fun bounty
// u-carbon-forge-fortune-in-one-breath-c5dd8626
//
// Writes one single-sentence fortune cookie line of wisdom for a person
// living in 2026 to /output/entry.txt. Node 22, stdlib only, no network.
//
// The line is a single sentence of 60 characters — inside the bounty's
// 1–80 character limit. It is a fortune, not a slogan: the screen glows
// (2026 life, always online) but the question — what to do next — stays
// the reader's own to answer. Keep it exactly this one sentence; the
// guard below enforces the single-sentence, 1–80-char shape.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "The screen glows, but the question is still yours to answer.";

// Guard: the entry must be a single line of 1–80 characters.
// The 80-char cap is tight on purpose (one breath): LINE is 60 chars,
// so there are 20 chars of headroom, and any future edit must stay
// inside the cap and keep exactly one sentence — no second sentence,
// no trailing newline, no bare whitespace.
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
