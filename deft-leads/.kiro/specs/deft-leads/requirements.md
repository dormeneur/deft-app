# Requirements Document

## Introduction

deft-leads is a Google Maps lead scraper that collects local business data for sales outreach. It operates as a Python + Playwright desktop tool using a visible Chromium browser. The system accepts one or more search queries, scrolls Google Maps results, visits each business listing, extracts structured data, applies quality filters, and exports leads to CSV. Phase 1 covers Google Maps extraction only; Phase 2 (future) adds website enrichment for email and Instagram.

## Glossary

- **Scraper**: The `scraper.py` module that orchestrates the full pipeline for a single search query.
- **Extractor**: A function in `extractors.py` that reads a single field from a Playwright `Page` object.
- **Lead Record**: A dict/dataclass representing one business with all extracted and parsed fields.
- **Filter Engine**: The `_apply_filters` function in `scraper.py` that decides whether a record is kept.
- **CSV Writer**: The `_save_csv` function that persists filtered records to a CSV file via pandas.
- **Parser**: A function in `utils.py` that converts a raw DOM string to a typed Python value.
- **Query**: A search string passed to Google Maps (e.g. "best cafes bangkok").
- **Listing URL**: A Google Maps place URL matching the pattern `a[href*="/place/"]`.
- **Phase 1**: The current scope — Google Maps extraction only.
- **Phase 2**: Future scope — website homepage enrichment for email and Instagram.
- **Best Lead**: A record with `rating >= 4.2`, `review_count >= 50`, and `has_website == "No"`.
- **Human Delay**: A randomized sleep between `min_ms` and `max_ms` milliseconds to mimic human timing.

---

## Requirements

### Requirement 1: Browser Initialization and Navigation

**User Story:** As a lead researcher, I want the scraper to open a visible browser and navigate to Google Maps, so that I can monitor progress and intervene if Google shows a CAPTCHA or sign-in prompt.

#### Acceptance Criteria

1. WHEN `scrape_google_maps` is called, THE Scraper SHALL launch a Chromium browser with `headless=False` and `slow_mo=100`.
2. WHEN the browser launches, THE Scraper SHALL navigate to `https://www.google.com/maps` before performing any search.
3. WHEN a navigation timeout exceeds 60 seconds, THE Scraper SHALL catch the exception and log an error message without crashing.
4. THE Scraper SHALL close the browser in a `finally` block regardless of whether scraping succeeds or fails.

---

### Requirement 2: Search Query Execution

**User Story:** As a lead researcher, I want to submit a search query to Google Maps, so that the results panel shows relevant local businesses.

#### Acceptance Criteria

1. WHEN `scrape_google_maps` is called with a non-empty `search_query`, THE Scraper SHALL fill the Google Maps search input and press Enter.
2. WHEN the search is submitted, THE Scraper SHALL wait for the results panel to load before beginning to scroll.
3. THE Scraper SHALL support multiple sequential queries by being called once per query from `main.py`.
4. IF `search_query` is an empty string, THEN THE Scraper SHALL raise a `ValueError` with a descriptive message.

---

### Requirement 3: Results Panel Scrolling

**User Story:** As a lead researcher, I want the scraper to scroll the results panel until all listings are loaded, so that I collect as many leads as possible from a single search.

#### Acceptance Criteria

1. WHEN the results panel is loaded, THE Scraper SHALL scroll using `page.mouse.wheel(0, 10000)` to trigger lazy loading.
2. AFTER each scroll, THE Scraper SHALL wait between 2000ms and 4000ms before checking for new listings.
3. THE Scraper SHALL count `a[href*="/place/"]` elements after each scroll to detect new listings.
4. WHEN the listing count does not increase for 3 consecutive scroll attempts, THE Scraper SHALL stop scrolling and proceed to URL collection.
5. THE Scraper SHALL log the current listing count after each scroll iteration.

---

### Requirement 4: URL Collection and Deduplication

