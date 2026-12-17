// Chụp góc nhìn từ trong phòng ra vách kính (kiểm nền cảnh cầu). node tools/windowshot.mjs <outDir>
import puppeteer from 'puppeteer-core';
const out = process.argv[2] || 'shots';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage(); await page.setViewport({ width: 1280, height: 720 });
const errs = []; page.on('pageerror', (e) => errs.push(e.message));
await page.goto('http://localhost:5173/?mode=web', { waitUntil: 'networkidle0' });
const wait = (ms) => new Promise((r) => setTimeout(r, ms)); await wait(3000);
await page.click('#btnWalk'); await wait(1500);
await page.evaluate(() => { const { camera, controls } = window.__mk3d; camera.position.set(-2, 1.6, 7.2); controls.target.set(-1.2, 1.9, 9.5); controls.update(); }); await wait(1200);
await page.screenshot({ path: `${out}/window.png` });
console.log(errs.length ? errs.join('\n') : 'no errors'); await browser.close();
