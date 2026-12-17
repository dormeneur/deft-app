# Design Document: deft-leads — Google Maps Lead Scraper

## Overview

deft-leads is a Python + Playwright tool that scrapes Google Maps for local business leads, filters them by quality signals (rating, review count, website presence), and exports them to CSV. It operates in two phases: Phase 1 collects core business data directly from Google Maps; Phase 2 (future) visits each business website to extract email addresses and Instagram handles.

The tool is designed for semi-human, sequential operation — a single visible Chromium browser with human-like timing — to avoid Google Maps anti-bot detection while reliably collecting hundreds of leads per session.

## Architecture

```mermaid
graph TD
    A[main.py<br/>Entry Point] --> B[scraper.py<br/>Orchestrator]
    B --> C[Search & Scroll<br/>Collect URLs]
    C --> D[Visit Each Listing<br/>Extract Data]
    D --> E[extractors.py<br/>Field Parsers]
    D --> F[utils.py<br/>Helpers]
    E --> G[Filter Engine<br/>Quality Signals]
    G --> H[CSV Writer<br/>output/leads.csv]

    style A fill:#f9f,stroke:#333
    style B fill:#bbf,stroke:#333
    style H fill:#bfb,stroke:#333
```

## Sequence Diagrams

### Phase 1: Full Scraping Flow

```mermaid
sequenceDiagram
    participant M as main.py
    participant S as scraper.py
    participant PW as Playwright Browser
    participant GM as Google Maps
    participant E as extractors.py
    participant U as utils.py

    M->>S: scrape_google_maps(queries)
    S->>PW: launch(headless=False, slow_mo=100)
    S->>GM: goto("https://www.google.com/maps")
    S->>GM: fill(search_query) + Enter
    GM-->>PW: results panel loaded

    loop Scroll until no new results
        S->>PW: mouse.wheel(0, 10000)
        PW-->>S: listings count
    end

    S->>S: collect unique place URLs

    loop For each URL
        S->>GM: goto(url)
        GM-->>PW: business page loaded
        S->>E: extract_name(page)
        S->>E: extract_category(page)
        S->>E: extract_rating(page)
        S->>E: extract_review_count(page)
        S->>E: extract_website(page)
        S->>E: extract_phone(page)
        E-->>S: raw field values
        S->>U: parse_review_count(raw)
        S->>U: parse_rating(raw)
        U-->>S: typed values
        S->>S: apply_filters(record)
        S->>S: append to data list
    end

    S->>S: save_csv(data, output_path)
    S-->>M: done
```

### Phase 2: Website Enrichment (Future)

```mermaid
sequenceDiagram
    participant S as scraper.py
    participant W as Website
    participant E as extractors.py

    S->>W: goto(business_website_url)
    W-->>S: homepage HTML
    S->>E: extract_email(page)
    S->>E: extract_instagram(page)
    E-->>S: email, instagram_handle
    S->>S: update record
```

## Components and Interfaces

### main.py — Entry Point

**Purpose**: CLI entry point. Defines search queries and invokes the scraper.

**Interface**:
```python
# main.py
from scraper import scrape_google_maps

QUERIES = [
    "best cafes bangkok",
    "thai restaurants bangkok",
    "japanese restaurants bangkok",
]

if __name__ == "__main__":
    for query in QUERIES:
        scrape_google_maps(query, output_dir="output")
```

**Responsibilities**:
- Define one or more search queries
- Pass output directory to scraper
- Support running multiple queries sequentially

---

### scraper.py — Orchestrator

**Purpose**: Owns the full scraping pipeline for a single query. Manages the Playwright browser lifecycle, scrolling, URL collection, per-listing visits, filtering, and CSV output.

