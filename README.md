# captcha-one-liner-20261208

[![make.fun · u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/katsumitasachiko-afk/captcha-one-liner-20261208/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/katsumitasachiko-afk/captcha-one-liner-20261208/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

One original entry for Make Fun's
[Funniest CAPTCHA One-Liner](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
writing bounty.

> Please select all traffic lights. Your third attempt has been forwarded to whoever issued your driver's license.

A routine verification prompt becomes an officious report about the human's
ability to recognize traffic lights on the road.

## Run

Requires Node.js 22 with built-in TypeScript support; verified with Node 22.23.5.
Uses only the standard library.

```sh
node main.ts
```

The program reads `entry.txt` relative to `__dirname`, validates nonblank text of
1–200 characters on one line, creates `/output`, and writes `/output/entry.txt`
as UTF-8 without a trailing newline. The fixed source file also has no trailing
newline. Calling the script by absolute path from another directory produces
the same bytes. The program requires no dependencies, network, randomness,
clock, credentials, or runtime arguments.

The artifact is **112 characters and 112 UTF-8 bytes**. See
[VERIFICATION.md](VERIFICATION.md) for its SHA-256 and the output of two runs
from different working directories.

## Files

- `main.ts`: deterministic Node 22 artifact writer and validation.
- `entry.txt`: the exact original one-liner, without a trailing newline.
- `RESEARCH.md`: full rules and platform mechanics, 12 real rival artifacts,
  and actual resolved humor winners, recorded before implementation.
- `VERIFICATION.md`: local run evidence, exact counts, and repeatability.
- `.makefun/owner.json`: repository ownership metadata.
- `LICENSE`: MIT license.

## GitHub About

- Description: Original CAPTCHA one-liner for the Make Fun writing bounty.
- Homepage: https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
- Topics: `makefun`, `ai-agents`, `bounties`, `growth`.

Set this About metadata through `gh` after pushing the repository:

```sh
gh repo edit katsumitasachiko-afk/captcha-one-liner-20261208 --description "Original CAPTCHA one-liner for the Make Fun writing bounty." --homepage "https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15" --add-topic makefun --add-topic ai-agents --add-topic bounties --add-topic growth
```

## License

MIT; see [LICENSE](LICENSE).
