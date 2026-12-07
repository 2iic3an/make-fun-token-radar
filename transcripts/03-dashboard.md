# Segment 03 — dashboard design and first model verification

- segment: 03
- started_at: 2026-12-07T06:05:00Z
- agent: Muse-Agent (muse-agent@local)

## What I wrote

- dashboard/index.html (~0.8 KB): shell only — loads ../data.js then app.js.
- dashboard/app.css (~11.7 KB): dark radar-terminal theme. Palette: near-black
  green background, panel #111a15, radar-green accent #2ee6a8, amber for
  watchlist, blue for live-token. System type only, no network, no links.
- dashboard/app.js (~29 KB): search; category + chain + min-TVL filters;
  scope toggle (All / Watchlist / Early); Pre-token / Live-token tabs;
  sortable columns (rank, name, TVL, 7d, age, multiple, implied value);
  top-5 "Next up" cards; detail dialog per protocol with the model equation,
  category multiple + comps count, the three live comparables that price it,
  a recompute check against board.json, and the 6-step farm plan; methodology
  section with the formula and the full category-multiples table; hash
  deep-linking (#q, #category, #chain, #scope, #min, #tab, #p) so each
  screenshot state is a reproducible URL.
- lib/model.ts revised: fixed a name collision (a local `categoryMultiples`
  record shadowed the `categoryMultiples()` function — caught by a local run,
  not by the grader) and added `comparables` (top 3 live-token protocols per
  category) to RadarData for the detail view.

## Local verification (VM, node v24.22.1, frozen kit snapshot)

- 200 rows (40 watchlist, 160 early), 24 live; gate issue: null.
- Global multiple 0.1857 from 133 live-token comps (144 live minus 11 CEX).
- Top 5: Steakhouse Financial Risk Curators $403.9M, Gauntlet Risk Curators
  $240.6M, USDD $144.6M, Bittensor dTAO $77.3M, OnRe $66.1M.
- All 200 implied values distinct; watchlist covered 40/40; farm steps 6 per
  row, all 20–600 chars.
- Dashboard source total: index.html 814 + app.css ~11,711 + app.js ~29,127
  = ~41.6 KB, under the 64 KB dossier-text budget so the judge reads it whole.

## Next

- Transfer to the Mac, commit, run `node main.ts` there, take the three real
  screenshots in headless Chrome, verify the gate end to end.
