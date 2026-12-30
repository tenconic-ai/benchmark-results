#!/usr/bin/env python3
"""Check Renault C weighted costs against the cited public tables.

Only the three public URLs below are fetched. Local files are never uploaded.
Optional reports must come from a separate run of the Renault checker.
"""
import argparse
import csv
import json
import re
import sys
from decimal import Decimal, InvalidOperation
from pathlib import Path
from urllib.request import urlopen

FINAL = "https://roadef.org/challenge/2022/en/finalresult.php"
COMMENT = "https://api.github.com/repos/renault-iaa/challenge-roadef-2022/issues/comments/"
COLUMNS = ["case", "final", "reference", "tenconic", "difference", "source"]


def get(url):
    with urlopen(url, timeout=30) as response:
        return response.read().decode("utf-8", errors="replace")


def add(mapping, case, value):
    if not re.fullmatch(r"[A-Z]{2}[23]?", case) or case in mapping:
        raise ValueError(f"Unexpected or duplicate case {case!r}")
    if not re.fullmatch(r"[1-9][0-9]*", value):
        raise ValueError(f"{case}: expected a positive integer")
    mapping[case] = int(value)


def public_tables():
    final = {}
    html = get(FINAL).split("Dataset C</b>", 1)[-1].split("Dataset X", 1)[0]
    for case, value in re.findall(r"<td>([A-Z]{2}[23]?)</td>\s*<td>(\d+)</td>", html):
        add(final, case, value)
    if len(final) != 50:
        raise ValueError("Could not read the 50 official Set C results")
    tables = {"final": final}
    for key, comment, label, count, column in [
        ("2024-06-06", "2152275336", "dataset_C", 50, 2),
        ("2025-07-15", "3073063348", "instanciasC", 16, 6),
    ]:
        rows = {}
        for line in json.loads(get(COMMENT + comment))["body"].splitlines():
            fields = [v.strip() for v in line.strip().strip("|").split("|")]
            if fields[0] == label:
                add(rows, fields[1], fields[column])
        if len(rows) != count or not rows.keys() <= final.keys():
            raise ValueError(f"{key}: unexpected Set C coverage")
        tables[key] = rows
    return tables


def check_report(path, expected):
    with path.open(encoding="utf-8-sig", newline="") as stream:
        rows = list(csv.DictReader(stream, delimiter=";"))
    if len(rows) != 1 or "objective function" not in rows[0] or "scope" in rows[0]:
        raise ValueError(f"{path.name}: missing feasible cost report")
    if Decimal(rows[0]["objective function"]) != expected:
        raise ValueError(f"{path.name}: checker cost differs from claim")


def verify(table, reports):
    tables = public_tables()
    claims = {}
    with table.open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream)
        if reader.fieldnames != COLUMNS:
            raise ValueError("Unexpected Renault CSV columns")
        for row in reader:
            case = row["case"]
            add(claims, case, row["tenconic"])
            available = {k: v[case] for k, v in tables.items() if case in v}
            best = min(available.values())
            if (int(row["final"]) != tables["final"][case] or int(row["reference"]) != best
                    or available.get(row["source"]) != best):
                raise ValueError(f"{case}: public reference mismatch")
            if best <= claims[case] or best - claims[case] != int(row["difference"]):
                raise ValueError(f"{case}: inconsistent improvement")
            if reports is not None:
                check_report(reports / f"{case}.csv", claims[case])
    if claims.keys() != tables["final"].keys():
        raise ValueError("Results must cover exactly the 50 Set C cases")
    final = sum(tables["final"].values())
    best = sum(min(t[c] for t in tables.values() if c in t) for c in claims)
    total = sum(claims.values())
    print(f"{len(claims)} cases. Final {final:,}. Cited best {best:,}. Reported {total:,}.")
    if reports is None:
        print("PASS: public references and arithmetic only. Candidate scores unverified.")
    else:
        print("PASS: all supplied cost reports match. Report origin and candidate authenticity unverified.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--table", type=Path, default=Path(__file__).with_name("renault.csv"))
    parser.add_argument("--checker-dir", type=Path, help="fresh reports named AS.csv, AS2.csv, etc.")
    args = parser.parse_args()
    try:
        verify(args.table, args.checker_dir)
    except (OSError, ValueError, TypeError, KeyError, IndexError, InvalidOperation, csv.Error) as exc:
        sys.exit(f"FAIL: {exc}")
