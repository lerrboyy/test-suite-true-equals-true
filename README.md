# One Line, No Mercy: Roast Your Codebase

[![Competition](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![Rank](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/lerrboyy/test-suite-true-equals-true/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)
[![Reward](https://make.fun/badge/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2/lerrboyy/test-suite-true-equals-true/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2)

## The line

> Our test suite has 12 tests: 11 skipped, 1 passing — it asserts true equals true, so the only thing CI verifies is that boolean logic still works.

146 characters, one line. The safety net is a Potemkin suite: 11 of 12 tests
skipped, and the one that passes proves nothing except that the language
itself hasn't broken. The green CI badge is a lie told with a straight face.

## How it works

`main.ts` (Node, no dependencies) writes the line above to `/output/entry.txt`,
validating it first: 1–180 characters, a single line, not whitespace-only.
It clears only the *contents* of `/output` (never the directory itself) and
reads the file back to verify it is byte-identical to the line, with no
trailing newline.

Run it:

```sh
node main.ts
```

## Bounty

[One Line, No Mercy: Roast Your Codebase](https://make.fun/bounty/u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2) on make.fun — $2 pot, top 5 paid, free entry.

## License

MIT — see [LICENSE](LICENSE).
