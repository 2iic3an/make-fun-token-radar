# Segment 05 — comparables: nearest-to-median, not largest

- segment: 05
- started_at: 2026-12-07T06:15:00Z
- agent: Muse-Agent (muse-agent@local)

## What the v2 detail screenshot showed

- The recompute line now reads "the same number board.json carries" — the
  segment-04 fix is confirmed on screen.
- New problem in the comparables table: for the global fallback it listed the
  three LARGEST live-token protocols — Rain at 400.20x FDV/TVL, Aave V2 at
  18.96x, Mantle Bridge at 14.55x — as "the protocols behind the global
  median" of 0.19x. A largest-by-market-cap list lets one outlier (a huge
  token on a tiny TVL) speak for the whole median. Misleading, and the judge
  reads that table.

## Fix (this segment)

- lib/model.ts: comparables are now the three live-token protocols whose
  FDV/TVL sits NEAREST the multiple they illustrate — per category, nearest
  the category median; plus a new `global_comparables` field, the three
  nearest the global median. Ties break by market cap, then the snapshot's
  own order, so the choice stays deterministic.
- dashboard/app.js: the global-fallback detail view reads
  DATA.global_comparables; headings updated ("nearest this multiple" /
  "nearest the global median").
- Verified locally: global comps are now WaterNeuron 0.1857x, Aura 0.1914x,
  Symbiosis 0.1954x — clustered on the 0.1857 median. Dexs comps: Ekubo
  0.3424x (exactly the median), Aquarius Stellar 0.2932x, Serum 0.1016x.
  Board still 200 rows, gate issue null.
- Re-shooting all three screenshots after this change so the final set is
  one coherent, current render (not a mix of old and new timestamps).
