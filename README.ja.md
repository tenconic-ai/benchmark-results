<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo_TENCONIC_AI_white_transparent_4096.png">
  <img alt="Tenconic AI" src="assets/logo_TENCONIC_AI_black_transparent_4096.png" width="230">
</picture>

[English](README.md) · [한국어](README.ko.md) · [简体中文](README.zh.md) · **日本語**

# Tenconic AI ベンチマーク結果

**[公開済みの結果をブラウザで見る](https://tenconic-ai.github.io/benchmark-results/#ja)**

最適化の研究3件と、すでに公開したメモリの研究2件をまとめました。研究ごとに指標が異なるため、共通の順位は設けていません。

## 最適化

| 研究 | 報告された結果 | 確認用の資料 |
|---|---|---|
| [ルノー 2022 · トラック積載](renault-2022/) | Cの全50問で、2025年7月15日までの参照表にある最低加重コストを下回りました。 | [リーダーボード](https://tenconic-ai.github.io/benchmark-results/renault-2022/#ja) · [結果表](renault-2022/renault.csv) · [比較プログラム](renault-2022/verify_renault.py) |
| [Orange 2026 · ネットワーク経路](orange-2026/) | 採点ツール1.3.0による予選の再集計値と比べ、Xの全12問で負荷ベクトルが改善しました。最大負荷はすべて同じでした。 | [リーダーボード](https://tenconic-ai.github.io/benchmark-results/orange-2026/#ja) · [結果表](orange-2026/orange.csv) · [比較プログラム](orange-2026/verify_orange.py) |
| [LoRR 2026 · タスクスケジューリング](lorr-2026/) | 全11マップで有効な公式最高記録を上回りました。大会後に異なる機材で実行し、マップ別に選んだ結果は6.223点、公式1位の単一提出は5.082点です。Tenconicの得点は事後比較用です。 | [リーダーボード](https://tenconic-ai.github.io/benchmark-results/lorr-2026/#ja) · [完了タスク数](lorr-2026/lorr.csv) · [公式記録](lorr-2026/official.csv) · [比較プログラム](lorr-2026/verify_lorr.py) |

最終解は非公開です。ルノーと Orange の最終解は Tenconic が公式ツールで再採点しました。LoRR は大会後のローカルシミュレーションによる比較です。公開資料から参照値と計算を確認できます。第三者による独立した再採点は未実施です。大会の順位や制限時間内の性能は評価の対象外です。

## AIメモリ

| 研究 | 報告された結果 | 確認用の資料 |
|---|---|---|
| [ユーザーメモリ評価](memory-evaluation/) | 5種類のベンチマークで計11,107問を評価しました。全項目がそろう12システム中、2通りの集計でいずれも2位でした。 | [リーダーボード](https://tenconic-ai.github.io/benchmark-results/memory-evaluation/#ja) · [検算用リポジトリ](https://github.com/tenconic-ai/tenconic-memory-evaluation) · [ランキング](https://github.com/tenconic-ai/tenconic-memory-evaluation/blob/main/LEADERBOARD.md) |
| [カスタマーサポート実験](memory-evidence/) | 16問を使ったローカル実験で、1問あたりの平均入力トークン数がChroma RAG K=12より71.5%少なくなりました。 | [リーダーボード](https://tenconic-ai.github.io/benchmark-results/memory-evidence/#ja) · [検算用リポジトリ](https://github.com/tenconic-ai/tenconic-memory-evidence) · [検証手順](https://github.com/tenconic-ai/tenconic-memory-evidence/blob/main/VERIFICATION.md) |

6つの評価項目の集計値から加重スコアを、5つの設定の集計値からカスタマーサポート実験の結果を再計算できます。オフライン用の検算資料には集計値と計算式を収録しています。設問別の判定、呼び出しごとの記録、回答原文は公開していません。

フォルダ全体をダウンロードし、`index.html`を開いてください。初期表示は英語です。右上で韓国語、簡体字中国語、日本語も選べます。
