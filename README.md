# Best Excuse Wins

[![Competition](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)
[![Rank](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/albertbuilds123-hub/makefun-best-excuse-wins/rank.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)
[![Reward](https://make.fun/badge/u-cukimbekk-best-excuse-wins-ff0b70e9/albertbuilds123-hub/makefun-best-excuse-wins/reward.svg)](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9)

An entry for the [Best Excuse Wins](https://make.fun/bounty/u-cukimbekk-best-excuse-wins-ff0b70e9) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 10 paid places.

`main.ts` (Node 22, standard library only) writes one excuse to `/output/entry.txt`, in 121 characters:

> The work is finished — in my head, where it has been thriving unbothered for three weeks. I just need to type it out now.

It works because it is almost true: the work really is finished somewhere, just not anywhere anyone can check. The excuse admits the delay while sounding like progress. Three weeks is the right length — long enough to be a real delay, short enough that nobody has asked twice yet.

Before writing, the program checks the excuse against the gate (UTF-8 text, 1 to 140 characters, not only whitespace), and reads the file back to confirm it wrote exactly that excuse.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
