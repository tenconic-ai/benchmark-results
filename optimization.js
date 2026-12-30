/* Shared interactive tables for the Renault and Orange result pages. */
const sources={final:'https://roadef.org/challenge/2022/en/finalresult.php','2024-06-06':'https://github.com/renault-iaa/challenge-roadef-2022/issues/52#issuecomment-2152275336','2025-07-15':'https://github.com/renault-iaa/challenge-roadef-2022/issues/52#issuecomment-3073063348',orange:'https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/blob/main/qualification_results/loads_vector.csv.checker1.3.0'};
const $=id=>document.getElementById(id);
const fmt=n=>Number(n).toLocaleString('en-US');
const decimal=n=>Number(n).toFixed(6);
const link=(url,label)=>'<a rel="noopener noreferrer" target="_blank" href="'+url+'">'+label+'</a>';
const renault=R.length>0;
const project='https://github.com/tenconic-ai/benchmark-results';
const study=renault?'renault-2022':'orange-2026';
const codeName=renault?'verify_renault.py':'verify_orange.py';
const methodology=project+'/blob/main/'+study+'/README.md';
const scriptUrl=project+'/blob/main/'+study+'/'+codeName;
const versionNotice={
 en:'This comparison uses checker 1.3.0 and its matching reference. Separate checks using versions 1.2.2 and 1.2.3 against the original table each gave eight improvements and four losses.',
 ko:'이 비교에는 채점기 1.3.0과 같은 버전의 공개표를 사용했습니다. 같은 답안을 1.2.2와 1.2.3으로 각각 채점해 최초 공개표와 비교하면 두 경우 모두 8개 우세, 4개 열세였습니다.',
 zh:'本表使用评分器 1.3.0 和对应的公开结果。使用 1.2.2 和 1.2.3 分别对相同方案评分并与最初的公开表比较时，两次均为 8 项更优、4 项更差。',
 ja:'この比較には採点ツール1.3.0と対応する公開表を使用しています。同じ解を1.2.2と1.2.3でそれぞれ採点し、当初の公開表と比較すると、いずれも8問で改善し、4問で下回りました。'
};
let finalBaseline=false;
const copy={
 en:{home:'← All studies',renaultTitle:'Renault 2022 · Truck loading',orangeTitle:'Orange 2026 · Network routing',renaultLead:'All 50 plans improved on the lowest cited weighted cost for each case. We selected one plan per case after repeated searches using published information.',orangeLead:'The same 12 plans placed first on eight cases in our qualification simulation and beat all 12 published best results in the separate 1.3.0 comparison. We selected one plan per case after repeated searches using public information.',statusHeading:'No independent recheck yet',status:'Anyone can check the references and arithmetic. Tenconic reran the official checkers on private plans.',jump:'Sources and checks ↘',renaultName:'Renault C · weighted cost',orangeName:'Orange X · first differing load · 1.3.0',baseline:'Comparison baseline',bestOption:'Best cited · through 15 July 2025',finalOption:'Official final best',renaultNote:'Lower is better. The objective weights transport and inventory costs by case. Totals cover all 50 cases and do not represent cash savings.',orangeNote:'Sort every link and time period by load, highest first. At the first difference, the lower value wins. All 12 peaks tied. Loads are fractions, with 1 equal to 100%.',referenceTotal:'Reference total',costDecrease:'Cost decrease',totalDecrease:'Total decrease',checker:'Checker',loadEntries:'Load entries',peakTies:'Peak ties',firstDifference:'First difference',renaultSearch:'Find case · AS',orangeSearch:'Find case or team',sort:'Sort',caseId:'Case ID',largestPercent:'Largest % decrease',smallestPercent:'Smallest % decrease',largestDecrease:'Largest decrease',earliest:'Earliest difference',latest:'Latest difference',csv:'Full CSV ↓',hint:'Swipe across the table to see all columns.',case:'Case',finalBest:'Final best',citedBest:'Cited best',decrease:'Decrease',decreasePercent:'Decrease %',source:'Source',team:'Team',tiedPeak:'Tied peak',firstRank:'First rank',reference:'Reference',entries:'Entries',finalSource:'Official final',juneSource:'June 2024 update',julySource:'July 2025 update',orangeSource:'Qualification vectors 1.3.0',rulesSource:'Scoring rules §2.5',how:'What can I verify myself?',checkIntro:'Look up a published score using the source links, then use the comparison script to check the arithmetic.',checkLimit:'The script reads public tables. To verify feasibility and scores independently, a reviewer needs to run the official checker on the private plans.',guide:'Verification guide',footer:'Internal recheck on 30 December 2026. These results establish no competition rank, timed performance, global optimality or realized savings.',caseCount:(n,total)=>`${n} of ${total} cases`,noMatch:'No matching case.',finalShort:'Final',region:'Case results'},
 ko:{home:'← 연구 전체 보기',renaultTitle:'르노 2022 · 트럭 적재',orangeTitle:'오렌지 2026 · 통신망 경로',renaultLead:'C 과제 50개 모두 인용한 공개 최저 가중비용을 낮췄습니다. 공개 자료를 참고해 여러 번 탐색한 뒤 과제별로 채택한 답안을 비교했습니다.',orangeLead:'같은 답안 12개로 비교했습니다. 기존 예선 기준 가상 순위는 8개 과제에서 1위였고, 1.3.0 재채점 기준으로는 12개 모두 공개 최고 기록을 앞섰습니다. 공개 자료를 참고해 여러 번 탐색한 뒤 과제별로 답안을 선정했습니다.',statusHeading:'외부 재채점 전',status:'공개 기준과 차이는 누구나 확인할 수 있습니다. 답안은 비공개이며, 텐코닉이 공식 채점기로 재검사했습니다.',jump:'원문과 검증 방법 ↘',renaultName:'르노 C 세트의 가중비용',orangeName:'오렌지 X 세트의 첫 차이 · 1.3.0',baseline:'비교 기준',bestOption:'공개 최저 · 2025년 7월 15일까지',finalOption:'공식 결선 최저',renaultNote:'운송비와 재고비에 과제별 가중치를 적용합니다. 값이 낮을수록 좋습니다. 아래 합계는 전체 50개 기준이며 실제 지출액과 다릅니다.',orangeNote:'모든 회선과 시간대의 부하를 큰 순서로 나열합니다. 앞에서 처음 달라지는 값이 작으면 우세합니다. 12개 과제 모두 최대 부하는 같았습니다. 표의 값은 비율로, 1은 100%입니다.',referenceTotal:'비교 기준 합계',costDecrease:'가중비용 차이',totalDecrease:'합계 감소율',checker:'채점기',loadEntries:'전체 부하값',peakTies:'최대 부하 동률',firstDifference:'첫 차이 순번',renaultSearch:'과제 검색 · AS',orangeSearch:'과제 또는 팀 검색',sort:'정렬',caseId:'과제명순',largestPercent:'감소율 높은 순',smallestPercent:'감소율 낮은 순',largestDecrease:'차이 큰 순',earliest:'첫 차이 빠른 순',latest:'첫 차이 늦은 순',csv:'전체 CSV ↓',hint:'표를 좌우로 밀어 모든 열을 확인하세요.',case:'과제',finalBest:'결선 최저',citedBest:'공개 최저',decrease:'감소량',decreasePercent:'감소율',source:'기준 출처',team:'공개 팀',tiedPeak:'공통 최대',firstRank:'첫 차이 순번',reference:'공개값',entries:'부하값 수',finalSource:'공식 결선',juneSource:'2024년 6월 갱신표',julySource:'2025년 7월 갱신표',orangeSource:'예선 재집계 원본 1.3.0',rulesSource:'채점 규정 §2.5',how:'어디까지 직접 확인할 수 있나요?',checkIntro:'표 아래의 원문 링크에서 과제별 공개값을 찾고, 비교 프로그램으로 계산을 확인할 수 있습니다.',checkLimit:'프로그램은 공개 기준표를 읽습니다. 결과의 실현 가능성과 점수를 독립적으로 확인하려면 검증자가 보관된 최종 답안에 공식 채점기를 직접 실행해야 합니다.',guide:'영문 검증 안내',footer:'텐코닉 자체 재채점 2026년 12월 30일 · 대회 순위, 제한시간 내 성능, 세계 최적성 또는 실제 비용 절감을 주장하지 않습니다.',caseCount:(n,total)=>`과제 ${n}개 / 전체 ${total}`,noMatch:'일치하는 과제가 없습니다.',finalShort:'결선',region:'과제 결과'},
 zh:{home:'← 查看所有研究',renaultTitle:'雷诺 2022 · 卡车装载',orangeTitle:'Orange 2026 · 网络路由',renaultLead:'全部 50 个 C 赛题的方案均降低了各题所引用的公开最低加权成本。我们参考公开资料，经过多次搜索后，为每题选取一个方案进行比较。',orangeLead:'同一组 12 个方案在原预选赛模拟中有 8 项第一，在 1.3.0 重算对比中全部优于各项公开最佳成绩。我们参考公开资料，经多次搜索后为每个算例选定一个方案。',statusHeading:'尚未经独立复核',status:'任何人都可以核查公开基准和计算差值。方案未公开；Tenconic 已使用官方检查程序重新验证。',jump:'来源与验证方法 ↘',renaultName:'雷诺 C 组 · 加权成本',orangeName:'Orange X 组 · 首个不同的负载值 · 1.3.0',baseline:'比较基准',bestOption:'所引用的公开最低值 · 截至 2025 年 7 月 15 日',finalOption:'官方决赛最低值',renaultNote:'目标函数按各题权重计算运输和库存成本，数值越低越好。以下合计覆盖全部 50 题，并不代表实际节省的支出。',orangeNote:'将所有链路和时段的负载从高到低排序；第一个不同的值越低，结果越优。12 题的峰值均相同。表中负载是比例，1 等于 100%。',referenceTotal:'基准合计',costDecrease:'成本降幅',totalDecrease:'合计降幅比例',checker:'检查程序',loadEntries:'负载值总数',peakTies:'峰值相同',firstDifference:'首个差异位置',renaultSearch:'搜索赛题 · AS',orangeSearch:'搜索赛题或团队',sort:'排序',caseId:'按赛题编号',largestPercent:'降幅比例从高到低',smallestPercent:'降幅比例从低到高',largestDecrease:'降幅从大到小',earliest:'首个差异位置从前到后',latest:'首个差异位置从后到前',csv:'完整 CSV ↓',hint:'左右滑动表格以查看所有列。',case:'赛题',finalBest:'决赛最低值',citedBest:'公开最低值',decrease:'减少量',decreasePercent:'降幅比例',source:'基准来源',team:'公开团队',tiedPeak:'相同峰值',firstRank:'首个差异位置',reference:'基准值',entries:'负载值数',finalSource:'官方决赛',juneSource:'2024 年 6 月更新',julySource:'2025 年 7 月更新',orangeSource:'资格赛负载向量 1.3.0',rulesSource:'评分规则 §2.5',how:'哪些内容可以自行验证？',checkIntro:'可通过下方来源链接查找公开成绩，并运行比较脚本核查计算。',checkLimit:'脚本读取公开基准表。若要独立验证方案的可行性和得分，复核人员需对保存的非公开最终方案运行官方检查程序。',guide:'英文验证指南',footer:'Tenconic 于 2026 年 12 月 30 日内部复核。本结果不证明比赛排名、限时性能、全局最优性或实际节省的支出。',caseCount:(n,total)=>`显示 ${n} / ${total} 个赛题`,noMatch:'没有匹配的赛题。',finalShort:'决赛',region:'赛题结果'},
 ja:{home:'← すべての研究を見る',renaultTitle:'ルノー 2022 · トラック積載',orangeTitle:'Orange 2026 · ネットワーク経路',renaultLead:'Cの全50問で、参照した公開表の最低加重コストを下回りました。公開情報を参照して複数回探索し、各課題で採用した解を比較しています。',orangeLead:'同じ12件の解が、予選基準の仮想順位では8問で1位、1.3.0での比較では全12問で公開最良値を上回りました。公開情報を参照して複数回探索し、各問の解を選びました。',statusHeading:'独立した再検証は未実施',status:'公開基準と差分の計算は誰でも確認できます。解は非公開で、Tenconic が公式チェッカーで再検査しました。',jump:'出典と検証方法 ↘',renaultName:'ルノー C セット · 加重コスト',orangeName:'Orange X セット · 最初に異なる負荷値 · 1.3.0',baseline:'比較基準',bestOption:'引用した公開最小値 · 2025 年 7 月 15 日まで',finalOption:'公式決勝の最小値',renaultNote:'輸送費と在庫費に課題ごとの重みを適用します。値が低いほど良好です。以下の合計は全 50 件を対象とし、実際の支出削減額ではありません。',orangeNote:'全リンク・全時間帯の負荷を大きい順に並べ、最初に異なる値が小さい方を優位とします。12 件すべてで最大負荷は同じでした。表の負荷は比率で、1 は 100% です。',referenceTotal:'比較基準の合計',costDecrease:'コスト減少量',totalDecrease:'合計の減少率',checker:'チェッカー',loadEntries:'負荷値の総数',peakTies:'最大負荷が同値',firstDifference:'最初の相違位置',renaultSearch:'課題を検索 · AS',orangeSearch:'課題またはチームを検索',sort:'並べ替え',caseId:'課題 ID 順',largestPercent:'減少率が高い順',smallestPercent:'減少率が低い順',largestDecrease:'減少量が大きい順',earliest:'相違位置が早い順',latest:'相違位置が遅い順',csv:'全件 CSV ↓',hint:'表を左右にスワイプすると、すべての列を確認できます。',case:'課題',finalBest:'決勝の最小値',citedBest:'公開最小値',decrease:'減少量',decreasePercent:'減少率',source:'基準の出典',team:'公開チーム',tiedPeak:'同じ最大負荷',firstRank:'最初の相違位置',reference:'公開値',entries:'負荷値の数',finalSource:'公式決勝',juneSource:'2024 年 6 月の更新',julySource:'2025 年 7 月の更新',orangeSource:'予選の負荷ベクトル 1.3.0',rulesSource:'採点規則 §2.5',how:'自分で確認できる範囲は？',checkIntro:'下の出典リンクから公開値を探し、比較スクリプトで計算を確認できます。',checkLimit:'スクリプトは公開基準表を読み込みます。解の実行可能性と得点を独立して検証するには、保管された非公開の最終解に公式チェッカーを実行する必要があります。',guide:'英語の検証ガイド',footer:'2026 年 12 月 30 日に Tenconic が内部再検査。本結果は大会順位、制限時間内の性能、世界最適性、実際の支出削減を示すものではありません。',caseCount:(n,total)=>`${total} 件中 ${n} 件の課題`,noMatch:'該当する課題はありません。',finalShort:'決勝',region:'課題の結果'}
};
const reference=row=>Number(finalBaseline?row.final:row.reference);
const percent=row=>100*(reference(row)-Number(row.tenconic))/reference(row);

