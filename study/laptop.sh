#!/usr/bin/env bash
# Laptop A/A runs (RULES.md section 7): N comparisons of study-v1 with itself,
# with the pairrun 1.1.0 CLI. Each run's result.json goes to <out>/results/,
# one summary line to <out>/runs.jsonl (same format as the GitHub runs).
# Usage: study/laptop.sh <out-folder> [runs=100]
set -euo pipefail
out=$(realpath -m "$1"); runs=${2:-100}
mkdir -p "$out/results"
sha=$(git rev-parse study-v1^{commit})
here=$(dirname "$(realpath "$0")")
for i in $(seq 1 "$runs"); do
  id="laptop-$(date -u +%Y%m%dT%H%M%SZ)"
  dir="$out/tmp-$id"
  started=$(date -u +%FT%TZ); t0=$(date +%s)
  AA_SEED_NOW="$(date +%s)000" npx -y pairrun@1.1.0 compare --base "$sha" --pr "$sha" --full --out "$dir" \
    > "$out/$id.log" 2>&1 || true
  t1=$(date +%s)
  file=$(find "$dir" -name result.json 2>/dev/null | head -1 || true)
  [ -n "$file" ] && gzip -9 -c "$file" > "$out/results/$id.json.gz"
  node --input-type=module -e "
    import { readFileSync, appendFileSync } from 'node:fs';
    import { summarize } from '$here/summary.mjs';
    const [file, id, started, mins, out] = process.argv.slice(1);
    const result = file ? JSON.parse(readFileSync(file, 'utf8')) : null;
    appendFileSync(out + '/runs.jsonl', JSON.stringify({ runId: id, event: 'laptop', createdAt: started,
      conclusion: result ? 'success' : 'failure', jobMinutes: Number(mins), ...summarize(result) }) + '\n');
  " "$file" "$id" "$started" "$(echo "($t1-$t0)/60" | bc -l)" "$out"
  rm -rf "$dir"
  echo "[$i/$runs] $id $(tail -1 "$out/runs.jsonl" | node -e 'const r=JSON.parse(require("fs").readFileSync(0));console.log(r.outcome ?? "error", r.blocking?.join("; ") ?? "")')"
done
