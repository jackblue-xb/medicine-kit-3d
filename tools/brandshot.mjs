// Kiểm thử nhận diện: chụp màn hình chờ và biển logo ở hông tủ. node tools/brandshot.mjs <outDir>
import puppeteer from 'puppeteer-core';
const out = process.argv[2] || 'shots';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 800 });
await page.goto('http://localhost:5173/?mode=web', { waitUntil: 'networkidle0' });
await new Promise((r) => setTimeout(r, 2500));
await page.evaluate(() => document.querySelector('#loader').classList.remove('done'));
await new Promise((r) => setTimeout(r, 700));
await page.screenshot({ path: `${out}/loader.png` });
await page.evaluate(() => document.querySelector('#loader').classList.add('done'));
await page.evaluate(() => { const { camera, controls } = window.__mk3d; controls.target.set(0.6, 0.5, 0.02); camera.position.set(1.05, 0.56, 0.12); controls.update(); });
await new Promise((r) => setTimeout(r, 900));
await page.screenshot({ path: `${out}/tag.png` });
const ok = true;
console.log('fonts:', await page.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family + f.weight).join(',')));
await browser.close();
