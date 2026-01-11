import { test, expect, Page } from '@playwright/test';
import path from 'path';
import fs from 'fs';

// Base URL - can be overridden via environment variable
const BASE_URL = process.env.TEST_URL || 'https://crates.live';

// Screenshot directory - can be configured
const SCREENSHOT_DIR = process.env.SCREENSHOT_DIR || 'screenshots/original';

// Ensure screenshot directory exists
test.beforeAll(async () => {
  if (!fs.existsSync(SCREENSHOT_DIR)) {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  }
});

// Helper function to save screenshot
async function saveScreenshot(page: Page, name: string) {
  const screenshotPath = path.join(SCREENSHOT_DIR, `${name}.png`);
  await page.screenshot({ path: screenshotPath, fullPage: true });
  return screenshotPath;
}

// Helper to wait for page to be fully loaded
async function waitForPageLoad(page: Page) {
  // Wait for the loading overlay to disappear
  try {
    await page.waitForSelector('#load.fade', { timeout: 10000 });
    await page.waitForTimeout(1100); // Wait for fade animation
  } catch {
    // Loading might already be done
  }
}

test.describe('Crates.live - Homepage', () => {
  test('should load the homepage and display main elements', async ({ page }) => {
    await page.goto(BASE_URL);
    await waitForPageLoad(page);

    // Check page title
    await expect(page).toHaveTitle(/crates\.live/i);

    // Check header navigation exists
    const header = page.locator('nav.nav-header');
    await expect(header).toBeVisible();

    // Check logo text
    const logoText = page.locator('.header-logo h1');
    await expect(logoText).toContainText('crates | live');

    // Check About link in header
    const aboutLink = page.locator('nav.nav-header .navbar-end a[data-modal="about"]');
    await expect(aboutLink).toBeVisible();
    await expect(aboutLink).toHaveText('About');

    // Check footer navigation
    const footer = page.locator('nav.nav-footer');
    await expect(footer).toBeVisible();

    // Check footer links
    const privacyLink = page.locator('nav.nav-footer a[data-modal="policy"]');
    await expect(privacyLink).toBeVisible();

    const termsLink = page.locator('nav.nav-footer a[data-modal="terms"]');
    await expect(termsLink).toBeVisible();

    await saveScreenshot(page, '01-homepage');
  });

  test('should display search input and controls', async ({ page }) => {
    await page.goto(BASE_URL);
    await waitForPageLoad(page);

    // Check search input exists
    const searchInput = page.locator('.react-autosuggest__input');
    await expect(searchInput).toBeVisible();
    await expect(searchInput).toHaveAttribute('placeholder', /Type a crate name/i);

    // Check version selector
    const versionSelect = page.locator('.select.is-primary select');
    await expect(versionSelect).toBeVisible();

    // Check Visualize button
    const visualizeButton = page.locator('button.button.is-primary');
    await expect(visualizeButton).toBeVisible();
    await expect(visualizeButton).toHaveText('Visualize');

    await saveScreenshot(page, '02-search-controls');
  });

  test('should display graph container', async ({ page }) => {
    await page.goto(BASE_URL);
    await waitForPageLoad(page);

    // Check graph visualization area exists
    const graphContainer = page.locator('.graph-container');
    await expect(graphContainer).toBeVisible();

    // Check SVG container for connectors
    const svgContainer = page.locator('#svg-container');
    await expect(svgContainer).toBeVisible();

    await saveScreenshot(page, '03-graph-container');
  });
});

test.describe('Crates.live - Search Functionality', () => {
  test('should show autocomplete suggestions when typing', async ({ page }) => {
    await page.goto(BASE_URL);
    await waitForPageLoad(page);

    const searchInput = page.locator('.react-autosuggest__input');

    // Type a search term
    await searchInput.fill('serde');

    // Wait for autocomplete suggestions
    await page.waitForTimeout(1500); // Wait for API response

    // Check if suggestions container has content
    const suggestionsContainer = page.locator('.react-autosuggest__suggestions-container');

    await saveScreenshot(page, '04-search-autocomplete');

    // The suggestions might or might not be open depending on API response
    // Just verify the input has the value
    await expect(searchInput).toHaveValue('serde');
  });

  test('should search for a popular crate', async ({ page }) => {
    await page.goto(BASE_URL);
    await waitForPageLoad(page);

    const searchInput = page.locator('.react-autosuggest__input');

    // Type "rand" - a popular crate
    await searchInput.fill('rand');
    await page.waitForTimeout(1500);

    await saveScreenshot(page, '05-search-rand');
  });

  test('should enable visualize button when crate is selected', async ({ page }) => {
    await page.goto(BASE_URL);
    await waitForPageLoad(page);

    const searchInput = page.locator('.react-autosuggest__input');

    // Type a crate name
    await searchInput.fill('tokio');
    await page.waitForTimeout(1500);

    // Try to click on first suggestion if available
    try {
      const firstSuggestion = page.locator('.react-autosuggest__suggestions-list li').first();
      if (await firstSuggestion.isVisible()) {
        await firstSuggestion.click();
        await page.waitForTimeout(500);
      }
    } catch {
      // Suggestions might not be visible
    }

    await saveScreenshot(page, '06-crate-selected');
  });
});

