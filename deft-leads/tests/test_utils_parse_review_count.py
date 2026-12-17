"""
Unit tests for parse_review_count in utils.py.

Requirements: 6.1, 6.3, 6.5
"""

import pytest
from utils import parse_review_count


class TestParseReviewCountNoneHandling:
    def test_none_input_returns_none(self):
        assert parse_review_count(None) is None

    def test_empty_string_returns_none(self):
        assert parse_review_count("") is None

    def test_no_digits_returns_none(self):
        assert parse_review_count("no reviews here") is None

    def test_whitespace_only_returns_none(self):
        assert parse_review_count("   ") is None


class TestParseReviewCountBasicFormats:
    def test_plain_integer(self):
        assert parse_review_count("42") == 42

    def test_integer_with_reviews_suffix(self):
        assert parse_review_count("1234 reviews") == 1234

    def test_integer_with_comma_separator(self):
        # "1,234 reviews" -> 1234  (Requirement 6.1)
        assert parse_review_count("1,234 reviews") == 1234

    def test_large_number_with_commas(self):
        assert parse_review_count("12,345") == 12345

    def test_parenthesized_number(self):
        # "(567)" -> 567  (Requirement 6.1)
        assert parse_review_count("(567)") == 567

    def test_parenthesized_number_with_commas(self):
        assert parse_review_count("(1,234)") == 1234

    def test_zero_reviews(self):
        assert parse_review_count("0") == 0

    def test_single_digit(self):
        assert parse_review_count("5") == 5


class TestParseReviewCountEdgeCases:
    def test_extracts_first_integer_when_multiple_present(self):
        # Should return the first integer found
        assert parse_review_count("123 of 456") == 123

    def test_number_embedded_in_text(self):
        assert parse_review_count("Based on 99 reviews") == 99

    def test_number_with_trailing_text(self):
        assert parse_review_count("500 ratings") == 500

    def test_number_with_leading_text(self):
        assert parse_review_count("Reviews: 250") == 250