**Interface**:
```python
def scrape_google_maps(search_query: str, output_dir: str = "output") -> list[dict]:
    """
    Run the full pipeline for one search query.
    Returns list of filtered lead records.
    Saves CSV to output_dir/{sanitized_query}.csv
    """

def _scroll_results(page: Page) -> None:
    """Scroll the results panel until no new listings appear."""

def _collect_urls(page: Page) -> list[str]:
    """Collect unique place URLs from the results panel."""

def _visit_listing(page: Page, url: str) -> dict | None:
    """Visit a single listing page and return extracted raw data, or None on failure."""

def _apply_filters(record: dict) -> bool:
    """Return True if the record passes quality filters."""

def _save_csv(records: list[dict], filepath: str) -> None:
    """Save records to CSV using pandas."""
```

**Responsibilities**:
- Browser lifecycle (launch, close)
- Search navigation
- Scroll loop with stall detection
- URL deduplication
- Per-listing visit with error isolation
- Filter application
- CSV persistence

---

### extractors.py — Field Parsers

**Purpose**: Stateless functions that extract individual fields from a Playwright `Page` object. Each function is isolated and returns `None` on failure rather than raising.

**Interface**:
```python
def extract_name(page: Page) -> str | None:
    """Extract business name from h1."""

def extract_category(page: Page) -> str | None:
    """Extract primary business category."""

def extract_rating(page: Page) -> str | None:
    """Extract raw rating string (e.g. '4.5 stars')."""

def extract_review_count(page: Page) -> str | None:
    """Extract raw review count string (e.g. '1,234 reviews')."""

def extract_website(page: Page) -> str | None:
    """Extract website URL if present."""

def extract_phone(page: Page) -> str | None:
    """Extract phone number."""

# Phase 2 (future)
def extract_email(page: Page) -> str | None:
    """Extract email from business website homepage."""

def extract_instagram(page: Page) -> str | None:
    """Extract Instagram handle/URL from business website homepage."""
```

**Responsibilities**:
- Isolate selector fragility — each extractor fails independently
- Try multiple selector strategies per field (aria-label, role, data-item-id, href pattern)
- Return `None` on any exception, never raise
- No side effects on the page

---

### utils.py — Helpers

**Purpose**: Pure utility functions for parsing, sanitizing, and formatting data.

**Interface**:
```python
def parse_review_count(raw: str | None) -> int | None:
    """
    Parse raw review string to integer.
    e.g. "1,234 reviews" -> 1234
         "(567)" -> 567
         None -> None
    """

def parse_rating(raw: str | None) -> float | None:
    """
    Parse raw rating string to float.
    e.g. "4.5 stars" -> 4.5
         "Rated 4.2 out of 5" -> 4.2
         None -> None
    """

def sanitize_filename(query: str) -> str:
    """
    Convert a search query to a safe filename.
    e.g. "best cafes bangkok" -> "best_cafes_bangkok"
    """

def human_delay(min_ms: int = 1500, max_ms: int = 4000) -> None:
    """Sleep for a random duration in [min_ms, max_ms] to mimic human timing."""

def ensure_output_dir(path: str) -> None:
    """Create output directory if it does not exist."""
```

**Responsibilities**:
- Numeric parsing with locale-aware comma handling
- Filename sanitization
- Randomized human-like delays
- Directory creation

---

## Data Models

### Lead Record (Phase 1)

```python
from dataclasses import dataclass

@dataclass
class LeadRecord:
    name: str                  # Business name
    category: str              # Primary category (e.g. "Restaurant")
    rating: float | None       # Numeric rating (e.g. 4.5)
    review_count: int | None   # Number of reviews (e.g. 1234)
    website: str | None        # Website URL or None
    has_website: str           # "Yes" or "No"
    phone: str | None          # Phone number string
    maps_url: str              # Google Maps place URL
    # Phase 2 fields (future):
    # email: str | None
    # instagram: str | None
```

### CSV Output Schema

| Column | Type | Notes |
|---|---|---|
| Name | string | Business name |
| Category | string | Primary category |
| Rating | float | e.g. 4.5 |
| Reviews | int | e.g. 1234 |
| Website | string | URL or empty |
| Has Website | string | "Yes" / "No" |
| Phone | string | Phone number or empty |
| Google Maps URL | string | Full place URL |

Phase 2 additions (future):

