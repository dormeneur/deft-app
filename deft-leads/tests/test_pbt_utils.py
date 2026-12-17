"""
Property-based tests for utils.py using hypothesis.

**Validates: Requirements 6.1, 6.6, 6.2, 6.7, 9.3, 9.4**
"""

import re

import pytest
from hypothesis import given, settings
from hypothesis import strategies as st

from utils import parse_review_count, parse_rating, sanitize_filename


# ---------------------------------------------------------------------------
# Property 4: Review Count Parsing Round-Trip
# ---------------------------------------------------------------------------
# For any non-negative integer n, formatting n as a plausible raw Google Maps
# review string and passing it to parse_review_count SHALL return n.
#
# Two representative formats are tested:
#   - "N,NNN reviews"  (comma-separated thousands, "reviews" suffix)
#   - "(N)"            (parenthesised, no suffix)
#
# **Validates: Requirements 6.1, 6.6**
# ---------------------------------------------------------------------------


def _format_with_commas(n: int) -> str:
    """Format an integer with comma thousands-separators, e.g. 1234 -> '1,234'."""
    return f"{n:,}"


@given(n=st.integers(min_value=0, max_value=10_000_000))
@settings(max_examples=500)
def test_property4_round_trip_reviews_suffix(n: int) -> None:
    """
    Property 4 (format: "N,NNN reviews"):
    parse_review_count(f"{n:,} reviews") == n for all non-negative integers n.

    **Validates: Requirements 6.1, 6.6**
    """
    raw = f"{_format_with_commas(n)} reviews"
    result = parse_review_count(raw)
    assert result == n, (
        f"Round-trip failed for n={n}: formatted as {raw!r}, got {result!r}"
    )


@given(n=st.integers(min_value=0, max_value=10_000_000))
@settings(max_examples=500)
def test_property4_round_trip_parenthesised(n: int) -> None:
    """
    Property 4 (format: "(N)"):
    parse_review_count(f"({n:,})") == n for all non-negative integers n.

    **Validates: Requirements 6.1, 6.6**
    """
    raw = f"({_format_with_commas(n)})"
    result = parse_review_count(raw)
    assert result == n, (
        f"Round-trip failed for n={n}: formatted as {raw!r}, got {result!r}"
    )


# ---------------------------------------------------------------------------
# Property 5: Rating Parsing Round-Trip
# ---------------------------------------------------------------------------
# For any float r in [1.0, 5.0], formatting r as "X.X stars" (one decimal
# place) and passing it to parse_rating SHALL return r.
#
# The format "X.X stars" is a representative Google Maps rating string.
# We round-trip via one decimal place to avoid floating-point precision
# issues that would make the test fragile (e.g. 4.300000000000001).
#
# **Validates: Requirements 6.2, 6.7**
# ---------------------------------------------------------------------------


@given(r=st.floats(min_value=1.0, max_value=5.0, allow_nan=False, allow_infinity=False))
@settings(max_examples=500)
def test_property5_round_trip_rating_stars_suffix(r: float) -> None:
    """
    Property 5 (format: "X.X stars"):
    parse_rating(f"{r:.1f} stars") == round(r, 1) for all floats r in [1.0, 5.0].

    We format with one decimal place and compare against the same rounded value
    to avoid floating-point representation mismatches.

    **Validates: Requirements 6.2, 6.7**
    """
    expected = round(r, 1)
    raw = f"{expected:.1f} stars"
    result = parse_rating(raw)
    assert result == expected, (
        f"Round-trip failed for r={r}: formatted as {raw!r}, got {result!r}"
    )


# ---------------------------------------------------------------------------
# Property 10: Filename Sanitization Safety
# ---------------------------------------------------------------------------
# For ALL arbitrary query strings, sanitize_filename SHALL return a non-empty
# string whose characters are restricted to lowercase letters, digits, and
# underscores (i.e. the output matches ^[a-z0-9_]+$).
#
# **Validates: Requirements 9.3, 9.4**
# ---------------------------------------------------------------------------

_SAFE_FILENAME_RE = re.compile(r"^[a-z0-9_]+$")


@given(query=st.text())
@settings(max_examples=1000)
def test_property10_sanitize_filename_output_is_safe(query: str) -> None:
    """
    Property 10 (Filename Sanitization Safety):
    For any string query, sanitize_filename(query) SHALL:
      - be non-empty, and
      - match ^[a-z0-9_]+$ (only lowercase alphanumerics and underscores).

    **Validates: Requirements 9.3, 9.4**
    """
    result = sanitize_filename(query)

    assert result, (
        f"sanitize_filename({query!r}) returned an empty string"
    )
    assert _SAFE_FILENAME_RE.match(result), (
        f"sanitize_filename({query!r}) returned {result!r}, "
        f"which does not match ^[a-z0-9_]+$"
    )
