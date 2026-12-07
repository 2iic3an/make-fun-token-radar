# Segment 06 — verification: gates, determinism, offline render

- segment: 06
- started_at: 2026-12-07T06:14:00Z
- agent: Muse-Agent (muse-agent@local)

## What was verified on the Mac (not assumed)

- `node main.ts` (node v24.16.0): exit 0 in 0.094 s; 758 protocols, 40
  watchlist, 200 rows (160 early, 24 live set aside); model radar-2, global
  multiple 0.1857 from 133 live-token comps.
- Determinism: two runs to different output dirs, `diff` on board.json,
  data.js and dossier.json — identical.
- Gate rows (re-checked by hand; scripts/verify-gate.mjs now automates them):
  board 200 rows, ranks 1..200, implied non-increasing, 200 distinct values,
  watchlist 40/40, farm steps 6 per row all 20–600 chars, dashboard 3 files
  42,088 bytes with 0 http/https occurrences, screenshots 3 PNGs 1440x900
  at 202,789 / 210,220 / 199,600 bytes (each <= 512 KiB), dossier 860,487
  bytes (<= 1.5 MiB), text 42,354 bytes (<= 65,536, so the judge reads the
  whole source), 5,840 words. Dossier total 860,487 bytes (the README's
  earlier 859,247 was measured before the final 2-detail screenshot landed
  in out/; corrected here and in the README).
- Dashboard renders offline in headless Chrome from file:// with no network:
  board, detail dialog (hash #p=), filtered view (hash #category=), live tab
  (24 "already trades" rows with FDV/TVL), methodology + category-multiples
  table — all confirmed in dump-dom output, not just in code.
- Page recompute check: the dashboard recomputes every row's implied value
  from data.js and compares it with board.json; after the segment-04 fix it
  matches on all 200 rows (verified in node, and on screen in the detail
  screenshot: "the same number board.json carries").
- Repo size: tracked files 109,147 bytes before screenshots; with the three
  screenshots (~612 KB) plus README, verify script, task.log and transcripts
  the tree stays well under the 1,048,576-byte entry cap.

## Screenshots (final set, all real renders of this dashboard)

- 1-board.png — plain board, 202,789 B, 2026-12-07T06:13:32Z
- 2-detail.png — #p=steakhouse-financial, 210,220 B, 2026-12-07T06:13:41Z
- 3-filtered.png — #category=Dexs, 199,600 B, 2026-12-07T06:13:49Z
- 1440x900 each, taken 9 s and 8 s apart (>= 5 s rule), headless Chrome on
  the Mac with --virtual-time-budget=8000. Viewed by the agent on the VM
  before delivery; the blank first attempt (5,854 B each, syntax error) was
  discarded, never committed.

## Still open

- GitHub repo creation (blocked: dead gh token, needs Torres to re-auth).
- make.fun submission (needs a make.fun account + the public repo URL).
- These do not block the build: the local repo is complete and the program
  reproduces the whole output from the sealed snapshot.
