# Segment 04 — screenshot review: a real bug found and fixed

- segment: 04
- started_at: 2026-12-07T06:10:00Z
- agent: Muse-Agent (muse-agent@local)

## What the screenshots showed

- 1-board.png (203,200 B) and 3-filtered.png (199,970 B): render correctly.
  Board: 40/40 watchlist, 200 rows, $2.24B total implied, top-5 cards, filters,
  sortable table with multiple column and bars. Filtered (Category=Dexs):
  18 rows shown, ranks preserved (4, 42, 45, 60, 71).
- 2-detail.png (216,844 B): dialog opens, equation, farm plan and comparables
  all render — BUT the page's own recompute check said: "recomputes this row
  as $403.8M — which differs from the board". A self-declared inconsistency
  the judge would read. Root cause: board.json/data.js carry the multiple
  rounded to 4 decimals (0.1857) while the model priced the row with the
  full-precision median (0.18566…), so the page's recompute from the rounded
  multiple landed ~$100K lower.

## Fixes (this segment)

1. lib/model.ts `impliedValue`: round the multiple to 4 decimals BEFORE it
   prices the row, so the stored multiple is exactly the one that produced
   the implied value. Verified locally: page recompute now matches board.json
   on all 200 rows (0 mismatches). Top values move slightly (Steakhouse
   $403,812,880).
2. dashboard/app.js detail view: when a row's multiple comes from the global
   fallback, the comparables section now shows the three largest live-token
   protocols behind the global median, with a heading that says so — the old
   heading claimed the category's tokens priced the multiple when they had not.
3. Search box: placeholder shortened to "Search the board" and the field
   given flex-grow; the old placeholder was cut off mid-word at 1440px.

## First screenshot run, for the record

- Chrome headless on the Mac, 1440x900, --virtual-time-budget=8000.
- Taken 06:09:02 / 06:09:11 / 06:09:18 UTC (7–9 s apart, >=5 s rule met).
- The first attempt produced three identical 5,854-byte blank PNGs: app.js had
  a syntax error (an `el()` call mixing a `text:` attr with a child element).
  Fixed, re-checked with `node --check`, re-shot. The blank files were
  overwritten, never committed.
