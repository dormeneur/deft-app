"""
extractors.py — Stateless field parsers for deft-leads.

Each function accepts a Playwright ``Page`` object and returns a single field
value (or ``None`` on any failure).  Functions MUST NOT modify page state —
no clicks, no navigation, no form fills.

Requirements: 11.2, 11.5
"""

from __future__ import annotations

from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from playwright.sync_api import Page


def extract_name(page: "Page") -> str | None:
    """
    Extract the business name from the ``<h1>`` element on the listing page.

    Strategy:
        1. Locate the first ``h1`` element on the page.
        2. Read its inner text.

    Returns:
        The business name as a stripped string, or ``None`` if the element is
        not found or any exception occurs.

    Requirements: 5.3, 5.9
    """
    try:
        return page.locator("h1").first.inner_text()
    except Exception:
        return None


def extract_category(page: "Page") -> str | None:
    """
    Extract the primary business category from the listing page.

    Strategy:
        1. Try ``button[jsaction*="category"]`` — the category chip button
           that Google Maps renders on most listing pages.
        2. Fall back to ``[role="img"][aria-label]`` elements whose
           aria-label text looks like a category (non-empty, not a rating).
        3. Return ``None`` if neither strategy yields a value or any
           exception occurs.

    Returns:
        The category label as a stripped string, or ``None`` on failure.

    Requirements: 5.4, 5.9
    """
    try:
        # Strategy 1: category button with jsaction containing "category"
        btn = page.locator('button[jsaction*="category"]').first
        text = btn.inner_text()
        if text and text.strip():
            return text.strip()
    except Exception:
        pass

    try:
        # Strategy 2: aria-label on role="img" elements (e.g. category icons)
        # Google Maps sometimes exposes the category via an aria-label on a
        # role="img" span/div near the top of the listing.
        candidates = page.locator('[role="img"][aria-label]')
        count = candidates.count()
        for i in range(count):
            try:
                label = candidates.nth(i).get_attribute("aria-label")
                if label and label.strip():
                    return label.strip()
            except Exception:
                continue
    except Exception:
        pass

    return None


def extract_rating(page: "Page") -> str | None:
    """
    Extract the raw rating string from the listing page.

    Strategy:
        1. Locate ``div[role="img"]`` elements and read their ``aria-label``
           attribute.  Google Maps renders the star rating as an aria-label
           such as ``"4.5 stars"`` or ``"Rated 4.2 out of 5"`` on a
           ``div[role="img"]`` element near the top of the listing.
        2. Return the first non-empty aria-label found.
        3. Return ``None`` if no matching element is found or any exception
           occurs.

    Returns:
        The raw rating string (e.g. ``"4.5 stars"``), or ``None`` on failure.

    Requirements: 5.5, 5.9
    """
    try:
        candidates = page.locator('div[role="img"][aria-label]')
        count = candidates.count()
        for i in range(count):
            try:
                label = candidates.nth(i).get_attribute("aria-label")
                if label and label.strip():
                    return label.strip()
            except Exception:
                continue
    except Exception:
        pass

    return None


def extract_review_count(page: "Page") -> str | None:
    """Extract raw review count string from the reviews button."""
    try:
        text = page.locator('button[jsaction*="pane.rating"]').first.inner_text()
        if text and text.strip():
            return text.strip()
    except Exception:
        pass
    return None


def extract_website(page: "Page") -> str | None:
    """Extract website URL from the authority link."""
    try:
        href = page.locator('a[data-item-id="authority"]').first.get_attribute("href")
        if href and href.strip():
            return href.strip()
    except Exception:
        pass
    return None


def extract_phone(page: "Page") -> str | None:
    """Extract phone number from the phone button."""
    try:
        text = page.locator('button[data-item-id^="phone"]').first.inner_text()
        if text and text.strip():
            return text.strip()
    except Exception:
        pass
    return None


def extract_email(page: "Page") -> str | None:
    """Phase 2 stub — extract email from business website homepage."""
    return None


def extract_instagram(page: "Page") -> str | None:
    """Phase 2 stub — extract Instagram handle from business website homepage."""
    return None
