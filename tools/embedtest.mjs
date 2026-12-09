// Kiểm thử tính năng nhúng: hộp thoại lấy mã + trang chứa iframe. node tools/embedtest.mjs <outDir>
import puppeteer from 'puppeteer-core';
const out = process.argv[2] || 'shots';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.setViewport({ width: 1280, height: 800 });
await page.goto('http://localhost:5173/?mode=web', { waitUntil: 'networkidle0' });
await wait(2000);
await page.evaluate(() => window.__mk3d.navigateTo('omron'));
await wait(2500);
await page.click('#btnEmbed');
await wait(400);
await page.click('#embDetails summary').catch(() => {});
await page.screenshot({ path: `${out}/embed_dialog.png` });
const code = await page.$eval('#embCode', (e) => e.value);
console.log('code:', code);
// Trang chứa iframe (giả lập SharePoint): dùng bản local để thử
const local = code.match(/src="([^"]+)"/)[1].replace(/^https:\/\/[^/]+\/[^/]+\//, 'http://localhost:5173/');
await page.setContent(`<body style="margin:0;padding:24px;background:#f3f2f1;font-family:Segoe UI"><h2>Trang SharePoint giả lập</h2><iframe src="${local}" width="100%" height="640" style="border:0;border-radius:12px"></iframe></body>`);
await wait(6000);
await page.screenshot({ path: `${out}/embed_iframe.png` });
const f = page.frames()[1];
console.log('iframe embed class:', await f.evaluate(() => document.body.className), '| openFull:', await f.$eval('#openFull', (a) => getComputedStyle(a).display));
console.log(errors.length ? errors.join('\n') : 'no page errors');
await browser.close();
