# Boost-X Daily 20261216 — make.fun Entry

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261216-2000.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261216-2000/arifegy/boost-x-daily-20261216-2000-makefun/rank.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261216-2000/arifegy/boost-x-daily-20261216-2000-makefun/reward.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)

Entry for the make.fun bounty **boost-x-daily-20261216-2000**:
https://make.fun/bounty/boost-x-daily-20261216-2000

Four original posts from the X account **@Arifegy2**, each quoting a
different @makefunai pool post and carrying the edition play code. The
post URLs live in `POSTS.json` and their exact texts in `POST_TEXTS.md`.
This is the skeleton commit: drafts are ready, posts are not published
yet, and the play code is still a placeholder.

## Validate

Run the local validator (Node with type stripping, no dependencies):

```sh
node main.ts
```

In skeleton state it checks the `{"posts":[]}` placeholder, the edition
floor, and that `POST_TEXTS.md` holds four drafts containing the play
code placeholder, `@makefunai`, and `make.fun`. Once the posts are
published it checks that `POSTS.json` holds exactly four distinct
`https://x.com/Arifegy2/status/<digits>` URLs with status IDs above the
floor, each named in `POST_TEXTS.md`. Exit code 0 means the entry is
well-formed.
