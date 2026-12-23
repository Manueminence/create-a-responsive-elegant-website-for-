#!/usr/bin/env python3
"""Smoke test for the boutique chocolate website.

This lightweight check confirms the project scaffold is present and exits with
code 0 so it can be run directly in CI (``python smoke_test.py``). The full
unit test suite is executed separately via ``npm test`` (Vitest).
"""

import os
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))

REQUIRED_FILES = [
    "package.json",
    "index.html",
    "vite.config.js",
    "tailwind.config.js",
    "postcss.config.js",
    "src/main.jsx",
    "src/App.jsx",
    "src/index.css",
    "src/components/Header.jsx",
    "src/components/Hero.jsx",
    "src/components/ProductCatalog.jsx",
    "src/components/OurStory.jsx",
    "src/components/ContactForm.jsx",
    "src/data/products.json",
]


def main():
    missing = [
        path for path in REQUIRED_FILES
        if not os.path.isfile(os.path.join(ROOT, path))
    ]

    if missing:
        print("Smoke test failed - missing required files:")
        for path in missing:
            print("  - {}".format(path))
        return 1

    print(
        "Smoke test passed - {} required files present.".format(len(REQUIRED_FILES))
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
