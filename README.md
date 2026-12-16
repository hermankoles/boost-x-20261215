# Boost X — 2026-12-15 round

[![make.fun · boost-x-daily-20261215-2000](https://make.fun/badge/boost-x-daily-20261215-2000.svg)](https://make.fun/bounty/boost-x-daily-20261215-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261215-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261215-2000/hermankoles/boost-x-20261215/rank.svg)](https://make.fun/bounty/boost-x-daily-20261215-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261215-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261215-2000/hermankoles/boost-x-20261215/reward.svg)](https://make.fun/bounty/boost-x-daily-20261215-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261215-2000)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty
($100, closes Thu 17 Dec 2026 03:00 WIB):
https://make.fun/bounty/boost-x-daily-20261215-2000

Four posts of my own on X, all from the public account @noverina_dwi,
each a quote of a different one of make.fun's newest posts on
x.com/makefunai, each in its own words carrying make.fun / @makefunai
plus one play code. The same account liked each @makefunai post it
quoted. The posts' addresses are in `POSTS.json`.

- `makefun-ferry-teal-tapestry` — https://x.com/noverina_dwi/status/2133003140769481082
- `makefun-star-citrus-shrimp` — https://x.com/noverina_dwi/status/2133003387214201268
- `makefun-forge-feather-unicorn` — https://x.com/noverina_dwi/status/2133003643901383033
- `makefun-jade-ironwood-ladle` — https://x.com/noverina_dwi/status/2133003863716417613

`main.ts` (Node 22, standard library only) copies `POSTS.json` to the
output directory, verifies the copy byte for byte, and sanity-checks
the list. Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
