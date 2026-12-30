/* Read-only views of published scores. Data files contain aggregate measurements or case scores. */
(() => {
  'use strict';
  const data = window.STANDINGS;
  const kind = data.kind;
  const ren = kind === 'renault', orange = kind === 'orange', opt = ren || orange;
  const node = document.getElementById('leaderboard');
  const labels = {
    board:['Leaderboard','리더보드','排行榜','リーダーボード'],
    rank:['Rank','순위','排名','順位'],
    approach:['System','시스템','系统','システム'],
    team:['Team ID','팀 번호','队伍编号','チームID'],
    points:['Points','점수','积分','ポイント'],
    scored:['Valid cases','유효 과제','有效算例','有効な解'],
    best:['First places','1위 과제','第一名次数','1位の数'],
    score:['Score / 100','점수 / 100','得分 / 100','スコア / 100'],
    source:['Source','출처','来源','出典'],
    view:['Ranking method','순위 기준','排名依据','集計方法'],
    question:['By question count','문항 수 가중','按题数加权','問題数で加重'],
    equal:['Equal weight per benchmark','벤치마크 동일 가중','各基准等权','ベンチマーク均等加重'],
    top:['Show fewer','접기','收起','閉じる'],
    all:['View all','전체 보기','查看全部','すべて表示'],
    search:['Find team ID','팀 번호 검색','搜索队伍编号','チームIDで検索'],
    blank:['No matching team','일치하는 팀이 없습니다','未找到该队伍','一致するチームがありません'],
    mem:['Overall scores combine different metrics. Peer results come from the 8 October 2026 OmniMemEval snapshot. Tenconic scores come from its saved evaluations. Systems were evaluated separately.','종합 점수는 서로 다른 지표를 합산한 값입니다. 다른 시스템은 2026년 10월 8일자 OmniMemEval 공개표, 텐코닉은 저장된 평가 기록을 사용했습니다. 각 시스템은 별도로 평가됐습니다.','综合分数汇总了不同指标。其他系统采用 2026 年 10 月 8 日的 OmniMemEval 公开数据，Tenconic 采用已保存的评估记录。各系统分别接受评估。','総合スコアは異なる指標の集計です。他システムは2026年10月8日のOmniMemEval公開値、Tenconicは保存済みの評価記録を使用しています。各システムは個別に評価されました。'],
    memFull:['All six panels required · 11,107 questions','6개 항목을 모두 갖춘 시스템 · 11,107문항','须有全部六项结果 · 11,107 道题','全6項目がそろうシステム · 11,107問'],
    memPanel:['Systems with a reported score · 0–100 scale','점수가 공개된 시스템 · 100점 환산','仅列有得分的系统 · 百分制','公開スコアのあるシステム · 100点換算'],
    memMethod:['The two BEAM panels are pooled by question count before equal weighting. Missing scores are excluded.','동일 가중 집계에서는 두 BEAM 항목을 문항 수에 따라 먼저 합칩니다. 필요한 점수가 없는 시스템은 해당 순위에서 제외합니다.','等权汇总时，先按题数合并两项 BEAM 成绩。缺少所需成绩的系统不参与该排名。','均等加重では先にBEAMの2項目を問題数でまとめます。必要なスコアを欠くシステムはその順位から除外します。'],
    config:['Configuration','설정','配置','設定'],
    quality:['Correct answer & source','답변·출처 정확도','答案与来源均正确','回答と出典の正確性'],
    tokens:['Input tokens','입력 토큰','输入词元','入力トークン'],
    first:['First content (ms)','첫 응답(ms)','首次输出（毫秒）','回答開始 (ms)'],
    done:['Completion (ms)','응답 완료(ms)','完整回答（毫秒）','回答完了 (ms)'],
    qualityShort:['Correct / 16','정답 / 16','正确 / 16','正解 / 16'],
    support:['Five configurations on the same 16 questions. More correct answers rank higher. For tokens and timing, lower values rank higher. Tied values share a rank.','동일한 16문항에 적용한 다섯 가지 설정입니다. 정답은 많을수록, 토큰과 시간은 적을수록 상위입니다. 같은 값은 공동 순위입니다.','五种配置使用相同的 16 个问题。正确数越高越好，词元数和耗时越低越好。同值并列。','同じ16問を5設定で比較しました。正解は多いほど、トークン数と時間は少ないほど上位です。同じ値は同順位です。'],
    supportNote:['Internal review. Latency is the mean of the median time for each question over three runs. Tokens are averaged over 48 calls per configuration.','정확성은 내부에서 검토했습니다. 시간은 문항별 3회 측정의 중앙값을 평균했습니다. 토큰은 설정별 48회 평균입니다.','准确性由内部审核。每题重复三次，先取耗时中位数再求平均。输入词元数按每种配置的 48 次调用取平均。','正確性は社内で確認しました。時間は各問3回の中央値を平均し、トークン数は設定ごとに48回の平均を取りました。'],
    eligible:['Eligible originals','조건에 맞는 원문','符合条件的原文','条件を満たす原文'],
    renFull:['Total weighted cost · 50 cases','가중비용 합계 · 50개','总加权成本 · 50 例','加重コスト合計 · 全50問'],
    renPoints:['Set C · points by team','C 세트 · 팀별 점수','C 组 · 队伍积分','Cセット · チーム別得点'],
    renCompare:['Tenconic comparison · Lower cost ranks higher. Five of 15 finalists had a numeric result on all 50 C cases. Tenconic used published information and repeated searches after the event.','텐코닉 자체 비교입니다. 비용이 낮을수록 상위입니다. 결선 15개 팀 중 50개 모두 비용이 있는 5개 팀과 대회 후 공개 자료로 반복 탐색한 텐코닉을 비교했습니다.','Tenconic 自制比较，成本越低排名越高。15 支决赛队伍中有 5 支提交了全部 50 例的有效成本。Tenconic 在赛后参考公开资料并多次搜索。','Tenconic独自の比較です。費用が低い順に、全50問で有効な費用を記録した決勝15チーム中5チームと、大会後に公開情報を用いて繰り返し探索したTenconicを掲載しています。'],
    renPtsNote:['Set C subtotal calculated from the final workbook. We sum published points, including −1 for ERR and 0 for INF. The official overall ranking includes other cases.','결선 원본의 C 과제 점수만 합산했습니다. ERR은 −1점, INF는 0점으로 반영했습니다. 대회 전체 공식 순위에는 다른 과제도 포함됩니다.','仅汇总决赛工作簿中的 C 组积分。ERR 计 −1 分，INF 计 0 分。正式总排名还包括其他算例。','決勝の公開表からCセットのみを集計しました。ERRは−1点、INFは0点です。公式総合順位には他の問題も含まれます。'],
    caseCost:['Case comparison · Only numeric final costs and Tenconic’s later plan are ranked. The published post-challenge best appears as a reference below.','과제별 자체 비교입니다. 결선에서 비용이 산출된 팀과 텐코닉의 사후 연구 결과를 비용순으로 정렬했습니다. 사후 공개 최저는 아래에 별도로 표시합니다.','按成本排列决赛中有有效成本的队伍和 Tenconic 赛后方案。赛后公开最低值另列于下方。','決勝で有効な費用を得たチームとTenconicの事後研究を費用順に比較します。公開最低値は別に示します。'],
    cost:['Weighted cost','가중비용','加权成本','加重コスト'],
    period:['Setting','평가 조건','评估条件','評価条件'],
    final:['2022 final','2022 결선','2022 决赛','2022年決勝'],
    later:['Post-event study','사후 연구','赛后研究','大会後の研究'],
    independent:['Tenconic comparison only. Timing and search conditions differ. This ranking has no competition standing.','실행 시간과 탐색 조건이 다른 결과를 텐코닉이 비교한 순위입니다. 대회 공식 순위와 구분됩니다.','Tenconic 自制排名。运行时间和搜索条件不同，不能视为正式比赛名次。','実行時間と探索条件の異なる結果をTenconicが比較した順位です。大会の公式順位とは異なります。'],
    ref:['Lowest cited cost through 15 July 2025','2025년 7월 15일까지 인용한 최저 비용','截至 2025 年 7 月 15 日的最低参考成本','2025年7月15日までの参照最低費用'],
    refSum:['Sum of cited case minima through 15 July 2025','2025년 7월 15일까지 인용한 과제별 최저 비용의 합','截至 2025 年 7 月 15 日各算例最低参考成本之和','2025年7月15日までの問題別の参照最低費用の合計'],
    qualification:['Qualification · 73 teams','예선 · 73개 팀','预选赛 · 73 支队伍','予選 · 73チーム'],
    original:['Published qualification standings. The points come from the original competition. The 1.3.0 comparison below uses separately recalculated reference vectors.','주최 측이 발표한 예선 순위와 당시 점수입니다. 아래의 1.3.0 비교는 별도로 재집계한 기준 벡터를 사용합니다.','这是主办方公布的预选赛排名和原始积分。下方的 1.3.0 比较采用另行重算的参考向量。','主催者が発表した予選順位と当時の得点です。下の1.3.0比較では別途再集計された参照ベクトルを使います。'],
    outside:['Tenconic’s post-event study is excluded from these standings.','텐코닉의 사후 연구 결과는 이 순위에서 제외했습니다.','本排名不包含 Tenconic 的赛后研究。','Tenconicの事後研究はこの順位に含まれません。'],
    pair:['Two-plan comparison using checker 1.3.0. All earlier loads tie. The smaller value at the first difference wins. This does not assign a 73-team rank.','채점기 1.3.0 기준으로 두 안을 비교했습니다. 앞선 부하값은 모두 같고 첫 차이에서 낮은 쪽이 우세합니다. 73개 팀 전체의 순위는 산정하지 않습니다.','按评分器 1.3.0 比较两种方案。此前的负载值相等，首个差异处较低者胜出。此比较不赋予 73 队总排名。','採点ツール1.3.0で2案を比較します。それ以前は同値で、最初に異なる位置で小さい方が上位です。73チーム中の順位は算出しません。'],
    load:['Load at first difference','첫 차이 부하값','首个差异处的负载','最初の相違点の負荷'],
    position:['First difference','첫 차이 순번','首个差异位置','最初に異なる位置'],
    pub:['Qualification best · 1.3.0','예선 최고 · 1.3.0','预选赛最佳 · 1.3.0','予選最高 · 1.3.0'],
    follow:['Later comparison','사후 비교','赛后比较','大会後の比較'],
    cases:['cases improved','과제 개선','算例改善','問で改善'],
    casePick:['Compare one case','과제별 비교','按算例比较','問題別の比較'],
    compare:['Case tables ↓','과제별 표 ↓','算例表 ↓','問題別の表 ↓'],
    rows:['rows','행','行','行'],
    panel:['Individual panels','개별 평가 항목','单项评估','個別項目'],
    qualCases:['Qualification by case','과제별 예선 순위','各算例预选赛排名','問題別の予選順位'],
    qualNote:['Original qualification ranks for valid entries only. The top 15 places earn 15 to 1 points. Tied entries keep their published rank.','예선 당시 유효한 결과만 표시합니다. 1위부터 15위까지 15점부터 1점까지 주며 공동 순위는 발표된 대로 유지했습니다.','仅显示预选赛时的有效结果。第 1 至 15 名分别获得 15 至 1 分，并列时保留公布的名次。','予選時の有効な結果のみを表示します。1位から15位までに15点から1点を付与し、同順位は公表どおりです。'],
    overall:['Overall rank','종합 순위','总排名','総合順位']
  };
  const lang = () => ({en:0,ko:1,zh:2,ja:3})[window.currentLanguage()];
  const t = key => labels[key][lang()];
  const panels = {locomo:'LoCoMo 1–4',lme:'LongMemEval-S',beam100k:'BEAM 100K',beam10m:'BEAM 10M',personamem:'PersonaMem v2',halumem:'HaluMem Medium'};
  const base = 'https://github.com/tenconic-ai/';
  const source = {
    evaluation:base+'tenconic-memory-evaluation/blob/main/LEADERBOARD.md',
    support:base+'tenconic-memory-evidence/blob/main/RESULTS.md',
    renault:'https://roadef.org/challenge/2022/en/results_final_phase.xlsx',
    orange:'https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/blob/main/qualification_results/readme.md'
  };
  const el = (tag, text, cls) => {
    const v = document.createElement(tag);
    if (text!==undefined) v.textContent = text;
    if (cls) v.className = cls;
    return v;
  };
  const namedLink = (text,href) => {
    const v = el('a',text); v.href = href;
    if(!href.startsWith('#')) {v.target='_blank'; v.rel='noopener noreferrer';}
    return v;
  };
  function ranks(list,field,descending=false) {
    const ordered=list.slice().sort((a,b)=>(a[field]-b[field])*(descending?-1:1));
    let place=0;
    return ordered.map((row,i)=>{
      if(!i || ordered[i-1][field]!==row[field]) place=i+1;
      return [place,...row];
    });
  }
  const price = n=>n.toLocaleString('en-US');
  const own = 'Tenconic';
  const select=el('select'),search=el('input'),head=el('div',undefined,'board-head');
  const heading=el('h2'),options=el('div',undefined,'options'),explain=el('p',undefined,'explanation');
  const caption=el('div',undefined,'caption'),wrap=el('div',undefined,'board-scroll'),table=el('table');
  const footer=el('div',undefined,'footrow'),note=el('p',undefined,'board-note');
  const count=el('span'),toggle=el('button'),links=el('div');
  let mode=opt?'teams':kind==='support'?'quality':'questions', expanded=false;
  node.classList.add('board',opt?'optimization-board':'memory');
  search.type='search';search.maxLength=18;
  options.append(select); if(opt)options.append(search);
  head.append(heading,options);wrap.append(table);wrap.tabIndex=0;
  const control=el('div');control.append(count,toggle);footer.append(control,links);
  toggle.type='button';count.setAttribute('aria-live','polite');
  node.append(head,explain,caption,wrap,footer,note);
  const line=(summary,desc)=>caption.replaceChildren(el('b',summary),el('span',desc));
  function makeOptions(){
    const option=(parent,value,label)=>{const opt=el('option',label);opt.value=value;parent.append(opt);};
    select.replaceChildren();
    if(opt){
      option(select,'teams',t(ren?'renFull':'qualification'));
      if(ren)option(select,'points',t('renPoints'));
      const group=el('optgroup');group.label=t('casePick');
      (ren?R:O).forEach(r=>option(group,r.case,t('casePick')+' · '+r.case)); select.append(group);
      if(orange){
        const qual=el('optgroup');qual.label=t('qualCases');
        O.forEach(r=>option(qual,'q-'+r.case,t('qualCases')+' · '+r.case));
        select.append(qual);
      }
    } else if(kind==='evaluation') {
      option(select,'questions',t('question'));option(select,'equal',t('equal'));
      const group=el('optgroup');group.label=t('panel');
      Object.entries(panels).forEach(([key,label])=>option(group,key,label));select.append(group);
    } else ['quality','tokens','first','done'].forEach(k=>option(select,k,t(k)));
    select.value=mode;
  }
  function render(){
    heading.textContent=t('board');select.setAttribute('aria-label',t('view'));
    search.placeholder=t('search');search.setAttribute('aria-label',t('search'));
    node.setAttribute('aria-label',t('board'));table.setAttribute('aria-label',t('board'));
    if (select.lang !== document.documentElement.lang) {
      makeOptions();
      select.lang=document.documentElement.lang;
    }
    let columns, rows, intro, detail='', emphasis=2, src=source[kind];
    if(kind==='evaluation'){
      const results=data.boards[mode];
      const us=results.find(item=>item[0]===own);
      const panel=Object.hasOwn(panels,mode);
      columns=['rank','approach','score'];
      rows=results.map(([name,rank,score])=>[rank,name,score.toFixed(panel && name!==own?2:4)]);
      line(own+' · '+t('rank')+' '+us[1]+' / '+results.length,t(panel?'memPanel':'memFull'));
      intro=t('mem');detail=t('memMethod');
    }else if(kind==='support'){
      const field=['','quality','tokens','first','done'].indexOf(mode);
      const raw=ranks(data.rows,field,field===1);
      const metrics=['qualityShort','tokens','first','done'];
      const order=[field-1,...[0,1,2,3].filter(i=>i!==field-1)];
      columns=['rank','config',...order.map(i=>metrics[i])];
      rows=raw.map(([rank,label,correct,...vals])=>{
        const values=[correct+'/16',...vals.map(n=>n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}))];
        return [rank,label==='Eligible originals'?t('eligible'):label,...order.map(i=>values[i])];
      });
      line(own+' · '+t('rank')+' '+rows.find(r=>r[1]===own)[0]+' / '+rows.length,t(mode));
      intro=t('support');detail=t('supportNote');
    }else if(ren && mode==='points'){
      rows=ranks(data.teams.map(([id,pts,valid,best])=>[id,pts,valid+'/50',best]),1,true);
      columns=['rank','team','points','scored','best'];intro=t('renPtsNote');
      line(own+' · '+t('follow')+' · 50 / 50 '+t('cases'),t('outside'));
    }else if(ren){
      const whole=mode==='teams',i=data.ids.indexOf(mode);
      const scores=data.teams.filter(r=>whole?r[2]===50:Number.isFinite(r[4][i]))
        .map(r=>[r[0],whole?r[4].reduce((s,n)=>s+n,0):r[4][i],t('final')]);
      const value=whole?R.reduce((s,r)=>s+Number(r.tenconic),0):Number(R[i].tenconic);
      scores.push([own,value,t('later')]);columns=['rank','approach','cost','period'];
      rows=ranks(scores,1).map(([rank,id,cost,period])=>[rank,id,price(cost),period]);
      const ref=whole?R.reduce((s,r)=>s+Number(r.reference),0):Number(R[i].reference);
      line(own+' · '+price(value),t(whole?'refSum':'ref')+' · '+price(ref));
      intro=t(whole?'renCompare':'caseCost');detail=t('independent');
    }else if(mode==='teams'){
      columns=['rank','team','points','best','scored'];
      rows=data.teams.map(([id,rank,pts,best,valid])=>[rank,id,pts,best,valid+'/12']);
      intro=t('original');line(own+' · '+t('follow')+' · 12 / 12 '+t('cases'),t('outside'));
    }else if(mode.startsWith('q-')){
      const id=mode.slice(2),idx=O.findIndex(v=>v.case===id);
      columns=['rank','team','points','overall'];
      rows=data.teams.filter(r=>Number.isInteger(r[5][idx])).map(r=>{
        const rank=r[5][idx];
        return [rank,r[0],Math.max(16-rank,0),r[1]];
      }).sort((a,b)=>a[0]-b[0]);
      intro=t('qualNote');line(t('qualCases')+' · '+id,t('outside'));
    }else{
      const r=O.find(v=>v.case===mode);
      src=src.replace('readme.md','loads_vector.csv.checker1.3.0');
      columns=['rank','approach','load','period'];
      rows=ranks([[own,Number(r.tenconic),t('later')],[r.team,Number(r.reference),t('pub')]],1)
        .map(([rank,id,val,label])=>[rank,id,val.toFixed(6),label]);
      intro=t('pair');line(mode,t('position')+' · '+r.rank+' / '+price(Number(r.entries)));
    }
    explain.textContent=intro;note.hidden=!detail;note.textContent=detail;
    search.hidden=!opt || rows.length<=6;
    const thead=el('thead'),h=el('tr');
    for(const key of columns){const th=el('th',t(key));th.scope='col';h.append(th);}
    thead.append(h);
    const match=search.hidden?'':search.value.trim().toLowerCase();
    const filtered=rows.filter(row=>row[1].toLowerCase().includes(match));
    const limited=!expanded && !match && filtered.length>8;
    const visible=limited?filtered.slice(0,8):filtered;
    const body=el('tbody');
    visible.forEach(row=>{
      const tr=el('tr');if(row[1]===own)tr.className='own';
      row.forEach((value,i)=>tr.append(el('td',value,i===emphasis?'focus':i===0&&value<=3?'rank-top':'')));
      body.append(tr);
    });
    if(!visible.length){const tr=el('tr'),td=el('td',t('blank'));td.colSpan=columns.length;tr.append(td);body.append(tr);}
    table.replaceChildren(thead,body);
    count.textContent=visible.length+' / '+rows.length+' '+t('rows');
    toggle.hidden=!!match||rows.length<=8;
    toggle.setAttribute('aria-expanded',String(expanded));toggle.textContent=t(expanded?'top':'all');
    links.replaceChildren(namedLink(t('source')+' ↗',src));
    if(opt){
      const go=namedLink(t('compare'),'#case-tables');
      go.addEventListener('click',e=>{e.preventDefault();document.getElementById('case-tables').scrollIntoView({block:'start'});});
      links.append(go);
    }
  }
  select.addEventListener('change',()=>{mode=select.value;search.value='';expanded=false;wrap.scrollLeft=0;render();});
  search.addEventListener('input',render);
  toggle.addEventListener('click',()=>{expanded=!expanded;render();if(!expanded)node.scrollIntoView({block:'start'});});
  document.addEventListener('languagechange',render);
  render();
})();
