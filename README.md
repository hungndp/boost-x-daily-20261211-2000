# boost-x-daily-20261211-2000

[![make.fun · boost-x-daily-20261211-2000](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261211-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261211-2000/hungndp/boost-x-daily-20261211-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261211-2000/hungndp/boost-x-daily-20261211-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)

An entry in make.fun's daily boost bounty, where entrants quote or reply to
make.fun's newest posts on X and places go by the engagement those posts earn.

## The posts

Two quote posts by [@justalilgabby](https://x.com/justalilgabby), each quoting
a different [@makefunai](https://x.com/makefunai) pool post:

- https://x.com/justalilgabby/status/2131654464444710921 — quoting the
  @makefunai pool post `2131489503575740727`
- https://x.com/justalilgabby/status/2131765519061860740 — quoting the
  @makefunai pool post `2130578511681470745`

The pool for this bounty starts at the floor post `2130517402744131860`
(https://x.com/makefunai/status/2130517402744131860); both quoted posts sit at
or after that floor. Each quote carries make.fun / @makefunai and the play
code `makefun-soda-rabbit-archer` in its own words, and the same account liked
each @makefunai post it answers.

## Scoring

Each entered post scores 2 points per repost and 2 points per quote, plus
1 point per like, summed across the entry's posts. The top 50 entries share
the $100 prize pool.

## How it runs

`main.ts` is a small Node 22 program using only the standard library. It reads
`POSTS.json` from `$MAKEFUN_BOT_DIR` (default `/bot`), validates that it is a
JSON object whose `posts` list holds 1–4 https x.com/twitter.com status URLs
with no duplicate status ids, then copies the file byte-for-byte to
`$MAKEFUN_OUTPUT_DIR/POSTS.json` (default `/output`, created recursively) and
reads the copy back to verify it matches. Success is silent with exit code 0;
any invalid input exits nonzero with a message on stderr.

Run it locally the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`POSTS.json` at the repository root names the two entered posts above.
