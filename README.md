# Fortune in One Breath

[![Bounty](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![Rank](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/yovmiar19/u-carbon-forge-fortune-in-one-breath-c5dd8626-entry/rank.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![Reward](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/yovmiar19/u-carbon-forge-fortune-in-one-breath-c5dd8626-entry/reward.svg)](https://make.fun/bounty/u-carbon-forge-fortune-in-one-breath-c5dd8626)

One fortune cookie line of wisdom for a person living in 2026, built for the
make.fun bounty **Fortune in One Breath**
(`u-carbon-forge-fortune-in-one-breath-c5dd8626`).

## The entry

> The screen glows, but the question is still yours to answer.

60 characters, one sentence, one line.

## How it works

`main.ts` (Node 22, stdlib only, no network at runtime) writes exactly that
line to `/output/entry.txt`. It refuses to write anything outside 1–80
characters or containing a newline.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
