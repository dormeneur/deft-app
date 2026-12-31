"""
Unit tests for parse_rating in utils.py.

Requirements: 6.2, 6.4, 6.5
"""

import pytest
from utils import parse_rating


class TestParseRatingNoneHandling:
    def test_none_input_returns_none(self):
        assert parse_rating(None) is None

    def test_empty_string_returns_none(self):
        assert parse_rating("") is None

    def test_no_digits_returns_none(self):
        assert parse_rating("no rating here") is None

    def test_whitespace_only_returns_none(self):
        assert parse_rating("   ") is None


class TestParseRatingBasicFormats:
    def test_stars_suffix(self):
        # "4.5 stars" -> 4.5  (Requirement 6.2)
        assert parse_rating("4.5 stars") == 4.5

    def test_rated_out_of_format(self):
        # "Rated 4.2 out of 5" -> 4.2  (Requirement 6.2)
        assert parse_rating("Rated 4.2 out of 5") == 4.2

    def test_locale_comma_variant(self):
        # "4,5" -> 4.5  (Requirement 6.2 locale comma)
        assert parse_rating("4,5") == 4.5

    def test_plain_float(self):
        assert parse_rating("3.8") == 3.8

    def test_plain_integer_rating(self):
        assert parse_rating("5") == 5.0

    def test_integer_with_stars(self):
        assert parse_rating("5 stars") == 5.0

    def test_minimum_rating(self):
        assert parse_rating("1.0") == 1.0

    def test_maximum_rating(self):
        assert parse_rating("5.0") == 5.0


class TestParseRatingEdgeCases:
    def test_extracts_first_float_when_multiple_present(self):
        # Should return the first float found
        assert parse_rating("4.5 out of 5.0") == 4.5

    def test_rating_embedded_in_text(self):
        assert parse_rating("Rating: 3.9") == 3.9

    def test_locale_comma_in_longer_string(self):
        # "Rated 4,2 out of 5" -> 4.2
        assert parse_rating("Rated 4,2 out of 5") == 4.2

    def test_aria_label_style(self):
        # Typical Google Maps aria-label format
        assert parse_rating("4.7 stars") == 4.7
