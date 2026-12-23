# A/A study rules (pre-registration)

These rules were written and committed **before the first counted run** and are frozen with the tag `study-v1`. They don't change after that. Any change is a **deviation**: it is added to the list at the bottom with its date, what changed and why, and runs before and after it are reported apart.

## 1. Question

How often does [pairrun](https://github.com/abhinav077/pairrun) **block a pull request that changed nothing**? (Claim: false blocks ≤ 1%.) Also: how often is it inconclusive (claim: ≤ 10%), and how long does a verdict take?

"A/A" means both sides of the comparison are the same commit. Nothing changed, so every block is a false alarm.

## 2. What is tested (fixed for the whole study)

| Thing | Fixed value |
| --- | --- |
| App | umami 3.5.1, copied from [`pairrun-init-demo`](https://github.com/abhinav077/pairrun-init-demo/tree/umami-add-pairrun) commit `99f18d2`, plus this study's files. The commit tested is the tag `study-v1` |
| pairrun | The Action at commit `0103a802` (tag `v1.1.0`) with `pairrun-version: 1.1.0`, installed from npm. Not `@v1`, which moves |
| Mode | Base and PR are both `study-v1`. Full run, default pairs and checkpoints, memory check on |
| Flows | 3: `home` (the front page, which shows the websites list), `website-stats` (the websites list, then the Demo SaaS stats page), `website-sessions` (the Demo SaaS sessions table). All start logged in (`perf/login.setup.ts`). (umami 3.5's `/dashboard` is empty until someone designs it, so it isn't one of them) |
| Settings | pairrun's defaults. **No `noise:` block**: this tests the Δ people get out of the box |
| Seed | umami's own seed script, run with a fixed random sequence and a fixed clock (`perf/fixed-seed.mjs`), so both sides hold the same data. pairrun's guide asks for a fixed seed (guide/errors.md, PR052). The app itself is unchanged |
| Machine | GitHub's free public runner, `ubuntu-24.04`. The CPU model of each run is recorded, not chosen |
| Schedule | `.github/workflows/aa.yml`, every 20 minutes, all day (~72 a day). GitHub may delay or skip some scheduled runs; that only changes how long the study takes |

## 3. What counts

- **Counted run:** a run of `aa.yml` started by the schedule at or after `firstCounted` in `study/study.json`. Runs started by hand (trials) are never counted.
- **Valid run:** pairrun finished and gave an outcome, `pass`, `inconclusive` or `regression`, and both sides of the app built, started and seeded.
- **False block:** a valid run whose outcome is `regression`: at least one blocking check (LCP, CLS, INP, new uncaught exceptions, N+1 queries, a flow that fails only in the PR) flagged.
- **Error run:** everything else: no result (pairrun error, GitHub outage, cancelled, timed out), or the app failed to build, start or seed on a side. Counted and reported **apart**, never in the main rate. pairrun reports an app failure as a block, so a second number, "blocks for any reason", includes them.
- If error runs pass 10% of a day's runs, the study is paused and the cause investigated; any fix is a deviation.
- No run is left out after the fact for any other reason.

## 4. Numbers reported

1. **Main:** false blocks ÷ valid runs, with a **Wilson 95% interval**. The "≤ 1%" claim is made **only if the interval's upper end is ≤ 1%** (with 500 runs: 0 false blocks gives ~0.76%, 1 gives ~1.12%). Otherwise the number is reported as it is.
2. Blocks for any reason (app failures included), same interval.
3. Inconclusive ÷ valid runs, Wilson 95% (claim: ≤ 10%).
4. Runs that passed with warnings: count and share, and what warned.
5. Time to verdict: median and 90th percentile of job minutes.
6. Items 1, 3 split by CPU model and by time of day; what blocked, by flow and check.
7. Error runs by cause.

`study/analyze.mjs` computes every one of these from the raw data.

## 5. When it stops

All three must hold: **≥ 500 valid runs**, **≥ 7 days** since the first counted run, and **≥ 2 CPU models** with ≥ 50 valid runs each. Then the schedule is turned off.
If after **14 days** there is still only one CPU model, the study stops anyway and the report says so plainly: GitHub chooses the machines.

## 6. Data

- Each run uploads pairrun's artifacts as usual (kept 30 days).
- `collect.yml` runs daily: it saves each run's `result.json` (gzipped) and a summary line to the `data` branch, so nothing expires, and writes `data/REPORT.md`.
- Daily reports don't change any rule.

## 7. Laptop runs (separate, no claim)

The same commit, flows and pairrun version, run ~100 times on one laptop with the CLI (`study/laptop.sh`). Reported apart with the same numbers. The laptop isn't a quiet machine (turbo boost on), so no claim rests on it. Its data goes in `laptop/` on the `data` branch.

## 8. Extra analysis (exploratory)

After the stop: the first 20 counted runs give a calibrated `noise:` block; the rest are re-analysed with it to see how the rate changes. Labelled exploratory; not part of the claim.

## Trial runs (before the freeze, not counted)

Two runs started by hand on 14 Dec 2026 (GitHub run ids 49377878490 and 49377892589), to check the setup: both `pass`, no warnings, 10–11 job minutes, one on AMD EPYC 9V74 and one on Intel Xeon 6975P-C. They are on the `data` branch with `event: workflow_dispatch` and are not counted.

## Deviations

1. **14 Dec 2026, ~20:55 UTC, before any counted run:** the schedule starts a run every **10 minutes** instead of every 20 (`aa.yml`). Why: the trial runs took 10–11 minutes, so a 20-minute gap left half the time unused; two runs at once go to two separate GitHub machines and can't affect each other. Nothing else changed: same tested commit (`study-v1`), flows, settings, counting rules and stop rule. Because the stop rule also needs 7 days, the study will end with roughly 1,000 runs instead of ~500, which only narrows the interval. No counted run existed yet (GitHub hadn't started the first scheduled run), so no data is split.
2. **14 Dec 2026, ~21:35 UTC, before any counted run:** GitHub's schedule had started **no run at all** in the 75 minutes after it was turned on, so runs are also started by a **chain**: a run started with `chain: true` (named "aa chain") starts the next one when it ends, whatever its result. The schedule stays on as well; a run started by either is counted (section 3's "counted run" now means: started by the schedule or by the chain, at or after `firstCounted`). Runs started by hand without `chain` (trials) are still never counted. Nothing about what is measured changed: same tested commit, flows, settings, counting and stop rule. Chain runs don't overlap each other, so with ~11-minute runs the chain gives ~120 runs a day; together with the schedule, if it starts working, more.
3. **15 Dec 2026, ~17:16 UTC:** the chain's step that starts the next run now **retries** (6 tries over about 8 minutes). Why: at 11:40 UTC one GitHub server error (HTTP 500 on the "start a workflow" call) stopped the chain. Apart from one run GitHub's schedule started at 15:09, no counted run happened until the chain was restarted by hand at 17:03, so about 30 runs were lost. A server error can still have started the run, so before each retry the step checks whether a newer chain run exists and stops if it does: there is never more than one chain. Nothing about what is measured changed: same tested commit, flows, settings, counting and stop rule. Only *when* runs start changed, never *how* they run, so runs before and after this change are one set. They are still listed apart in the report, as section 3 asks. The gap is shown in the final report as hours with no runs.
4. **23 Dec 2026: the study stopped about two days late.** The stop rule (section 5) was met on 21 Dec 2026, 7 days after the first counted run, but the workflow was only turned off on 23 Dec. The extra runs are counted, since no run is left out afterwards. At 7 days: 1 false block in 947 valid runs (0.11%, Wilson 95%: 0.02% – 0.60%), 22.7% inconclusive. At the end: 1 in 1,158 (0.09%, 0.02% – 0.49%), 23.1% inconclusive. The conclusions are the same: the claim on false blocks (≤ 1%) holds, the one on inconclusive runs (≤ 10%) doesn't.
5. **16 Dec 2026: the study wasn't paused when it should have been** (section 3: more than 10% error runs in a day). 40 of that day's 176 runs gave no result, and this was only noticed on 23 Dec. The cause was outside the measurement: 38 runs couldn't get the Postgres image because Docker Hub refused the machine ("toomanyrequests"), and 2 couldn't install the browser because Microsoft's package server answered 403. The runs after it worked again without a fix. All of them are counted as error runs, apart from the main rate.
