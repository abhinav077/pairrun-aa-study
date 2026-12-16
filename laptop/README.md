# Laptop A/A runs

RULES.md section 7: the same tested commit (`study-v1`), flows and pairrun version (1.1.0), run with the CLI (`study/laptop.sh`) on one laptop instead of GitHub's machines. **No claim rests on these runs**: the laptop isn't a quiet machine (turbo boost on). They are reported apart, to compare a normal developer laptop with GitHub's runners.

- Machine: 11th Gen Intel Core i5-1155G7 (8 threads), turbo on.
- Runs: 100, one after another (~10 minutes each), in three stretches:
  - 50 from 14 Dec 2026 20:36 UTC to 15 Dec 05:13 UTC;
  - 2 from 15 Dec 05:15 UTC to 05:44 UTC, then a pause by hand to free the laptop for other work (a pause between runs, not a dropped run);
  - 48 from 15 Dec 22:04 UTC to 16 Dec 05:47 UTC.
- `runs.jsonl`: one summary line per run (same format as the GitHub runs, `event: laptop`).
- `results/`: each run's full `result.json`, gzipped. Local folder paths inside them were shortened from the laptop's absolute path to `laptop/`; nothing else was changed.
- `REPORT.md`: `node study/analyze.mjs laptop --all`.

One run (`laptop-20261215T032707Z`) gave no result: umami's build failed because Next.js couldn't download a Google font during the build (`Can't resolve '@vercel/turbopack-next/internal/font/google/font'`), most likely a short network failure. Following RULES.md section 3, it is an error run, reported apart and not in the main rate.

A second run (`laptop-20261215T234850Z`) gave no result for the same kind of reason: umami's build couldn't download its geo database (`getaddrinfo ENOTFOUND raw.githubusercontent.com`), a short network failure. Also an error run, reported apart.

The first run after the 50 (`laptop-20261215T051542Z`) overlapped about a minute of unrelated CPU work on the laptop (a test suite). The rules don't allow leaving runs out, so it stays in; it came out inconclusive.