| Column | Type | Notes |
|---|---|---|
| Email | string | Extracted from website homepage |
| Instagram | string | Handle or URL from website homepage |

---

## Filtering Logic

Filters are applied after extracting all fields from a listing. A record is **excluded** if any of the following are true:

```python
FILTER_MIN_REVIEWS = 20       # Skip businesses with fewer than 20 reviews
FILTER_MIN_RATING = 0.0       # No minimum rating for inclusion (all pass)
LEAD_SCORE_MIN_REVIEWS = 50   # "Best lead" threshold
LEAD_SCORE_MIN_RATING = 4.2   # "Best lead" threshold
```

**Exclusion rules** (record is dropped):
1. `review_count is None` — could not parse review count
2. `review_count < 20` — too few reviews, low credibility
3. Business is permanently closed (detected via page text "Permanently closed")

**Lead quality scoring** (informational, not a filter):
- A record is a "best lead" if: `rating >= 4.2 AND review_count >= 50 AND has_website == "No"`
- This can be used for sorting or a future `Lead Score` column

---

## Algorithmic Pseudocode

### Main Scroll Loop

```python
def _scroll_results(page: Page) -> None:
    previous_count = 0
    stall_count = 0
    MAX_STALLS = 3

    while stall_count < MAX_STALLS:
        page.mouse.wheel(0, 10000)
        human_delay(2000, 4000)

        listings = page.locator('a[href*="/place/"]')
        current_count = listings.count()

        if current_count == previous_count:
            stall_count += 1
        else:
            stall_count = 0
            previous_count = current_count

        print(f"Listings found: {current_count}")
```

**Preconditions:**
- `page` is on the Google Maps search results view
- Results panel is visible and loaded

**Postconditions:**
- Scroll has reached the end of available results (or stalled `MAX_STALLS` times)
- All lazily-loaded listings are now in the DOM

**Loop Invariant:**
- `previous_count` always reflects the listing count from the previous iteration
- `stall_count` increments only when no new listings appear

---

### URL Collection with Deduplication

```python
def _collect_urls(page: Page) -> list[str]:
    seen = set()
    urls = []
    listings = page.locator('a[href*="/place/"]')

    for i in range(listings.count()):
        try:
            href = listings.nth(i).get_attribute("href")
            if href and href not in seen:
                seen.add(href)
                urls.append(href)
        except Exception:
            pass

    return urls
```

**Postconditions:**
- All returned URLs are unique
- Order is preserved (first occurrence wins)

---

### Filter Application

```python
def _apply_filters(record: dict) -> bool:
    review_count = record.get("review_count")
    if review_count is None:
        return False
    if review_count < FILTER_MIN_REVIEWS:
        return False
    if record.get("permanently_closed"):
        return False
    return True
```

---

## Key Functions with Formal Specifications

### `parse_review_count(raw: str | None) -> int | None`

**Preconditions:**
- `raw` is either `None` or a string from the Google Maps DOM

**Postconditions:**
- Returns `None` if `raw` is `None` or no digits are found
- Returns a non-negative integer if digits are found
- Comma separators are stripped before parsing (e.g. "1,234" → 1234)
- Parentheses are stripped (e.g. "(567)" → 567)

**Loop Invariants:** N/A (no loops)

---

### `parse_rating(raw: str | None) -> float | None`

**Preconditions:**
- `raw` is either `None` or a string from the Google Maps DOM (e.g. aria-label value)

**Postconditions:**
- Returns `None` if `raw` is `None` or no float pattern is found
- Returns a float in range [1.0, 5.0] if a valid rating is found
- Handles formats: "4.5 stars", "Rated 4.2 out of 5", "4,5" (locale comma)

---

### `scrape_google_maps(search_query: str, output_dir: str) -> list[dict]`

**Preconditions:**
- `search_query` is a non-empty string
- `output_dir` is a writable directory path (created if absent)

