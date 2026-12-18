# A/A study report

Generated 2026-12-18T02:51:05.423Z from 458 counted runs.

## Main number

- **False blocks:** 0 / 418 = 0.00% (Wilson 95%: 0.00% – 0.91%)
- Claim "≤ 1.00%" **holds** so far (upper end 0.91%).
- Blocks for any reason, app failures included: 0 / 418 = 0.00% (Wilson 95%: 0.00% – 0.91%)

## Other numbers

- Inconclusive: 103 / 418 = 24.64% (Wilson 95%: 20.75% – 28.99%)
- Pass with warnings: 54 / 418 = 12.92% (Wilson 95%: 10.04% – 16.47%)
- Job minutes: median 10.3, 90th percentile 11.3
- Error runs (not in the rate): 40 of 458
  - no result (failure): 3
  - no result (success): 37

## By CPU model

| CPU model | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| AMD EPYC 9V74 80-Core Processor (4 vCPU) | 78 | 0 | 24 |
| Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 vCPU) | 16 | 0 | 3 |
| AMD EPYC 7763 64-Core Processor (4 vCPU) | 79 | 0 | 6 |
| Intel(R) Xeon(R) 6975P-C (4 vCPU) | 146 | 0 | 34 |
| AMD EPYC 9V45 96-Core Processor (4 vCPU) | 58 | 0 | 26 |
| Intel(R) Xeon(R) 6973P-C (4 vCPU) | 14 | 0 | 3 |
| INTEL(R) XEON(R) PLATINUM 8573C (4 vCPU) | 27 | 0 | 7 |

## By time of day (UTC, 6-hour blocks)

| hours | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| 00–06 | 123 | 0 | 29 |
| 06–12 | 105 | 0 | 26 |
| 12–18 | 76 | 0 | 11 |
| 18–24 | 114 | 0 | 37 |

## What blocked

- nothing

## What warned

- home · Server CPU: 37
- website-stats · Server CPU: 36
- home · TTFB: 16
- website-sessions · Server CPU: 10
- website-sessions · TTFB: 9
- website-stats · FCP: 2
- website-sessions · FCP: 1
- website-stats · TTFB: 1

## Stop rule

- Valid runs: 418 / 500 …
- Days: 3.2 / 7 …
- CPU models with ≥ 50 valid runs: 4 / 2 ✅
- Hard stop after 14 days.