**User Story:** As a lead researcher, I want the scraper to collect all unique business URLs from the results panel, so that each business is visited exactly once.

#### Acceptance Criteria

1. AFTER scrolling is complete, THE Scraper SHALL collect all `href` attributes from `a[href*="/place/"]` elements.
2. THE Scraper SHALL deduplicate URLs so that each unique place URL appears at most once in the collection.
3. THE Scraper SHALL preserve the order of first occurrence when deduplicating.
4. THE Scraper SHALL log the total number of unique URLs collected before visiting listings.
5. IF a listing element throws an exception during `get_attribute`, THEN THE Scraper SHALL skip that element and continue.

---

### Requirement 5: Per-Listing Data Extraction

**User Story:** As a lead researcher, I want the scraper to visit each business listing and extract structured data, so that I have complete information for outreach.

#### Acceptance Criteria

1. FOR each collected URL, THE Scraper SHALL navigate to that URL and wait at least 4000ms for the page to load.
2. THE Scraper SHALL apply a Human Delay between 1500ms and 4000ms between consecutive listing visits.
3. THE Extractor SHALL extract the business name from the `h1` element.
4. THE Extractor SHALL extract the business category using role-based or aria-label selectors.
5. THE Extractor SHALL extract the rating as a raw string from a `div[role="img"]` aria-label or equivalent.
6. THE Extractor SHALL extract the review count as a raw string from a reviews button or equivalent element.
7. THE Extractor SHALL extract the website URL from `a[data-item-id="authority"]` or equivalent.
8. THE Extractor SHALL extract the phone number from `button[data-item-id^="phone"]` or equivalent.
9. IF any individual extractor throws an exception, THEN THE Extractor SHALL return `None` for that field without affecting other extractors.
10. IF a listing page navigation fails or times out, THEN THE Scraper SHALL log the error and skip that listing.

---

### Requirement 6: Data Parsing

**User Story:** As a lead researcher, I want raw DOM strings converted to typed values, so that I can filter and sort leads numerically.

#### Acceptance Criteria

1. THE Parser SHALL convert a raw review count string to a Python `int`, stripping commas and parentheses (e.g. `"1,234 reviews"` → `1234`, `"(567)"` → `567`).
2. THE Parser SHALL convert a raw rating string to a Python `float`, handling formats such as `"4.5 stars"`, `"Rated 4.2 out of 5"`, and locale-comma variants like `"4,5"`.
3. IF the raw review count string contains no digits, THEN THE Parser SHALL return `None`.
4. IF the raw rating string contains no recognizable float pattern, THEN THE Parser SHALL return `None`.
5. THE Parser SHALL return `None` when given `None` as input for either `parse_review_count` or `parse_rating`.
6. FOR ALL valid integer review counts `n`, serializing `n` to a plausible raw string and parsing it back SHALL return `n` (round-trip property).
7. FOR ALL valid float ratings `r` in [1.0, 5.0], serializing `r` to a plausible raw string and parsing it back SHALL return `r` (round-trip property).

---

### Requirement 7: Quality Filtering

**User Story:** As a lead researcher, I want low-quality and irrelevant businesses automatically excluded, so that my CSV contains only actionable leads.

#### Acceptance Criteria

1. THE Filter Engine SHALL exclude any record where `review_count` is `None`.
2. THE Filter Engine SHALL exclude any record where `review_count < 20`.
3. THE Filter Engine SHALL exclude any record where the listing page contains the text "Permanently closed".
4. THE Filter Engine SHALL include all records that pass the above exclusion rules, regardless of rating.
5. THE Scraper SHALL log how many records were excluded by filters after processing all listings for a query.

---

### Requirement 8: CSV Output

**User Story:** As a lead researcher, I want filtered leads saved to a CSV file, so that I can open them in Excel or import them into an outreach tool.

#### Acceptance Criteria

