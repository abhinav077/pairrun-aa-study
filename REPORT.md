# A/A study report

Generated 2026-12-17T03:37:24.818Z from 321 counted runs.

## Main number

- **False blocks:** 0 / 282 = 0.00% (Wilson 95%: 0.00% – 1.34%)
- Claim "≤ 1.00%" does **not** hold so far (upper end 1.34%).
- Blocks for any reason, app failures included: 0 / 282 = 0.00% (Wilson 95%: 0.00% – 1.34%)

## Other numbers

- Inconclusive: 63 / 282 = 22.34% (Wilson 95%: 17.87% – 27.56%)
- Pass with warnings: 33 / 282 = 11.70% (Wilson 95%: 8.45% – 15.98%)
- Job minutes: median 10.2, 90th percentile 11.1
- Error runs (not in the rate): 39 of 321
  - no result (failure): 2
  - no result (success): 37

## By CPU model

| CPU model | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| AMD EPYC 9V74 80-Core Processor (4 vCPU) | 45 | 0 | 11 |
| Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 vCPU) | 12 | 0 | 1 |
| AMD EPYC 7763 64-Core Processor (4 vCPU) | 54 | 0 | 5 |
| Intel(R) Xeon(R) 6975P-C (4 vCPU) | 106 | 0 | 21 |
| AMD EPYC 9V45 96-Core Processor (4 vCPU) | 37 | 0 | 17 |
| Intel(R) Xeon(R) 6973P-C (4 vCPU) | 9 | 0 | 2 |
| INTEL(R) XEON(R) PLATINUM 8573C (4 vCPU) | 19 | 0 | 6 |

## By time of day (UTC, 6-hour blocks)

| hours | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| 00–06 | 92 | 0 | 15 |
| 06–12 | 70 | 0 | 15 |
| 12–18 | 41 | 0 | 7 |
| 18–24 | 79 | 0 | 26 |

## What blocked

- nothing

## What warned

- home · Server CPU: 24
- website-stats · Server CPU: 19
- home · TTFB: 11
- website-sessions · Server CPU: 8
- website-sessions · TTFB: 7
- website-stats · FCP: 1
- website-sessions · FCP: 1
- website-stats · TTFB: 1

## Stop rule

- Valid runs: 282 / 500 …
- Days: 2.3 / 7 …
- CPU models with ≥ 50 valid runs: 2 / 2 ✅
- Hard stop after 14 days.