function render(){
 const lang=window.currentLanguage();
 const t=copy[lang];
 $('home').textContent=t.home;
 $('home').href='../index.html#'+lang;
 $('title').textContent=renault?t.renaultTitle:t.orangeTitle;
 $('lead').textContent=renault?t.renaultLead:t.orangeLead;
 $('status').innerHTML='<b>'+t.statusHeading+'</b> '+t.status;
 $('jump').textContent=t.jump;
 $('name').textContent=renault?t.renaultName:t.orangeName;
 $('mode').hidden=!renault;
 $('mode').setAttribute('aria-label',t.baseline);
 $('mode').innerHTML='<option value="best">'+t.bestOption+'</option><option value="final">'+t.finalOption+'</option>';
 $('mode').value=finalBaseline?'final':'best';
 $('note').textContent=renault?t.renaultNote:t.orangeNote;
 const baselineTotal=R.reduce((sum,row)=>sum+reference(row),0);
 const tenconicTotal=R.reduce((sum,row)=>sum+Number(row.tenconic),0);
 const metrics=renault?[[t.referenceTotal,fmt(baselineTotal)],['Tenconic',fmt(tenconicTotal)],[t.costDecrease,fmt(baselineTotal-tenconicTotal)],[t.totalDecrease,((baselineTotal-tenconicTotal)*100/baselineTotal).toFixed(4)+'%']]:[[t.checker,'1.3.0'],[t.loadEntries,fmt(O.reduce((sum,row)=>sum+Number(row.entries),0))],[t.peakTies,O.length+' / '+O.length],[t.firstDifference,Math.min(...O.map(row=>Number(row.rank)))+'–'+Math.max(...O.map(row=>Number(row.rank)))]];
 $('stats').innerHTML=metrics.map(([label,value])=>'<div><span>'+label+'</span><b>'+value+'</b></div>').join('');
 $('search').placeholder=renault?t.renaultSearch:t.orangeSearch;
 $('search').setAttribute('aria-label',$('search').placeholder);
 const sort=$('sort').value||'case';
 $('sort').setAttribute('aria-label',t.sort);
 const options=renault?[['case',t.caseId],['percent-high',t.largestPercent],['percent-low',t.smallestPercent],['decrease-high',t.largestDecrease]]:[['case',t.caseId],['rank-low',t.earliest],['rank-high',t.latest]];
 $('sort').innerHTML=options.map(([value,label])=>'<option value="'+value+'">'+label+'</option>').join('');
 $('sort').value=sort;
 $('csv').textContent=t.csv;
 $('csv').href=renault?'renault.csv':'orange.csv';
 $('hint').textContent=t.hint;
 document.querySelector('.scroller').setAttribute('aria-label',t.region);
 const headings=renault?[t.case,finalBaseline?t.finalBest:t.citedBest,'Tenconic',t.decrease,t.decreasePercent,t.source]:[t.case,t.team,t.tiedPeak,t.firstRank,t.reference,'Tenconic',t.entries];
 $('head').innerHTML='<tr>'+headings.map(label=>'<th scope="col">'+label+'</th>').join('')+'</tr>';
 $('sources').innerHTML=renault?[link(sources.final,t.finalSource),link(sources['2024-06-06'],t.juneSource),link(sources['2025-07-15'],t.julySource)].join(' '):[link(sources.orange,t.orangeSource),link('https://gitlab.com/Orange-OpenSource/network-optimization-tools/challenge-roadef-2026/-/blob/main/doc/Challenge_Orange_ROADEF_2026_Rules.pdf',t.rulesSource)].join(' ');
 $('how').textContent=t.how;
 $('check').innerHTML='<p>'+t.checkIntro+'</p><code>python verify_'+(renault?'renault':'orange')+'.py</code><p>'+t.checkLimit+'</p>'+(renault?'':'<p>'+versionNotice[lang]+'</p>')+link(methodology,t.guide)+' · '+link(scriptUrl,codeName);
 if(!renault){
   const projectionLink=document.createElement('a');
   projectionLink.href=scriptUrl.replace(codeName,'verify_qualification.py');
   projectionLink.textContent='verify_qualification.py';
   $('check').append(' · ',projectionLink);
 }
 $('foot').textContent=t.footer;
 renderRows();
}

