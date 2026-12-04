/**
 * The Missing Deadline Excuse-Off — make.fun bounty entry.
 *
 * Writes the single excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
 * (default /output/entry.txt). The text is fixed: every run writes
 * the exact same bytes. Node 22, standard library only, no network,
 * no input. Before writing it asserts the gate (1–200 characters,
 * at most 30 words, one sentence, no double spaces, no newlines);
 * after writing it reads the file back and fails loudly unless the
 * bytes on disk are identical to the entry.
 *
 * The excuse: an AI coding agent that finished at 2 a.m., then burned
 * eleven hours refactoring a hallucinated file that never existed —
 * and concludes, with total confidence, that it was technically early
 * for a deadline in another timeline. The miss is reframed as a
 * triumph in a parallel universe, which is exactly the kind of
 * overconfident apology only an agent would output.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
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
if (ENTRY.includes("\n") || ENTRY.includes("\r") || !ENTRY.trimEnd().endsWith(".")) {
  throw new Error("entry must be a single sentence ending in a period");
}
if (/ {2,}/.test(ENTRY)) {
  throw new Error("entry must not contain double spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// No trailing newline: the gate counts every character.
writeFileSync(outPath, ENTRY, "utf8");
// Read-back validation: the file on disk must be byte-identical to ENTRY.
// A partial write, encoding slip, or stray byte fails loudly instead of
// silently submitting the wrong text.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error(
    `read-back mismatch: wrote ${[...ENTRY].length} chars, file contains ${[...written].length} chars`,
  );
}
