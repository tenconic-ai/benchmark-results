# Independent review of private plans

**Status** — This is a procedure, with no external finding attached. Tenconic has performed its own local recheck.

A reviewer should obtain the public inputs and the scoring programs directly from the organizers and control the scoring environment. Run only the official checkers on the final plans. A reviewer may inspect the plans under agreed confidentiality terms in a controlled environment. No access to a Tenconic solver, service, development machine or run history is required.

1. Take all 50 Set C cases from the public list. Record any missing case, failure, tie or discrepancy. Identify any narrower sample explicitly.
2. Use a fresh, empty output directory. Keep candidate files, checker reports and detailed logs inside the review environment. Never substitute reports supplied by the claimant for a fresh run.
3. Compare the resulting scores with the source tables independently. The optional Python scripts here provide a second calculation. They do not authenticate the reports.
4. Publish a finding in a location controlled by the reviewer, including the review date, affiliation and conflicts of interest, scope, checker versions, reference tables, results by case and exceptions. Disclose any reliance on a claimant-controlled system. A link to that finding can be added to the project.

## Renault · Set C

Obtain C1–C3 and the checker from the [organizers](https://roadef.org/challenge/2022/en/instances.php). Tenconic used `CheckerChallenge-1.11.4.jar`. Check the version. Assign each plan to the corresponding case using the official inputs. Each plan requires the three output CSVs. Create a semicolon-delimited manifest with the following header and one row per case. The AS row illustrates the paths.

```text
input items pathFilename;input trucks pathFilename;input parameters pathFilename;output items pathFilename;output stacks pathFilename;output trucks pathFilename;report pathFilename
inputs/AS/input_items.csv;inputs/AS/input_trucks.csv;inputs/AS/input_parameters.csv;plans/AS/output_items.csv;plans/AS/output_stacks.csv;plans/AS/output_trucks.csv;reports/AS.csv
```

With the checker files in the current working directory and `reports` already created, run the following.

```sh
java -Xmx3g -DLOG_FILENAME=checker -Dlogback.configurationFile=logback.xml -jar CheckerChallenge-1.11.4.jar manifest.csv
```

Require a successful run and one feasible report per case. Compare the **objective function** field to `tenconic` in [renault.csv](renault.csv). An anomaly report, missing case or unexpected cost requires investigation. For an optional cross-check on a machine with access to the public tables, run `python verify_renault.py --checker-dir reports`. That command reads the two public GitHub comments and ROADEF final page. The checker itself can run offline.

## Scope of any finding

The review can establish whether the supplied plans satisfy the checker and attain the reported scores against the specified references. A score review cannot establish the identity of the generating algorithm, its run time, a competition result or a proof of optimality. Public conclusions should distinguish checks performed directly from statements supplied by Tenconic.
