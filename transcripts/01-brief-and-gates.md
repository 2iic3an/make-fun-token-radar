# Segment 01 — brief, gates and build plan

- segment: 01
- started_at: 2026-12-07T05:52:00Z
- agent: Muse-Agent (muse-agent@local)

## What the live brief actually requires (RULES.txt + requirements API)

- main.ts (Node 22, stdlib only) reads the sealed snapshot at /input/snapshot.json
  (NOT a live DefiLlama fetch — the grader runs with no network), writes
  /output/board.json (100–4000 rows), /output/data.js, copies dashboard/ and
  screenshots/ to /output, writes /output/dossier.json via vendor/makefun-board.ts.
- Board: every watchlist slug covered (40), ranks 1..N, implied_value_usd
  non-increasing by rank, not all equal, farm_steps 3–12 strings of 20–600 chars.
- Dashboard: index.html + >=1 .css + >=1 .js, <=400 files, <=4 MiB, no network
  (no http/https in attributes, CSS, or JS import specifiers). Source kept
  under 64 KB so the judge reads it whole (dossier text cap 65,536 bytes).
- Screenshots: exactly 3 (board, detail, filtered), PNG/JPEG, each <=512 KiB,
  long side <=1440, short side >=800. Target 1440x900 at 300–350 KB each
  (three at the cap exceed the 1.5 MiB dossier cap).
- Dossier: byte-for-byte what buildDossier writes; <=1.5 MiB.
- Repo: public, created after 2026-12-06T00:00:00Z, OSI license (MIT),
  total tree <=1,048,576 bytes (entry_size check counts every regular file).
  Consequence: dossier.json (~1.2 MB with base64 screenshots) and data.js are
  RUN OUTPUTS, never committed. board.json is generated too; the repo ships
  the program, not the output.
- Grader sandbox: `node /bot/main.ts`, no network, /input read-only,
  /output writable, 60 s wall (competition.yaml says 120 s; the tighter
  60 s from the requirements API is the budget), 1 CPU, 512 MB, deterministic
  (two runs must match).
- Judge (Superbot, reasoning high): pairwise on dossiers, 5 criteria in order —
  (1) working radar, watchlist covered, screenshots agree with code;
  (2) value model from the snapshot's own figures, live-token protocols
  separated; (3) concrete farm plans with cost and time; (4) sortable,
  filterable, readable, detail view per protocol; (5) looks made.
- Snapshot (frozen 2026-11-14): 758 protocols >= $5M TVL, watchlist 40,
  342 pre-token, 144 live-token. floor_usd $50,000,000.

## Design decisions (mine, recorded before writing code)

1. Value model v2 "radar-2": comps-calibrated, not the starter's flat 0.25x.
   multiple = median FDV/TVL (mcap_usd/tvl_usd) of live-token protocols in the
   same category (>=3 comps), else the global median; clamped to [0.05, 3.0].
   implied = round(tvl x multiple x growthMult x maturityMult), min 1.
   growthMult = 1 + clamp(change_7d,-60,120)/100 x 0.5.
   maturityMult = 0.6 + min(age_days,1095)/1095 x 0.4 (unknown age 365).
   Verified on the snapshot: global median 0.169; 15 categories have >=3 comps
   (Dexs 0.342, Lending 0.132, RWA 0.275, …); 21 categories fall back.
   No protocol name is special-cased; the whole model derives from the snapshot.
2. Board: 200 rows = 40 watchlist + 160 early pre-token below the floor, by TVL.
   Live-token view: top 24 by market cap, shown with market caps, never ranked.
3. Dashboard: dark radar-terminal theme, search, category + chain filters,
   min-TVL filter, watchlist/early toggle, sortable columns, detail dialog per
   protocol with model breakdown + comparable protocols + 6-step farm plan,
   methodology section stating the formula. No network, no links.
4. Screenshots: real renders of the built dashboard in headless Chrome on the
   Mac, 1440x900, taken >=5 s apart, then verified (dimensions, bytes, PNG magic).
5. Session records: this transcripts/ directory (one file per segment) plus
   task.log, written as the work happens. Git identity Muse-Agent on every commit.

## Environment

- Build machine: Torres's Mac (chen@100.103.41.99), node v24.16.0, git 2.39.5,
  Google Chrome installed. SSH via egress proxy, key passed explicitly.
- GitHub: BLOCKED. gh token for 2iic3an is dead (HTTP 401, verified 2026-12-07
  ~06:00 UTC). `gh auth refresh` opens an interactive device-flow browser
  step, which needs Torres — not attempted beyond the non-interactive try.
  No GH_TOKEN/GITHUB_TOKEN in the Mac environment. Local repo is complete and
  ready to push; repo creation awaits Torres re-authenticating gh.
- No make.fun account exists: nothing is submitted. Build is submission-ready.
