#!/usr/bin/env python3
"""Comprehensive screenshot tool for crates.live testing"""

import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright, Page

BASE_URL = os.environ.get('TEST_URL', 'http://localhost:3001')
SCREENSHOT_DIR = Path(os.environ.get('SCREENSHOT_DIR', 'screenshots/original'))


def wait_for_load(page: Page, timeout: int = 2000):
    """Wait for page to finish loading"""
    try:
        # Wait for loading overlay to fade
        page.wait_for_selector('#load.fade', timeout=5000)
        page.wait_for_timeout(timeout)
    except:
        page.wait_for_timeout(timeout)


def take_desktop_screenshots(browser):
    """Take desktop screenshots"""
    context = browser.new_context(viewport={'width': 1280, 'height': 720})
    page = context.new_page()

    screenshots = [
        ('01-homepage', '/'),
        ('02-search-focused', '/'),
    ]

    for name, path_url in screenshots:
        try:
            print(f"Taking {name}...")
            url = f"{BASE_URL}{path_url}"
            page.goto(url, wait_until='networkidle', timeout=30000)
            wait_for_load(page)

            if 'search-focused' in name:
                # Focus on search input
                try:
                    page.click('.react-autosuggest__input')
                    page.wait_for_timeout(500)
                except:
                    pass

            screenshot_path = SCREENSHOT_DIR / f"{name}.png"
            page.screenshot(path=str(screenshot_path), full_page=True)
            print(f"  Saved: {screenshot_path}")
        except Exception as e:
            print(f"  Error taking {name}: {e}")

    # Test search autocomplete
    try:
        print("Taking 03-search-typing...")
        page.goto(BASE_URL, wait_until='networkidle', timeout=30000)
        wait_for_load(page)

        page.fill('.react-autosuggest__input', 'serde')
        page.wait_for_timeout(1500)

        screenshot_path = SCREENSHOT_DIR / "03-search-typing.png"
        page.screenshot(path=str(screenshot_path), full_page=True)
        print(f"  Saved: {screenshot_path}")
    except Exception as e:
        print(f"  Error: {e}")

    # Test crate visualization
    try:
        print("Taking 04-visualization-rand...")
        page.goto(f"{BASE_URL}/rand", wait_until='networkidle', timeout=30000)
        page.wait_for_timeout(3000)  # Wait for graph to render

        screenshot_path = SCREENSHOT_DIR / "04-visualization-rand.png"
        page.screenshot(path=str(screenshot_path), full_page=True)
        print(f"  Saved: {screenshot_path}")
    except Exception as e:
        print(f"  Error: {e}")

    try:
        print("Taking 05-visualization-tokio...")
        page.goto(f"{BASE_URL}/tokio", wait_until='networkidle', timeout=30000)
        page.wait_for_timeout(3000)

        screenshot_path = SCREENSHOT_DIR / "05-visualization-tokio.png"
        page.screenshot(path=str(screenshot_path), full_page=True)
        print(f"  Saved: {screenshot_path}")
    except Exception as e:
        print(f"  Error: {e}")

    context.close()


def take_mobile_screenshots(browser):
    """Take mobile screenshots"""
    context = browser.new_context(viewport={'width': 375, 'height': 667})
    page = context.new_page()

    try:
        print("Taking 06-mobile-view...")
        page.goto(BASE_URL, wait_until='networkidle', timeout=30000)
        wait_for_load(page)

        screenshot_path = SCREENSHOT_DIR / "06-mobile-view.png"
        page.screenshot(path=str(screenshot_path), full_page=True)
        print(f"  Saved: {screenshot_path}")
    except Exception as e:
        print(f"  Error: {e}")

    # Test mobile menu
    try:
        print("Taking 07-mobile-menu-open...")
        page.goto(BASE_URL, wait_until='networkidle', timeout=30000)
        wait_for_load(page)

        page.click('.navbar-burger')
        page.wait_for_timeout(500)

        screenshot_path = SCREENSHOT_DIR / "07-mobile-menu-open.png"
        page.screenshot(path=str(screenshot_path), full_page=True)
        print(f"  Saved: {screenshot_path}")
    except Exception as e:
        print(f"  Error: {e}")

    context.close()


def take_tablet_screenshots(browser):
    """Take tablet screenshots"""
    context = browser.new_context(viewport={'width': 768, 'height': 1024})
    page = context.new_page()

    try:
        print("Taking 08-tablet-view...")
        page.goto(BASE_URL, wait_until='networkidle', timeout=30000)
        wait_for_load(page)

        screenshot_path = SCREENSHOT_DIR / "08-tablet-view.png"
        page.screenshot(path=str(screenshot_path), full_page=True)
        print(f"  Saved: {screenshot_path}")
    except Exception as e:
        print(f"  Error: {e}")

    context.close()


def take_screenshots():
    """Take all screenshots"""
    SCREENSHOT_DIR.mkdir(parents=True, exist_ok=True)

    print(f"Taking screenshots from {BASE_URL}")
    print(f"Saving to {SCREENSHOT_DIR}")
    print()

    with sync_playwright() as p:
        browser = p.chromium.launch(
            headless=True,
            args=[
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-gpu',
                '--single-process',
                '--no-zygote',
            ]
        )

        take_desktop_screenshots(browser)

        browser.close()

    # Mobile screenshots in separate browser instance
    with sync_playwright() as p:
        browser = p.chromium.launch(
            headless=True,
            args=[
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-gpu',
                '--single-process',
                '--no-zygote',
            ]
        )

        take_mobile_screenshots(browser)
        browser.close()

    # Tablet screenshots in separate browser instance
    with sync_playwright() as p:
        browser = p.chromium.launch(
            headless=True,
            args=[
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-gpu',
                '--single-process',
                '--no-zygote',
            ]
        )

        take_tablet_screenshots(browser)
        browser.close()

    print()
    print("Done!")


if __name__ == '__main__':
    take_screenshots()
