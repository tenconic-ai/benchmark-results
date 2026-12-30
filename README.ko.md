<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/logo_TENCONIC_AI_white_transparent_4096.png">
  <img alt="Tenconic AI" src="assets/logo_TENCONIC_AI_black_transparent_4096.png" width="230">
</picture>

[English](README.md) · **한국어** · [简体中文](README.zh.md) · [日本語](README.ja.md)

# 텐코닉 AI 벤치마크 결과

**[공개된 대화형 결과표 열기](https://tenconic-ai.github.io/benchmark-results/#ko)**

## 리더보드

연구 이름을 누르면 GitHub에서 전체 순위표가 열립니다. 각 행은 서로 다른 기준으로 비교했습니다. 르노·오렌지·LoRR에서 텐코닉의 순위는 대회 후 결과를 넣어 계산한 비공식 순위입니다.

| 연구 | 1위 | 2위 | 3위 |
|---|---|---|---|
| [르노 2022](renault-2022/README.md#leaderboard)<br>C 과제 총 가중비용 ↓ | **Tenconic**<br>352,575,129 | Florian Fontan, Luc Libralesso (S41)<br>361,374,029 | Cainiao (S38)<br>364,480,208 |
| [오렌지 2026](orange-2026/README.md#leaderboard)<br>예선 모의 점수 | **Tenconic**<br>171–173 | XYDT (S33)<br>144 | Independent, University of Southern Denmark (S24)<br>129–130 |
| [LoRR 2026](lorr-2026/README.md#leaderboard)<br>정규화 점수 | **Tenconic**<br>6.223 | No Man's Sky<br>5.082 | Trzy Kwaterki<br>4.981 |
| [사용자 메모리](memory-evaluation/README.md#leaderboard)<br>문항 수 가중 점수 | MemOS<br>63.2854 | **Tenconic**<br>63.1416 | EverOS<br>61.9178 |
| [고객지원 메모리](memory-evidence/README.md#leaderboard)<br>답과 출처가 모두 맞은 문항 | **Tenconic**<br>15/16 | Chroma K=12<br>Eligible originals<br>각 14/16 · 공동 2위 | — |

## 최적화

| 연구 | 발표 결과 | 확인 자료 |
|---|---|---|
| [르노 2022 · 트럭 적재](renault-2022/) | C 과제 50개 모두 2025년 7월 15일까지 인용한 공개 최저 가중비용을 밑돌았습니다. | [대화형 순위표](https://tenconic-ai.github.io/benchmark-results/renault-2022/#ko) · [결과표](renault-2022/renault.csv) · [비교 프로그램](renault-2022/verify_renault.py) |
| [오렌지 2026 · 통신망 경로](orange-2026/) | X 과제 12개 모두 1.3.0 예선 재집계표보다 부하 벡터가 개선됐습니다. 최대 부하는 모두 같았습니다. | [대화형 순위표](https://tenconic-ai.github.io/benchmark-results/orange-2026/#ko) · [결과표](orange-2026/orange.csv) · [비교 프로그램](orange-2026/verify_orange.py) |
| [LoRR 2026 · 로봇 작업 배정](lorr-2026/) | 11개 맵 모두 공식 유효 최고 기록을 넘었습니다. 대회 후 별도 장비에서 맵별로 선정한 결과는 6.223점, 공식 1위 팀의 단일 제출은 5.082점입니다. 텐코닉의 점수는 사후 비교용입니다. | [대화형 순위표](https://tenconic-ai.github.io/benchmark-results/lorr-2026/#ko) · [맵별 완료 건수](lorr-2026/lorr.csv) · [공식 점수](lorr-2026/official.csv) · [비교 프로그램](lorr-2026/verify_lorr.py) |

르노와 오렌지는 텐코닉이 비공개 답안을 공식 채점기로 재검사했습니다. LoRR은 로컬 시뮬레이션으로 사후 비교했습니다. 공개된 자료로 기준값과 계산을 확인할 수 있습니다. 외부 독립 재채점은 아직 이뤄지지 않았습니다. 대회 순위와 제한시간 내 성능은 비교 범위에서 제외했습니다.

## AI 메모리

| 연구 | 발표 결과 | 확인 자료 |
|---|---|---|
| [사용자 메모리 평가](memory-evaluation/) | 5종 벤치마크 11,107문항을 평가했습니다. 전체 항목을 갖춘 12개 시스템 중 두 가중 방식 모두 2위였습니다. | [대화형 순위표](https://tenconic-ai.github.io/benchmark-results/memory-evaluation/#ko) · [검산 저장소](https://github.com/tenconic-ai/tenconic-memory-evaluation) · [순위표](https://github.com/tenconic-ai/tenconic-memory-evaluation/blob/main/LEADERBOARD.md) |
| [고객지원 메모리 실험](memory-evidence/) | 질문 16개를 사용한 로컬 실험에서 Chroma RAG K=12 대비 질문당 평균 입력 토큰이 71.5% 줄었습니다. | [대화형 순위표](https://tenconic-ai.github.io/benchmark-results/memory-evidence/#ko) · [검산 저장소](https://github.com/tenconic-ai/tenconic-memory-evidence) · [검산 방법](https://github.com/tenconic-ai/tenconic-memory-evidence/blob/main/VERIFICATION.md) |

6개 평가 항목의 합계로 가중 점수를, 5개 설정의 합계로 고객지원 실험 결과를 직접 계산할 수 있습니다. 오프라인 검산 자료에는 집계값과 계산식을 담았습니다. 문항별 판정, 호출별 기록, 답변 원문은 공개하지 않습니다.

폴더 전체를 내려받아 `index.html`을 열면 영어로 시작합니다. 오른쪽 위에서 한국어, 중국어 간체, 일본어도 선택할 수 있습니다.
