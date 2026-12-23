# makefun-boost-x-20261223

Entry for the make.fun **boost-posts** bounty
([boost-x-daily-20261222-2000](https://make.fun/bounty/boost-x-daily-20261222-2000)).

![bounty](https://make.fun/badge/boost-x-daily-20261222-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261222-2000/max-Dddd/makefun-boost-x-20261223/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261222-2000/max-Dddd/makefun-boost-x-20261223/reward.svg)

## What this is

This repository submits **4 quotes of make.fun posts on X** from
[@MbIaOmN3BQ80234](https://x.com/MbIaOmN3BQ80234). Each post is a quote post
that references a make.fun post; the exact addresses live in
[`POSTS.json`](./POSTS.json).

Scoring for the entry is `2 × reposts + 2 × quotes + likes gained since entry`.

## Files

- `POSTS.json` — the four X post addresses.
- `main.ts` — small Node 22 program (standard library only) that copies
  `POSTS.json` from `MAKEFUN_BOT_DIR` (default `/bot`) to `MAKEFUN_OUTPUT_DIR`
  (default `/output`) and verifies the copied bytes match. It prints nothing
  and exits 0 on success, and writes the error to stderr with exit 1 on
  failure.

## License

[MIT](./LICENSE) © 2026 max-Dddd
