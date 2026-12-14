// The few fields of a result.json the study counts (RULES.md section 3).
export function summarize(result) {
  if (!result) return { hasResult: false, outcome: null };
  const blocking = [
    ...(result.results ?? [])
      .filter((r) => r.verdict === 'regression')
      .map((r) => `${r.flow} · ${r.metric}`),
    ...(result.findings ?? [])
      .filter((f) => f.verdict === 'regression')
      .map((f) => `${f.flow} · ${f.type} · ${f.subject}`),
  ];
  const warnings = [
    ...(result.results ?? []).filter((r) => r.verdict === 'warning').map((r) => `${r.flow} · ${r.metric}`),
    ...(result.findings ?? []).filter((f) => f.verdict === 'warning').map((f) => `${f.flow} · ${f.type}`),
  ];
  return {
    hasResult: true,
    outcome: result.outcome ?? null,
    appFailure: result.appFailure?.stage ?? null,
    testedSha: result.pr?.sha ?? null,
    pairrunSchema: result.schema ?? null,
    cpuModel: result.machine?.cpuModel ?? 'unknown',
    vcpus: result.machine?.vcpus ?? null,
    pairs: result.pairs ?? null,
    durationMs: result.durationMs ?? null,
    blocking,
    warnings,
    flowIssues: (result.flowIssues ?? []).map((i) => `${i.flow}: ${i.status ?? i.kind ?? ''}`),
  };
}