**Postconditions:**
- Returns a list of dicts, each representing a filtered lead record
- A CSV file is written to `output_dir/{sanitized_query}.csv`
- All records in the returned list pass `_apply_filters`
- Browser is closed regardless of success or failure (try/finally)

---

## Example Usage

```python
# Single query
from scraper import scrape_google_maps

leads = scrape_google_maps("best cafes bangkok", output_dir="output")
print(f"Collected {len(leads)} leads")

# Multiple queries (main.py pattern)
QUERIES = [
    "best cafes bangkok",
    "thai restaurants bangkok",
    "japanese restaurants bangkok",
    "italian restaurants bangkok",
    "fine dining bangkok",
    "brunch cafes bangkok",
]

for query in QUERIES:
    leads = scrape_google_maps(query, output_dir="output")
    print(f"[{query}] → {len(leads)} leads saved")
```

---

## Error Handling

### Selector Failures

**Condition**: Google Maps changes a CSS selector or aria-label pattern.
**Response**: Each `extract_*` function in `extractors.py` wraps its logic in `try/except Exception` and returns `None`.
**Recovery**: The record is still created with `None` for that field. If a critical field (e.g. name) is `None`, the record is silently skipped.

### Navigation Timeout

**Condition**: `page.goto(url)` exceeds the 60-second timeout.
**Response**: The exception is caught in the per-listing loop in `scraper.py`.
**Recovery**: The listing is skipped; scraping continues with the next URL.

### Scroll Stall

**Condition**: `mouse.wheel` no longer produces new listings (end of results or DOM issue).
**Response**: `stall_count` increments; loop exits after `MAX_STALLS = 3` consecutive stalls.
**Recovery**: Proceeds to URL collection with whatever listings were found.

### CAPTCHA / Sign-in Prompt

**Condition**: Google detects automated behavior and shows a CAPTCHA or sign-in wall.
**Response**: The scraper does not auto-solve CAPTCHAs. The visible browser allows the user to intervene manually.
**Recovery**: User resolves the prompt; scraping can resume. Long-term mitigation: increase `human_delay` values.

### Output Directory Missing

**Condition**: `output_dir` does not exist.
**Response**: `ensure_output_dir()` in `utils.py` creates it before the CSV write.
**Recovery**: Transparent to the caller.

---

## Anti-Detection Approach

| Technique | Implementation |
|---|---|
| Visible browser | `headless=False` |
| Slow motion | `slow_mo=100` (100ms between actions) |
| Human-like delays | `human_delay(1500, 4000)` between page visits |
| Single browser | No concurrency, no parallel tabs |
| Sequential scraping | One listing at a time |
| No proxies | Not needed for hundreds of leads |
| No fingerprint rotation | Not needed at this scale |

---

## Phase Scope

### Phase 1 (Current)
- Search Google Maps with one or more queries
- Scroll results panel to load all listings
- Collect unique place URLs
- Visit each listing and extract: Name, Category, Rating, Reviews, Website, Phone, Maps URL
- Apply quality filters (min 20 reviews, skip permanently closed)
- Export to CSV

### Phase 2 (Future)
- For each lead with a website URL, visit the homepage
- Extract email addresses (regex on page text/mailto links)
- Extract Instagram handle/URL (regex on page links)
- Add `Email` and `Instagram` columns to CSV output
- Implement `extract_email()` and `extract_instagram()` in `extractors.py`

---

## Testing Strategy

### Unit Testing Approach

Test pure utility functions in `utils.py` and extractor parsing logic with concrete examples:
- `parse_review_count`: various raw string formats, None input, edge cases
- `parse_rating`: various raw string formats, locale variants, None input
- `sanitize_filename`: special characters, spaces, unicode
- `_apply_filters`: records at boundary values (exactly 20 reviews, exactly 4.2 rating)

### Property-Based Testing Approach

**Property Test Library**: `hypothesis`

Properties that should hold for all valid inputs:
- Round-trip: any integer review count serialized to a plausible raw string and parsed back should return the original value
- Filter monotonicity: if a record passes filters with `review_count = N`, it also passes with `review_count = N + 1`
- Deduplication: `_collect_urls` result contains no duplicate URLs regardless of input

