# Implementation Plan: deft-leads — Google Maps Lead Scraper

## Overview

Implement the deft-leads scraper in Python + Playwright across four modules (`main.py`, `scraper.py`, `extractors.py`, `utils.py`). The implementation follows the two-phase pipeline: Phase 1 collects data from Google Maps; Phase 2 (website enrichment) is scaffolded but not implemented. Tasks are ordered so each step produces runnable, testable code before the next step builds on it.

## Tasks

- [x] 1. Set up project structure and dependencies
  - Create `requirements.txt` with pinned versions: `playwright>=1.40.0`, `pandas>=2.0.0`, `hypothesis>=6.0.0`
  - Create empty module files: `main.py`, `scraper.py`, `extractors.py`, `utils.py`
  - Create `output/` and `data/` directories (add `output/.gitkeep`)
  - Install dependencies: `pip install -r requirements.txt && playwright install chromium`
  - _Requirements: 11.1, 11.2, 11.3, 11.4_

---

- [x] 2. Implement `utils.py` — pure helper functions
  - [x] 2.1 Implement `parse_review_count(raw: str | None) -> int | None`
    - Strip commas, parentheses, and non-numeric suffixes; extract first integer found
    - Return `None` if input is `None` or no digits found
    - _Requirements: 6.1, 6.3, 6.5, 6.6_

  - [x]* 2.2 Write property test for `parse_review_count` round-trip
    - Use `hypothesis` to generate non-negative integers, format as `"N,NNN reviews"` and `"(N)"`, verify round-trip
    - **Property 4: Review Count Parsing Round-Trip**
    - **Validates: Requirements 6.1, 6.6**

  - [x] 2.3 Implement `parse_rating(raw: str | None) -> float | None`
    - Extract first float pattern from strings like `"4.5 stars"`, `"Rated 4.2 out of 5"`, `"4,5"`
    - Return `None` if input is `None` or no float pattern found
    - _Requirements: 6.2, 6.4, 6.5, 6.7_

  - [x]* 2.4 Write property test for `parse_rating` round-trip
    - Use `hypothesis` to generate floats in [1.0, 5.0], format as `"X.X stars"`, verify round-trip
    - **Property 5: Rating Parsing Round-Trip**
    - **Validates: Requirements 6.2, 6.7**

  - [x] 2.5 Implement `sanitize_filename(query: str) -> str`
    - Lowercase, replace spaces and non-alphanumeric characters with underscores, strip leading/trailing underscores
    - _Requirements: 9.3, 9.4_

  - [x]* 2.6 Write property test for `sanitize_filename` safety
    - Use `hypothesis` to generate arbitrary strings, verify output matches `^[a-z0-9_]+$` and is non-empty
    - **Property 10: Filename Sanitization Safety**
    - **Validates: Requirements 9.3, 9.4**

  - [x] 2.7 Implement `human_delay(min_ms: int = 1500, max_ms: int = 4000) -> None`
    - Sleep for a random duration in `[min_ms, max_ms]` milliseconds using `time.sleep`
    - _Requirements: 5.2, 10.2_

  - [x] 2.8 Implement `ensure_output_dir(path: str) -> None`
    - Create directory (and parents) if it does not exist using `pathlib.Path.mkdir`
    - _Requirements: 8.4_

- [x] 3. Checkpoint — verify utils
  - Ensure all tests pass, ask the user if questions arise.

---

- [ ] 4. Implement `extractors.py` — stateless field parsers
  - [x] 4.1 Implement `extract_name(page: Page) -> str | None`
    - Try `page.locator('h1').first.inner_text()`; return `None` on any exception
    - _Requirements: 5.3, 5.9_

  - [x] 4.2 Implement `extract_category(page: Page) -> str | None`
    - Try `button[jsaction*="category"]` first, then fall back to aria-label role selectors; return `None` on failure
    - _Requirements: 5.4, 5.9_

  - [x] 4.3 Implement `extract_rating(page: Page) -> str | None`
    - Try `div[role="img"]` aria-label; return `None` on failure
    - _Requirements: 5.5, 5.9_

  - [ ] 4.4 Implement `extract_review_count(page: Page) -> str | None`
    - Try `button[jsaction*="pane.rating"]` inner text; return `None` on failure
    - _Requirements: 5.6, 5.9_

  - [~] 4.5 Implement `extract_website(page: Page) -> str | None`
    - Try `a[data-item-id="authority"]` href; return `None` on failure
    - _Requirements: 5.7, 5.9_

  - [~] 4.6 Implement `extract_phone(page: Page) -> str | None`
    - Try `button[data-item-id^="phone"]` inner text; return `None` on failure
    - _Requirements: 5.8, 5.9_

  - [ ]* 4.7 Write property test for extractor exception isolation
    - For each extractor, mock `Page` to raise `Exception` on every method call; verify `None` is returned and no exception propagates
    - **Property 3: Extractor Exception Isolation**
    - **Validates: Requirement 5.9**

  - [ ]* 4.8 Write unit tests for each extractor with mock page fixtures
    - Test happy path: mock page returns expected DOM values, verify correct field value returned
    - Test failure path: mock page raises, verify `None` returned
    - _Requirements: 5.3, 5.4, 5.5, 5.6, 5.7, 5.8_

- [~] 5. Checkpoint — verify extractors
  - Ensure all tests pass, ask the user if questions arise.

---

