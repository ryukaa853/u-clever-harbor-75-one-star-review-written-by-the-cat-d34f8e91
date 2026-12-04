import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star: he replaced my sunbeam spot with a standing desk, blamed me for the typos. I live here too.";

// Validate: the review must be a single line of at most 20 words.
const words = LINE.trim().split(/\s+/).filter(Boolean);
if (LINE.includes("\n") || LINE.includes("\r") || words.length > 20) {
  throw new Error("LINE must be a single line of at most 20 words");
}

// Deterministic: no clock, no randomness, no network — the same line every run.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
