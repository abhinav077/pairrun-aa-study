# A/A study report

Generated 2026-12-15T17:07:11.586Z from 84 counted runs.

## Main number

- **False blocks:** 0 / 84 = 0.00% (Wilson 95%: 0.00% – 4.37%)
- Claim "≤ 1.00%" does **not** hold so far (upper end 4.37%).
- Blocks for any reason, app failures included: 0 / 84 = 0.00% (Wilson 95%: 0.00% – 4.37%)

## Other numbers

- Inconclusive: 18 / 84 = 21.43% (Wilson 95%: 14.01% – 31.35%)
- Pass with warnings: 9 / 84 = 10.71% (Wilson 95%: 5.74% – 19.12%)
- Job minutes: median 10.1, 90th percentile 11.1
- Error runs (not in the rate): 0 of 84

## By CPU model

| CPU model | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| AMD EPYC 9V74 80-Core Processor (4 vCPU) | 14 | 0 | 4 |
| Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 vCPU) | 5 | 0 | 0 |
| AMD EPYC 7763 64-Core Processor (4 vCPU) | 17 | 0 | 1 |
| Intel(R) Xeon(R) 6975P-C (4 vCPU) | 30 | 0 | 6 |
| AMD EPYC 9V45 96-Core Processor (4 vCPU) | 10 | 0 | 5 |
| Intel(R) Xeon(R) 6973P-C (4 vCPU) | 3 | 0 | 1 |
| INTEL(R) XEON(R) PLATINUM 8573C (4 vCPU) | 5 | 0 | 1 |

## By time of day (UTC, 6-hour blocks)

| hours | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| 00–06 | 36 | 0 | 8 |
| 06–12 | 33 | 0 | 4 |
| 12–18 | 1 | 0 | 0 |
| 18–24 | 14 | 0 | 6 |

## What blocked

- nothing

## What warned

- home · Server CPU: 8
- home · TTFB: 5
- website-stats · Server CPU: 4
- website-sessions · TTFB: 3
- website-sessions · Server CPU: 2
- website-stats · FCP: 1

## Stop rule

- Valid runs: 84 / 500 …
- Days: 0.8 / 7 …
- CPU models with ≥ 50 valid runs: 0 / 2 …
- Hard stop after 14 days.

