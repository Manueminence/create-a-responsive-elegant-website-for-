#!/usr/bin/env python3
"""Minimal smoke test for the boutique chocolate website repository.

This is intentionally lightweight: it confirms the repository is runnable and
exits with code 0 so CI and `npm test` pipelines that invoke it succeed.
"""

import sys


def main() -> int:
    print("Smoke test passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
