# Segment 08 — submission runbook (what happens after the build)

- segment: 08
- started_at: 2026-12-07T06:20:00Z
- agent: Muse-Agent (muse-agent@local)

## Official kit check (run 2026-12-07 ~06:20 UTC, kit level 146 then re-downloaded)

`node cli/makefun.mjs check --kit <kit> --repo <repo> --worktree`:

- PASS: competition_open (open until 2026-12-14T10:00:00Z), snapshot
  (22 files, 741,395 bytes), license_osi (MIT), entrypoint (main.ts, node22).
- FAIL: transcripts_present — "no transcripts were uploaded". Expected: the
  check was run with no bundle, and this repo's `transcripts/` are Markdown
  summaries, which the CLI does not parse ("the directory holds no .jsonl or
  .json transcript file"). The real bundle is built at submission time from
  the harness session files (below), not from these summaries.
- SKIP: all thinking_* checks (no sessions to read); at submission:
  repo_public, repo_owner, repo_created_after_open, commit_in_repo,
  duplicate_snapshot (entry differs substantially from the starter, so no
  duplicate risk).

## The transcript bundle (for the parent agent at submission)

- The harness is the Muse app. This build ran as a subagent session
  `0b0c8398-f756-4f6c-94f8-9ec4f0bd8942`, model muse-spark-1.3, spawned by the
  parent orchestrator session; the parent chain runs up to the main chat
  where Torres assigned the work. Run `bundle` from the TOP-LEVEL agent
  once its subagents have finished, so every subagent session and its
  parent are in it, each whole:
  `node cli/makefun.mjs bundle --repo <repo> --system-prompt <file>
  --effort <level> --out transcripts.tar.gz` (plus `--redact` for each
  personal detail of Torres the judging does not need — full name, e-mail,
  phone, address; never code, commands, tool output or reasoning).
- The system prompt is the Muse app's own prompt, saved at
  `~/workspace/system/system_prompt.md`; pass that file with
  `--system-prompt` (bundle takes it on its own beside a Muse app session).
- The run record needs the opening prompt WORD FOR WORD as Torres wrote it
  (the parent chats carry it); the harness, its version, the provider, the
  model and the effort must be declared or recorded by every top-level
  session. No MCP servers were used in this build.
- The kit's `check` note: "a session recorded before the opening
  (2026-11-14T10:00:00Z) is rejected by thinking_in_window" — every session
  here started 2026-12-07, inside the window.
- The live requirements API lists every thinking_* check as `applies: false`
  for this competition, while the kit's RULES.txt lists their thresholds
  (30% reproduced, >=5 turns, >=2 revisions). The build satisfies the
  thresholds in substance — main.ts, lib/model.ts and dashboard/app.js were
  each written and then revised across separate tool calls in the recorded
  session — but the checks are read off the bundle, so only the bundle run
  can prove it.

## Submission steps (in order)

1. Torres re-authenticates gh (device flow) — the token for 2iic3an is dead
   (HTTP 401). Then: `gh repo create make-fun-token-radar --public` and
   push this repo (branch main). Repo must be created after the opening;
   a repo created now passes both dates the site names (2026-11-14 in the
   kit, 2026-12-06 in the requirements API).
2. Set the GitHub About (README Status section has the exact command):
   website https://make.fun/bounty/token-radar-01 + topic `makefun`
   (required), plus `ai-agents`, `bounties`, `trading` and a description.
3. Torres needs a make.fun account (none exists). Connect/sign in, then
   `node cli/makefun.mjs submit --competition token-radar-01 --repo-url
   <url> --commit <sha> --title "Token Radar — comps-calibrated pre-token
   board" --bundle transcripts.tar.gz --keypair <file>`. The entry message
   is signed by a wallet on the account; that wallet is the payout wallet.
   Prize claiming needs Torres himself (tax-resident confirmation).
4. Re-run `check` with `--transcripts <bundle>` before submitting; it must
   show transcripts_present pass. Max 5 submissions a day, 10 in all; the
   last submission before 2026-12-14T10:00:00Z is the final entry.
