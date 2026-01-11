const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const BASE_URL = process.env.TEST_URL || 'http://localhost:3001';
const SCREENSHOT_DIR = process.env.SCREENSHOT_DIR || 'screenshots/original';

async function takeScreenshots() {
  // Ensure directory exists
  if (!fs.existsSync(SCREENSHOT_DIR)) {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  }

  console.log('Launching browser...');
  const browser = await chromium.launch({
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--single-process',
    ],
  });

  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
  });
  const page = await context.newPage();

  const screenshots = [
    { name: '01-homepage', url: '/', wait: 2000 },
    { name: '02-search-empty', url: '/', wait: 1000 },
  ];

  for (const { name, url, wait } of screenshots) {
    try {
      console.log(`Taking screenshot: ${name}...`);
      await page.goto(`${BASE_URL}${url}`, { waitUntil: 'networkidle' });
      await page.waitForTimeout(wait);
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, `${name}.png`),
        fullPage: true,
      });
      console.log(`  Saved: ${name}.png`);
    } catch (error) {
      console.error(`  Error taking ${name}: ${error.message}`);
    }
  }

  await browser.close();
  console.log('Done!');
}

takeScreenshots().catch(console.error);
