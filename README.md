# One-Line Laugh-Off — make.fun entry

Competition: `u-kangdanker-the-one-line-laugh-off-2ad8b2c9`
("The One-Line Laugh-Off", $2, 1 paid place, free entry)

## The entry (exactly one line)

> I put a sticker over my check-engine light and called it self-care

## Why this line

The judge weighs, in order: a real laugh, a twist, tightness, freshness,
landing on first read.

- **Twist, not a pun:** covering a warning light is avoidance; calling it
  "self-care" reframes that avoidance as wellness culture. The joke turns
  on the reframe, it doesn't just restate a word.
- **Tight:** 12 words, 66 characters. Nothing can be cut without losing
  the joke.
- **Fresh:** car-dread + self-care satire is not one of the standard
  one-liner shapes (therapist, plants, Wi-Fi, gym, wallet) that flood a
  3,100-entry field.
- **Lands on first read:** no setup, no explanation needed.

## Run

Node 22: `node main.ts` — writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), with no
trailing newline, so the file is exactly the one line. No dependencies,
no network, no clock reads.

## Local verification

- `node main.ts` with `MAKEFUN_OUTPUT_DIR` set to a temp dir writes
  `entry.txt` byte-identical to the line above (66 bytes, 1–200 char gate
  passed).
- There is no local grade for this competition: the server grades every
  entry (RULES.txt, "Grade locally").

Current line: I bought a whiteboard to organise my life and now it just says 'do the thing' in increasingly angry handwriting.
