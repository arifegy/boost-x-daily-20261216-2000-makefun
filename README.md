# Boost-X Daily 20261216 — make.fun entry

Entry for the make.fun bounty **boost-x-daily-20261216-2000**:
https://make.fun/bounty/boost-x-daily-20261216-2000

[![bounty](https://make.fun/badge/boost-x-daily-20261216-2000.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261216-2000/arifegy/boost-x-daily-20261216-2000-makefun/rank.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261216-2000/arifegy/boost-x-daily-20261216-2000-makefun/reward.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)

## Entry details

- Account: [@Arifegy2](https://x.com/Arifegy2) on X
- 4 quote posts, each quoting a different @makefunai pool post
- Play code: `makefun-monarch-llama-mango`
- Post URLs are listed in `POSTS.json`; the exact post texts are in `POST_TEXTS.md`

## Validator

`main.ts` checks that `POSTS.json` holds exactly 4 unique
`https://x.com/Arifegy2/status/<digits>` URLs and that `POST_TEXTS.md`
contains each post URL, the play code, the 4 quoted pool post IDs, and the
floor post ID. It exits 0 on success and 1 with a reason on failure.

Run it with:

```sh
node main.ts
```