1. THE CSV Writer SHALL write filtered records to `{output_dir}/{sanitized_query}.csv` using pandas.
2. THE CSV Writer SHALL include these columns in order: `Name`, `Category`, `Rating`, `Reviews`, `Website`, `Has Website`, `Phone`, `Google Maps URL`.
3. THE CSV Writer SHALL set `Has Website` to `"Yes"` if a website URL was extracted, and `"No"` otherwise.
4. THE CSV Writer SHALL create the `output_dir` directory if it does not exist.
5. WHEN a query produces zero filtered records, THE CSV Writer SHALL still write an empty CSV with the correct headers.
6. FOR ALL valid Lead Records, serializing to CSV and reading back SHALL produce equivalent field values (round-trip property).

---

### Requirement 9: Multi-Query Support

**User Story:** As a lead researcher, I want to run multiple search queries in a single session, so that I can collect leads across different niches or locations without restarting the tool.

#### Acceptance Criteria

1. THE `main.py` entry point SHALL define a list of one or more search queries and call `scrape_google_maps` once per query.
2. WHEN multiple queries are run, THE Scraper SHALL produce a separate CSV file per query, named after the sanitized query string.
3. THE `sanitize_filename` function SHALL replace spaces and special characters with underscores and return a lowercase string safe for use as a filename.
4. FOR ALL query strings, `sanitize_filename` SHALL return a non-empty string containing only alphanumeric characters and underscores.

---

### Requirement 10: Anti-Detection Behavior

**User Story:** As a lead researcher, I want the scraper to behave like a human user, so that Google Maps does not block or CAPTCHA the session.

#### Acceptance Criteria

1. THE Scraper SHALL use a single browser instance per session (no parallel tabs or concurrent requests).
2. THE Scraper SHALL apply a Human Delay of between 1500ms and 4000ms between consecutive listing page visits.
3. THE Scraper SHALL use `slow_mo=100` on the Playwright browser to add 100ms between all browser actions.
4. THE Scraper SHALL NOT use headless mode (`headless=False` always).
5. THE Scraper SHALL NOT use proxies, fingerprint rotation, or concurrent scraping in Phase 1.

---

### Requirement 11: Module Responsibilities and Structure

**User Story:** As a developer, I want clear separation between scraping orchestration, field extraction, and utility functions, so that the codebase is maintainable and each module can be tested independently.

#### Acceptance Criteria

1. THE `scraper.py` module SHALL own browser lifecycle, navigation, scrolling, URL collection, filtering, and CSV writing.
2. THE `extractors.py` module SHALL contain only stateless functions that accept a `Page` object and return a single field value or `None`.
3. THE `utils.py` module SHALL contain only pure functions with no Playwright dependencies.
4. THE `main.py` module SHALL contain only the entry point and query list, with no scraping logic.
5. WHEN `extractors.py` functions are called, THEY SHALL NOT modify page state (no clicks, no navigation, no form fills).

---

### Requirement 12: Phase 2 — Website Enrichment (Future)

**User Story:** As a lead researcher, I want the scraper to visit each business website and extract email and Instagram information, so that I can personalize outreach without manual research.

#### Acceptance Criteria

1. WHERE Phase 2 is enabled, THE Scraper SHALL visit the website URL for each lead that has `has_website == "Yes"`.
2. WHERE Phase 2 is enabled, THE Extractor SHALL extract email addresses from the homepage using mailto links and regex patterns on visible text.
3. WHERE Phase 2 is enabled, THE Extractor SHALL extract Instagram handles or URLs from homepage links matching `instagram.com`.
4. WHERE Phase 2 is enabled, THE CSV Writer SHALL include `Email` and `Instagram` columns after the existing Phase 1 columns.
5. WHERE Phase 2 is enabled and no email is found, THE CSV Writer SHALL write an empty string for the `Email` field.
6. WHERE Phase 2 is enabled and no Instagram is found, THE CSV Writer SHALL write an empty string for the `Instagram` field.
