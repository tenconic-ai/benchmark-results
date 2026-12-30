# Customer support memory experiment

[Open the interactive leaderboard](https://tenconic-ai.github.io/benchmark-results/memory-evidence/) · [All studies](../README.md) · [Verification repository](https://github.com/tenconic-ai/tenconic-memory-evidence) · [All results](https://github.com/tenconic-ai/tenconic-memory-evidence/blob/main/RESULTS.md) · [Protocol](https://github.com/tenconic-ai/tenconic-memory-evidence/blob/main/PROTOCOL.md) · [Verification](https://github.com/tenconic-ai/tenconic-memory-evidence/blob/main/VERIFICATION.md)

The 5 October 2026 study used 24 synthetic customer-support records, 16 questions and three repetitions across five configurations, totaling 240 answer calls. Tenconic used 309.25 input tokens per question versus 1,083.81 for Chroma RAG K=12, a 71.5% decrease. Average completion time fell from 897.15 to 543.25 ms.

These measurements apply to this workload, hardware and model. Internal reviewers assessed answer and source correctness. The verification repository provides anonymized measurements and an offline script.

## Leaderboard

Compare all five configurations by answer and source correctness, input tokens, time to first content or completion time. Equal values share a rank. Accuracy is based on internal review of 16 questions.

## Check the numbers offline

[Download the verification ZIP](https://github.com/tenconic-ai/tenconic-memory-evidence/archive/refs/heads/main.zip). Extract it once and run `python -B verify.py --self-test` from the directory containing `verify.py`. The script recalculates numerical results from the saved records. It cannot independently reassess the withheld answers.
