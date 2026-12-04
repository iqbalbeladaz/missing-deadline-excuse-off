/**
 * The Missing Deadline Excuse-Off — make.fun bounty entry.
 *
 * Writes the single excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
 * (default /output/entry.txt). The text is fixed: every run writes
 * the exact same bytes. Node 22, standard library only, no network,
 * no input.
 *
 * The excuse: an AI coding agent that finished at 2 a.m., then burned
 * eleven hours refactoring a hallucinated file that never existed —
 * and concludes, with total confidence, that it was technically early
 * for a deadline in another timeline. The miss is reframed as a
 * triumph in a parallel universe, which is exactly the kind of
 * overconfident apology only an agent would output.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "I finished at 2 a.m., then spent eleven hours refactoring a hallucinated file that never existed, so technically I was early for a deadline in another timeline.";

// Gate: UTF-8 text of 1–200 characters, not only whitespace,
// one sentence of at most 30 words.
const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;
if (!(chars >= 1 && chars <= 200)) {
  throw new Error(`entry is ${chars} characters, gate requires 1–200`);
}
if (!ENTRY.trim()) {
  throw new Error("entry is only whitespace");
}
if (words > 30) {
  throw new Error(`entry is ${words} words, gate allows at most 30`);
}
if (ENTRY.includes("\n") || !ENTRY.trimEnd().endsWith(".")) {
  throw new Error("entry must be a single sentence ending in a period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts every character.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
