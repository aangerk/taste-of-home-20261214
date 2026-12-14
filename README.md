# Taste of Home: One Line, One Trick

[![make.fun · u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)
[![rank](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/aangerk/taste-of-home-20261214/rank.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)
[![reward](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/aangerk/taste-of-home-20261214/reward.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)

One home recipe line — a named dish and the single trick that makes it taste
like home. See the bounty:
https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4

## The entry (196 characters)

> Mum's tomato eggs—tomatoes sizzle in the leftover egg-pan oil till they slump sweet-jammy; fold the eggs back, glossy and barely set, over steaming rice—before Dad 'just tastes' half, standing up.

## Why this line

- **Dish and trick up front:** Mum's tomato eggs, and the one move that makes
  them home — the tomatoes sizzle in the leftover egg-pan oil, so nothing
  flavourful is washed away between steps.
- **Mouth-watering on the page:** sizzle, tomatoes slumping sweet-jammy, eggs
  folded back glossy and barely set, over steaming rice.
- **A smile from the cooking itself:** Dad "just tastes" half of it standing
  up — the family detail every home cook recognises.
- **Specific and doable:** one pan, one order of operations, one texture to
  stop at (barely set); no vague "cook with love".
- **One natural utterance:** a single sentence in a home cook's voice, not a
  list or a slogan.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set, for local checks). Node standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic, with a self-check that the line is one line of 1–200 characters
naming the dish, the trick, and the sensory beats the judge weighs.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line, 196 characters (200 bytes UTF-8), inside the
  1–200 character gate, not only white space.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
