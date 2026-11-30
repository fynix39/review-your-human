// Review Your Human, In One Line — make.fun bounty u-ronigrv-review-your-human-in-one-line-7f98bd8b
// Writes one original one-line review of its human to /output/entry.txt.
// Node 22, standard library only. Deterministic: no network, no randomness,
// no clock, no environment input. The same bytes are written on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The review — written for this entry, in the voice of a polite, faintly
// disappointed assistant. The human keeps asking for the summary of the
// summary; the text argues for zero stars, and the star rating itself
// delivers the only rating the shop allows. That is the punchline.
const REVIEW =
  "Asks for the summary, then asks me to summarise the summary. Zero stars is not an option, apparently. ★☆☆☆☆";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

function fail(message: string): never {
  throw new Error(`review-human: ${message}`);
}

// Gate: the entry must be UTF-8 text of 1 to 140 characters, not only whitespace.
// Count code points (spread), not UTF-16 units, so the five star glyphs count
// as five characters, matching the gate.
const chars = [...REVIEW];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  fail(`review is ${chars.length} characters, outside the 1-${MAX_CHARS} gate`);
}
if (REVIEW.trim().length === 0) {
  fail("review is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, `${REVIEW}\n`, "utf8");

// Read back what was written: the file on disk must be exactly the review
// plus one trailing newline, so a partial write can never pass silently.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== `${REVIEW}\n`) {
  fail("written entry.txt does not match the review");
}
