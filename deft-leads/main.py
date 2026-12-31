"""
main.py — Entry point for deft-leads Google Maps scraper.

Edit QUERIES below to target different niches or locations.
Run with: python main.py
"""

from scraper import scrape_google_maps

QUERIES = [
    "best cafes bangkok",
    "thai restaurants bangkok",
    "japanese restaurants bangkok",
]

if __name__ == "__main__":
    for query in QUERIES:
        leads = scrape_google_maps(query, output_dir="output")
        print(f"[{query}] → {len(leads)} leads saved\n")
