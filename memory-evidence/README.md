# Customer support memory experiment

[Open the interactive leaderboard](https://tenconic-ai.github.io/benchmark-results/memory-evidence/) · [All studies](../README.md) · [Verification repository](https://github.com/tenconic-ai/tenconic-memory-evidence) · [All results](https://github.com/tenconic-ai/tenconic-memory-evidence/blob/main/RESULTS.md) · [Protocol](https://github.com/tenconic-ai/tenconic-memory-evidence/blob/main/PROTOCOL.md) · [Verification](https://github.com/tenconic-ai/tenconic-memory-evidence/blob/main/VERIFICATION.md)

The 5 October 2026 study used 24 synthetic customer-support records, 16 questions and three repetitions across five configurations, totaling 240 answer calls. Tenconic used 309.25 input tokens per question versus 1,083.81 for Chroma RAG K=12, a 71.5% decrease. Average completion time fell from 897.15 to 543.25 ms.

These measurements apply to this workload, hardware and model. Internal reviewers assessed answer and source correctness. The [aggregate release](https://github.com/tenconic-ai/tenconic-memory-evidence/releases/download/v2-20261230/tenconic-memory-evidence-aggregate-v2-20261230.zip) provides answer-free totals and an offline recalculation script. The aggregates cannot independently verify the answers, sources, or engine execution.

## Leaderboard

Compare all five configurations by answer and source correctness, input tokens, time to first content or completion time. Equal values share a rank. Accuracy is based on internal review of 16 questions.

## Check the numbers offline

[Download the aggregate release ZIP](https://github.com/tenconic-ai/tenconic-memory-evidence/releases/download/v2-20261230/tenconic-memory-evidence-aggregate-v2-20261230.zip). Extract it and follow its README to recalculate the supplied totals offline. On the page, expand **View totals and calculations**. For each configuration, the leaderboard uses `input token total / 48 calls`, `sum of per-question first-content medians / 16 questions`, `sum of per-question completion medians / 16 questions`, and the supplied count of questions passing both answer and source review. The comparison with Chroma K=12 uses the same formulas. Latencies are means of 16 per-question medians. Calls are grouped by question before taking medians.
