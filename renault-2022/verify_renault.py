#!/usr/bin/env python3
"""Check Renault C costs and simulate Set C points against the public workbook.

Only the public URLs below are fetched. Local files are never uploaded.
Optional reports must come from a separate run of the Renault checker.
"""
import argparse
import csv
from io import BytesIO
import json
import re
import sys
from decimal import Decimal, InvalidOperation
from pathlib import Path
from urllib.request import urlopen
from xml.etree import ElementTree
from zipfile import BadZipFile, ZipFile

FINAL = "https://roadef.org/challenge/2022/en/finalresult.php"
WORKBOOK = "https://roadef.org/challenge/2022/en/results_final_phase.xlsx"
COMMENT = "https://api.github.com/repos/renault-iaa/challenge-roadef-2022/issues/comments/"
COLUMNS = ["case", "final", "reference", "tenconic", "difference", "source"]
XML = {"x": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
WORKBOOK_LIMIT = 5_000_000
XML_LIMIT = 8_000_000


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


def read_claims(table):
    claims = {}
    with table.open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream)
        if reader.fieldnames != COLUMNS:
            raise ValueError("Unexpected Renault CSV columns")
        for row in reader:
            case = row["case"]
            add(claims, case, row["tenconic"])
    if len(claims) != 50:
        raise ValueError("Results must cover exactly the 50 Set C cases")
    return claims


def verify(table, reports):
    tables = public_tables()
    claims = read_claims(table)
    with table.open(encoding="utf-8-sig", newline="") as stream:
        for row in csv.DictReader(stream):
            case = row["case"]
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
    return claims


def workbook_rows(workbook, sheet):
    """Read cached cell values from an XLSX sheet with the Python standard library."""
    with ZipFile(workbook) as archive:
        def read_xml(name):
            member = archive.getinfo(name)
            if member.file_size > XML_LIMIT:
                raise ValueError(f"Oversized workbook XML: {name}")
            with archive.open(member) as stream:
                data = stream.read(XML_LIMIT + 1)
            if len(data) > XML_LIMIT:
                raise ValueError(f"Oversized workbook XML: {name}")
            return ElementTree.fromstring(data)

        shared = read_xml("xl/sharedStrings.xml")
        strings = ["".join(t.text or "" for t in item.findall(".//x:t", XML))
                   for item in shared.findall("x:si", XML)]
        root = read_xml(f"xl/worksheets/sheet{sheet}.xml")
    rows = {}
    for row in root.findall(".//x:sheetData/x:row", XML):
        values = {}
        for cell in row.findall("x:c", XML):
            match = re.fullmatch(r"([A-Z]+)([0-9]+)", cell.attrib["r"])
            if match is None:
                raise ValueError("Unexpected workbook cell reference")
            value = cell.find("x:v", XML)
            if value is not None:
                values[match[1]] = strings[int(value.text)] if cell.get("t") == "s" else value.text
        rows[int(row.attrib["r"])] = values
    return rows


def col_name(index):
    name = ""
    while index:
        index, remainder = divmod(index - 1, 26)
        name = chr(65 + remainder) + name
    return name


