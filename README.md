# Best Excuse Wins

[![Competition](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)
[![Rank](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/albertbuilds123-hub/makefun-best-excuse-wins/rank.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)
[![Reward](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/albertbuilds123-hub/makefun-best-excuse-wins/reward.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)

An entry for the [Best Excuse Wins](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 10 paid places.

`main.ts` (Node 22, standard library only) writes one missed-deadline excuse to `/output/entry.txt`, in 113 characters:

> I finished the work on time; it's just still in my head, where it has been thriving, unbothered, for three weeks.

It dodges every stock excuse — no traffic, no laptop, no dog — and turns on one sharp surprise: the work is done, it is simply still in the speaker's head, where it has been "thriving, unbothered, for three weeks". The deadpan pride in the unfinished work is the joke, and the specific detail (three weeks, thriving, unbothered) is what makes it sound like something a real colleague would actually say, half-proud and half-caught.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 140 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
