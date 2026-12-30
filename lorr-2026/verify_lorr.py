"""Recalculate a local LoRR 2026 Scheduler comparison from two sibling CSVs.

Python 3.10+. Offline by default. --online reads one fixed public API URL only.
"""

import argparse
import csv
import json
import re
import sys
from decimal import Decimal, ROUND_HALF_UP, localcontext
from pathlib import Path
from urllib.request import urlopen


MAPS = (
    "bos", "orz", "iron", "maze-A", "maze-B", "rand-A", "room-A",
    "room-B", "fulfill-A", "fulfill-B", "fulfill-C",
)
EXCLUDED = {"SmartPath", "wonder"}
PUBLIC_URL = (
    "https://www.leagueofrobotrunners.org/api/leader_board"
    "?track=Scheduler&comp_id=69ddc7598fc62aa3a2f634ad"
)
THOUSANDTH = Decimal("0.001")
INTEGER = re.compile(r"[0-9]+\Z")


def whole(value, label, *, positive=False):
    if not isinstance(value, str) or not INTEGER.fullmatch(value):
        raise ValueError(f"{label}: expected a nonnegative integer")
    number = int(value)
    if positive and number == 0:
        raise ValueError(f"{label}: expected a positive integer")
    return number


def read_rows(path, fields):
    with path.open("r", encoding="utf-8-sig", newline="") as source:
        reader = csv.DictReader(source)
        if reader.fieldnames is None or len(reader.fieldnames) != len(fields) or set(reader.fieldnames) != set(fields):
            raise ValueError(f"{path.name}: expected exactly these columns: {', '.join(fields)}")
        rows = list(reader)
    for line, row in enumerate(rows, 2):
        if None in row or any(value is None for value in row.values()):
            raise ValueError(f"{path.name}:{line}: malformed CSV row")
    return rows


def load_local(folder):
    local_rows = read_rows(folder / "lorr.csv", ("map", "tenconic", "virtual_best"))
    if len(local_rows) != len(MAPS):
        raise ValueError(f"lorr.csv: expected {len(MAPS)} map rows, got {len(local_rows)}")
    local = {}
    virtual_best = {}
    for row in local_rows:
        name = row["map"]
        if name not in MAPS or name in local:
            raise ValueError(f"lorr.csv: unexpected or duplicate map {name!r}")
        local[name] = whole(row["tenconic"], f"lorr.csv:{name}:tenconic")
        virtual_best[name] = whole(row["virtual_best"], f"lorr.csv:{name}:virtual_best", positive=True)

    fields = ("team", "score", *MAPS)
    official_rows = read_rows(folder / "official.csv", fields)
    if len(official_rows) != 36:
        raise ValueError(f"official.csv: expected 36 eligible teams, got {len(official_rows)}")
    official = {}
    for row in official_rows:
        team = row["team"]
        if not team or team != team.strip() or team in official or team in EXCLUDED:
            raise ValueError(f"official.csv: blank, padded, duplicate, or excluded team {team!r}")
        try:
            published = Decimal(row["score"])
        except (ArithmeticError, ValueError) as error:
            raise ValueError(f"official.csv:{team}: invalid score") from error
        if not published.is_finite() or published < 0 or published.as_tuple().exponent < -3:
            raise ValueError(f"official.csv:{team}: expected a finite nonnegative score with at most 3 decimals")
        counts = {name: whole(row[name], f"official.csv:{team}:{name}") for name in MAPS}
        exact = score(counts, virtual_best)
        if rounded(exact) != published:
            raise ValueError(
                f"official.csv:{team}: published score {published} differs from "
                f"recalculated {rounded(exact)}"
            )
        official[team] = (published, counts, exact)
    return local, virtual_best, official


def score(counts, virtual_best):
    return sum((Decimal(counts[name]) / Decimal(virtual_best[name]) for name in MAPS), Decimal(0))


def rounded(value):
    return value.quantize(THOUSANDTH, rounding=ROUND_HALF_UP)


