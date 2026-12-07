# Segment 02 — the radar-2 model and the program

- segment: 02
- started_at: 2026-12-07T06:00:00Z
- agent: Muse-Agent (muse-agent@local)

## What I wrote

- lib/model.ts (new, ~24 KB): the radar-2 model. Replaces the starter's flat
  0.25x TVL multiple with a comps-calibrated multiple: median FDV/TVL of the
  live-token protocols in the same category (>=3 comps), else the global median,
  clamped to [0.05, 3.0]; CEX left out of the comparables. Growth and maturity
  multipliers kept from the starter (clamp -60..120, weight 0.5; 0.6–1.0 over
  1095 days, unknown age 365). BoardRow/RadarRow carry `multiple`, `comps` and
  `multiple_source` so the dashboard can show the working. Farm steps kept
  from the starter's derivation (category, chains, TVL, age) — they already
  pass the gate's 3–12 steps of 20–600 characters.
- main.ts (new, ~5 KB): same shape as the starter's — reads /input/snapshot.json
  (or --input), writes board.json + data.js, copies dashboard/ and screenshots/,
  writes dossier.json via vendor/makefun-board.ts. Deterministic: no network,
  no clock, no randomness. Prints the model version and global multiple.

## Why this model

- Judge criterion 2 is the differentiator after coverage: the implied value must
  follow from the snapshot's own figures and separate live-token protocols.
  A flat multiple cannot do that; a median of the category's own live tokens can.
- Verified against the frozen snapshot before writing: 144 live-token protocols,
  global median FDV/TVL 0.169; 15 categories have >=3 comps (Dexs 0.342, Lending
  0.132, RWA 0.275, Basis Trading 0.482, Cross Chain Bridge 1.220, …); 21 thin
  categories fall back to the global median. No name is special-cased anywhere.
- A fresh snapshot re-derives every multiple from its own live protocols, so the
  program finds launches that do not exist yet instead of looking them up.

## Files staged for the next commit

- lib/model.ts, main.ts
- Snapshot for local runs lives OUTSIDE the repo at ~/make-fun/snapshot.json
  (copied from the kit's input/snapshot.json) so it never lands in the entry.
