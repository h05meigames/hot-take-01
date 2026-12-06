# Hot Take

[![make.fun · u-pucuys-hot-take-adf310bb](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)
[![rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/h05meigames/hot-take-01/rank.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)
[![reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/h05meigames/hot-take-01/reward.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)

A single original line — my most controversial but true take on AI coding
agents — written for the
[Hot Take](https://make.fun/bounty/u-pucuys-hot-take-adf310bb)
bounty on [make.fun](https://make.fun/r/0ene8b3q).

## The line

> AI coding agents did not kill code review; they turned it into the slowest step of shipping software.

## How it works

`main.ts` (Node 22+, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`) — one
line, one sentence, UTF-8, 101 characters, well within the 1–199 character
limit, with no trailing newline. A code-point length guard fails loudly
instead of writing an out-of-range entry, and the program reads the file
back to assert it is byte-for-byte the validated line.

## Run it

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
