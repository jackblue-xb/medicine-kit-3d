// Kiểm thử tự động: mở trang bằng Chrome headless, chạy kịch bản, chụp màn hình.
// node tools/shot.mjs <outDir> [web|mobile]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const out = process.argv[2] || 'shots';
const mode = process.argv[3] || 'web';
fs.mkdirSync(out, { recursive: true });
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const browser = await puppeteer.launch({
  executablePath: CHROME, headless: 'new',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const page = await browser.newPage();
const errors = [];
page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) errors.push(m.type() + ': ' + m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
if (mode === 'mobile') {
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
} else {
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
}
const base = `http://localhost:5173/?mode=${mode}`;
await page.goto(base, { waitUntil: 'networkidle0' });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await wait(2500);
const shot = async (name) => { await page.screenshot({ path: `${out}/${mode}_${name}.png` }); };
await shot('01_home');
const steps = (process.argv[4] || 'cabinet,kit,tray,omron,cxh,efferalgan').split(',');
let i = 2;
for (const id of steps) {
  await page.evaluate((id) => window.__mk3d.navigateTo(id), id);
  await wait(2600);
  await shot(String(i++).padStart(2, '0') + '_' + id);
}
const info = await page.evaluate(() => window.__mk3d.info());
console.log('render info', JSON.stringify(info));
console.log(errors.length ? errors.join('\n') : 'no console errors');
await browser.close();
