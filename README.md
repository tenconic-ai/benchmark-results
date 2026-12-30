<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo_TENCONIC_AI_white_transparent_4096.png">
  <img alt="Tenconic AI" src="assets/logo_TENCONIC_AI_black_transparent_4096.png" width="230">
</picture>

**English** · [한국어](README.ko.md) · [简体中文](README.zh.md) · [日本語](README.ja.md)

# Tenconic AI benchmark results

**[Explore the published interactive results](https://tenconic-ai.github.io/benchmark-results/#en)**

## Leaderboards

Select a study to see its full leaderboard on GitHub. Each row uses a different metric. Renault, Orange and LoRR include Tenconic’s post-event results. The ranks shown for Tenconic in those studies are unofficial.

| Study | 1st | 2nd | 3rd |
|---|---|---|---|
| [Renault 2022](renault-2022/README.md#leaderboard)<br>Set C total weighted cost ↓ | **Tenconic**<br>352,575,129 | Florian Fontan, Luc Libralesso (S41)<br>361,374,029 | Cainiao (S38)<br>364,480,208 |
| [Orange 2026](orange-2026/README.md#leaderboard)<br>Simulated qualification points | **Tenconic**<br>171–173 | XYDT (S33)<br>144 | Independent, University of Southern Denmark (S24)<br>129–130 |
| [LoRR 2026](lorr-2026/README.md#leaderboard)<br>Normalized score | **Tenconic**<br>6.223 | No Man's Sky<br>5.082 | Trzy Kwaterki<br>4.981 |
| [User memory](memory-evaluation/README.md#leaderboard)<br>Question-weighted score | MemOS<br>63.2854 | **Tenconic**<br>63.1416 | EverOS<br>61.9178 |
| [Customer support memory](memory-evidence/README.md#leaderboard)<br>Correct answer and source | **Tenconic**<br>15/16 | Chroma K=12<br>Eligible originals<br>14/16 each · tied | — |

## Optimization

| Study | Reported result | Public checks |
|---|---|---|
| [Renault 2022 · Truck loading](renault-2022/) | 50 of 50 Set C costs below the best cited values through 15 July 2025 | [Interactive leaderboard](https://tenconic-ai.github.io/benchmark-results/renault-2022/#en) · [Per-case costs](renault-2022/renault.csv) · [Reference comparison](renault-2022/verify_renault.py) |
| [Orange 2026 · Network routing](orange-2026/) | 12 of 12 Set X load vectors improved against the 1.3.0 qualification table, with all peaks tied | [Interactive leaderboard](https://tenconic-ai.github.io/benchmark-results/orange-2026/#en) · [First differences](orange-2026/orange.csv) · [Reference comparison](orange-2026/verify_orange.py) |
| [LoRR 2026 · Task scheduling](lorr-2026/) | Tenconic exceeded the best eligible result on each of 11 maps. Map-by-map local selections scored 6.223, versus 5.082 for the official winner’s single submission. The comparison uses different hardware and gives Tenconic no official rank. | [Interactive leaderboard](https://tenconic-ai.github.io/benchmark-results/lorr-2026/#en) · [Completed tasks](lorr-2026/lorr.csv) · [Official scores](lorr-2026/official.csv) · [Comparison script](lorr-2026/verify_lorr.py) |

For Renault and Orange, Tenconic reran official checkers on selected private plans. LoRR uses a retrospective local simulation. Public checks cover the reference values and arithmetic. No external reviewer has independently rescored the private plans. These retrospective results carry no competition rank or runtime claim.

## Memory

| Study | Reported result | Published records |
|---|---|---|
| [User memory evaluation](memory-evaluation/) | 11,107 questions across five benchmark families. Tenconic ranked second among 12 fully covered systems under two weighting rules. | [Interactive leaderboard](https://tenconic-ai.github.io/benchmark-results/memory-evaluation/#en) · [Verification repository](https://github.com/tenconic-ai/tenconic-memory-evaluation) · [Leaderboards](https://github.com/tenconic-ai/tenconic-memory-evaluation/blob/main/LEADERBOARD.md) |
| [Customer support experiment](memory-evidence/) | 71.5% fewer input tokens per question versus Chroma RAG K=12 on a 16-question local workload. | [Interactive leaderboard](https://tenconic-ai.github.io/benchmark-results/memory-evidence/#en) · [Verification repository](https://github.com/tenconic-ai/tenconic-memory-evidence) · [Measurement guide](https://github.com/tenconic-ai/tenconic-memory-evidence/blob/main/VERIFICATION.md) |

Use the six panel totals to recalculate the weighted memory scores and the five configuration totals to compare customer support results. The offline packages include the formulas and aggregate inputs. Individual judgments, call records and model answers remain private.

## Browse

Download the directory and open `index.html` to browse in English, Korean, Simplified Chinese or Japanese. English is the default. The five study folders can be linked separately. Each memory study links to a downloadable aggregate verification package.