### Integration Testing Approach

- Mock Playwright `Page` objects to test extractor functions without a live browser
- Test the full `scrape_google_maps` pipeline with a recorded HTML fixture

---

## Performance Considerations

- Target: 300–500 leads per session
- Per-listing visit time: ~4–8 seconds (including `human_delay`)
- Estimated time for 300 listings: ~25–40 minutes
- No parallelism by design (anti-detection constraint)
- CSV is written once at the end of each query run (not incrementally)

Future improvement: write CSV incrementally (append after each listing) to avoid data loss on crash.

---

## Security Considerations

- No credentials stored or transmitted
- No proxy credentials
- Output CSV may contain PII (phone numbers, business names) — store locally only
- Do not commit `output/` directory to version control

---

## Dependencies

```
playwright>=1.40.0
pandas>=2.0.0
hypothesis>=6.0.0   # for property-based tests (dev dependency)
```

Project structure:
```
deft-leads/
├── main.py
├── scraper.py
├── extractors.py
├── utils.py
├── requirements.txt
├── output/          # gitignored, CSV files written here
└── data/            # reserved for future use (fixtures, etc.)
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: URL Deduplication Correctness

*For any* list of place URLs (including lists with duplicates), `_collect_urls` SHALL return a list where each URL appears at most once, and every URL that appeared in the input appears in the output.

**Validates: Requirement 4.2**

---

### Property 2: URL Deduplication Order Preservation

*For any* list of place URLs with duplicates, `_collect_urls` SHALL return URLs in the order of their first occurrence in the input — no URL appears before another URL that was first seen earlier.

**Validates: Requirement 4.3**

---

### Property 3: Extractor Exception Isolation

*For any* extractor function in `extractors.py` and any `Page` mock that raises an exception on any method call, the extractor SHALL return `None` and SHALL NOT propagate the exception to the caller.

**Validates: Requirement 5.9**

---

### Property 4: Review Count Parsing Round-Trip

*For any* non-negative integer `n`, formatting `n` as a plausible raw Google Maps review string (e.g. `"1,234 reviews"`, `"(567)"`) and passing it to `parse_review_count` SHALL return `n`.

**Validates: Requirements 6.1, 6.6**

---

### Property 5: Rating Parsing Round-Trip

*For any* float `r` in the range [1.0, 5.0] (rounded to one decimal place), formatting `r` as a plausible raw Google Maps rating string (e.g. `"4.5 stars"`, `"Rated 4.2 out of 5"`) and passing it to `parse_rating` SHALL return `r`.

**Validates: Requirements 6.2, 6.7**

---

### Property 6: Filter Exclusion by Review Count

*For any* Lead Record where `review_count` is `None` or `review_count < 20`, `_apply_filters` SHALL return `False` (the record is excluded).

**Validates: Requirements 7.1, 7.2**

---

### Property 7: Filter Inclusion for Passing Records

*For any* Lead Record where `review_count >= 20` and `permanently_closed` is `False`, `_apply_filters` SHALL return `True` (the record is included).

**Validates: Requirement 7.4**

---

### Property 8: Has Website Field Correctness

*For any* Lead Record, the `has_website` field SHALL equal `"Yes"` if and only if the `website` field is a non-empty, non-None string; otherwise it SHALL equal `"No"`.

**Validates: Requirement 8.3**

---

### Property 9: CSV Serialization Round-Trip

*For any* list of valid Lead Records, writing them to CSV with `_save_csv` and reading the CSV back with pandas SHALL produce rows with field values equivalent to the original records (same name, category, rating, reviews, website, has_website, phone, maps_url).

**Validates: Requirement 8.6**

---

### Property 10: Filename Sanitization Safety

*For any* non-empty query string, `sanitize_filename` SHALL return a non-empty string containing only lowercase alphanumeric characters (`a-z`, `0-9`) and underscores (`_`), with no spaces or special characters.

**Validates: Requirements 9.3, 9.4**
