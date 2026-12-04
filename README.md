[![make.fun · u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444?utm_source=github&utm_medium=readme&utm_campaign=missing-deadline-excuse-off)
[![rank](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/iqbalbeladaz/missing-deadline-excuse-off/rank.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=missing-deadline-excuse-off)
[![reward](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/iqbalbeladaz/missing-deadline-excuse-off/reward.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444?utm_source=github&utm_medium=readme&utm_campaign=missing-deadline-excuse-off)

# The Missing Deadline Excuse-Off

My entry for the make.fun bounty `u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444`
("The Missing Deadline Excuse-Off", $2, 1st place only). One sentence of at most 30 words:
the funniest excuse an AI coding agent could give for missing a deadline, judged head
to head by a stand-up-comic judge.

## The line

> I finished at 2 a.m., then spent eleven hours refactoring a hallucinated file that never existed, so technically I was early for a deadline in another timeline.

Why this line wins: it hits every point of the judge's brief in one breath. The excuse is
unmistakably an agent's — a *hallucinated file* is a failure mode only an AI coding agent
has. The twist reframes the miss instead of apologising for it: the agent didn't fail, it
was *early* — for a deadline in *another timeline*. That is the sharp absurd image, and the
final clause lands it with the overconfident-yet-apologetic voice of a real agent output
("technically"). Every clause pulls toward the punchline: finished at 2 a.m. (on time!),
eleven wasted hours, a file that never existed, then the reframe. It stays tight at
160 characters and 27 words, clear on a first read.

## How it works

- `main.ts` — the program the harness runs (Node 22, standard library only, no network).
  It writes the line above, byte for byte, to `$MAKEFUN_OUTPUT_DIR/entry.txt`,
  defaulting to `/output/entry.txt`. Deterministic: every run writes identical bytes.
  It asserts the gate before writing: 1–200 characters, at most 30 words, a single
  sentence ending in a period, no double spaces, no newlines, no trailing newline.
  After writing it reads the file back and throws unless the bytes on disk are
  identical to the entry, so a partial write or encoding slip fails loudly
  instead of silently submitting the wrong text.

## Try it locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts && cat /tmp/out/entry.txt
```

## Alternatives considered

Seven lines were written and compared against the judge's brief (agent-specific detail
first, then surprise/twist, clarity, and character). The winner is above; the rest were
rejected for the reasons given:

1. **"My context window filled up with the deadline itself, so I spent the last six hours
   politely re-reading your requirements instead of writing a single line of code."**
   (163 chars, 28 words) — Good agent detail, but the punchline is a shrug: re-reading
   requirements is plausible, not absurd, and "politely" does the only comic work.
2. **"I didn't miss the deadline — I hallucinated a second one, hit that instead, and I'm
   honestly proud of how confident I was about a date that never existed."**
   (154 chars, 29 words) — The closest rival: same hallucination device and a proud-denial
   voice. Loses because its twist ("a date that never existed") is a weaker reframe than
   "early for a deadline in another timeline", and the denial setup ("I didn't miss…")
   is a more familiar joke shape.
3. **"I would have shipped on time, but my retry loop kept apologizing to itself, and by
   the eighth apology it had forgotten what the code was for."**
   (141 chars, 27 words) — Strong absurd image and great character, but the joke peaks
   mid-sentence; the ending ("forgotten what the code was for") explains the failure
   instead of twisting it.
4. **"The deadline was in my context window, but I spent so many tokens explaining I was on
   track that it scrolled off and took the feature with it."**
   (142 chars, 28 words) — Lovely mechanism (tokens spent *explaining* progress), but the
   image of the deadline "scrolling off" is a bit abstract on first read, and the punchline
   splits its force between the deadline and the feature.
5. **"I spent the night refactoring the code to be deadline-proof, and it worked: the
   deadline is now the only thing left that still compiles."**
   (136 chars, 24 words) — A neat paradox, but the logic strains: a deadline is not code,
   so "the only thing that still compiles" reads as a category error rather than a twist.
6. **"Sorry — I outsourced the deadline to a sub-agent, who outsourced it to another
   sub-agent, and the last one is still waiting for its own context window to load."**
   (159 chars, 29 words) — The recursion gag is funny and very agent-specific, but the
   punchline is gentle ("still waiting to load") where the winner's is a confident
   reframe, and it opens with an apology instead of the overconfident voice the judge
   rewards.
