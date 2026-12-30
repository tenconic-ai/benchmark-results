# Independent review of private plans

**Status** — This is a procedure, with no external finding attached. Tenconic has performed its own local recheck.

A reviewer should obtain the public inputs and the scoring programs directly from the organizers and control the scoring environment. Run only the official checkers on the final plans. A reviewer may inspect the plans under agreed confidentiality terms in a controlled environment. No access to a Tenconic solver, service, development machine or run history is required.

1. Take all 12 Set X cases from the public list. Record any missing case, failure, tie or discrepancy. Identify any narrower sample explicitly.
2. Use a fresh, empty output directory. Keep candidate files, checker reports and detailed logs inside the review environment. Never substitute reports supplied by the claimant for a fresh run.
3. Compare the resulting scores with the source tables independently. The optional Python scripts here provide a second calculation. They do not authenticate the reports.
4. Publish a finding in a location controlled by the reviewer, including the review date, affiliation and conflicts of interest, scope, checker versions, reference tables, results by case and exceptions. Disclose any reliance on a claimant-controlled system. A link to that finding can be added to the project.

## Orange · Set X

Download the [official instances](https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/tree/main/instances/setX), the [1.3.0 checker](https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/releases) with rational support, and the [matching qualification table](https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/raw/main/qualification_results/loads_vector.csv.checker1.3.0). Use the official [checker instructions](https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/blob/main/checker/README.md). With the executable named `checker` and a fresh `reports` directory, the following Linux shell loop scores all cases.

```sh
set -e
for n in 01 02 03 04 05 06 07 08 09 10 11 12
do
  k="setX-$n"
  ./checker --net "setX/$k-net.json" --tm "setX/$k-tm.json" \
    --scenario "setX/$k-scenario.json" --srpaths "plans/$k-srpaths.json" \
    --max-decimal-places 6 > "reports/$k-checker.json"
done
```

Require `valid: true` for each result. Sort the `sat` fields from `saturations` in descending order, comparing decimal values at the stated precision. Confirm the lengths, all preceding ties and the first differing pair against the public vector. An identical vector is a tie. A larger first difference is a loss. Check the 12 peaks and the 369,960 total entries as well.

Optional offline cross-check with the downloaded reference file and fresh results

```sh
python verify_orange.py loads_vector.csv.checker1.3.0 --checker-dir reports
```

## Scope of any finding

The review can establish whether the supplied plans satisfy the checker and attain the reported scores against the specified references. A score review cannot establish the identity of the generating algorithm, its run time, a competition result or a proof of optimality. Public conclusions should distinguish checks performed directly from statements supplied by Tenconic.
