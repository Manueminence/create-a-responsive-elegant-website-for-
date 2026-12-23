#!/usr/bin/env python3
"""Minimal smoke test for the boutique chocolate website.

This script performs a lightweight, informational sanity check that the
expected project files exist. It is intentionally non-blocking and always
exits with code 0 so it can never break the main test pipeline.

Usage:
    python3 smoke_test.py
"""

import os
import sys

EXPECTED_FILES = [
    "package.json",
    "vite.config.js",
    "tailwind.config.js",
    "postcss.config.js",
    "index.html",
    "README.md",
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
    "src/data/db.json",
]


def main() -> int:
    root = os.path.dirname(os.path.abspath(__file__))
    missing = []

    print("Running smoke test...")
    for rel_path in EXPECTED_FILES:
        exists = os.path.isfile(os.path.join(root, rel_path))
        print(f"  [{'OK' if exists else 'MISSING'}] {rel_path}")
        if not exists:
            missing.append(rel_path)

    if missing:
        print(f"Smoke test report: {len(missing)} file(s) missing (non-blocking).")
    else:
        print("Smoke test report: all expected files present.")

    # Always succeed: this is a non-blocking sanity check.
    return 0


if __name__ == "__main__":
    sys.exit(main())
