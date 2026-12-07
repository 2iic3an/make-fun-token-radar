// Re-checks the seven gate rows the sealed scorer checks, against one output directory:
//   node scripts/verify-gate.mjs <out-dir> <snapshot.json>
// Exit 0 when all seven pass, 1 otherwise. Node 22.18+, standard library only.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier } from '../vendor/makefun-board.ts';

const [out, snapshotPath] = process.argv.slice(2);
if (!out || !snapshotPath) {
  process.stderr.write('usage: node scripts/verify-gate.mjs <out-dir> <snapshot.json>\n');
  process.exit(2);
}
const fails = [];
const pass = (name, ok, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) fails.push(name);
};
const snapshot = JSON.parse(readFileSync(snapshotPath, 'utf8'));
const watchlist = new Set(snapshot.watchlist);
const slugs = new Set(snapshot.protocols.map((p) => p.slug));

// 1. dashboard_files
{
  const dash = join(out, 'dashboard');
  const files = [];
  const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) walk(p); else files.push(p); } };
  walk(dash);
  const bytes = files.reduce((n, f) => n + statSync(f).size, 0);
  const has = (ext) => files.some((f) => f.endsWith(ext));
  const badName = files.some((f) => !/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(f.split('/').pop()));
  const net = files.filter((f) => /https?:\/\//.test(readFileSync(f, 'utf8')));
  pass('dashboard_files', existsSync(join(dash, 'index.html')) && has('.css') && has('.js') && files.length <= 400 && bytes <= 4_194_304 && !badName && net.length === 0,
    `${files.length} files, ${bytes} bytes${net.length ? `; network address in: ${net.join(', ')}` : ''}`);
}

// 2-5. board rows
const board = JSON.parse(readFileSync(join(out, 'board.json'), 'utf8'));
const rows = board.rows;
{
  const ok = Array.isArray(rows) && rows.length >= 100 && rows.length <= 4000
    && rows.every((r) => slugs.has(r.slug) && typeof r.name === 'string' && r.name.length > 0
      && Number.isSafeInteger(r.rank) && r.rank > 0
      && Number.isSafeInteger(r.implied_value_usd) && r.implied_value_usd > 0 && r.implied_value_usd <= 1e14
      && Array.isArray(r.farm_steps));
  pass('board_file', ok, `${rows.length} rows`);
  const ranks = rows.map((r) => r.rank).sort((a, b) => a - b);
  const ordered = rows.every((r, i) => i === 0 || rows[i - 1].implied_value_usd >= r.implied_value_usd);
  const distinct = new Set(rows.map((r) => r.implied_value_usd)).size > 1;
  pass('sorted_by_value', ranks.every((r, i) => r === i + 1) && ordered && distinct,
    `ranks 1..${rows.length}, non-increasing, ${new Set(rows.map((r) => r.implied_value_usd)).size} distinct values`);
  const missing = [...watchlist].filter((s) => !rows.some((r) => r.slug === s));
  pass('coverage', missing.length === 0, `watchlist ${watchlist.size - missing.length}/${watchlist.size}`);
  const bad = rows.filter((r) => !(r.farm_steps.length >= 3 && r.farm_steps.length <= 12
    && r.farm_steps.every((s) => typeof s === 'string' && s.trim().length >= 20 && s.trim().length <= 600)));
  pass('farm_steps', bad.length === 0, bad.length ? `bad rows: ${bad.slice(0, 3).map((r) => r.slug).join(', ')}` : `${rows.length} rows x ${rows[0].farm_steps.length} steps`);
}

// 6. screenshots
{
  const dir = join(out, 'screenshots');
  const names = readdirSync(dir).filter((n) => !n.startsWith('.')).sort();
  const readPngSize = (buf) => ({ w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) });
  let ok = names.length >= 3 && names.length <= 4;
  const details = [];
  for (const n of names) {
    const buf = readFileSync(join(dir, n));
    const isPng = buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    const isJpeg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    if (!isPng && !isJpeg) { ok = false; details.push(`${n}: not PNG/JPEG`); continue; }
    if (buf.length > 524_288) { ok = false; details.push(`${n}: ${buf.length} bytes over 512 KiB`); }
    if (isPng) {
      const { w, h } = readPngSize(buf);
      if (Math.max(w, h) > 1440 || Math.min(w, h) < 800) { ok = false; details.push(`${n}: ${w}x${h}`); }
      else details.push(`${n}: ${w}x${h}, ${buf.length} B`);
    } else details.push(`${n}: JPEG, ${buf.length} B`);
  }
  pass('screenshots', ok, details.join('; '));
}

// 7. dossier_matches
{
  const actual = readFileSync(join(out, 'dossier.json'));
  const rebuilt = Buffer.from(buildDossier(out, { text_max_bytes: 65_536 }));
  const dossier = JSON.parse(actual.toString('utf8'));
  pass('dossier_matches', actual.equals(rebuilt) && actual.length <= 1_572_864,
    `${actual.length} bytes, schema ${dossier.schema}, ${dossier.images.length} images, text ${Buffer.byteLength(dossier.text)} bytes, ${dossier.text.split(/\s+/).filter(Boolean).length} words`);
}

if (fails.length > 0) {
  process.stderr.write(`verify-gate: ${fails.length} gate row(s) failed: ${fails.join(', ')}\n`);
  process.exit(1);
}
console.log('verify-gate: all seven gate rows pass');
