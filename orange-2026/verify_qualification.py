#!/usr/bin/env python3
"""Recalculate a hypothetical 74-entry Orange qualification table.

The inputs below are Tenconic's reported positions under 1.2.2 and 1.2.3.
This checks the arithmetic and official base table only. It does not verify
the private plans, their positions or the precise original checker build.
"""
import argparse
import itertools
import re
from pathlib import Path
from urllib.request import urlopen

SOURCE = ("https://gitlab.com/Orange-OpenSource/network-optimization-tools/"
          "challenge-roadef-2026/-/raw/main/qualification_results/readme.md")

# Number of official entries known to be strictly better on setX-01 ... 12.
BETTER = (0, 0, 4, 1, 0, 0, 0, 0, 1, 0, 0, 1)
UNRESOLVED = {3: "J156", 4: "S24"}
OWN = "Tenconic"


def points(rank):
    return max(16 - rank, 0) if rank else 0


def read_official(markdown):
    rows = {}
    totals = {}
    for line in markdown.splitlines():
        cells = [cell.strip() for cell in line.strip().strip("|").split("|")]
        if len(cells) >= 3 and cells[0].isdigit() and cells[1].isdigit() and re.fullmatch("[SJ][0-9]+", cells[2]):
            totals[cells[2]] = int(cells[1])
    section = markdown.split("## Rank Table for Instances", 1)[-1].split("## Values of", 1)[0]
    for line in section.splitlines():
        cells = [cell.strip() for cell in line.strip().strip("|").split("|")]
        if cells[0] == "Team" and cells[1:] != [f"setX-{n:02}" for n in range(1, 13)]:
            raise ValueError("Unexpected case order")
        if re.fullmatch("[SJ][0-9]+", cells[0]):
            if len(cells) != 13 or cells[0] in rows:
                raise ValueError("Unexpected rank row")
            rows[cells[0]] = [None if s == "N/A" else int(s) for s in cells[1:]]
    if len(rows) != 73 or rows.keys() != totals.keys():
        raise ValueError("Expected the October 2026 table with 73 teams")
    for team, ranks in rows.items():
        if sum(map(points, ranks)) != totals[team]:
            raise ValueError(f"{team}: points disagree with official standings")
    for case, team in UNRESOLVED.items():
        pos = BETTER[case - 1] + 1
        group = [key for key, ranks in rows.items() if ranks[case - 1] == pos]
        if group != [team]:
            raise ValueError(f"Unexpected comparison group in case {case}")
    return rows


def simulate(rows, outcomes):
    totals = dict.fromkeys([OWN, *rows], 0)
    for index, ahead in enumerate(BETTER):
        outcome = outcomes.get(index + 1, "win")
        totals[OWN] += max(0, 15 - ahead - int(outcome == "loss"))
        for team, ranks in rows.items():
            rank = ranks[index]
            if rank is None:
                continue
            # Only a strictly better new entry can lower this team's points.
            beaten = rank > ahead
            if team == UNRESOLVED.get(index + 1) and outcome != "win":
                beaten = False
            totals[team] += points(rank + int(beaten))
    return {team: (1 + sum(x > score for x in totals.values()), score)
            for team, score in totals.items()}


def span(values):
    low, high = min(values), max(values)
    return str(low) if low == high else f"{low}-{high}"


def main():
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument("table", type=Path, nargs="?", help="Optional official qualification readme.md")
    path = args.parse_args().table
    if path is None:
        with urlopen(SOURCE, timeout=30) as response:
            text = response.read().decode("utf-8-sig")
    else:
        text = path.read_text(encoding="utf-8-sig")
    rows = read_official(text)
    scenarios = [simulate(rows, dict(zip(UNRESOLVED, result)))
                 for result in itertools.product(("win", "tie", "loss"), repeat=len(UNRESOLVED))]
    print(f"Conditional simulation only. {len(scenarios)} scenarios. Private scores unverified.")
    print("team,simulated_rank,simulated_points")
    for team in sorted(scenarios[0], key=lambda t: scenarios[0][t][0]):
        ranks, scores = zip(*(scenario[team] for scenario in scenarios))
        print(team, span(ranks), span(scores), sep=",")


if __name__ == "__main__":
    main()
