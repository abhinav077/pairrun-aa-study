# A/A study report

Generated 2026-12-21T02:48:01.706Z from 877 counted runs.

## Main number

- **False blocks:** 0 / 835 = 0.00% (Wilson 95%: 0.00% – 0.46%)
- Claim "≤ 1.00%" **holds** so far (upper end 0.46%).
- Blocks for any reason, app failures included: 0 / 835 = 0.00% (Wilson 95%: 0.00% – 0.46%)

## Other numbers

- Inconclusive: 192 / 835 = 22.99% (Wilson 95%: 20.27% – 25.97%)
- Pass with warnings: 117 / 835 = 14.01% (Wilson 95%: 11.82% – 16.53%)
- Job minutes: median 10.5, 90th percentile 11.3
- Error runs (not in the rate): 42 of 877
  - no result (failure): 4
  - no result (success): 38

## By CPU model

| CPU model | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| AMD EPYC 9V74 80-Core Processor (4 vCPU) | 169 | 0 | 46 |
| Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz (4 vCPU) | 27 | 0 | 4 |
| AMD EPYC 7763 64-Core Processor (4 vCPU) | 170 | 0 | 17 |
| Intel(R) Xeon(R) 6975P-C (4 vCPU) | 259 | 0 | 59 |
| AMD EPYC 9V45 96-Core Processor (4 vCPU) | 105 | 0 | 37 |
| Intel(R) Xeon(R) 6973P-C (4 vCPU) | 32 | 0 | 15 |
| INTEL(R) XEON(R) PLATINUM 8573C (4 vCPU) | 73 | 0 | 14 |

## By time of day (UTC, 6-hour blocks)

| hours | valid | false blocks | inconclusive |
| --- | --- | --- | --- |
| 00–06 | 224 | 0 | 48 |
| 06–12 | 210 | 0 | 50 |
| 12–18 | 181 | 0 | 29 |
| 18–24 | 220 | 0 | 65 |

## What blocked

- nothing

## What warned

- home · Server CPU: 79
- website-stats · Server CPU: 72
- home · TTFB: 30
- website-sessions · Server CPU: 23
- website-sessions · TTFB: 13
- website-stats · FCP: 3
- website-sessions · FCP: 3
- website-stats · TTFB: 3

## Stop rule

- Valid runs: 835 / 500 ✅
- Days: 6.2 / 7 …
- CPU models with ≥ 50 valid runs: 5 / 2 ✅
- Hard stop after 14 days.

