# A/A study report

Generated 2026-12-23T03:45:55.426Z from 1163 counted runs.

## Main number

- **False blocks:** 1 / 1121 = 0.09% (Wilson 95%: 0.02% – 0.50%)
- Claim "≤ 1.00%" **holds** so far (upper end 0.50%).
- Blocks for any reason, app failures included: 1 / 1121 = 0.09% (Wilson 95%: 0.02% – 0.50%)

## Other numbers

- Inconclusive: 257 / 1121 = 22.93% (Wilson 95%: 20.56% – 25.48%)
- Pass with warnings: 163 / 1121 = 14.54% (Wilson 95%: 12.60% – 16.73%)
- Job minutes: median 10.5, 90th percentile 11.3
- Error runs (not in the rate): 42 of 1163
  - no result (failure): 4
  - no result (success): 38

## By CPU model

| CPU model | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| AMD EPYC 9V74 80-Core Processor (4 vCPU) | 218 | 0 | 61 |
| Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 vCPU) | 38 | 0 | 4 |
| AMD EPYC 7763 64-Core Processor (4 vCPU) | 220 | 1 | 25 |
| Intel(R) Xeon(R) 6975P-C (4 vCPU) | 350 | 0 | 76 |
| AMD EPYC 9V45 96-Core Processor (4 vCPU) | 152 | 0 | 57 |
| Intel(R) Xeon(R) 6973P-C (4 vCPU) | 41 | 0 | 16 |
| INTEL(R) XEON(R) PLATINUM 8573C (4 vCPU) | 102 | 0 | 18 |

## By time of day (UTC, 6-hour blocks)

| hours | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| 00–06 | 299 | 1 | 68 |
| 06–12 | 280 | 0 | 66 |
| 12–18 | 250 | 0 | 44 |
| 18–24 | 292 | 0 | 79 |

## What blocked

- website-stats · LCP: 1

## What warned

- home · Server CPU: 112
- website-stats · Server CPU: 96
- home · TTFB: 40
- website-sessions · Server CPU: 31
- website-sessions · TTFB: 18
- website-stats · FCP: 3
- website-sessions · FCP: 3
- website-stats · TTFB: 3

## Stop rule

- Valid runs: 1121 / 500 ✅
- Days: 8.3 / 7 ✅
- CPU models with ≥ 50 valid runs: 5 / 2 ✅
- Hard stop after 14 days.

