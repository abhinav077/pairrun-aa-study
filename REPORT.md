# A/A study report

Generated 2026-12-23T10:25:07.442Z from 1200 counted runs.

## Main number

- **False blocks:** 1 / 1158 = 0.09% (Wilson 95%: 0.02% – 0.49%)
- Claim "≤ 1.00%" **holds** so far (upper end 0.49%).
- Blocks for any reason, app failures included: 1 / 1158 = 0.09% (Wilson 95%: 0.02% – 0.49%)

## Other numbers

- Inconclusive: 267 / 1158 = 23.06% (Wilson 95%: 20.72% – 25.57%)
- Pass with warnings: 166 / 1158 = 14.34% (Wilson 95%: 12.43% – 16.47%)
- Job minutes: median 10.5, 90th percentile 11.3
- Error runs (not in the rate): 42 of 1200
  - no result (failure): 4
  - no result (success): 38

## By CPU model

| CPU model | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| AMD EPYC 9V74 80-Core Processor (4 vCPU) | 229 | 0 | 67 |
| Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 vCPU) | 40 | 0 | 5 |
| AMD EPYC 7763 64-Core Processor (4 vCPU) | 228 | 1 | 25 |
| Intel(R) Xeon(R) 6975P-C (4 vCPU) | 360 | 0 | 79 |
| AMD EPYC 9V45 96-Core Processor (4 vCPU) | 155 | 0 | 57 |
| Intel(R) Xeon(R) 6973P-C (4 vCPU) | 41 | 0 | 16 |
| INTEL(R) XEON(R) PLATINUM 8573C (4 vCPU) | 105 | 0 | 18 |

## By time of day (UTC, 6-hour blocks)

| hours | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| 00–06 | 313 | 1 | 73 |
| 06–12 | 303 | 0 | 71 |
| 12–18 | 250 | 0 | 44 |
| 18–24 | 292 | 0 | 79 |

## What blocked

- website-stats · LCP: 1

## What warned

- home · Server CPU: 113
- website-stats · Server CPU: 101
- home · TTFB: 42
- website-sessions · Server CPU: 32
- website-sessions · TTFB: 18
- website-stats · FCP: 3
- website-sessions · FCP: 3
- website-stats · TTFB: 3

## Stop rule

- Valid runs: 1158 / 500 ✅
- Days: 8.5 / 7 ✅
- CPU models with ≥ 50 valid runs: 5 / 2 ✅
- Hard stop after 14 days.

