"""
utils.py — Pure helper functions for deft-leads.

No Playwright dependencies. All functions are stateless and side-effect-free.
"""

import re
import time
import random
from pathlib import Path


def parse_review_count(raw: str | None) -> int | None:
    """
    Parse a raw review count string to an integer.

    Strips commas, parentheses, and non-numeric suffixes, then extracts
    the first integer found.

    Examples:
        "1,234 reviews" -> 1234
        "(567)"         -> 567
        "42"            -> 42
        None            -> None
        "no reviews"    -> None

    Requirements: 6.1, 6.3, 6.5, 6.6
    """
    if raw is None:
        return None

    # Remove commas (thousands separators) and parentheses
    cleaned = raw.replace(",", "").replace("(", "").replace(")", "")

    # Extract the first sequence of digits
    match = re.search(r"\d+", cleaned)
    if match is None:
        return None

    return int(match.group())


def parse_rating(raw: str | None) -> float | None:
    """
    Parse a raw rating string to a float.

    Extracts the first float pattern found in the string. Handles locale-comma
    variants by normalising a comma between digits to a decimal point before
    matching.

    Examples:
        "4.5 stars"            -> 4.5
        "Rated 4.2 out of 5"   -> 4.2
        "4,5"                  -> 4.5   (locale comma variant)
        None                   -> None
        "no rating"            -> None

    Requirements: 6.2, 6.4, 6.5, 6.7
    """
    if raw is None:
        return None

    # Normalise locale-comma decimal separator: replace a comma that sits
    # between two digit characters with a period (e.g. "4,5" -> "4.5").
    # This must happen before the general comma-stripping used for review
    # counts, so we do it here with a targeted substitution.
    normalised = re.sub(r"(\d),(\d)", r"\1.\2", raw)

    # Extract the first float (digits with an optional decimal part)
    match = re.search(r"\d+(?:\.\d+)?", normalised)
    if match is None:
        return None

    return float(match.group())


def human_delay(min_ms: int = 1500, max_ms: int = 4000) -> None:
    """
    Sleep for a random duration between ``min_ms`` and ``max_ms`` milliseconds.

    Introduces a human-like pause between browser actions to reduce the
    likelihood of bot-detection by Google Maps.

    Args:
        min_ms: Lower bound of the sleep range in milliseconds (default 1500).
        max_ms: Upper bound of the sleep range in milliseconds (default 4000).

    Requirements: 5.2, 10.2
    """
    duration_ms = random.randint(min_ms, max_ms)
    time.sleep(duration_ms / 1000.0)


def ensure_output_dir(path: str) -> None:
    """
    Create the directory at ``path`` (and any missing parents) if it does not
    already exist.

    Uses ``pathlib.Path.mkdir`` with ``parents=True`` and ``exist_ok=True`` so
    the call is idempotent — calling it on an already-existing directory is a
    no-op.

    Args:
        path: The directory path to create.

    Requirements: 8.4
    """
    Path(path).mkdir(parents=True, exist_ok=True)


def sanitize_filename(query: str) -> str:
    """
    Convert an arbitrary query string into a safe, lowercase filename stem.

    Steps:
      1. Lowercase the input.
      2. Replace every character that is not alphanumeric with an underscore.
      3. Collapse consecutive underscores into a single underscore.
      4. Strip leading and trailing underscores.
      5. If the result is empty (e.g. the input contained only special
         characters), fall back to the literal string ``"query"``.

    Examples:
        "Best Cafes Bangkok"  -> "best_cafes_bangkok"
        "hello world!"        -> "hello_world"
        "  --test--  "        -> "test"
        "café & bar"          -> "caf_bar"
        ""                    -> "query"

    Requirements: 9.3, 9.4
    """
    # Step 1: lowercase
    result = query.lower()

    # Step 2: replace non-alphanumeric characters with underscores
    result = re.sub(r"[^a-z0-9]", "_", result)

    # Step 3: collapse consecutive underscores
    result = re.sub(r"_+", "_", result)

    # Step 4: strip leading/trailing underscores
    result = result.strip("_")

    # Step 5: fallback for empty result
    if not result:
        result = "query"

    return result
