import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const source = await readFile('public/favicon.svg', 'utf8');
const browser = await chromium.launch();
try {
  for (const size of [180, 192, 512]) {
    const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
    await page.setContent(`<style>html,body{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${source}`);
    await page.screenshot({ path: `public/pwa-${size}.png`, omitBackground: true });
    await page.close();
  }
} finally { await browser.close(); }
