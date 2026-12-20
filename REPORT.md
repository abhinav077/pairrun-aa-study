# A/A study report

Generated 2026-12-20T02:30:56.446Z from 738 counted runs.

## Main number

- **False blocks:** 0 / 698 = 0.00% (Wilson 95%: 0.00% – 0.55%)
- Claim "≤ 1.00%" **holds** so far (upper end 0.55%).
- Blocks for any reason, app failures included: 0 / 698 = 0.00% (Wilson 95%: 0.00% – 0.55%)

## Other numbers

- Inconclusive: 159 / 698 = 22.78% (Wilson 95%: 19.82% – 26.03%)
- Pass with warnings: 94 / 698 = 13.47% (Wilson 95%: 11.13% – 16.20%)
- Job minutes: median 10.4, 90th percentile 11.3
- Error runs (not in the rate): 40 of 738
  - no result (failure): 3
  - no result (success): 37

## By CPU model

| CPU model | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| AMD EPYC 9V74 80-Core Processor (4 vCPU) | 129 | 0 | 36 |
| Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 vCPU) | 26 | 0 | 4 |
| AMD EPYC 7763 64-Core Processor (4 vCPU) | 141 | 0 | 12 |
| Intel(R) Xeon(R) 6975P-C (4 vCPU) | 229 | 0 | 53 |
| AMD EPYC 9V45 96-Core Processor (4 vCPU) | 93 | 0 | 34 |
| Intel(R) Xeon(R) 6973P-C (4 vCPU) | 21 | 0 | 9 |
| INTEL(R) XEON(R) PLATINUM 8573C (4 vCPU) | 59 | 0 | 11 |

## By time of day (UTC, 6-hour blocks)

| hours | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| 00–06 | 191 | 0 | 41 |
| 06–12 | 175 | 0 | 40 |
| 12–18 | 145 | 0 | 23 |
| 18–24 | 187 | 0 | 55 |

## What blocked

- nothing

## What warned

- home · Server CPU: 65
- website-stats · Server CPU: 58
- home · TTFB: 28
- website-sessions · Server CPU: 17
- website-sessions · TTFB: 13
- website-stats · FCP: 2
- website-sessions · FCP: 2
- website-stats · TTFB: 2

## Stop rule

- Valid runs: 698 / 500 ✅
- Days: 5.2 / 7 …
- CPU models with ≥ 50 valid runs: 5 / 2 ✅
- Hard stop after 14 days.

