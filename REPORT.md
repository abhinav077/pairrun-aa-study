# A/A study report

Generated 2026-12-16T10:23:49.383Z from 185 counted runs.

## Main number

- **False blocks:** 0 / 184 = 0.00% (Wilson 95%: 0.00% – 2.05%)
- Claim "≤ 1.00%" does **not** hold so far (upper end 2.05%).
- Blocks for any reason, app failures included: 0 / 184 = 0.00% (Wilson 95%: 0.00% – 2.05%)

## Other numbers

- Inconclusive: 39 / 184 = 21.20% (Wilson 95%: 15.91% – 27.66%)
- Pass with warnings: 22 / 184 = 11.96% (Wilson 95%: 8.03% – 17.44%)
- Job minutes: median 10.1, 90th percentile 11.0
- Error runs (not in the rate): 1 of 185
  - no result (failure): 1

## By CPU model

| CPU model | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| AMD EPYC 9V74 80-Core Processor (4 vCPU) | 26 | 0 | 7 |
| Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 vCPU) | 9 | 0 | 0 |
| AMD EPYC 7763 64-Core Processor (4 vCPU) | 36 | 0 | 3 |
| Intel(R) Xeon(R) 6975P-C (4 vCPU) | 74 | 0 | 14 |
| AMD EPYC 9V45 96-Core Processor (4 vCPU) | 20 | 0 | 9 |
| Intel(R) Xeon(R) 6973P-C (4 vCPU) | 7 | 0 | 2 |
| INTEL(R) XEON(R) PLATINUM 8573C (4 vCPU) | 12 | 0 | 4 |

## By time of day (UTC, 6-hour blocks)

| hours | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| 00–06 | 69 | 0 | 11 |
| 06–12 | 59 | 0 | 11 |
| 12–18 | 7 | 0 | 0 |
| 18–24 | 49 | 0 | 17 |

## What blocked

- nothing

## What warned

- home · Server CPU: 17
- home · TTFB: 10
- website-stats · Server CPU: 9
- website-sessions · Server CPU: 6
- website-sessions · TTFB: 6
- website-stats · FCP: 1
- website-sessions · FCP: 1
- website-stats · TTFB: 1

## Stop rule

- Valid runs: 184 / 500 …
- Days: 1.5 / 7 …
- CPU models with ≥ 50 valid runs: 1 / 2 …
- Hard stop after 14 days.

