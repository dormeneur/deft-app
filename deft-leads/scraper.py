"""
scraper.py — Core scraping pipeline for deft-leads.
"""

from __future__ import annotations

import time
import random
import pandas as pd
from playwright.sync_api import sync_playwright

from extractors import extract_name, extract_website
from utils import sanitize_filename, ensure_output_dir

CSV_COLUMNS = ["Name", "Has Website", "Website"]


def _scroll_results(page) -> None:
    """Scroll the results sidebar until no new listings appear."""
    # The results panel in Google Maps is a scrollable div, not the page body.
    # We find it by looking for the element that contains the place links.
    previous_count = 0
    stall_count = 0
    MAX_STALLS = 5

    while stall_count < MAX_STALLS:
        # Scroll the results panel div
        try:
            panel = page.locator('div[role="feed"]').first
            panel.evaluate("el => el.scrollBy(0, 3000)")
        except Exception:
            # Fallback: scroll the page
            page.mouse.wheel(0, 3000)

        time.sleep(1.5)

        current_count = page.locator('a[href*="/maps/place/"]').count()
        print(f"  Listings found: {current_count}")

        if current_count == previous_count:
            stall_count += 1
        else:
            stall_count = 0
            previous_count = current_count

    print(f"  Scroll done. Total listings: {previous_count}")


def _collect_urls(page) -> list[str]:
    """Collect unique place URLs from the results panel."""
    seen: set[str] = set()
    urls: list[str] = []
    listings = page.locator('a[href*="/maps/place/"]')

    for i in range(listings.count()):
        try:
            href = listings.nth(i).get_attribute("href")
            if href and href not in seen:
                seen.add(href)
                urls.append(href)
        except Exception:
            pass

    print(f"  Unique URLs: {len(urls)}")
    return urls


def _visit_listing(page, url: str) -> dict | None:
    """Visit a listing and extract name + website only."""
    try:
        page.goto(url, timeout=30_000)
        page.wait_for_timeout(2000)
    except Exception as e:
        print(f"  [SKIP] {url}: {e}")
        return None

    name = extract_name(page)
    website = extract_website(page)

    return {
        "Name": name or "",
        "Has Website": "Yes" if website else "No",
        "Website": website or "",
    }


def scrape_google_maps(search_query: str, output_dir: str = "output") -> list[dict]:
    """Run the scraper for one query. Returns list of records."""
    if not search_query.strip():
        raise ValueError("search_query must not be empty")

    ensure_output_dir(output_dir)
    csv_path = f"{output_dir}/{sanitize_filename(search_query)}.csv"

    print(f"\n[Query] {search_query}")

    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=False, slow_mo=50)
        try:
            page = browser.new_page()

            print("  Opening Google Maps...")
            page.goto("https://www.google.com/maps", timeout=30_000)
            page.wait_for_timeout(1500)

            # Handle cookie/consent banner if present
            try:
                page.click('button:has-text("Accept all")', timeout=3000)
                page.wait_for_timeout(1000)
            except Exception:
                pass
            try:
                page.click('button:has-text("Reject all")', timeout=2000)
                page.wait_for_timeout(1000)
            except Exception:
                pass

            print(f"  Searching: {search_query}")
            page.fill('input[name="q"]', search_query)
            page.keyboard.press("Enter")
            page.wait_for_timeout(3000)

            print("  Scrolling results...")
            _scroll_results(page)

            urls = _collect_urls(page)
            if not urls:
                print("  No URLs found — check if Google Maps loaded correctly.")

            records: list[dict] = []
            for i, url in enumerate(urls, 1):
                print(f"  [{i}/{len(urls)}] {url[:60]}...")
                record = _visit_listing(page, url)
                if record:
                    records.append(record)
                    print(f"    → {record['Name']} | website: {record['Has Website']}")
                # Short delay between visits
                time.sleep(random.uniform(0.8, 1.5))

            # Save CSV
            df = pd.DataFrame(records, columns=CSV_COLUMNS)
            df.to_csv(csv_path, index=False, encoding="utf-8-sig")
            print(f"  Saved {len(records)} records → {csv_path}")

            return records

        finally:
            browser.close()
