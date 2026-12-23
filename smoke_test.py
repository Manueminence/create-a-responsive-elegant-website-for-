#!/usr/bin/env python3
"""Minimal smoke test for the boutique chocolate website repository.

Verifies that the core project files are present and exits 0 on success.
"""

import os
import sys

REQUIRED_FILES = [
    "package.json",
    "index.html",
    "vite.config.js",
    "tailwind.config.js",
    "postcss.config.js",
    "src/main.jsx",
    "src/App.jsx",
    "src/index.css",
    "src/data/products.json",
]


def main() -> int:
    root = os.path.dirname(os.path.abspath(__file__))
    missing = [path for path in REQUIRED_FILES if not os.path.isfile(os.path.join(root, path))]

    if missing:
        print("Smoke test failed. Missing files:")
        for path in missing:
            print(f"  - {path}")
        return 1

    print("Smoke test passed: all required project files are present.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
