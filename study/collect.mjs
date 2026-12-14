// Saves every finished A/A run to the data branch (RULES.md section 6):
//   <data>/runs.jsonl            one line per run (summary)
//   <data>/results/<id>.json.gz  the run's full result.json
// Usage: node study/collect.mjs <data-folder>   (needs gh, GH_TOKEN, REPO)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, appendFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { summarize } from './summary.mjs';

const dataDir = process.argv[2];
const repo = process.env.REPO;
if (!dataDir || !repo) throw new Error('usage: REPO=owner/name node study/collect.mjs <data-folder>');

const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const runsFile = join(dataDir, 'runs.jsonl');
const seen = new Set(
  existsSync(runsFile)
    ? readFileSync(runsFile, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l).runId)
    : [],
);
mkdirSync(join(dataDir, 'results'), { recursive: true });

const runs = gh(
  'api', '--paginate',
  `repos/${repo}/actions/workflows/aa.yml/runs?status=completed&per_page=100`,
  '--jq', '.workflow_runs[] | {id, event, created_at, conclusion, run_attempt, display_title}',
).split('\n').filter(Boolean).map((l) => JSON.parse(l))
  .filter((r) => !seen.has(r.id))
  .sort((a, b) => a.id - b.id);

const tmp = join(dataDir, '..', 'collect-tmp');
let added = 0;
for (const run of runs) {
  const job = JSON.parse(gh('api', `repos/${repo}/actions/runs/${run.id}/jobs`, '--jq', '.jobs[0] // {}'));
  const line = {
    runId: run.id,
    event: run.event,
    runName: run.display_title ?? null,
    createdAt: run.created_at,
    conclusion: run.conclusion,
    attempt: run.run_attempt,
    jobStartedAt: job.started_at ?? null,
    jobCompletedAt: job.completed_at ?? null,
    jobMinutes:
      job.started_at && job.completed_at
        ? (Date.parse(job.completed_at) - Date.parse(job.started_at)) / 60000
        : null,
    runnerName: job.runner_name ?? null,
  };
  rmSync(tmp, { recursive: true, force: true });
  let result = null;
  try {
    gh('run', 'download', String(run.id), '-R', repo, '-n', 'pairrun-results', '-D', tmp);
    const file = findFile(tmp, 'result.json');
    if (file) {
      const raw = readFileSync(file);
      writeFileSync(join(dataDir, 'results', `${run.id}.json.gz`), gzipSync(raw, { level: 9 }));
      result = JSON.parse(raw.toString('utf8'));
    }
  } catch {
    // No artifact (the run failed before pairrun wrote one, or it expired): an error run.
  }
  appendFileSync(runsFile, `${JSON.stringify({ ...line, ...summarize(result) })}\n`);
  added++;
}
rmSync(tmp, { recursive: true, force: true });
console.log(`collected ${added} new run(s); ${seen.size + added} in total`);

function findFile(dir, name) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isFile() && entry.name === name) return path;
    if (entry.isDirectory()) {
      const found = findFile(path, name);
      if (found) return found;
    }
  }
  return null;
}
