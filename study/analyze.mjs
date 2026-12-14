// Every number in the A/A report, from runs.jsonl (RULES.md section 4).
// Usage: node study/analyze.mjs <data-folder> [--all]
//   --all  count every run in the file (laptop runs, trials), not only counted GitHub runs
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { wilson } from './wilson.mjs';

const dataDir = process.argv[2];
const all = process.argv.includes('--all');
const study = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'study.json'), 'utf8'));
const lines = readFileSync(join(dataDir, 'runs.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));

// Counted: started by the schedule, or by the chain (deviation 2), at or after firstCounted.
const counted = all
  ? lines
  : lines.filter(
      (r) => (r.event === 'schedule' || r.runName === 'aa chain') && r.createdAt >= study.firstCounted,
    );
const isValid = (r) => r.hasResult && !r.appFailure && ['pass', 'inconclusive', 'regression'].includes(r.outcome);
const valid = counted.filter(isValid);
const errors = counted.filter((r) => !isValid(r));

const pct = (x) => `${(x * 100).toFixed(2)}%`;
const rate = (k, n) => {
  const [lo, hi] = wilson(k, n);
  return `${k} / ${n} = ${n ? pct(k / n) : '–'} (Wilson 95%: ${pct(lo)} – ${pct(hi)})`;
};
const quantile = (xs, q) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  const i = (s.length - 1) * q;
  return s[Math.floor(i)] + (s[Math.ceil(i)] - s[Math.floor(i)]) * (i - Math.floor(i));
};
const groupBy = (xs, key) => xs.reduce((m, x) => m.set(key(x), [...(m.get(key(x)) ?? []), x]), new Map());

const blocks = valid.filter((r) => r.outcome === 'regression');
const inconclusive = valid.filter((r) => r.outcome === 'inconclusive');
const warned = valid.filter((r) => r.outcome === 'pass' && r.warnings?.length);
const out = [];
out.push(`# A/A study report`, '', `Generated ${new Date().toISOString()} from ${counted.length} ${all ? '' : 'counted '}runs.`, '');
out.push(`## Main number`, '', `- **False blocks:** ${rate(blocks.length, valid.length)}`);
const [, hi] = wilson(blocks.length, valid.length);
out.push(`- Claim "≤ ${pct(study.claimUpperBound)}" ${hi <= study.claimUpperBound ? '**holds**' : 'does **not** hold'} so far (upper end ${pct(hi)}).`);
out.push(`- Blocks for any reason, app failures included: ${rate(blocks.length + counted.filter((r) => r.appFailure).length, valid.length + counted.filter((r) => r.appFailure).length)}`, '');
out.push(`## Other numbers`, '');
out.push(`- Inconclusive: ${rate(inconclusive.length, valid.length)}`);
out.push(`- Pass with warnings: ${rate(warned.length, valid.length)}`);
const mins = valid.map((r) => r.jobMinutes).filter((x) => x != null);
out.push(`- Job minutes: median ${quantile(mins, 0.5)?.toFixed(1) ?? '–'}, 90th percentile ${quantile(mins, 0.9)?.toFixed(1) ?? '–'}`);
out.push(`- Error runs (not in the rate): ${errors.length} of ${counted.length}`);
for (const [why, rs] of groupBy(errors, (r) => (r.appFailure ? `app failed: ${r.appFailure}` : r.hasResult ? `outcome ${r.outcome}` : `no result (${r.conclusion})`)))
  out.push(`  - ${why}: ${rs.length}`);
out.push('');

out.push(`## By CPU model`, '', '| CPU model | valid | false blocks | inconclusive |', '| --- | --- | --- | --- |');
for (const [cpu, rs] of groupBy(valid, (r) => `${r.cpuModel} (${r.vcpus} vCPU)`))
  out.push(`| ${cpu} | ${rs.length} | ${rs.filter((r) => r.outcome === 'regression').length} | ${rs.filter((r) => r.outcome === 'inconclusive').length} |`);
out.push('');
out.push(`## By time of day (UTC, 6-hour blocks)`, '', '| hours | valid | false blocks | inconclusive |', '| --- | --- | --- | --- |');
for (const [h, rs] of [...groupBy(valid, (r) => Math.floor(new Date(r.createdAt).getUTCHours() / 6) * 6)].sort((a, b) => a[0] - b[0]))
  out.push(`| ${String(h).padStart(2, '0')}–${String(h + 6).padStart(2, '0')} | ${rs.length} | ${rs.filter((r) => r.outcome === 'regression').length} | ${rs.filter((r) => r.outcome === 'inconclusive').length} |`);
out.push('');
const what = (key) => {
  const m = new Map();
  for (const r of valid) for (const x of r[key] ?? []) m.set(x, (m.get(x) ?? 0) + 1);
  return [...m].sort((a, b) => b[1] - a[1]);
};
out.push(`## What blocked`, '');
for (const [x, n] of what('blocking')) out.push(`- ${x}: ${n}`);
if (!blocks.length) out.push('- nothing');
out.push('', `## What warned`, '');
const w = what('warnings');
for (const [x, n] of w.slice(0, 20)) out.push(`- ${x}: ${n}`);
if (!w.length) out.push('- nothing');
out.push('');

if (!all) {
  const days = counted.length ? (Date.now() - Date.parse(counted[0].createdAt)) / 86400000 : 0;
  const cpus = [...groupBy(valid, (r) => r.cpuModel)].filter(([, rs]) => rs.length >= study.stop.runsPerCpuModel).length;
  const s = study.stop;
  out.push(`## Stop rule`, '');
  out.push(`- Valid runs: ${valid.length} / ${s.validRuns} ${valid.length >= s.validRuns ? '✅' : '…'}`);
  out.push(`- Days: ${days.toFixed(1)} / ${s.days} ${days >= s.days ? '✅' : '…'}`);
  out.push(`- CPU models with ≥ ${s.runsPerCpuModel} valid runs: ${cpus} / ${s.cpuModels} ${cpus >= s.cpuModels ? '✅' : '…'}`);
  out.push(`- Hard stop after ${s.maxDays} days.`, '');
}
console.log(out.join('\n'));
