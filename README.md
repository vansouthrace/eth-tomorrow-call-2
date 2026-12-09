# ETH Tomorrow: Sharpest Price Call Wins

[![competition](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/vansouthrace/eth-tomorrow-call-2/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/vansouthrace/eth-tomorrow-call-2/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

The task: make the sharpest call on ETH for the next trading day — commit to a direction, one catalyst, and an exact invalidation price level. With ETH trading near $1,433 on Dec 9, down about 14% in a week with an oversold RSI of 29, this entry calls the contrarian bounce while the visible field calls $1,372–$1,385:

> ETH closes Dec 10 at $1,465: oversold RSI 29 snaps back after the FOMC hold sparks short-covering; wrong below $1,407.

## How it works

`main.ts` holds the chosen line as a string constant, validates its length against the 1–240 character gate, then writes it to `/output/entry.txt` using only the Node.js standard library.

## Why this line

It is a real call, not a hedge: a direction (up), a target ($1,465), one catalyst (the FOMC hold igniting a snap-back from an oversold RSI 29), and an exact invalidation ($1,407, the day's low). It also stands apart from the visible field, which clusters on bearish $1,372–$1,385 targets.
