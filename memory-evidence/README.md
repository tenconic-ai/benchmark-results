# Customer support memory experiment

[Open the interactive leaderboard](https://tenconic-ai.github.io/benchmark-results/memory-evidence/) · [All studies](../README.md) · [Verification repository](https://github.com/tenconic-ai/tenconic-memory-evidence) · [All results](https://github.com/tenconic-ai/tenconic-memory-evidence/blob/main/RESULTS.md) · [Protocol](https://github.com/tenconic-ai/tenconic-memory-evidence/blob/main/PROTOCOL.md) · [Verification](https://github.com/tenconic-ai/tenconic-memory-evidence/blob/main/VERIFICATION.md)

The 5 October 2026 study used 24 synthetic customer-support records, 16 questions and three repetitions across five configurations, totaling 240 answer calls. Tenconic used 309.25 input tokens per question versus 1,083.81 for Chroma RAG K=12, a 71.5% decrease. Average completion time fell from 897.15 to 543.25 ms.

These measurements apply to this workload, hardware and model. Internal reviewers assessed answer and source correctness. The [aggregate release](https://github.com/tenconic-ai/tenconic-memory-evidence/releases/download/v2-20261230/tenconic-memory-evidence-aggregate-v2-20261230.zip) provides answer-free totals and an offline recalculation script. The aggregates cannot independently verify the answers, sources, or engine execution.

## Leaderboard

All five configurations answered the same 16 questions three times each. We ranked configurations by the number of questions with both a correct answer and a correct source. Equal counts share a rank. Lower token and latency values are better. [Explore the interactive leaderboard](https://tenconic-ai.github.io/benchmark-results/memory-evidence/) to rank by any metric.

| Correctness rank | Configuration | Correct answer and source | Input tokens per call | First content (ms) | Completion (ms) |
| ---: | :--- | ---: | ---: | ---: | ---: |
| **1** | **Tenconic** | **15/16** | **309.25** | **163.44** | **543.25** |
| 2 | Chroma K=12 | 14/16 | 1,083.81 | 384.49 | 897.15 |
| 2 | Eligible originals | 14/16 | 1,097.94 | 349.17 | 853.06 |
| 4 | Chroma K=4 | 13/16 | 646.19 | 265.11 | 759.67 |
| 5 | Chroma K=1 | 9/16 | 364.56 | 236.92 | 549.94 |

Correctness was assessed by internal reviewers. Token values average 48 calls per configuration. Latencies are means of 16 per-question medians from three runs. These results apply to this workload, hardware and model. The public aggregates alone cannot verify the answers, sources or engine execution.

## Check the numbers offline

[Download the aggregate release ZIP](https://github.com/tenconic-ai/tenconic-memory-evidence/releases/download/v2-20261230/tenconic-memory-evidence-aggregate-v2-20261230.zip). Extract it and follow its README to recalculate the supplied totals offline. On the page, expand **View totals and calculations**. For each configuration, the leaderboard uses `input token total / 48 calls`, `sum of per-question first-content medians / 16 questions`, `sum of per-question completion medians / 16 questions`, and the supplied count of questions passing both answer and source review. The comparison with Chroma K=12 uses the same formulas. Latencies are means of 16 per-question medians. Calls are grouped by question before taking medians.
