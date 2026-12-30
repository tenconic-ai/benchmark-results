#!/usr/bin/env python3
"""Compare an Orange public reference with a compact improvement table.

The optional checker JSON files must be produced separately with the official
checker 1.3.0 and --max-decimal-places 6. This script cannot authenticate them.
"""

import argparse
import csv
import io
import json
import re
import sys
from decimal import Decimal, InvalidOperation
from pathlib import Path
from urllib.request import urlopen


COLUMNS = ["case", "team", "peak", "rank", "reference", "tenconic", "entries"]
CASE = re.compile(r"setX-\d{2}\Z")
OFFICIAL = ("https://gitlab.com/Orange-OpenSource/network-optimization-tools/"
            "challenge-roadef-2026/-/raw/main/qualification_results/loads_vector.csv.checker1.3.0")


def fail(message):
    raise ValueError(message)


def number(value, where):
    if isinstance(value, bool):
        fail(f"{where}: expected a decimal number")
    try:
        result = Decimal(str(value))
    except (InvalidOperation, TypeError):
        fail(f"{where}: expected a decimal number")
    if not result.is_finite() or not 0 <= result <= 1:
        fail(f"{where}: saturation must be a finite fraction from 0 to 1")
    return result


def positive_int(value, where):
    if not isinstance(value, str) or not re.fullmatch(r"[1-9]\d*", value):
        fail(f"{where}: expected a positive integer")
    return int(value)


def read_reference(path):
    cases = {}
    if path is None:
        with urlopen(OFFICIAL, timeout=30) as response:
            source = io.StringIO(response.read().decode("utf-8-sig"))
    else:
        source = path.open(encoding="utf-8-sig", newline="")
    with source as stream:
        reader = csv.reader(stream)
        header = next(reader, None)
        if not header or header[:2] != ["Instance", "Best team"]:
            fail("official CSV: expected Instance,Best team header")
        for row in reader:
            if len(row) < 3 or not CASE.fullmatch(row[0]) or not row[1].strip():
                fail("official CSV: malformed case or team")
            case = row[0]
            if case in cases:
                fail(f"official CSV: duplicate {case}")
            values = [number(v, f"official CSV {case}") for v in row[2:]]
            if any(a < b for a, b in zip(values, values[1:])):
                fail(f"official CSV {case}: vector is not descending")
            cases[case] = (row[1].strip(), values)
    if set(cases) != {f"setX-{n:02}" for n in range(1, 13)}:
        fail("expected all 12 Set X references")
    return cases


def read_table(path):
    cases = {}
    with path.open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream)
        if reader.fieldnames != COLUMNS:
            fail("orange.csv: expected columns " + ",".join(COLUMNS))
        for row in reader:
            case = row["case"]
            if not CASE.fullmatch(case):
                fail(f"orange.csv: malformed case {case!r}")
            if case in cases:
                fail(f"orange.csv: duplicate {case}")
            cases[case] = row
    if not cases:
        fail("orange.csv: no cases")
    return cases


def same_cases(reference, other, label):
    missing = sorted(reference.keys() - other.keys())
    extra = sorted(other.keys() - reference.keys())
    if missing or extra:
        fail(f"{label}: case set differs (missing={missing}, extra={extra})")


def read_checker_files(folder, reference):
    files = {}
    for path in folder.glob("setX-*-checker.json"):
        case = path.name.removesuffix("-checker.json")
        if case in files:
            fail(f"checker directory: duplicate {case}")
        files[case] = path
    same_cases(reference, files, "checker directory")
    return files


def verify(reference, table, checker_files=None):
    same_cases(reference, table, "orange.csv")
    for case in sorted(reference):
        team, baseline = reference[case]
        row = table[case]
        if row["team"] != team:
            fail(f"{case}: best team differs from official CSV")
        entries = positive_int(row["entries"], f"{case} entries")
        rank = positive_int(row["rank"], f"{case} rank")
        peak = number(row["peak"], f"{case} peak")
        old = number(row["reference"], f"{case} reference")
        new = number(row["tenconic"], f"{case} tenconic")
        if entries != len(baseline) or not 2 <= rank <= entries:
            fail(f"{case}: baseline length or rank differs")
        if peak != baseline[0] or old != baseline[rank - 1]:
            fail(f"{case}: official peak or first-difference reference differs")
        if not new < old:
            fail(f"{case}: claimed first difference is not a strict improvement")
        if checker_files is None:
            continue
        with checker_files[case].open(encoding="utf-8") as stream:
            result = json.load(stream, parse_float=Decimal)
        if not isinstance(result, dict) or result.get("valid") is not True:
            fail(f"{case}: checker result is not valid")
        saturations = result.get("saturations")
        if not isinstance(saturations, list) or len(saturations) != entries:
            fail(f"{case}: checker saturation vector length differs")
        candidate = []
        for item in saturations:
            if not isinstance(item, dict) or "sat" not in item:
                fail(f"{case}: malformed checker saturation")
            candidate.append(number(item["sat"], f"{case} checker saturation"))
        candidate.sort(reverse=True)
        differences = [i for i, (a, b) in enumerate(zip(baseline, candidate)) if a != b]
        if not differences or differences[0] + 1 != rank:
            fail(f"{case}: actual first-difference rank differs")
        if candidate[rank - 1] != new or baseline[rank - 1] != old:
            fail(f"{case}: first-difference values differ")
        if candidate[rank - 1] >= baseline[rank - 1]:
            fail(f"{case}: checker vector is not a strict lexicographic improvement")
        if candidate[0] != peak:
            fail(f"{case}: tied peak differs")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("official_csv", nargs="?", type=Path,
                        help="loads_vector.csv.checker1.3.0 (default: download from Orange)")
    parser.add_argument("--table", type=Path, default=Path(__file__).with_name("orange.csv"))
    parser.add_argument("--checker-dir", type=Path, help="fresh official checker JSON files by case")
    args = parser.parse_args()
    try:
        reference = read_reference(args.official_csv)
        table = read_table(args.table)
        checker_files = read_checker_files(args.checker_dir, reference) if args.checker_dir else None
        verify(reference, table, checker_files)
    except (OSError, ValueError, csv.Error, TypeError) as exc:
        print(f"FAIL: {exc}", file=sys.stderr)
        return 1
    if checker_files is None:
        print(f"PASS: {len(reference)} cases. PUBLIC REFERENCE & ARITHMETIC ONLY. "
              "Actual candidate scores and prefix equality are unverified.")
    else:
        print(f"PASS: {len(reference)} cases. Supplied checker JSON vectors match the "
              "table and strictly improve on the public reference. JSON origin and "
              "candidate authenticity are unverified.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
