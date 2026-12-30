# User memory evaluation

[Open the interactive leaderboard](https://tenconic-ai.github.io/benchmark-results/memory-evaluation/) · [All studies](../README.md) · [Verification repository](https://github.com/tenconic-ai/tenconic-memory-evaluation) · [Leaderboards](https://github.com/tenconic-ai/tenconic-memory-evaluation/blob/main/LEADERBOARD.md) · [Methodology](https://github.com/tenconic-ai/tenconic-memory-evaluation/blob/main/METHODOLOGY.md) · [Korean overview](https://github.com/tenconic-ai/tenconic-memory-evaluation/blob/main/README.ko.md)

Tenconic evaluated 11,107 questions across five benchmark families and six panels. Of 12 systems with full coverage, Tenconic placed second using question-count weights (63.1416) and equal weights by benchmark (72.5138). Peer scores came from the 8 October 2026 OmniMemEval snapshot. The composites mix different metrics from separate evaluations.

The [aggregate release](https://github.com/tenconic-ai/tenconic-memory-evaluation/releases/download/v9-20261230/tenconic-memory-evaluation-aggregate-v9-20261230.zip) contains panel counts and score sums, peer scores, and an offline recalculation script. The page leaderboard derives Tenconic's six scores as `sum / n`, then calculates the two overall scores from those values. Answers and question IDs are withheld. This verifies arithmetic on supplied aggregates, not source answers, judgments, or engine execution.

## Leaderboard

The 12 systems below have scores on all six panels. Scores use a 0–100 scale. Each weighting method gives a separate ranking. [Explore the interactive leaderboard](https://tenconic-ai.github.io/benchmark-results/memory-evaluation/) to switch methods and panels.

| Question-weighted rank | System | Question-weighted score | Equal-benchmark rank | Equal-benchmark score |
| ---: | :--- | ---: | ---: | ---: |
| 1 | MemOS | 63.2854 | 1 | 72.6033 |
| 2 | **Tenconic** | **63.1416** | **2** | **72.5138** |
| 3 | EverOS | 61.9178 | 4 | 68.5507 |
| 4 | Hindsight | 61.5374 | 3 | 68.5780 |
| 5 | Letta | 60.1003 | 5 | 67.7840 |
| 6 | Mem0 | 56.1418 | 8 | 61.0927 |
| 7 | Zep / Graphiti | 55.9907 | 6 | 64.4367 |
| 8 | Viking | 53.9791 | 9 | 61.0287 |
| 9 | mem9 | 53.6926 | 7 | 63.6267 |
| 10 | Cognee | 51.6240 | 11 | 58.5093 |
| 11 | Supermemory | 50.7572 | 10 | 58.6667 |
| 12 | MemMachine | 46.4234 | 12 | 55.8320 |

The overall composites combine different metrics. Peer results use the 8 October 2026 OmniMemEval snapshot. Tenconic’s scores come from its saved evaluations. Systems were evaluated separately. Equal-benchmark weighting first pools the two BEAM panels by question count. Systems missing a panel are excluded from the overall table.

<details>
<summary>View all reported scores for each of the six panels</summary>

Each panel is ranked independently on a 0–100 scale. As on the interactive leaderboard, we show four decimal places for Tenconic and two for the other systems.

**LoCoMo 1–4**

| Rank | System | Score |
| ---: | :--- | ---: |
| 1 | MemOS | 88.83 |
| 2 | **Tenconic** | **87.8571** |
| 3 | Cognee | 83.48 |
| 4 | EverOS | 82.75 |
| 5 | Hindsight | 81.99 |
| 6 | Mem0 | 77.68 |
| 7 | Letta | 77.12 |
| 8 | MemMachine | 73.90 |
| 9 | mem9 | 73.64 |
| 10 | Supermemory | 73.53 |
| 11 | MemoryLake | 72.49 |
| 12 | Viking | 69.33 |
| 13 | Zep / Graphiti | 63.83 |
| 14 | Memori | 41.34 |
| 15 | Backboard.io | 22.40 |

**LongMemEval-S**

| Rank | System | Score |
| ---: | :--- | ---: |
| 1 | MemOS | 89.20 |
| 2 | **Tenconic** | **86.6000** |
| 3 | EverOS | 80.40 |
| 4 | Zep / Graphiti | 79.80 |
| 5 | mem9 | 78.00 |
| 6 | Letta | 77.67 |
| 7 | Hindsight | 72.20 |
| 8 | Supermemory | 66.07 |
| 9 | MemMachine | 63.60 |
| 10 | Viking | 61.07 |
| 11 | Mem0 | 56.00 |
| 12 | Cognee | 51.80 |
| 13 | Memori | 20.80 |

**BEAM 100K**

| Rank | System | Score |
| ---: | :--- | ---: |
| 1 | Viking | 70.76 |
| 2 | Mem0 | 70.41 |
| 3 | Hindsight | 70.22 |
| 4 | **Tenconic** | **69.6769** |
| 5 | Letta | 69.22 |
| 6 | Zep / Graphiti | 68.70 |
| 7 | MemOS | 66.87 |
| 8 | Supermemory | 65.98 |
| 9 | mem9 | 65.75 |
| 10 | MemMachine | 64.80 |
| 11 | Cognee | 59.30 |
| 12 | EverOS | 58.64 |

**BEAM 10M**

| Rank | System | Score |
| ---: | :--- | ---: |
| 1 | Hindsight | 59.75 |
| 2 | Viking | 58.14 |
| 3 | mem9 | 57.30 |
| 4 | MemOS | 56.75 |
| 5 | Zep / Graphiti | 56.11 |
| 6 | Cognee | 56.02 |
| 7 | **Tenconic** | **55.2172** |
| 8 | Supermemory | 52.49 |
| 9 | Letta | 52.30 |
| 10 | MemMachine | 51.90 |
| 11 | EverOS | 47.73 |
| 12 | Mem0 | 43.33 |

**PersonaMem v2**

| Rank | System | Score |
| ---: | :--- | ---: |
| 1 | MemOS | 40.58 |
| 2 | Supermemory | 39.64 |
| 3 | Hindsight | 37.98 |
| 4 | **Tenconic** | **36.8400** |
| 5 | Mem0 | 36.76 |
| 6 | EverOS | 35.94 |
| 7 | Letta | 35.12 |
| 8 | MemMachine | 34.14 |
| 9 | Memori | 33.16 |
| 10 | Zep / Graphiti | 32.34 |
| 11 | Viking | 30.80 |
| 12 | mem9 | 30.76 |
| 13 | Cognee | 26.46 |

**HaluMem Medium**

| Rank | System | Score |
| ---: | :--- | ---: |
| 1 | EverOS | 88.66 |
| 2 | **Tenconic** | **86.4148** |
| 3 | Letta | 85.43 |
| 4 | Hindsight | 83.99 |
| 5 | Zep / Graphiti | 81.71 |
| 6 | MemOS | 80.91 |
| 7 | Viking | 77.39 |
| 8 | Mem0 | 73.64 |
| 9 | mem9 | 72.80 |
| 10 | Cognee | 72.60 |
| 11 | Supermemory | 52.61 |
| 12 | Memori | 49.38 |
| 13 | MemMachine | 47.02 |

</details>

## Check the numbers offline

[Download the aggregate release ZIP](https://github.com/tenconic-ai/tenconic-memory-evaluation/releases/download/v9-20261230/tenconic-memory-evaluation-aggregate-v9-20261230.zip). Extract it and follow its README to recalculate the supplied totals offline. On the page, expand **View totals and calculations** to see the same values and formulas. The question-weighted score is `100 × sum(all six panel sums) / 11,107`. For equal benchmark weight, first combine BEAM 100K and 10M by their 400 and 200 question counts, then average that BEAM score with LoCoMo, LongMemEval-S, PersonaMem and HaluMem and multiply by 100. These scores mix distinct metrics. Peer scores are from the cited 8 October 2026 OmniMemEval snapshot and were evaluated separately.
