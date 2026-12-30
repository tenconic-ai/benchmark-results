<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo_TENCONIC_AI_white_transparent_4096.png">
  <img alt="Tenconic AI" src="assets/logo_TENCONIC_AI_black_transparent_4096.png" width="230">
</picture>

**English** · [한국어](README.ko.md) · [简体中文](README.zh.md) · [日本語](README.ja.md)

# Tenconic AI benchmark results

**[Explore the interactive results](https://tenconic-ai.github.io/benchmark-results/#en)**

This index connects two optimization studies with two previously published memory studies. Each entry explains what a reader can check. Results across these studies use different measures and have no joint ranking.

## Optimization

| Study | Reported result | Public checks |
|---|---|---|
| [Renault 2022 · Truck loading](renault-2022/) | 50 of 50 Set C costs below the best cited values through 15 July 2025 | [Leaderboard](https://tenconic-ai.github.io/benchmark-results/renault-2022/#en) · [Per-case costs](renault-2022/renault.csv) · [Reference comparison](renault-2022/verify_renault.py) |
| [Orange 2026 · Network routing](orange-2026/) | 12 of 12 Set X load vectors improved against the 1.3.0 qualification table, with all peaks tied | [Leaderboard](https://tenconic-ai.github.io/benchmark-results/orange-2026/#en) · [First differences](orange-2026/orange.csv) · [Reference comparison](orange-2026/verify_orange.py) |

Tenconic reran official checkers on selected private plans. Public checks cover the reference values and arithmetic. No external reviewer has independently rescored the private plans. These retrospective results carry no competition rank or runtime claim.

## Memory

| Study | Reported result | Published records |
|---|---|---|
| [User memory evaluation](memory-evaluation/) | 11,107 questions across five benchmark families. Tenconic ranked second among 12 fully covered systems under two weighting rules. | [Leaderboard](https://tenconic-ai.github.io/benchmark-results/memory-evaluation/#en) · [Verification repository](https://github.com/tenconic-ai/tenconic-memory-evaluation) · [Leaderboards](https://github.com/tenconic-ai/tenconic-memory-evaluation/blob/main/LEADERBOARD.md) |
| [Customer support experiment](memory-evidence/) | 71.5% fewer input tokens per question versus Chroma RAG K=12 on a 16-question local workload. | [Leaderboard](https://tenconic-ai.github.io/benchmark-results/memory-evidence/#en) · [Verification repository](https://github.com/tenconic-ai/tenconic-memory-evidence) · [Measurement guide](https://github.com/tenconic-ai/tenconic-memory-evidence/blob/main/VERIFICATION.md) |

Use the six panel totals to recalculate the weighted memory scores and the five configuration totals to compare customer support results. The offline packages include the formulas and aggregate inputs. Individual judgments, call records and model answers remain private.

## Browse

Download the directory and open `index.html` to browse in English, Korean, Simplified Chinese or Japanese. English is the default. The four folders can be linked separately. Each memory study links to a downloadable aggregate verification package.
