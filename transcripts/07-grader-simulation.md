# Segment 07 — grader simulation and mutation test

- segment: 07
- started_at: 2026-12-07T06:17:00Z
- agent: Muse-Agent (muse-agent@local)

## Grader simulation (Mac, 2026-12-07 ~06:17 UTC)

- No Docker on the Mac, so the kit's `grade-local --driver docker` cannot
  run here. The seven gate rows are instead re-checked by
  `scripts/verify-gate.mjs` (all pass, exit 0) plus the tests below.
- Ran from an unrelated working directory (`cd /tmp`) with absolute paths:
  `node /Users/chen/make-fun/token-radar/main.ts --input
  ~/make-fun/snapshot.json --output /tmp/grader-sim`. Exit 0; board.json and
  dossier.json byte-identical to the repo's `out/` run. The program does not
  depend on the working directory (it locates dashboard/ and screenshots/
  from `import.meta.url`).
- Output file modes are `-rw-r--r--` (0644): readable by the grader's other
  user, as the sandbox requires.
- Mutation test: removed one watchlist protocol (`armitage-by-wintermute`)
  from `protocols[]` in a copy of the snapshot and ran main.ts on it.
  Exit 1 with: "the board misses 1 watchlist slug: armitage-by-wintermute".
  The program refuses to write a board the gate would refuse.

## Two live-requirements findings (recorded for submission)

- `repo_about` applies and is REQUIRED: the GitHub repo's About must carry
  the bounty-page website (https://make.fun/bounty/token-radar-01) and the
  topic `makefun`; topics `ai-agents`, `bounties` and a description naming
  make.fun are recommended. The exact `gh repo edit` line is in the README's
  Status section. It can only run after the repo exists on GitHub.
- `repo_readme` does NOT apply to this bounty: no make.fun badges are needed
  in the README. The requirements API's `how_to_submit.repo_about` block
  still carries a stale Rubik's Cube template (wrong bounty, wrong homepage,
  wrong topics); the values in the README come from this competition's own
  record instead.
- The thinking/transcript checks (`thinking_*`, `transcripts_*`) all show
  `applies: false` in the live requirements for this competition; the
  transcripts deliverable (bundle) is still required at submission, and this
  repo's `transcripts/` + `task.log` are kept for exactly that.

## Numbers that changed in this segment

- Dossier total is 860,487 bytes (README and segment 06 said 859,247, measured
  before the final 2-detail screenshot was copied into out/; corrected).
- Dashboard source 42,088 bytes; dossier text 42,354 bytes, 5,840 words.
