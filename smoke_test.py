#!/usr/bin/env python3
"""Minimal smoke test for the boutique chocolate website scaffold.

Verifies that the expected project files are present and that the
package manifest is valid JSON. Exits 0 on success, 1 on failure.
"""

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent

REQUIRED_FILES = [
    "package.json",
    "vite.config.js",
    "index.html",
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


def main() -> int:
    missing = [name for name in REQUIRED_FILES if not (ROOT / name).is_file()]
    if missing:
        print("Missing required files:")
        for name in missing:
            print(f"  - {name}")
        return 1

    try:
        manifest = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        print(f"package.json could not be parsed: {exc}")
        return 1

    if not manifest.get("scripts", {}).get("test"):
        print("package.json is missing a test script")
        return 1

    print(f"Smoke test passed: {len(REQUIRED_FILES)} files present.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
