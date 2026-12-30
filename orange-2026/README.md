# Orange · Network routing, Set X

[Open the interactive leaderboard](https://tenconic-ai.github.io/benchmark-results/orange-2026/) · [All studies](../README.md) · [Case results](orange.csv) · [Reviewer guide](REVIEW.md)

Tenconic reported a lower load at the first differing position in all 12 cases against the qualification results recalculated with checker 1.3.0. All peaks tied.

Tenconic selected one plan per case after repeated searches with public information. The selection is dated 28 December 2026. Tenconic reran the official checker locally on 30 December. No independent review has been completed. These results do not establish a competition rank, timed performance, optimality or realized savings.

## Leaderboard

The [qualification table](https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/blob/main/qualification_results/readme.md) lists 73 teams with public affiliations or participant names from the October 2026 standings. The [organizers’ schedule](https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/blob/main/README.md) places the final in 2027. **Recalculated records** shows the original best team and peak alongside the 17 November 2026 update. The listed teams changed for setX-03 and setX-04. Rankings depend on all entries in the load vector, even when the peaks tie.

**Tenconic comparison** opens with all 12 cases. The checker 1.3.0 table publishes one best team per case. Each row compares its load with Tenconic’s at the first differing position. A lower load wins. Select a case to see the two values above the original October qualification ranks for teams with valid results. **Qualification** shows the full 73-team standings. Tenconic has no official rank or qualification points.

## Worked example

**Orange X / setX-01** — In the [1.3.0 qualification CSV](https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/blob/main/qualification_results/loads_vector.csv.checker1.3.0), find team J156 and the column labeled `175`. The public value is 0.015990. Our checker output matched the first 174 values and gave **0.015986** at position 175. Both peaks were 0.388170.

We compare all link loads across time in descending order, with positions counted from 1. At the first unequal value the lower number wins. The load is a fraction, so 1 means 100%. This comparison says nothing about a decrease in every link load or total traffic. Use the [matching version of the checker](https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/issues/24) and reference. The 12-of-12 result applies specifically to the version 1.3.0 table. In separate checks of the same plans with versions 1.2.2 and 1.2.3 against the [original qualification table](https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/blob/main/qualification_results/loads_vector.csv), each comparison gave eight improvements and four losses. The exact build used for that original table was not established.

## Public comparison

From this directory, use Python 3.10 or later with internet access to run `python verify_orange.py`. The script retrieves public references and checks the comparison in the CSV. It does not transmit local files.

The public check cannot verify the candidate vector or the claim that every earlier value tied. Independent rescoring requires access to the private plans. The [reviewer guide](REVIEW.md) describes that process.
