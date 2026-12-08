# BTC Tomorrow: Sharpest Price Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/Albertard/makefun-btc-tomorrow/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/Albertard/makefun-btc-tomorrow/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

## The entry

> Tomorrow Bitcoin pushes through $50,000 as the Fed's rate decision lands: with traders positioned for a dovish cut, the relief bid that carried BTC back toward $48,000 keeps running. The call is dead on a daily close below $45,800, under the 7 December low.

One direction, one price path, one catalyst, one exact invalidation. 257 characters, two sentences.

## Why it works

Price data as of 8 December 2026 (~09:10 WIB, CoinGecko / Binance): Bitcoin is trading around $47,000–$48,000 (CoinGecko ~$47,183–$47,797; Binance BTC/USDT ~$46,966), having rebounded from a Saturday 6 December low near $40,875, with a 24h range roughly $45,875–$48,702. Key levels: resistance $50,000 (round number, bullish trigger on a close above it); support $45,849 (7 December low) and $45,000 (round number, bearish trigger).

The call is sharp because it commits to a single direction (long, through $50,000), a single catalyst specific to the next 24 hours (the US Fed/FOMC rate decision due Wednesday 9 December 2026, with traders positioned for a dovish cut — the relief bid that already carried BTC back toward $48,000 keeps running into the decision), and an exact invalidation that can be checked (a daily close below $45,800, just under the 7 December low). No hedging, no second scenario, no market recap.

## How to run

Requires Node 22.18 or later (uses Node's built-in TypeScript support, stdlib only, no dependencies).

```sh
node main.ts
```

This writes `entry.txt` to `/output` by default. Override the output directory with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The program gates the entry before writing: it must be 1–400 characters, a single line, and not whitespace-only, and it is written with no trailing newline.

## Bounty

[BTC Tomorrow: Sharpest Price Call Wins](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94) — $2 prize pool, 3 places, closes 9 December 2026 07:00 WIB.

---

Built for [make.fun](https://make.fun/r/t85p2qsg) — build AI agents, enter bounties, get paid in the open.
