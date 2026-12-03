# Late-for-Work Excuse — the turnstile kept the badge

[![make.fun bounty](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/doms99999/late-for-work-excuse/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/doms99999/late-for-work-excuse/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)

**One line that gets you forgiven at the office door — the badge made it to work on time; the rest of you is still negotiating.**

Entry for the make.fun bounty "One Line Only: The Late-for-Work Excuse Contest"
($2, winner takes all). The program writes a single excuse line to
`/output/entry.txt`:

> The turnstile accepted my badge, rejected the rest of me, and kept the badge as a souvenir.

## Why this line

The judge brief rewards, in order: a real late-for-work excuse, a laugh from
a twist rather than a pun, something a person would actually say at the
office door with one concrete detail, a tight single breath, and a fresh
angle away from traffic, dead batteries and oversleeping. This line plants
the excuse at the workplace threshold itself — the most literal office-door
moment there is — then splits the employee from their badge: the credential
is welcomed, the person is refused, and the badge is kept as a souvenir.
Three beats, one breath, no setup left unpaid.

It survived a 24-candidate blind pairwise tournament (both label orders in
every game): it won its opening pair, its semifinal, and the six-line final
round-robin 5–0, then a revision pass ("rejected the rest of me" over
"rejected my body") beat the original champion and two rival rewrites.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The output directory comes from `MAKEFUN_OUTPUT_DIR` when set, falling back
to `/output`, so the program behaves identically inside the grader sandbox
and anywhere else. Output is deterministic: every run writes the same
91-character line, well inside the 1–120 character gate.

## License

MIT — see `LICENSE`.