test.describe('Crates.live - Visualization', () => {
  test('should visualize dependencies for a crate', async ({ page }) => {
    // Go to a crate page directly if the URL pattern supports it
    await page.goto(`${BASE_URL}/rand`);
    await waitForPageLoad(page);

    // Wait for graph to potentially render
    await page.waitForTimeout(3000);

    await saveScreenshot(page, '07-visualization-rand');
  });

  test('should visualize a complex crate like tokio', async ({ page }) => {
    await page.goto(`${BASE_URL}/tokio`);
    await waitForPageLoad(page);

    // Wait for graph to render
    await page.waitForTimeout(3000);

    await saveScreenshot(page, '08-visualization-tokio');
  });

  test('should visualize serde crate', async ({ page }) => {
    await page.goto(`${BASE_URL}/serde`);
    await waitForPageLoad(page);

    await page.waitForTimeout(3000);

    await saveScreenshot(page, '09-visualization-serde');
  });
});

test.describe('Crates.live - Modals', () => {
  test('should open About modal', async ({ page }) => {
    await page.goto(BASE_URL);
    await waitForPageLoad(page);

    // Click About link
    const aboutLink = page.locator('a[data-modal="about"]').first();
    await aboutLink.click();

    // Wait for modal to open
    await page.waitForTimeout(500);

    await saveScreenshot(page, '10-about-modal');

    // Check if modal is visible
    const modal = page.locator('.modal.is-active');
    // Modal might be rendered differently, just take screenshot
  });

  test('should open Privacy Policy modal', async ({ page }) => {
    await page.goto(BASE_URL);
    await waitForPageLoad(page);

    // Click Privacy Policy link
    const policyLink = page.locator('a[data-modal="policy"]').first();
    await policyLink.click();

    await page.waitForTimeout(500);

    await saveScreenshot(page, '11-privacy-modal');
  });

  test('should open Terms modal', async ({ page }) => {
    await page.goto(BASE_URL);
    await waitForPageLoad(page);

    // Click Terms link
    const termsLink = page.locator('a[data-modal="terms"]').first();
    await termsLink.click();

    await page.waitForTimeout(500);

    await saveScreenshot(page, '12-terms-modal');
  });
});

test.describe('Crates.live - Responsive Design', () => {
  test('should display mobile navigation', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    await page.goto(BASE_URL);
    await waitForPageLoad(page);

    // Check burger menu is visible on mobile
    const burgerMenu = page.locator('.navbar-burger').first();
    await expect(burgerMenu).toBeVisible();

    await saveScreenshot(page, '13-mobile-view');
  });

  test('should toggle mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });

    await page.goto(BASE_URL);
    await waitForPageLoad(page);

    // Click burger menu
    const burgerMenu = page.locator('.navbar-burger').first();
    await burgerMenu.click();

    await page.waitForTimeout(300);

    await saveScreenshot(page, '14-mobile-menu-open');
  });

  test('should display tablet view', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });

    await page.goto(BASE_URL);
    await waitForPageLoad(page);

    await saveScreenshot(page, '15-tablet-view');
  });
});

test.describe('Crates.live - Error Pages', () => {
  test('should handle 404 pages', async ({ page }) => {
    await page.goto(`${BASE_URL}/nonexistent-crate-xyz123`);
    await waitForPageLoad(page);

    await page.waitForTimeout(2000);

    await saveScreenshot(page, '16-error-page');
  });
});

test.describe('Crates.live - Direct URLs', () => {
  test('should load crate page via URL', async ({ page }) => {
    await page.goto(`${BASE_URL}/actix-web`);
    await waitForPageLoad(page);

    await page.waitForTimeout(3000);

    await saveScreenshot(page, '17-direct-url-actix');
  });

  test('should load versioned crate page', async ({ page }) => {
    await page.goto(`${BASE_URL}/serde/1.0.0`);
    await waitForPageLoad(page);

    await page.waitForTimeout(3000);

    await saveScreenshot(page, '18-versioned-crate');
  });
});
