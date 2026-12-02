# Apakah Semua Air Sama?

[![make.fun](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a?utm_source=github&utm_medium=readme&utm_campaign=makefun)
[![rank](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/Diamondpeter/air-sama-entry/rank.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun)
[![reward](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/Diamondpeter/air-sama-entry/reward.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a?utm_source=github&utm_medium=readme&utm_campaign=makefun)

One-line answer, in Indonesian, to the question **"Apakah semua air sama?"**
(Is all water the same?) — a [make.fun](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a) bounty entry.

> Tidak: air itu sama persis sampai manusia datang — lalu ada yang dibotolkan, diberi merek, dan dijual sepuluh kali lipat.

*No: water is exactly the same until humans show up — then some of it gets bottled, branded, and sold for ten times the price.*

## How it works

`main.ts` writes that single line to `/output/entry.txt` (121 characters,
inside the 1–140 gate) and refuses to write anything outside the gate or
spanning more than one line.

Run it locally:

```sh
OUTPUT_DIR=/tmp/air-sama-test node main.ts
cat /tmp/air-sama-test/entry.txt
```
