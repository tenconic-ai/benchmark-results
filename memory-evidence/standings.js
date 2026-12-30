window.STANDINGS = {kind:"support",rows:[]};
/* Derive the published five-configuration leaderboard from answer-free totals. */
(() => {
  'use strict';
  const source = window.MEMORY_AGGREGATES.support;
  window.STANDINGS.rows = source.map(s => [
    s.name, s.passed, s.tokens / s.calls, s.first / s.questions, s.completion / s.questions
  ]);
  const details = document.createElement('details');
  details.style.cssText = 'margin:20px 0;background:white;border:1px solid #d8e3e7;border-radius:12px;padding:17px 20px';
  details.innerHTML = `<summary style="cursor:pointer;font-weight:650">
    <span lang="en">View totals and calculations</span><span lang="ko">집계값과 계산식 보기</span><span lang="zh">展开汇总输入与计算方法</span><span lang="ja">集計値と計算式を表示</span>
  </summary><p style="margin:12px 0;color:#486273">
    <span lang="en">The leaderboard uses these configuration totals. Internal correctness judgments and engine execution are not independently verified.</span><span lang="ko">아래 설정별 집계값으로 순위를 다시 계산합니다. 정확성의 내부 판정과 엔진 실행은 독립 검증되지 않았습니다.</span><span lang="zh">以下不含答案的汇总值可重算排行榜。内部正确性判定和引擎运行未经独立核验。</span><span lang="ja">回答を含まない下記の集計値から順位表を再計算できます。社内の正誤判定とエンジン実行は独立検証されていません。</span>
  </p><div class="table" role="region" tabindex="0"><table><thead><tr>
    <th><span lang="en">Configuration</span><span lang="ko">설정</span><span lang="zh">配置</span><span lang="ja">設定</span></th>
    <th><span lang="en">Calls</span><span lang="ko">호출</span><span lang="zh">调用次数</span><span lang="ja">呼び出し</span></th>
    <th><span lang="en">Questions</span><span lang="ko">문항</span><span lang="zh">题数</span><span lang="ja">問題数</span></th>
    <th><span lang="en">Input tokens total</span><span lang="ko">입력 토큰 합계</span><span lang="zh">输入词元总数</span><span lang="ja">入力トークン合計</span></th>
    <th><span lang="en">First-content medians sum (ms)</span><span lang="ko">첫 응답 중앙값 합(ms)</span><span lang="zh">首次输出中位数之和（毫秒）</span><span lang="ja">回答開始中央値の合計 (ms)</span></th>
    <th><span lang="en">Completion medians sum (ms)</span><span lang="ko">완료 중앙값 합(ms)</span><span lang="zh">完成中位数之和（毫秒）</span><span lang="ja">完了中央値の合計 (ms)</span></th>
    <th><span lang="en">Passed</span><span lang="ko">통과</span><span lang="zh">通过</span><span lang="ja">合格</span></th>
  </tr></thead><tbody id="aggregate-inputs"></tbody></table></div>
  <p style="color:#486273"><span lang="en">Mean input tokens per call = total input tokens ÷ calls. First content and completion = sums of the per-question medians ÷ questions. Correct count = passed questions.</span><span lang="ko">호출당 평균 입력 토큰 = 입력 토큰 합계 ÷ 호출 수. 첫 응답·완료 시간 = 문항별 중앙값 합계 ÷ 문항 수. 통과 수는 답변과 출처가 모두 정확하다고 판정한 문항 수입니다.</span><span lang="zh">每次调用的平均输入词元数 = 输入词元总数 ÷ 调用次数。首次输出和完成耗时 = 各题中位数之和 ÷ 题数。正确数 = 通过的题数。</span><span lang="ja">1回の呼び出しあたりの平均入力トークン = 合計 ÷ 呼び出し数。回答開始と完了時間 = 各問の中央値合計 ÷ 問題数。正解数 = 合格問題数です。</span></p>`;
  document.getElementById('leaderboard').after(details);
  const body = document.getElementById('aggregate-inputs');
  const number = new Intl.NumberFormat('en-US',{maximumFractionDigits:4});
  for (const s of source) {
    const tr = document.createElement('tr');
    for (const value of [s.name,s.calls,s.questions,s.tokens,s.first,s.completion,s.passed]) {
      const td = document.createElement('td'); td.textContent = typeof value === 'number' ? number.format(value) : value; tr.append(td);
    }
    body.append(tr);
  }
  const ten = source.find(s => s.name === 'Tenconic');
  const base = source.find(s => s.name === 'Chroma K=12');
  const table = document.querySelector('.comparison-heading + .table tbody');
  if (ten && base && table) {
    const trs = [...table.rows];
    const pairs = [
      [base.tokens / base.calls,ten.tokens / ten.calls],
      [base.first / base.questions,ten.first / ten.questions],
      [base.completion / base.questions,ten.completion / ten.questions]
    ];
    pairs.forEach(([a,b],i) => { trs[i].cells[1].textContent = a.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}) + (i ? ' ms' : ''); trs[i].cells[2].textContent = b.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}) + (i ? ' ms' : ''); });
    trs[3].cells[1].textContent = base.passed + ' / ' + base.questions;
    trs[3].cells[2].textContent = ten.passed + ' / ' + ten.questions;
  }
})();
