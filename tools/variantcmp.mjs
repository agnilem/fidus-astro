// Compare the Astro and Next builds element by element.
// Both render the same markup, so the n-th element with a class in one build is
// the n-th in the other. Reports every element whose box differs by more than
// MAX px, per route and width, after a scroll-through so reveals have settled.
// usage: ASTRO=http://localhost:4400 NEXT=http://localhost:4410 node tools/variantcmp.mjs [maxPx=2]
import { chromium, executable } from '../astro/tools/pw.mjs';
const MAX = Number(process.argv[2] || 2);
const A = process.env.ASTRO || 'http://localhost:4400';
const N = process.env.NEXT || 'http://localhost:4410';
const routes = (process.env.ROUTES || '/,/companies,/funds,/about,/contact,/matters,/matters/halden-works-acquired,/matters/family-holding-structure,/insights,/insights/what-an-escrow-is-really-for,/insights/four-regulators-one-filing,/terms,/privacy,/nope').split(',');
const widths = (process.env.WIDTHS || '1440,1000,390').split(',').map(Number);
const b = await chromium.launch({ executablePath: executable(), headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });

async function grab(base, path, w) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 140)));
  await p.goto(base + path, { waitUntil: 'networkidle', timeout: 90000 });
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += 700) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(40); }
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(800);
  const rows = await p.evaluate(() => [...document.querySelectorAll('body [class]')]
    .filter((el) => !el.closest('nextjs-portal, script, style, template'))
    .map((el) => { const r = el.getBoundingClientRect(); return { c: el.getAttribute('class').split(/\s+/).filter((x) => !x.startsWith('astro-')).join('.'), x: r.left, y: r.top + scrollY, w: r.width, h: r.height }; }));
  const html = await p.evaluate(() => document.documentElement.scrollHeight);
  await ctx.close();
  return { rows, H: html, errs };
}

let bad = 0;
for (const w of widths) for (const r of routes) {
  const [a, n] = await Promise.all([grab(A, r, w), grab(N, r, w)]);
  const diffs = [];
  if (a.rows.length !== n.rows.length) diffs.push(`element count ${a.rows.length} vs ${n.rows.length}`);
  const len = Math.min(a.rows.length, n.rows.length);
  for (let i = 0; i < len; i++) {
    const x = a.rows[i], y = n.rows[i];
    if (x.c !== y.c) { diffs.push(`#${i} class "${x.c}" vs "${y.c}"`); break; }
    const d = Math.max(Math.abs(x.x - y.x), Math.abs(x.y - y.y), Math.abs(x.w - y.w), Math.abs(x.h - y.h));
    if (d > MAX) diffs.push(`#${i} .${x.c} Δ${d.toFixed(1)} (${Math.round(x.x)},${Math.round(x.y)} ${Math.round(x.w)}x${Math.round(x.h)} vs ${Math.round(y.x)},${Math.round(y.y)} ${Math.round(y.w)}x${Math.round(y.h)})`);
  }
  if (a.H !== n.H) diffs.push(`page height ${a.H} vs ${n.H}`);
  for (const e of n.errs) diffs.push('next console: ' + e);
  for (const e of a.errs) diffs.push('astro console: ' + e);
  console.log(`${diffs.length ? '!!' : 'ok'} ${w} ${r} (${a.rows.length} elements)`);
  for (const d of diffs.slice(0, 12)) console.log('   ' + d);
  if (diffs.length) bad++;
}
await b.close();
process.exit(bad ? 1 : 0);
