# A/A study report

Generated 2026-12-19T02:51:34.526Z from 596 counted runs.

## Main number

- **False blocks:** 0 / 556 = 0.00% (Wilson 95%: 0.00% – 0.69%)
- Claim "≤ 1.00%" **holds** so far (upper end 0.69%).
- Blocks for any reason, app failures included: 0 / 556 = 0.00% (Wilson 95%: 0.00% – 0.69%)

## Other numbers

- Inconclusive: 127 / 556 = 22.84% (Wilson 95%: 19.55% – 26.51%)
- Pass with warnings: 70 / 556 = 12.59% (Wilson 95%: 10.09% – 15.61%)
- Job minutes: median 10.4, 90th percentile 11.3
- Error runs (not in the rate): 40 of 596
  - no result (failure): 3
  - no result (success): 37

## By CPU model

| CPU model | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| AMD EPYC 9V74 80-Core Processor (4 vCPU) | 97 | 0 | 27 |
| Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 vCPU) | 20 | 0 | 4 |
| AMD EPYC 7763 64-Core Processor (4 vCPU) | 113 | 0 | 10 |
| Intel(R) Xeon(R) 6975P-C (4 vCPU) | 188 | 0 | 40 |
| AMD EPYC 9V45 96-Core Processor (4 vCPU) | 80 | 0 | 31 |
| Intel(R) Xeon(R) 6973P-C (4 vCPU) | 18 | 0 | 6 |
| INTEL(R) XEON(R) PLATINUM 8573C (4 vCPU) | 40 | 0 | 9 |

## By time of day (UTC, 6-hour blocks)

| hours | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| 00–06 | 157 | 0 | 36 |
| 06–12 | 140 | 0 | 32 |
| 12–18 | 109 | 0 | 15 |
| 18–24 | 150 | 0 | 44 |

## What blocked

- nothing

## What warned

- home · Server CPU: 49
- website-stats · Server CPU: 43
- home · TTFB: 20
- website-sessions · TTFB: 11
- website-sessions · Server CPU: 10
- website-stats · FCP: 2
- website-sessions · FCP: 2
- website-stats · TTFB: 2

## Stop rule

- Valid runs: 556 / 500 ✅
- Days: 4.2 / 7 …
- CPU models with ≥ 50 valid runs: 4 / 2 ✅
- Hard stop after 14 days.

