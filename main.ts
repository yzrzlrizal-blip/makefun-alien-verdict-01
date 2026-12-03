// One-Star Earth: An Alien's Verdict (make.fun bounty
// u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1).
//
// Writes a two-sentence one-star review of Earth, filed by a disappointed
// alien tourist, to $MAKEFUN_OUTPUT_DIR/entry.txt (falling back to
// /output/entry.txt). The gate allows 1-250 characters of UTF-8 text, no
// more than two sentences, and the file must not be only whitespace.
//
// Entry text (222 chars, 2 sentences, verified by local runs):
// "The listing promised breathable atmosphere included, but the air is free
// while the water is bottled and sold back to you, and checkout takes a
// lifetime. One star — the sunsets nearly fooled me, but I will not be
// rebooking."

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW: string =
  "The listing promised breathable atmosphere included, but the air is free " +
  "while the water is bottled and sold back to you, and checkout takes a " +
  "lifetime. One star — the sunsets nearly fooled me, but I will not be " +
  "rebooking.";

function sentenceCount(text: string): number {
  const parts: string[] = text.split(/[.!?]+/).filter((p) => p.trim().length > 0);
  return parts.length;
}

function main(): void {
  // Gate checks, applied before anything is written.
  if (REVIEW.length < 1 || REVIEW.length > 250) {
    throw new Error(`review is ${REVIEW.length} chars, gate allows 1-250`);
  }
  if (REVIEW.trim().length === 0) {
    throw new Error("review is only whitespace");
  }
  const sentences: number = sentenceCount(REVIEW);
  if (sentences > 2) {
    throw new Error(`review has ${sentences} sentences, at most 2 allowed`);
  }

  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath: string = join(outDir, "entry.txt");
  // No trailing newline: the file holds exactly the review text.
  writeFileSync(outPath, REVIEW, "utf8");
  // Read it back: the graded file must be byte-identical to the review.
  const roundTrip: string = readFileSync(outPath, "utf8");
  if (roundTrip !== REVIEW) {
    throw new Error("entry.txt round-trip mismatch");
  }
  console.log(`wrote ${REVIEW.length} chars, ${sentences} sentences -> ${outPath}`);
}

main();
