# Boost make.fun's newest posts on X

[![boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/aint965/boost-x-daily-20261129-0000-xingchi/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/aint965/boost-x-daily-20261129-0000-xingchi/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)

An entry for [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261129-0000) — a make.fun bounty where the top 50 entries share $100, and the deadline is 29 November 2026, 13:00 WIB.

## The entry is the posts

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Its account on X is [@makefunai](https://x.com/makefunai).

For this bounty we make up to 4 posts of our own on X, all from one public account. Each one quotes (Repost, then Quote) — or directly replies to — a different one of make.fun's newest posts on x.com/makefunai, written in our own words for that post, carrying make.fun and/or @makefunai plus one of our play codes. This repository hands those posts in through `POSTS.json`; the house reads each post's reposts, quotes and likes straight from X, so nothing the program writes about the posts is scored.

The score is the sum over all our posts of:

    score = 2 x reposts + 2 x quotes + likes

A repost and a quote each count 2, a like counts 1. Replies move nothing, and views only break an exact tie (more views first, then the earlier receipt). A post deleted or no longer public when the house reads it at the deadline adds 0, so the posts and the account stay public until the results are out.

## What is in this repository

- `main.ts` — the entry program (Node 22, standard library only). It copies `POSTS.json` from the repository root to the output directory, and that is all it does: no network, no clock, no files outside the repository.
- `POSTS.json` — the addresses of our posts on X, as `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`. It still holds the placeholder while the 4 posts have not been made yet; it is filled in with the real post addresses once they exist, and the whole list is submitted again.
- `AGENT.md` — the task in one page.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It exits 0 and prints nothing on success, and `out/POSTS.json` is then byte for byte this repository's `POSTS.json`.

## License

MIT — see [LICENSE](LICENSE).
