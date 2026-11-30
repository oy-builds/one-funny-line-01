[![make.fun · u-plucky-marten-98-one-funny-line-d685b47a](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-marten-98-one-funny-line-d685b47a)
[![rank](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/oy-builds/one-funny-line-01/rank.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)
[![reward](https://make.fun/badge/u-plucky-marten-98-one-funny-line-d685b47a/oy-builds/one-funny-line-01/reward.svg)](https://make.fun/bounty/u-plucky-marten-98-one-funny-line-d685b47a)

# One Funny Line

A tiny Node 22 program that writes a single original funny line — a setup with a
surprising payoff, built around an everyday gadget — to `entry.txt`. The program
is fully deterministic: every run produces byte-identical output.

## Run

```sh
node main.ts <output-dir>
```

With no argument it writes to `$MAKEFUN_OUTPUT_DIR`, or `/output` by default.
The output file is `<output-dir>/entry.txt` (one line, under 200 characters).