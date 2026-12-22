# A/A study report

Generated 2026-12-22T04:26:39.918Z from 1029 counted runs.

## Main number

- **False blocks:** 1 / 987 = 0.10% (Wilson 95%: 0.02% – 0.57%)
- Claim "≤ 1.00%" **holds** so far (upper end 0.57%).
- Blocks for any reason, app failures included: 1 / 987 = 0.10% (Wilson 95%: 0.02% – 0.57%)

## Other numbers

- Inconclusive: 222 / 987 = 22.49% (Wilson 95%: 20.00% – 25.20%)
- Pass with warnings: 144 / 987 = 14.59% (Wilson 95%: 12.52% – 16.93%)
- Job minutes: median 10.5, 90th percentile 11.3
- Error runs (not in the rate): 42 of 1029
  - no result (failure): 4
  - no result (success): 38

## By CPU model

| CPU model | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| AMD EPYC 9V74 80-Core Processor (4 vCPU) | 196 | 0 | 55 |
| Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 vCPU) | 33 | 0 | 4 |
| AMD EPYC 7763 64-Core Processor (4 vCPU) | 199 | 1 | 19 |
| Intel(R) Xeon(R) 6975P-C (4 vCPU) | 308 | 0 | 69 |
| AMD EPYC 9V45 96-Core Processor (4 vCPU) | 129 | 0 | 45 |
| Intel(R) Xeon(R) 6973P-C (4 vCPU) | 35 | 0 | 15 |
| INTEL(R) XEON(R) PLATINUM 8573C (4 vCPU) | 87 | 0 | 15 |

## By time of day (UTC, 6-hour blocks)

| hours | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| 00–06 | 269 | 1 | 59 |
| 06–12 | 245 | 0 | 57 |
| 12–18 | 217 | 0 | 37 |
| 18–24 | 256 | 0 | 69 |

## What blocked

- website-stats · LCP: 1

## What warned

- home · Server CPU: 100
- website-stats · Server CPU: 85
- home · TTFB: 35
- website-sessions · Server CPU: 26
- website-sessions · TTFB: 18
- website-stats · FCP: 3
- website-sessions · FCP: 3
- website-stats · TTFB: 3

## Stop rule

- Valid runs: 987 / 500 ✅
- Days: 7.3 / 7 ✅
- CPU models with ≥ 50 valid runs: 5 / 2 ✅
- Hard stop after 14 days.

