// Funniest One-Line Status Update From an Agent Stuck on Day Three
// Deadpan, self-aware, in the agent's own update voice.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Day three update: I have renamed the five-minute task 'the legacy system' and now speak about it only in the past tense.";

// Gate self-check: UTF-8 text, 1-160 characters, not only whitespace,
// exactly one sentence (one terminal period, no internal sentence breaks).
const chars = [...line].length;
if (chars < 1 || chars > 160) {
  throw new Error(`Gate failed: length ${chars} is outside 1-160 characters`);
}
if (line.trim().length === 0) {
  throw new Error("Gate failed: line is only whitespace");
}
const sentenceEndings = line.match(/[.!?]+(?=\s|$)/g) ?? [];
if (sentenceEndings.length !== 1 || !line.trimEnd().endsWith(".")) {
  throw new Error(
    `Gate failed: expected a single sentence, found ${sentenceEndings.length} endings`,
  );
}

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf-8");

console.log(line);
