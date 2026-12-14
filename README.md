# pairrun A/A study

How often does [pairrun](https://github.com/abhinav077/pairrun) block a pull request that changed nothing?

Every 10 minutes, GitHub Actions compares one fixed commit of [umami](https://github.com/umami-software/umami) 3.5.1 with itself using pairrun 1.1.0. Nothing changed, so any block is a false alarm. The rules (what counts, when it stops) were written down and frozen **before** the first counted run: [RULES.md](RULES.md).

- **Latest numbers:** [`REPORT.md` on the `data` branch](../../blob/data/REPORT.md), updated daily.
- **Raw data:** every run's `result.json` (gzipped) and a summary line, on the [`data` branch](../../tree/data).
- **Recompute:** `node study/analyze.mjs <data-folder>`.

umami is © its authors, MIT licence ([LICENSE](LICENSE), [UMAMI-README.md](UMAMI-README.md)). The study's own files: `RULES.md`, `study/`, `perf/`, `pairrun.yml`, `docker-compose.pairrun-db.yml` and `.github/workflows/`.
