// Kiểm thử tương tác thật (chuột/cảm ứng): node tools/interact.mjs <outDir>
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
const out = process.argv[2] || 'shots'; fs.mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const errors = [];
const watch = (p) => { p.on('pageerror', (e) => errors.push('pageerror: ' + e.message)); p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); }); };

// toạ độ màn hình của 1 node
const screenOf = (page, id) => page.evaluate((id) => {
  const { nodes, camera } = window.__mk3d;
  const o = nodes[id].obj; const THREEv = o.position.constructor;
  const box = new (Object.getPrototypeOf(o.position).constructor)(); // Vector3
  o.updateMatrixWorld(true);
  const p = new THREEv(); o.getWorldPosition(p); p.y += 0.02; p.project(camera);
  return { x: (p.x + 1) / 2 * innerWidth, y: (1 - p.y) / 2 * innerHeight };
}, id);

// ---------- MOBILE ----------
{
  const page = await browser.newPage(); watch(page);
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await page.goto('http://localhost:5173/?mode=mobile', { waitUntil: 'networkidle0' });
  await wait(2200);
  await page.screenshot({ path: `${out}/m1_home.png` });
  let p = await screenOf(page, 'cabinet'); p.y -= 4; // toàn cảnh: bấm sát tâm tủ
  await page.touchscreen.tap(p.x, p.y); await wait(2600);
  await page.screenshot({ path: `${out}/m2_tap_cabinet.png` });
  p = await screenOf(page, 'kit');
  await page.touchscreen.tap(p.x, p.y); await wait(2600);
  await page.screenshot({ path: `${out}/m3_tap_kit.png` });
  p = await screenOf(page, 'hhdn');
  await page.touchscreen.tap(p.x, p.y); await wait(2600);
  await page.screenshot({ path: `${out}/m4_tap_hhdn.png` });
  const st = await page.evaluate(() => ({ sel: location.hash, info: window.__mk3d.info(), dpr: window.__mk3d.renderer.getPixelRatio() }));
  console.log('mobile', JSON.stringify(st));
  await page.close();
}
// ---------- WEB: click, drag, double-click inspect, x-ray ----------
{
  const page = await browser.newPage(); watch(page);
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:5173/?mode=web', { waitUntil: 'networkidle0' });
  await wait(2200);
  let p = await screenOf(page, 'cabinet'); p.y -= 6; // toàn cảnh văn phòng: tủ nhỏ, bấm sát tâm
  await page.mouse.click(p.x, p.y); await wait(2800);
  // kéo hộp khẩu trang ra
  p = await screenOf(page, 'masks_a');
  await page.mouse.move(p.x, p.y); await page.mouse.down();
  for (let i = 1; i <= 12; i++) await page.mouse.move(p.x - i * 12, p.y + i * 14);
  await page.mouse.up(); await wait(600);
  await page.screenshot({ path: `${out}/w1_drag.png` });
  const ls = await page.evaluate(() => localStorage.getItem('mk3d.layout.v1'));
  console.log('saved layout', ls);
  // nhấn đúp để soi kỹ bình xịt cồn
  p = await screenOf(page, 'alcohol_spray');
  await page.mouse.click(p.x, p.y, { clickCount: 1 }); await wait(120);
  await page.mouse.click(p.x, p.y, { clickCount: 2 }); await wait(1200);
  await page.mouse.move(720, 450); await page.mouse.down(); await page.mouse.move(820, 470, { steps: 8 }); await page.mouse.up();
  await wait(300);
  await page.screenshot({ path: `${out}/w2_inspect.png` });
  await page.keyboard.press('Escape'); await wait(900);
  await page.keyboard.press('Escape'); await wait(300);
  await page.evaluate(() => window.__mk3d.collapseAll()); await wait(1600);
  await page.click('#btnXray'); await wait(500);
  await page.click('#btnTree'); await wait(500);
  await page.screenshot({ path: `${out}/w3_xray_tree.png` });
  await page.evaluate(() => localStorage.removeItem('mk3d.layout.v1'));
  await page.close();
}
console.log(errors.length ? errors.join('\n') : 'no errors');
await browser.close();
