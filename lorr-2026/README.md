# LoRR 2026 · Task scheduling

[Leaderboard](https://tenconic-ai.github.io/benchmark-results/lorr-2026/) · [Tenconic counts](lorr.csv) · [Official entries](official.csv) · [Score calculator](verify_lorr.py) · [All studies](../README.md)

Tenconic selected one local run for each of the 11 League of Robot Runners main-round maps after the event. Those runs completed **116,217 tasks**. Each count exceeds the highest eligible Task Scheduling count for its map.

The normalized total is **6.223**. The official winner, No Man's Sky, scored **5.082** with a single submission across all maps. The difference is **22.43%** using the scores before rounding. The comparison places Tenconic first among 37 entries. The official standings cover 36 teams. Tenconic's hardware and selection process differed from the official evaluation. This retrospective comparison carries no official rank.

## Completed tasks

| Map | Tenconic | Best eligible count | Difference | Best eligible team |
|---|---:|---:|---:|---|
| bos | 8,560 | 8,205 | +355 | No Man's Sky |
| orz | 10,870 | 7,617 | +3,253 | hcp |
| iron | 28,389 | 27,874 | +515 | WEMUST |
| maze-A | 157 | 149 | +8 | Someone |
| maze-B | 225 | 222 | +3 | sixteenthmoon |
| rand-A | 10,840 | 9,984 | +856 | Trzy Kwaterki |
| room-A | 645 | 520 | +125 | JS |
| room-B | 776 | 701 | +75 | JS |
| fulfill-A | 13,829 | 13,703 | +126 | Ash |
| fulfill-B | 32,502 | 27,588 | +4,914 | MeMeMe |
| fulfill-C | 9,424 | 9,234 | +190 | No Man's Sky |

Different teams lead on different maps. The per-map best counts sum to 105,797. The official winning submission completed 93,897 tasks. The challenge ranks submissions by normalized score.

## Recalculate the results

For each map, divide its completed tasks by the organizer's Virtual Best denominator. Sum the 11 ratios and round the sum to three decimal places. The denominators come from the organizer and may differ from the highest Task Scheduling counts.

Save `lorr.csv`, `official.csv` and `verify_lorr.py` in one directory. Run the following with Python 3.10 or later. No extra packages are needed.

```sh
python verify_lorr.py
```

The offline calculation checks that the 36 teams' counts reproduce their published scores. It also computes Tenconic's total, score, comparative rank and margin on each map. Equal displayed scores share a rank. The interactive leaderboard uses the same aggregate inputs, embedded in [scores.js](scores.js) so it can run offline.

To compare the official rows and denominators with the organizer's current [main-round data](https://www.leagueofrobotrunners.org/api/leader_board?track=Scheduler&comp_id=69ddc7598fc62aa3a2f634ad), run the optional online check.

```sh
python verify_lorr.py --online
```

The online check requests the public leaderboard. It sends no local files or counts. Both checks take Tenconic's final counts as inputs. They cannot independently verify the executions, assignments or compliance with competition conditions.

## Official references

- [Main-round scoring and entries](https://github.com/MAPF-Competition/Code-Archive/blob/72220d9e72d30c43f8d1047e9d84d7e4379099f7/2026%20Competition/README.md)
- [Main-round evaluation settings](https://github.com/MAPF-Competition/Benchmark-Archive/blob/1adae003763d53eb4100a59ce4bcbc0c7212eae0/2026%20Competition/Main%20Round%20Evaluation%20Instances/cli.json)
- [September 2026 final review](https://github.com/MAPF-Competition/web_resource/blob/main/articles/2026-09-01-results-review.md). The decision excludes SmartPath and wonder from the 38 Task Scheduling entries in the data, leaving 36 eligible teams.