def load_workbook(path):
    if path is None:
        with urlopen(WORKBOOK, timeout=30) as response:
            data = response.read(WORKBOOK_LIMIT + 1)
        if len(data) > WORKBOOK_LIMIT:
            raise ValueError("Public workbook download is too large")
        source = BytesIO(data)
    else:
        if path.stat().st_size > WORKBOOK_LIMIT:
            raise ValueError("Local public workbook is too large")
        source = path
    scores = workbook_rows(source, 1)
    ranking = workbook_rows(source, 2)
    if scores.get(1, {}).get("I") != "15":
        raise ValueError("Expected original workbook R=15")
    cases = [ranking[2].get(col_name(i)) for i in range(6, 56)]
    if len(set(cases)) != 50 or any(not re.fullmatch(r"[A-Z]{2}[23]?", c or "") for c in cases):
        raise ValueError("Expected 50 distinct Set C workbook columns")
    costs = {}
    score_points = {}
    for row in scores.values():
        if row.get("B") != "C":
            continue
        team, case, raw = row.get("A"), row.get("C"), row.get("F")
        if (not team or case not in cases
                or raw not in ("ERR", "INF") and not re.fullmatch(r"[1-9][0-9]*", raw or "")):
            raise ValueError("Unexpected Set C workbook score")
        key = (team, case)
        if key in costs:
            raise ValueError(f"Duplicate workbook score: {team} {case}")
        costs[key] = int(raw) if raw.isdigit() else raw
        score_points[key] = int(row["I"])
    teams = [ranking[i].get("B") for i in range(3, 18)]
    if len(set(teams)) != 15 or len(costs) != 750 or set(costs) != {(t, c) for t in teams for c in cases}:
        raise ValueError("Expected all 750 original Set C workbook scores")
    points = {}
    for row_number, team in enumerate(teams, 3):
        row = ranking[row_number]
        for index, case in enumerate(cases, 6):
            points[team, case] = int(row[col_name(index)])
            if points[team, case] != score_points[team, case]:
                raise ValueError(f"Workbook point sheets differ: {team} {case}")
    return cases, teams, costs, points


def case_points(costs, teams, case):
    result = {}
    valid = [costs[t, case] for t in teams if isinstance(costs[t, case], int)]
    for team in teams:
        value = costs[team, case]
        if isinstance(value, int):
            result[team] = max(0, 15 - sum(other < value for other in valid))
        else:
            result[team] = -1 if value == "ERR" else 0
    return result


def ranks(totals):
    return {team: 1 + sum(other > total for other in totals.values())
            for team, total in totals.items()}


def simulate(claims, workbook):
    cases, teams, costs, original = load_workbook(workbook)
    if set(cases) != set(claims):
        raise ValueError("Workbook and candidate Set C cases differ")
    original_totals = {team: 0 for team in teams}
    simulated_totals = {team: 0 for team in teams + ["Tenconic"]}
    for case in cases:
        calculated = case_points(costs, teams, case)
        for team in teams:
            if calculated[team] != original[team, case]:
                raise ValueError(f"Workbook points mismatch: {team} {case}: "
                                 f"formula {calculated[team]}, workbook {original[team, case]}")
            original_totals[team] += calculated[team]
        extended = dict(costs)
        extended["Tenconic", case] = claims[case]
        for team, points in case_points(extended, teams + ["Tenconic"], case).items():
            simulated_totals[team] += points
    before, after = ranks(original_totals), ranks(simulated_totals)
    print("PASS: all 750 original Set C workbook points match R=15 scoring.")
    print("Set C points only. Simulated insertion of reported Tenconic costs. Official rank unavailable.")
    print("Team       Original C  C rank  Simulated C  Sim rank")
    for team in sorted(simulated_totals, key=lambda t: (-simulated_totals[t], t)):
        old = f"{original_totals[team]:>10}  {before[team]:>6}" if team in before else f"{'-':>10}  {'-':>6}"
        print(f"{team:<10} {old}  {simulated_totals[team]:>11}  {after[team]:>8}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--table", type=Path, default=Path(__file__).with_name("renault.csv"))
    parser.add_argument("--checker-dir", type=Path, help="fresh reports named AS.csv, AS2.csv, etc.")
    parser.add_argument("--workbook", type=Path, help="local copy of the public final XLSX, for offline ranking")
    parser.add_argument("--ranking-only", action="store_true", help="use local public workbook and CSV without network reference checks")
    args = parser.parse_args()
    try:
        if args.ranking_only:
            if args.workbook is None or args.checker_dir is not None:
                raise ValueError("--ranking-only requires --workbook and cannot use --checker-dir")
            claims = read_claims(args.table)
            print("Ranking only: candidate costs read from CSV. Public references and feasibility not checked.")
        else:
            claims = verify(args.table, args.checker_dir)
        simulate(claims, args.workbook)
    except (OSError, ValueError, TypeError, KeyError, IndexError, InvalidOperation,
            csv.Error, BadZipFile, ElementTree.ParseError) as exc:
        sys.exit(f"FAIL: {exc}")
