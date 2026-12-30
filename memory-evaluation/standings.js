window.STANDINGS = {kind:"evaluation",boards:{}};
/* Rebuild the published boards from answer-free aggregate inputs. */
(() => {
  'use strict';
  const data = window.STANDINGS;
  const source = window.MEMORY_AGGREGATES;
  const ids = ['locomo','lme','beam100k','beam10m','personamem','halumem'];
  const panels = Object.fromEntries(source.panels.map(p => [p.id,p]));
  const n = ids.reduce((sum,id) => sum + panels[id].n, 0);
  const own = Object.fromEntries(ids.map(id => [id,panels[id].sum / panels[id].n]));
  const score = (s,method) => method === 'questions'
    ? ids.reduce((sum,id) => sum + s[id] * panels[id].n, 0) / n
    : (s.locomo + s.lme + (s.beam100k * panels.beam100k.n + s.beam10m * panels.beam10m.n) / (panels.beam100k.n + panels.beam10m.n) + s.personamem + s.halumem) / 5;
  const ranked = entries => {
    const ordered = entries.sort((a,b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    let rank = 0;
    return ordered.map(([name,value],index) => {
      if (!index || ordered[index-1][1] !== value) rank = index + 1;
      return [name,rank,value * 100];
    });
  };
  for (const id of ids) {
    const peers = source.peers.filter(peer => Number.isFinite(peer.scores[id])).map(peer => [peer.system,peer.scores[id]]);
    data.boards[id] = ranked([...peers,['Tenconic',own[id]]]);
  }
  for (const method of ['questions','equal']) {
    data.boards[method] = ranked([['Tenconic',score(own,method)],...source.peers.filter(peer => ids.every(id => Number.isFinite(peer.scores[id]))).map(peer => [peer.system,score(peer.scores,method)])]);
  }
  const details = document.createElement('details');
  details.style.cssText = 'margin:20px 0;background:white;border:1px solid #d8e3e7;border-radius:12px;padding:17px 20px';
  details.innerHTML = `<summary style="cursor:pointer;font-weight:650">
    <span lang="en">View totals and calculations</span><span lang="ko">집계값과 계산식 보기</span><span lang="zh">展开汇总输入与计算方法</span><span lang="ja">集計値と計算式を表示</span>
  </summary><p style="margin:12px 0;color:#486273">
    <span lang="en">The panel totals below determine the Tenconic scores. They do not verify the source answers, judgments or engine execution.</span><span lang="ko">아래 집계값으로 텐코닉 점수를 다시 계산합니다. 원문 답변·판정·엔진 실행은 검증하지 않습니다.</span><span lang="zh">以下不含答案的汇总值可重算 Tenconic 得分，但不能核验原始答案、判定或引擎运行。</span><span lang="ja">回答を含まない下記の集計値からTenconicのスコアを再計算できます。元の回答、判定、エンジン実行は検証できません。</span>
  </p><div class="table" role="region" tabindex="0"><table><thead><tr><th><span lang="en">Panel</span><span lang="ko">평가 항목</span><span lang="zh">评估项目</span><span lang="ja">評価項目</span></th><th><span lang="en">Questions</span><span lang="ko">문항</span><span lang="zh">题数</span><span lang="ja">問題数</span></th><th><span lang="en">Score sum</span><span lang="ko">점수 합계</span><span lang="zh">得分之和</span><span lang="ja">得点合計</span></th><th><span lang="en">Sum ÷ questions</span><span lang="ko">합계 ÷ 문항</span><span lang="zh">总分 ÷ 题数</span><span lang="ja">合計 ÷ 問題数</span></th></tr></thead><tbody id="aggregate-inputs"></tbody></table></div>
  <p style="color:#486273"><span lang="en">Question-weighted score = 100 × total score sum ÷ 11,107 = </span><span lang="ko">문항 수 가중 점수 = 100 × 여섯 항목의 점수 합계 ÷ 11,107 = </span><span lang="zh">按题数加权得分 = 100 × 六项得分总和 ÷ 11,107 = </span><span lang="ja">問題数加重スコア = 100 × 6項目の得点合計 ÷ 11,107 = </span><b id="aggregate-questions"></b></p>
  <p style="color:#486273"><span lang="en">Equal-weight score = mean of the five percentage scores, combining BEAM 100K and 10M in a 2:1 ratio = </span><span lang="ko">동일 가중 점수 = BEAM 100K와 10M을 2대 1로 합친 뒤 다섯 벤치마크의 백분율을 평균한 값 = </span><span lang="zh">基准等权：LoCoMo、LongMemEval、按题数合并的两项 BEAM、PersonaMem 和 HaluMem 五项平均 = </span><span lang="ja">均等加重スコア = BEAM の2項目を 2:1 で統合した後の5項目の百分率の平均 = </span><b id="aggregate-equal"></b></p>`;
  document.getElementById('leaderboard').after(details);
  const body = document.getElementById('aggregate-inputs');
  if (body) {
    const number = new Intl.NumberFormat('en-US',{maximumFractionDigits:9});
    const add = (row,text,tag) => { const item = document.createElement(tag || 'td'); item.textContent = text; row.append(item); };
    for (const id of ids) {
      const p = panels[id], row = document.createElement('tr');
      add(row,p.label); add(row,number.format(p.n)); add(row,number.format(p.sum)); add(row,(p.sum / p.n * 100).toFixed(6) + '%');
      body.append(row);
    }
    const q = document.getElementById('aggregate-questions');
    const e = document.getElementById('aggregate-equal');
    if (q) q.textContent = (score(own,'questions') * 100).toFixed(6);
    if (e) e.textContent = (score(own,'equal') * 100).toFixed(6);
  }
  const summary = document.querySelector('.comparison-heading + .table tbody');
  if (summary) [...summary.rows].forEach((row,index) => {
    const id = ids[index];
    row.cells[1].textContent = panels[id].n.toLocaleString('en-US');
    row.cells[3].textContent = id.startsWith('beam') ? own[id].toFixed(6) : (own[id] * 100).toFixed(4) + '%';
  });
})();
