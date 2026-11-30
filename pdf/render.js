// Renders pdf/cv.en.html to public/lars-vanderheydt-cv.pdf. Run by hand after editing the HTML: `pnpm pdf`.
import { fileURLToPath } from 'node:url';

import { chromium } from 'playwright';

const source = new URL('cv.en.html', import.meta.url);
const target = fileURLToPath(new URL('../public/lars-vanderheydt-cv.pdf', import.meta.url));

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(source.href);
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: target, preferCSSPageSize: true, printBackground: true, tagged: true, outline: false });
await browser.close();
console.log(`Wrote ${target}`);
