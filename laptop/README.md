# Laptop A/A runs

RULES.md section 7: the same tested commit (`study-v1`), flows and pairrun version (1.1.0), run with the CLI (`study/laptop.sh`) on one laptop instead of GitHub's machines. **No claim rests on these runs**: the laptop isn't a quiet machine (turbo boost on). They are reported apart, to compare a normal developer laptop with GitHub's runners.

- Machine: 11th Gen Intel Core i5-1155G7 (8 threads), turbo on.
- Runs: 50, from 14 Dec 2026 20:36 UTC to 15 Dec 2026 05:13 UTC, one after another (~11 minutes each).
- `runs.jsonl`: one summary line per run (same format as the GitHub runs, `event: laptop`).
- `results/`: each run's full `result.json`, gzipped. Local folder paths inside them were shortened from the laptop's absolute path to `laptop/`; nothing else was changed.
- `REPORT.md`: `node study/analyze.mjs laptop --all`.

One run (`laptop-20261215T032707Z`) gave no result: umami's build failed because Next.js couldn't download a Google font during the build (`Can't resolve '@vercel/turbopack-next/internal/font/google/font'`), most likely a short network failure. Following RULES.md section 3, it is an error run, reported apart and not in the main rate.
