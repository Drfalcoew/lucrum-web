#!/usr/bin/env python3
"""Print the CloudFront distribution id whose alias is lucrumweb.com.

Exit 0 and print the id when exactly one distribution matches.
Exit 2 when none match. Exit 3 when several match (ids on stderr).
Exit 4 when the list-distributions page is truncated.
"""
import json
import sys

WANTED = {"lucrumweb.com", "www.lucrumweb.com"}


def matching_ids(payload):
    listing = payload.get("DistributionList") or {}
    if listing.get("IsTruncated"):
        return "truncated", []
    items = listing.get("Items") or []
    matches = []
    for dist in items:
        aliases = ((dist.get("Aliases") or {}).get("Items")) or []
        lowered = {alias.lower().strip(".") for alias in aliases}
        if lowered & WANTED:
            matches.append(dist["Id"])
    return "ok", matches


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else None
    raw = open(path, encoding="utf-8").read() if path else sys.stdin.read()
    status, matches = matching_ids(json.loads(raw))
    if status == "truncated":
        print("TRUNCATED", file=sys.stderr)
        return 4
    if len(matches) == 1:
        print(matches[0])
        return 0
    if not matches:
        print("NONE", file=sys.stderr)
        return 2
    print(",".join(matches), file=sys.stderr)
    return 3


if __name__ == "__main__":
    sys.exit(main())