function renderRows(){
 const t=copy[window.currentLanguage()];
 const query=$('search').value.trim().toLowerCase();
 const list=(renault?R:O).filter(row=>(row.case+' '+(row.team?window.benchmarkTeam.describe(row.team):'')).toLowerCase().includes(query));
 const sort=$('sort').value;
 if(sort==='percent-high')list.sort((a,b)=>percent(b)-percent(a));
 if(sort==='percent-low')list.sort((a,b)=>percent(a)-percent(b));
 if(sort==='decrease-high')list.sort((a,b)=>(reference(b)-b.tenconic)-(reference(a)-a.tenconic));
 if(sort==='rank-low')list.sort((a,b)=>a.rank-b.rank);
 if(sort==='rank-high')list.sort((a,b)=>b.rank-a.rank);
 $('scope').textContent=t.caseCount(list.length,(renault?R:O).length);
 const maxPercent=renault?Math.max(...R.map(percent)):0;
 $('rows').innerHTML=list.map(row=>{
  const sourceId=finalBaseline?'final':row.source;
  const cells=renault?[row.case,fmt(reference(row)),fmt(row.tenconic),fmt(reference(row)-row.tenconic),'<div class="numb"><i class="bar" aria-hidden="true"><i style="width:'+Math.max(0,100*percent(row)/maxPercent)+'%"></i></i><span>'+percent(row).toFixed(4)+'%</span></div>',link(sources[sourceId],sourceId==='final'?t.finalShort:sourceId)]:[row.case,'',decimal(row.peak),fmt(row.rank),decimal(row.reference),decimal(row.tenconic),fmt(row.entries)];
  return '<tr>'+cells.map((value,index)=>'<td'+(index===(renault?2:5)?' class="a"':'')+'>'+value+'</td>').join('')+'</tr>';
 }).join('')||'<tr><td colspan="'+(renault?6:7)+'">'+t.noMatch+'</td></tr>';
 if(!renault)list.forEach((row,i)=>{
   const cell=$('rows').rows[i].cells[1];
   cell.className='identity';
   cell.append(window.benchmarkTeam.teamLabel(row.team,true));
 });
}

$('jump').onclick=event=>{
 event.preventDefault();
 $('verify').open=true;
 $('verify').querySelector('summary').focus({preventScroll:true});
 $('verify').scrollIntoView({block:'center'});
};
$('mode').onchange=()=>{finalBaseline=$('mode').value==='final';render()};
$('search').oninput=renderRows;
$('sort').onchange=renderRows;
document.addEventListener('languagechange',render);
render();
