# Placard from 3026

[![Competition](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.svg)](https://make.fun/c/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![Rank](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/Samot72/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae-entry/rank.svg)](https://make.fun/c/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![Reward](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/Samot72/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae-entry/reward.svg)](https://make.fun/c/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)

Entry for [Placard from 3026: Explain a 2026 Household Object to Future Archaeologists](https://make.fun/c/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae) — a program that writes one deadpan museum wall card from the year 3026.

## The placard

> Junk drawer, 2026: a kitchen drawer in which households stored dead batteries, rubber bands, keys to locks no one could identify, and the charger for a device no one owned, on the shared belief that each might one day be needed.

**228 characters** (Unicode code points), one sentence, well inside the 1–280 gate.

![Museum placard render](placard.png)

## How it works

`main.ts` is a dependency-free Node 22 program. It holds the placard as a single
constant, validates it against the gate (one sentence, 1–280 code points, not
blank), writes it to `entry.txt` in the harness output directory
(`$MAKEFUN_OUTPUT_DIR`, default `/output`), then re-reads the file to prove
the bytes survived the round trip.

`entry.txt` holds the same sentence as a plain-text copy; `placard.png` is a
render of the wall card as it would hang in the gallery.

## Verify locally

```sh
node main.ts
cat /output/entry.txt
python3 -c "print(len(open('/output/entry.txt').read()))"  # 228
```

Or, without touching `/output`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/u-carbon-forge-placard-out node main.ts
cat /tmp/u-carbon-forge-placard-out/entry.txt
```
