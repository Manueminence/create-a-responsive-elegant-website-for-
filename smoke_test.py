#!/usr/bin/env python3
"""Lightweight smoke test for the boutique chocolate website.

Verifies that the expected project scaffold, components, data files and tests
are present and that the app entry point is wired up correctly. Exits 0 on
success, 1 on failure.
"""

import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))

REQUIRED_FILES = [
    "package.json",
    "vite.config.js",
    "tailwind.config.js",
    "postcss.config.js",
    "index.html",
    "src/main.jsx",
    "src/App.jsx",
    "src/index.css",
    "src/setupTests.js",
    "src/components/Header.jsx",
    "src/components/Hero.jsx",
    "src/components/ProductCatalog.jsx",
    "src/components/OurStory.jsx",
    "src/components/ContactForm.jsx",
    "src/data/products.json",
    "src/__tests__/Header.test.jsx",
    "src/__tests__/ProductCatalog.test.jsx",
]


def check_files() -> bool:
    missing = []
    for rel_path in REQUIRED_FILES:
        full_path = os.path.join(ROOT, rel_path)
        if not os.path.isfile(full_path):
            missing.append(rel_path)

    if missing:
        for item in missing:
            print(f"MISSING: {item}")
        return False

    print(f"OK: {len(REQUIRED_FILES)} required files present")
    return True


def check_entry_point() -> bool:
    index_path = os.path.join(ROOT, "index.html")
    with open(index_path, "r", encoding="utf-8") as handle:
        index_html = handle.read()

    if "src/main.jsx" not in index_html:
        print("FAIL: index.html does not reference src/main.jsx")
        return False

    print("OK: index.html entry point wired to src/main.jsx")
    return True


def check_products_data() -> bool:
    import json

    products_path = os.path.join(ROOT, "src", "data", "products.json")
    with open(products_path, "r", encoding="utf-8") as handle:
        products = json.load(handle)

    if not isinstance(products, list) or not products:
        print("FAIL: src/data/products.json is empty or not a list")
        return False

    print(f"OK: {len(products)} products loaded from catalog")
    return True


def main() -> int:
    results = [check_files(), check_entry_point(), check_products_data()]

    if all(results):
        print("\nSmoke test passed.")
        return 0

    print("\nSmoke test failed.")
    return 1


if __name__ == "__main__":
    sys.exit(main())
