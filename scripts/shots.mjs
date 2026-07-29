/**
 * Capturas seriadas de la página, para revisar el diseño sección por sección.
 *   node scripts/shots.mjs <url> <ancho> <prefijo>
 */
import puppeteer from 'puppeteer-core';

const [url, ancho = '1440', prefijo = 'full'] = process.argv.slice(2);
const CHROME =
  process.env.CHROME_PATH ?? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const W = Number(ancho);
const ALTO = W < 700 ? 800 : 1000;

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'shell',
  args: ['--no-sandbox'],
});
const page = await browser.newPage();
await page.setViewport({ width: W, height: ALTO, deviceScaleFactor: 1, isMobile: W < 700 });
await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
await page.addStyleTag({
  content: 'html{scroll-behavior:auto!important}.reveal{opacity:1!important;transform:none!important}',
});

await page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 500) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 60));
  }
  window.scrollTo(0, 0);
  await new Promise((r) => setTimeout(r, 700));
});

const total = await page.evaluate(() => document.body.scrollHeight);
let i = 0;
for (let y = 0; y < total; y += ALTO) {
  await page.evaluate((v) => window.scrollTo(0, v), y);
  await new Promise((r) => setTimeout(r, 260));
  await page.screenshot({ path: `qa/${prefijo}-${String(i).padStart(2, '0')}.png` });
  i++;
}
console.log(`altura ${total}px · ${i} capturas · qa/${prefijo}-*.png`);
await browser.close();
