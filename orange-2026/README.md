# Orange · Network routing, Set X

[Open the interactive leaderboard](https://tenconic-ai.github.io/benchmark-results/orange-2026/) · [All studies](../README.md) · [Case results](orange.csv) · [Reviewer guide](REVIEW.md)

The same 12 plans lead on **eight cases in a simulation of the original qualification** and **all 12 against the separate checker 1.3.0 references**. The simulated total is **171–173 of 180 points**, first among 74 entries in every scenario. Tenconic has no official qualification rank.

Tenconic selected one plan per case after repeated searches with public information. The selection is dated 28 December 2026. Tenconic reran the official checker locally on 30 December. No independent review has been completed. These results do not establish a competition rank, timed performance, optimality or realized savings.

## Leaderboard

### Tenconic comparison · simulated qualification

We added Tenconic’s reported results to the [73 official entries](https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/blob/main/qualification_results/readme.md). Local runs with checker 1.2.2 and 1.2.3, each paired with the original reference and the [organizers’ comparison log](https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/blob/main/qualification_results/log), gave the same placement bounds. The exact build used to generate the original table remains unconfirmed.

| Cases | Simulated position | Points per case |
|---|---:|---:|
| X-01, 02, 05, 06, 07, 08, 10, 11 | 1 | 15 |
| X-09, 12 | 2 | 14 |
| X-03 | 5–6 | 10–11 |
| X-04 | 2–3 | 13–14 |

The log lists the first differing load for pairs of official entries. It leaves two comparisons unresolved, X-03 against J156 and X-04 against S24. For each, we allow a win, tie or loss. Within each of the nine combinations a valid entry earns 15 points minus the number of strictly better entries, with a floor of zero. Tied entries share a rank. Invalid entries earn zero. We recalculate each team’s points after insertion. XYDT (S33) thus has 144 simulated points and retains its official score of 153 in the original table.

Run [`python verify_qualification.py`](verify_qualification.py) to retrieve the official ranks and recompute all totals and overall ranks. You can supply the official qualification `readme.md` as a local file instead. These checks use Tenconic’s reported placement bounds as inputs. They cannot establish those bounds independently without the private plans.

### Qualification · original standings

This tab keeps the October 2026 standings and points for all 73 teams. Select a case to see its valid entries. The [organizers’ schedule](https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/blob/main/README.md) places the final in 2027.

### Latest comparison · 1.3.0

The [checker update](https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/issues/24) switched to fractional arithmetic to avoid floating-point errors. On X-09, the old versions placed Tenconic 0.000001 behind the leader at position 52. With 1.3.0, that position ties and Tenconic leads at position 55. All 12 peak loads tie under 1.3.0. The first differing entry in each sorted vector decides the comparison.

The 17 November table lists one best team per case. The best team changed on X-03 and X-04. Select the original and recalculated best teams to compare those results. The 12 improvements do not establish a new 73-team ranking.

## Worked example

**Orange X / setX-01** — In the [1.3.0 qualification CSV](https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/blob/main/qualification_results/loads_vector.csv.checker1.3.0), find team J156 and the column labeled `175`. The public value is 0.015990. Our checker output matched the first 174 values and gave **0.015986** at position 175. Both peaks were 0.388170.

We compare all link loads across time in descending order, with positions counted from 1. At the first unequal value the lower number wins. The load is a fraction, so 1 means 100%. This comparison says nothing about a decrease in every link load or total traffic. Use the [matching version of the checker](https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/issues/24) and reference. The 12-of-12 result applies specifically to the version 1.3.0 table. In separate checks of the same plans with versions 1.2.2 and 1.2.3 against the [original qualification table](https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/blob/main/qualification_results/loads_vector.csv), each comparison gave eight improvements and four losses. The exact build used for that original table was not established.

## Public comparison

From this directory, use Python 3.10 or later with internet access to run `python verify_orange.py`. The script retrieves public references and checks the comparison in the CSV. It does not transmit local files.

The public check cannot verify the candidate vector or the claim that every earlier value tied. Independent rescoring requires access to the private plans. The [reviewer guide](REVIEW.md) describes that process.
