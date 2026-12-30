# User memory evaluation

[Open the interactive leaderboard](https://tenconic-ai.github.io/benchmark-results/memory-evaluation/) · [All studies](../README.md) · [Verification repository](https://github.com/tenconic-ai/tenconic-memory-evaluation) · [Leaderboards](https://github.com/tenconic-ai/tenconic-memory-evaluation/blob/main/LEADERBOARD.md) · [Methodology](https://github.com/tenconic-ai/tenconic-memory-evaluation/blob/main/METHODOLOGY.md) · [Korean overview](https://github.com/tenconic-ai/tenconic-memory-evaluation/blob/main/README.ko.md)

Tenconic evaluated 11,107 questions across five benchmark families and six panels. Of 12 systems with full coverage, Tenconic placed second using question-count weights (63.1416) and equal weights by benchmark (72.5138). Peer scores came from the 8 October 2026 OmniMemEval snapshot. The composites mix different metrics from separate evaluations.

The [aggregate release](https://github.com/tenconic-ai/tenconic-memory-evaluation/releases/download/v9-20261230/tenconic-memory-evaluation-aggregate-v9-20261230.zip) contains panel counts and score sums, peer scores, and an offline recalculation script. The page leaderboard derives Tenconic's six scores as `sum / n`, then calculates the two overall scores from those values. Answers and question IDs are withheld. This verifies arithmetic on supplied aggregates, not source answers, judgments, or engine execution.

## Leaderboard

Choose either overall weighting method or any of the six panels. The overall standings require results on all six panels. Individual panels include all systems with a reported score, displayed on a 0–100 scale.

## Check the numbers offline

[Download the aggregate release ZIP](https://github.com/tenconic-ai/tenconic-memory-evaluation/releases/download/v9-20261230/tenconic-memory-evaluation-aggregate-v9-20261230.zip). Extract it and follow its README to recalculate the supplied totals offline. On the page, expand **View totals and calculations** to see the same values and formulas. The question-weighted score is `100 × sum(all six panel sums) / 11,107`. For equal benchmark weight, first combine BEAM 100K and 10M by their 400 and 200 question counts, then average that BEAM score with LoCoMo, LongMemEval-S, PersonaMem and HaluMem and multiply by 100. These scores mix distinct metrics. Peer scores are from the cited 8 October 2026 OmniMemEval snapshot and were evaluated separately.
