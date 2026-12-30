# Renault · Truck loading, Set C

[Open the interactive leaderboard](https://tenconic-ai.github.io/benchmark-results/renault-2022/) · [All studies](../README.md) · [Case results](renault.csv) · [Reviewer guide](REVIEW.md)

Tenconic reported a lower weighted cost in all 50 cases against the cited public tables through 15 July 2025. The total fell from 354,934,739 to 352,575,129, a decrease of 0.6648%.

Tenconic selected one plan per case after repeated searches with public information. The selection is dated 28 December 2026. Tenconic reran the official checker locally on 30 December. No independent review has been completed. These results do not establish a competition rank, timed performance, optimality or realized savings.

## Leaderboard

**Official final** shows the [overall standings](https://roadef.org/challenge/2022/en/finalresult.php) with names and affiliations from the [event roster](https://roadef.org/challenge/2022/en/participants.php). **Latest cited records** compares the final minima with the two subsequent publications for each Set C case. The 2025 update is credited to the reporting account because that table does not give a team ID.

Choose **Tenconic comparison** to compare total weighted costs for Tenconic and the five finalists with valid costs on all 50 Set C cases. Lower is better. This retrospective comparison uses different search conditions. Choose **Set C · points by team** to see all 15 finalists ranked by the sum of their published Set C points, including −1 for ERR and 0 for INF. Select a case to compare individual costs. The [final results workbook](https://roadef.org/challenge/2022/en/results_final_phase.xlsx) supplies the competition data.

## Worked example

**Renault C / AS** — The [final table](https://roadef.org/challenge/2022/en/finalresult.php) gives 1,737,148. The [June 2024 update](https://github.com/renault-iaa/challenge-roadef-2022/issues/52#issuecomment-2152275336) gives 1,730,211. The [July 2025 update](https://github.com/renault-iaa/challenge-roadef-2022/issues/52#issuecomment-3073063348) gives 1,702,493. Our plan scores 1,686,902. The difference from the lowest cited value is **15,591**.

We take the lowest available value per case, including the final result. On ties, the CSV cites the earliest table. Each case has its own transportation and inventory weights. The total decrease is the difference between sums divided by the reference sum. The separate comparison against the final table alone is 359,135,636 → 352,575,129, down 1.8267%. Both comparisons use the same plans.

## Public comparison

From this directory, use Python 3.10 or later with internet access to run `python verify_renault.py`. The script retrieves public references and checks the comparison in the CSV. It does not transmit local files.

The public check cannot confirm feasibility or the reported candidate cost. Independent rescoring requires access to the private plans. The [reviewer guide](REVIEW.md) describes that process.
