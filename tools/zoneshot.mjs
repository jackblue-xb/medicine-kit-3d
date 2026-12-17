// Kiểm thử 1 khu: build bản chỉ nạp khu đó (không ghi đè public/app.min.js), mở trang, chụp các node.
// node tools/zoneshot.mjs <zoneFile> <outDir> [id1,id2,...] [web|mobile]
//   zoneFile: tên file trong src/zones, vd. wc_k4 (không cần .js)
// Cần server đang chạy: python -m http.server 5173 -d public
import puppeteer from 'puppeteer-core';
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [zone, out = 'shots', idsArg = '', mode = 'web'] = process.argv.slice(2);
if (!zone) { console.error('Thiếu tên khu'); process.exit(1); }
fs.mkdirSync(out, { recursive: true });
const bundle = path.join(os.tmpdir(), `zoneshot-${zone}-${process.pid}.js`);
const only = {
  name: 'only-zone',
  setup(b) {
    b.onResolve({ filter: /zones[\\/]index\.js$|^\.\/zones\/index\.js$/ }, () => ({ path: 'zones-only', namespace: 'zo' }));
    b.onLoad({ filter: /.*/, namespace: 'zo' }, () => ({
      contents: `import * as z from './${zone}.js'; export const ZONES = [z];`,
      resolveDir: path.resolve('src/zones'), loader: 'js',
    }));
  },
};
try {
  await esbuild.build({ entryPoints: ['src/app.js'], bundle: true, format: 'iife', outfile: bundle, loader: { '.png': 'dataurl' }, plugins: [only], logLevel: 'error' });
} catch (e) { console.error('BUILD LỖI'); process.exit(2); }
const code = fs.readFileSync(bundle);

const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
const errors = [];
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errors.push(m.type() + ': ' + m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
await page.setRequestInterception(true);
page.on('request', (r) => (r.url().includes('app.min.js') ? r.respond({ status: 200, contentType: 'text/javascript', body: code }) : r.continue()));
if (mode === 'mobile') await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
else await page.setViewport({ width: 1440, height: 900 });
await page.goto(`http://localhost:5173/?mode=${mode}`, { waitUntil: 'networkidle0' });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await wait(2500);
await page.screenshot({ path: `${out}/${zone}_00_home.png` });
const ids = idsArg ? idsArg.split(',') : [];
let i = 1;
for (const id of ids) {
  const ok = await page.evaluate((id) => { if (!window.__mk3d.nodes[id]) return false; window.__mk3d.navigateTo(id); return true; }, id);
  if (!ok) { errors.push('không có node: ' + id); continue; }
  await wait(2600);
  await page.screenshot({ path: `${out}/${zone}_${String(i++).padStart(2, '0')}_${id}.png` });
}
const stat = await page.evaluate(() => {
  const n = window.__mk3d.nodes; const all = Object.values(n);
  return { nodes: all.length, info: window.__mk3d.info(), missingInfo: all.filter((x) => !x.info || x.info.name === x.id).map((x) => x.id) };
});
console.log('nodes:', stat.nodes, '| render:', JSON.stringify(stat.info));
if (stat.missingInfo.length) console.log('node thiếu INFO:', stat.missingInfo.join(', '));
console.log(errors.length ? errors.join('\n') : 'no console errors');
await browser.close();
fs.rmSync(bundle, { force: true });
