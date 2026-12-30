# Customer support memory experiment

[Open the live results](https://tenconic-ai.github.io/benchmark-results/memory-evidence/) · [All studies](../README.md) · [Original repository](https://github.com/tenconic-ai/tenconic-memory-evidence) · [All results](https://github.com/tenconic-ai/tenconic-memory-evidence/blob/main/RESULTS.md) · [Protocol](https://github.com/tenconic-ai/tenconic-memory-evidence/blob/main/PROTOCOL.md) · [Verification](https://github.com/tenconic-ai/tenconic-memory-evidence/blob/main/VERIFICATION.md)

The 5 October 2026 study used 24 synthetic customer-support records, 16 questions and three repetitions across five configurations, totaling 240 answer calls. Tenconic used 309.25 input tokens per question versus 1,083.81 for Chroma RAG K=12, a 71.5% decrease. Average completion time fell from 897.15 to 543.25 ms.

These measurements apply to this workload, hardware and model. Internal reviewers assessed answer and source correctness. The original repository provides measurement records and a numerical verification guide.
