# User memory evaluation

[Open the interactive leaderboard](https://tenconic-ai.github.io/benchmark-results/memory-evaluation/) · [All studies](../README.md) · [Verification repository](https://github.com/tenconic-ai/tenconic-memory-evaluation) · [Leaderboards](https://github.com/tenconic-ai/tenconic-memory-evaluation/blob/main/LEADERBOARD.md) · [Methodology](https://github.com/tenconic-ai/tenconic-memory-evaluation/blob/main/METHODOLOGY.md) · [Korean overview](https://github.com/tenconic-ai/tenconic-memory-evaluation/blob/main/README.ko.md)

Tenconic evaluated 11,107 questions across five benchmark families and six panels. Of 12 systems with full coverage, Tenconic placed second using question-count weights (63.1416) and equal weights by benchmark (72.5138). Peer scores came from the 8 October 2026 OmniMemEval snapshot. The composites mix different metrics from separate evaluations.

The verification repository contains numerical records, a recalculation script and dataset notices. All answer texts are withheld. Recalculation does not generate new answers or rerun the engine.

## Leaderboard

Choose either overall weighting method or any of the six panels. The overall standings require results on all six panels. Individual panels include all systems with a reported score, displayed on a 0–100 scale.

## Check the numbers offline

[Download the verification ZIP](https://github.com/tenconic-ai/tenconic-memory-evaluation/archive/refs/heads/main.zip). Extract it once and run `python -B verify.py` from the directory containing `verify.py`. The script recalculates numerical results from the saved records. It cannot independently reassess the withheld answers.