def check_online(virtual_best, official):
    # This request has a fixed URL. No CSV values, names, metrics, or file paths are sent.
    with urlopen(PUBLIC_URL, timeout=20) as response:
        payload = response.read(5_000_001)
    if len(payload) > 5_000_000:
        raise ValueError("public API response exceeds 5 MB")
    board = json.loads(payload.decode("utf-8"), parse_float=Decimal)["leader_board"]
    public_best = board["virtual_best"]
    if set(public_best) != set(MAPS) or any(
        type(public_best[name]) is not int or public_best[name] != virtual_best[name]
        for name in MAPS
    ):
        raise ValueError("public virtual_best differs from lorr.csv")
    scheduler = board["Scheduler"]
    public = {}
    excluded_seen = set()
    for entry in scheduler:
        team = entry["name"]
        if team in EXCLUDED:
            if team in excluded_seen:
                raise ValueError(f"public Scheduler duplicates excluded team {team!r}")
            excluded_seen.add(team)
            continue
        if team in public:
            raise ValueError(f"public Scheduler duplicates team {team!r}")
        details = entry["score_details"]
        if set(details) != set(MAPS):
            raise ValueError(f"public Scheduler map set differs for {team!r}")
        counts = {name: details[name]["my_metric"] for name in MAPS}
        if any(type(value) is not int or value < 0 for value in counts.values()):
            raise ValueError(f"public Scheduler has invalid metrics for {team!r}")
        published = entry["final_score"]
        if not isinstance(published, (int, Decimal)):
            raise ValueError(f"public Scheduler has invalid score for {team!r}")
        public[team] = (Decimal(published), counts)
    if excluded_seen != EXCLUDED:
        raise ValueError(f"public Scheduler exclusion names differ: found {sorted(excluded_seen)!r}")
    if len(public) != 36 or set(public) != set(official):
        missing = sorted(set(public) - set(official))
        extra = sorted(set(official) - set(public))
        raise ValueError(f"official.csv team set differs from public Scheduler: missing {missing!r}; extra {extra!r}")
    for team, (published, counts) in public.items():
        local_published, local_counts, _ = official[team]
        if published != local_published or counts != local_counts:
            raise ValueError(f"official.csv score or map metrics differ from public Scheduler for {team!r}")


def report(local, virtual_best, official, online):
    local_exact = score(local, virtual_best)
    local_published = rounded(local_exact)
    winner, (winner_published, winner_counts, winner_exact) = max(
        official.items(), key=lambda item: (item[1][2], item[0])
    )
    above = sum(published > local_published for published, _, _ in official.values())
    tied = sum(published == local_published for published, _, _ in official.values())
    rank = above + 1
    delta_exact = local_exact - winner_exact
    relative = delta_exact / winner_exact * 100
    print("LoRR 2026 Scheduler: local arithmetic comparison")
    print(f"Public snapshot match: {'verified' if online else 'not checked (offline)'}")
    print(f"Tenconic score: {local_published:.3f} (before final rounding {local_exact:.12f})")
    print(f"Eligible winner: {winner} - {winner_published:.3f} (before final rounding {winner_exact:.12f})")
    print(f"Published score delta vs winner: {local_published - winner_published:+.3f} "
          f"(delta before final rounding {delta_exact:+.12f})")
    print(f"Relative improvement vs winner, from full precision: {relative:+.6f}%")
    print(f"Simulated rank among Tenconic + 36 eligible teams: {rank} of {len(official) + 1}, "
          f"{above} above, {tied} tied at published precision")
    print("\nMap           Tenconic  Map best    Delta  Best eligible team")
    best_total = 0
    improved = 0
    for name in MAPS:
        best = max(counts[name] for _, counts, _ in official.values())
        leaders = [key for key, (_, counts, _) in official.items() if counts[name] == best]
        best_total += best
        delta = local[name] - best
        improved += int(delta > 0)
        print(f"{name:<12} {local[name]:>8} {best:>9} {delta:>+8}  {', '.join(leaders)}")
    local_total = sum(local.values())
    print(f"{'TOTAL':<12} {local_total:>8} {best_total:>9} {local_total - best_total:>+8}")
    print(f"Above the best eligible result: {improved} of {len(MAPS)} maps")
    print(f"Single winning submission: {sum(winner_counts.values())} tasks across all maps")
    print("\nLimits: This recalculates submitted map counts using the supplied virtual best. "
          "It does not execute the scheduler, validate a run or its eligibility, or establish an official rank. "
          "Raw count totals mix maps with different denominators.")
    if not online:
        print("Offline mode checks internal CSV consistency only. Use --online to compare the CSVs with the current public API.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--online", action="store_true", help="compare sibling CSVs with the fixed public API URL")
    args = parser.parse_args()
    try:
        with localcontext() as context:
            context.prec = 60
            local, virtual_best, official = load_local(Path(__file__).resolve().parent)
            if args.online:
                check_online(virtual_best, official)
            report(local, virtual_best, official, args.online)
    except (OSError, ValueError, KeyError, TypeError, json.JSONDecodeError) as error:
        print(f"Verification failed: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
