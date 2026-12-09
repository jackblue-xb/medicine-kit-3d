// Kiểm thử responsive điện thoại: dọc, ngang, nhúng iframe (lớp "Chạm để xem 3D"). node tools/resptest.mjs <outDir>
import puppeteer from 'puppeteer-core';
const out = process.argv[2] || 'shots';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const errors = [];
const phone = (w, h) => ({ width: w, height: h, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
for (const [name, w, h] of [['portrait_360x740', 360, 740], ['landscape_740x360', 740, 360]]) {
  const p = await browser.newPage(); p.on('pageerror', (e) => errors.push(name + ': ' + e.message));
  await p.setViewport(phone(w, h));
  await p.goto('http://localhost:5173/?mode=mobile#omron', { waitUntil: 'networkidle0' }); await wait(5000);
  await p.screenshot({ path: `${out}/${name}.png` }); await p.close();
}
const p = await browser.newPage(); p.on('pageerror', (e) => errors.push('iframe: ' + e.message));
await p.setViewport(phone(360, 740));
await p.setContent(`<!DOCTYPE html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;padding:12px;background:#f3f2f1;font-family:Segoe UI"><div style="height:56px;background:#0078d4;color:#fff;padding:8px">SharePoint (mobile)</div><p>Nội dung phía trên…</p><iframe src="http://localhost:5173/?embed=1#omron" width="100%" height="480" style="border:0;border-radius:12px"></iframe><p style="height:600px">Nội dung phía dưới…</p></body>`);
await wait(7000);
await p.screenshot({ path: `${out}/iframe_gated.png` });
const f = p.frames()[1];
const before = await f.evaluate(() => document.documentElement.className);
await f.tap('#touchGate'); await wait(400);
const after = await f.evaluate(() => [document.documentElement.className, getComputedStyle(document.querySelector('#gateDone')).display]);
await p.screenshot({ path: `${out}/iframe_active.png` });
console.log('gate before:', before, '| after tap:', after.join(' / '));
console.log(errors.length ? errors.join('\n') : 'no page errors');
await browser.close();
