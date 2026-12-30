<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo_TENCONIC_AI_white_transparent_4096.png">
  <img alt="Tenconic AI" src="assets/logo_TENCONIC_AI_black_transparent_4096.png" width="230">
</picture>

[English](README.md) · [한국어](README.ko.md) · **简体中文** · [日本語](README.ja.md)

# Tenconic AI 基准测试结果

**[查看已发布的交互式结果](https://tenconic-ai.github.io/benchmark-results/#zh)**

## 排行榜

点击研究名称即可在 GitHub 查看完整排名。各行采用不同指标。雷诺、Orange 和 LoRR 中 Tenconic 的名次来自赛后对比，仅供参考，不属于官方排名。

| 研究 | 第 1 名 | 第 2 名 | 第 3 名 |
|---|---|---|---|
| [雷诺 2022](renault-2022/README.md#leaderboard)<br>C 组加权总成本 ↓ | **Tenconic**<br>352,575,129 | Florian Fontan, Luc Libralesso (S41)<br>361,374,029 | Cainiao (S38)<br>364,480,208 |
| [Orange 2026](orange-2026/README.md#leaderboard)<br>模拟预选赛积分 | **Tenconic**<br>171–173 | XYDT (S33)<br>144 | Independent, University of Southern Denmark (S24)<br>129–130 |
| [LoRR 2026](lorr-2026/README.md#leaderboard)<br>归一化得分 | **Tenconic**<br>6.223 | No Man's Sky<br>5.082 | Trzy Kwaterki<br>4.981 |
| [用户记忆](memory-evaluation/README.md#leaderboard)<br>按题量加权的得分 | MemOS<br>63.2854 | **Tenconic**<br>63.1416 | EverOS<br>61.9178 |
| [客户支持记忆](memory-evidence/README.md#leaderboard)<br>答案和来源均正确的题数 | **Tenconic**<br>15/16 | Chroma K=12<br>Eligible originals<br>各 14/16 · 并列第 2 | — |

## 优化

| 研究 | 报告结果 | 核查资料 |
|---|---|---|
| [雷诺 2022 · 卡车装载](renault-2022/) | C 组 50 个算例的加权成本均低于截至 2025 年 7 月 15 日所引公开表中的最低值。 | [交互式排行榜](https://tenconic-ai.github.io/benchmark-results/renault-2022/#zh) · [结果表](renault-2022/renault.csv) · [比较程序](renault-2022/verify_renault.py) |
| [Orange 2026 · 网络路由](orange-2026/) | 与评分器 1.3.0 重新计算的预选赛结果相比，X 组 12 个算例的负载向量均有改善。峰值负载均持平。 | [交互式排行榜](https://tenconic-ai.github.io/benchmark-results/orange-2026/#zh) · [结果表](orange-2026/orange.csv) · [比较程序](orange-2026/verify_orange.py) |
| [LoRR 2026 · 任务调度](lorr-2026/) | 全部 11 张地图的完成量均超过有效参赛最高纪录。赛后在不同硬件上按地图选取的结果合计 6.223 分，官方冠军的单次提交为 5.082 分。Tenconic 的结果仅用于赛后对比。 | [交互式排行榜](https://tenconic-ai.github.io/benchmark-results/lorr-2026/#zh) · [完成任务数](lorr-2026/lorr.csv) · [官方成绩](lorr-2026/official.csv) · [比较程序](lorr-2026/verify_lorr.py) |

雷诺和 Orange 的未公开最终解由 Tenconic 使用官方评分器重新评分。LoRR 为赛后本地模拟比较。读者可核对参考值和计算过程。第三方尚未独立重新评分。本研究不涉及比赛排名或规定时限内的表现。

## AI 记忆

| 研究 | 报告结果 | 核查资料 |
|---|---|---|
| [用户记忆评估](memory-evaluation/) | 5 类基准共 11,107 道题。在有完整数据的 12 个系统中，两种加权方式下均排名第 2。 | [交互式排行榜](https://tenconic-ai.github.io/benchmark-results/memory-evaluation/#zh) · [核算仓库](https://github.com/tenconic-ai/tenconic-memory-evaluation) · [排行榜](https://github.com/tenconic-ai/tenconic-memory-evaluation/blob/main/LEADERBOARD.md) |
| [客户支持实验](memory-evidence/) | 在包含 16 个问题的本地实验中，相比 Chroma RAG K=12，每题平均输入词元数减少了 71.5%。 | [交互式排行榜](https://tenconic-ai.github.io/benchmark-results/memory-evidence/#zh) · [核算仓库](https://github.com/tenconic-ai/tenconic-memory-evidence) · [核查方法](https://github.com/tenconic-ai/tenconic-memory-evidence/blob/main/VERIFICATION.md) |

可用六个评估项目的汇总数据重新计算加权分数，也可用五种配置的汇总数据比较客服实验结果。离线核算包提供汇总数据和计算公式。单题判定、逐次调用记录及回答原文不公开。

下载整个文件夹后打开 `index.html`。界面默认为英语，可在右上角切换为韩语、简体中文或日语。