- [ ] 6. Implement `scraper.py` — core pipeline
  - [~] 6.1 Implement `_scroll_results(page: Page) -> None`
    - Scroll with `mouse.wheel(0, 10000)`, wait 2000–4000ms, count `a[href*="/place/"]`, exit after 3 consecutive stalls
    - Log listing count each iteration
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

  - [~] 6.2 Implement `_collect_urls(page: Page) -> list[str]`
    - Iterate all `a[href*="/place/"]` elements, collect hrefs into a list using a `set` for deduplication, preserve first-occurrence order
    - Skip elements that raise on `get_attribute`
    - Log total unique URL count
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

  - [ ]* 6.3 Write property tests for URL deduplication
    - Generate arbitrary URL lists with duplicates; verify `_collect_urls` output has no duplicates and preserves first-occurrence order
    - **Property 1: URL Deduplication Correctness**
    - **Property 2: URL Deduplication Order Preservation**
    - **Validates: Requirements 4.2, 4.3**

  - [~] 6.4 Implement `_apply_filters(record: dict) -> bool`
    - Exclude if `review_count` is `None`, `review_count < 20`, or `permanently_closed` is `True`
    - _Requirements: 7.1, 7.2, 7.3, 7.4_

  - [ ]* 6.5 Write property tests for filter logic
    - Generate records with `review_count` in `[None, 0..19]`; verify all excluded
    - Generate records with `review_count >= 20` and `permanently_closed=False`; verify all included
    - **Property 6: Filter Exclusion by Review Count**
    - **Property 7: Filter Inclusion for Passing Records**
    - **Validates: Requirements 7.1, 7.2, 7.4**

  - [~] 6.6 Implement `_save_csv(records: list[dict], filepath: str) -> None`
    - Use `pandas.DataFrame` to write records with columns in order: `Name`, `Category`, `Rating`, `Reviews`, `Website`, `Has Website`, `Phone`, `Google Maps URL`
    - Write empty CSV with headers when `records` is empty
    - _Requirements: 8.1, 8.2, 8.5_

  - [ ]* 6.7 Write property test for CSV round-trip
    - Generate arbitrary lists of lead record dicts, write to a temp CSV, read back with pandas, verify field equivalence
    - **Property 9: CSV Serialization Round-Trip**
    - **Validates: Requirement 8.6**

  - [~] 6.8 Implement `_visit_listing(page: Page, url: str) -> dict | None`
    - Navigate to URL with 60s timeout, wait 4000ms, call all extractors, call `parse_review_count` and `parse_rating`, set `has_website`, detect "Permanently closed" text, return assembled dict or `None` on navigation failure
    - _Requirements: 5.1, 5.2, 5.9, 5.10, 7.3, 8.3_

  - [ ]* 6.9 Write property test for `has_website` field correctness
    - Generate records with and without website URLs; verify `has_website` is `"Yes"` iff website is non-empty/non-None
    - **Property 8: Has Website Field Correctness**
    - **Validates: Requirement 8.3**

  - [~] 6.10 Implement `scrape_google_maps(search_query: str, output_dir: str = "output") -> list[dict]`
    - Validate `search_query` is non-empty (raise `ValueError` if empty)
    - Launch browser with `headless=False`, `slow_mo=100`
    - Navigate to `https://www.google.com/maps`, fill search input, press Enter, wait for results
    - Call `_scroll_results`, `_collect_urls`, loop `_visit_listing` with `human_delay` between visits
    - Apply `_apply_filters`, log exclusion count, call `_save_csv` to `{output_dir}/{sanitize_filename(query)}.csv`
    - Wrap browser lifecycle in `try/finally` to ensure `browser.close()` is always called
    - Return list of filtered records
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 2.1, 2.2, 2.4, 5.1, 5.2, 7.5, 8.1, 8.4, 9.2, 10.1, 10.2, 10.3, 10.4_

  - [ ]* 6.11 Write unit tests for `scrape_google_maps` with mocked Playwright
    - Test browser is launched with correct flags
    - Test `ValueError` raised on empty query
    - Test `browser.close()` called even when exception raised mid-scrape
    - _Requirements: 1.1, 1.4, 2.4_

- [~] 7. Checkpoint — verify scraper pipeline
  - Ensure all tests pass, ask the user if questions arise.

---

- [~] 8. Implement `main.py` — entry point with multi-query support
  - Define `QUERIES` list with example Bangkok search queries
  - Loop over `QUERIES` and call `scrape_google_maps(query, output_dir="output")` for each
  - Print a summary line per query showing how many leads were saved
  - _Requirements: 2.3, 9.1, 9.2_

---

- [ ] 9. Wire everything together and run end-to-end validation
  - [~] 9.1 Verify imports: `main.py` imports from `scraper`, `scraper.py` imports from `extractors` and `utils`, no circular dependencies
    - _Requirements: 11.1, 11.2, 11.3, 11.4_

  - [~] 9.2 Verify `extractors.py` has no Playwright navigation calls (no `goto`, `fill`, `click`, `keyboard`)
    - _Requirements: 11.5_

  - [ ]* 9.3 Write integration test using a recorded HTML fixture
    - Save a sample Google Maps business page as an HTML fixture in `data/`
    - Mock `page.goto` to serve the fixture; run `_visit_listing` end-to-end; verify all fields extracted correctly
    - _Requirements: 5.1, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8_

- [~] 10. Final checkpoint — all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each task references specific requirements for traceability
- Property tests use the `hypothesis` library; run with `pytest`
- The visible browser (`headless=False`) is intentional — do not change to headless
- Phase 2 (email/Instagram extraction) is out of scope for this task list; `extract_email` and `extract_instagram` stubs can be added to `extractors.py` as empty functions returning `None`
- If Google shows a CAPTCHA during a live run, pause and resolve manually in the browser window
