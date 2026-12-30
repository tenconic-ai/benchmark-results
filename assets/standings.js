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
    team:['Team and affiliation','팀과 소속','队伍与所属机构','チームと所属'],
    official:['Official final','공식 결선','正式决赛','公式決勝'],
    officialQual:['Qualification','공식 예선','正式预选赛','公式予選'],
    latest:['Latest cited records','최근 공개 기록','最新引用记录','直近の公開記録'],
    revised:['Latest comparison · 1.3.0','최신 재채점 비교 · 1.3.0','最新重算对比 · 1.3.0','最新の再採点比較 · 1.3.0'],
    publishedChanges:['Original and recalculated best teams','예선·재채점 최고 팀 변화','预选赛与重算最佳队伍','予選と再採点の最上位チーム'],
    projection:['Simulated standings · 74 teams','가상 종합 순위 · 74개 팀','模拟总排名 · 74 支队伍','仮想総合順位 · 74チーム'],
    projectedRank:['Simulated rank','가상 순위','模拟排名','仮想順位'],
    projectedPts:['Simulated points','가상 점수','模拟积分','仮想得点'],
    actualRank:['Official rank','공식 순위','官方排名','公式順位'],
    actualPts:['Official points','공식 점수','官方积分','公式得点'],
    localRun:['Local rescoring · 1.2.2 and 1.2.3','자체 재채점 · 1.2.2 및 1.2.3','本地重算 · 1.2.2 和 1.2.3','ローカル再採点 · 1.2.2 と 1.2.3'],
    projectionIntro:['We added Tenconic’s post-event results to the 73 teams in the original qualification table and recalculated everyone’s points. Both checker versions give eight first places. The simulation has no official standing.','예선에 참가한 73개 팀의 순위표에 텐코닉의 사후 연구 결과를 추가해 모든 팀의 점수를 다시 계산했습니다. 두 구버전 모두 8개 과제에서 1위입니다. 텐코닉의 가상 순위는 공식 대회 성적과 구분됩니다.','在原预选赛 73 支队伍的排名中加入 Tenconic 的赛后研究结果，重新计算所有队伍的积分。两个旧版评分器均有 8 个算例排名第一。Tenconic 的模拟排名不属于正式比赛成绩。','予選73チームの順位表にTenconicの事後研究の結果を加え、全チームの得点を再計算しました。旧版のどちらでも8問で1位です。Tenconicの仮想順位は大会の公式成績とは異なります。'],
    limits:['The original checker build is unconfirmed. The public log leaves two comparisons unresolved, setX-03 against J156 and setX-04 against S24. We include wins, ties and losses in both cases. All nine combinations give the same overall ranks.','예선에 사용한 정확한 채점기 빌드는 확인되지 않았습니다. 공개 로그로는 setX-03의 J156, setX-04의 S24와 우열을 확정할 수 없어 각각 승·무·패를 모두 계산했습니다. 9가지 조합에서 종합 순위는 같습니다.','原预选赛的具体评分器版本尚未确认。公开日志无法判定 setX-03 对 J156 和 setX-04 对 S24 的结果。两项均考虑胜、平、负，9 种组合的总排名一致。','予選時の正確なビルドは未確認です。公開ログではsetX-03のJ156、setX-04のS24との優劣が確定できません。それぞれ勝ち・引き分け・負けを考慮した全9通りで総合順位は同じです。'],
    why:['Why eight first places but 12 improvements?','왜 예선 기준 8개 1위이고 재채점은 12개 모두 우세한가요?','为何预选赛模拟中 8 项第一，重算却有 12 项更优？','予選基準で8問が1位、再採点で12問すべて改善となる理由'],
    precision:['The plans are the same. Checker 1.3.0 uses fractions to avoid earlier floating-point errors. On setX-09 the old checkers put Tenconic 0.000001 behind the best team at position 52. With 1.3.0 that value ties and Tenconic leads at position 55. Only one best result per case was published for 1.3.0.','답안은 같습니다. 1.3.0은 부동소수점 오차를 줄이기 위해 분수로 계산합니다. 예를 들어 setX-09는 구버전에서 52번째 부하값이 최고 팀보다 0.000001 높아 2위였습니다. 1.3.0에서는 그 값이 같고 55번째에서 텐코닉이 앞섭니다. 주최 측이 공개한 1.3.0 결과는 과제별 최고 기록 한 건씩입니다.','方案相同。1.3.0 使用分数计算以避免浮点误差。以 setX-09 为例，旧版中 Tenconic 在第 52 位高出 0.000001，位列第二。1.3.0 下该处相同，Tenconic 在第 55 位领先。1.3.0 每个算例只公布了一个最佳结果。','解は同じです。1.3.0では浮動小数点の誤差を避けるために分数で計算します。setX-09は旧版で52番目の負荷が最上位より0.000001高く2位でした。1.3.0では同値になり、55番目でTenconicが上回ります。1.3.0の公表結果は各問の最上位のみです。'],
    calc:['Recalculate points','가상 점수 검산','复算积分','得点の再計算'],
    log:['Official comparison log','공식 비교 로그','官方对比日志','公式比較ログ'],
    release:['Checker change','채점기 변경 공지','评分器更新说明','採点ツールの変更点'],
    vs:['Tenconic comparison','텐코닉 비교','Tenconic 对比','Tenconicとの比較'],
    category:['Record type','기록 유형','记录类别','記録の種類'],
    rosters:['Team directory','참가팀 명단','参赛队伍','参加チーム一覧'],
    allFinal:['Overall · 15 finalists','종합 · 결선 15개 팀','总排名 · 15 支决赛队伍','総合 · 決勝15チーム'],
    renOfficial:['The official final ranking includes all final cases. Choose Set C points for the 50 cases studied here. Affiliations follow the event roster.','주최 측이 발표한 결선 전체 순위입니다. 이번 연구의 50개 과제만 보려면 C 세트 점수를 선택하세요. 소속은 대회 참가 명단 기준입니다.','主办方公布的决赛总排名涵盖全部决赛题目。选择 C 组积分可查看本研究的 50 个算例。所属机构以参赛名册为准。','主催者が公表した決勝全体の順位です。今回の50問に限る場合はCセットの得点を選択してください。所属は大会の参加者名簿に基づきます。'],
    rTimeline:['Each row compares the lowest final cost with the lowest value in the cited updates. The June 2024 table credits teams. July 2025 entries identify the reporting account. Five final records remain unchanged.','결선 최저 비용과 후속 공개표까지 확인한 최저 비용을 나란히 표시합니다. 2024년 6월 표는 기록을 낸 팀, 2025년 7월 글은 결과를 발표한 계정을 표시합니다. 5개 과제는 결선 기록이 유지됐습니다.','逐项对照决赛最低成本与后续公开表中的最低值。2024 年 6 月的表格列出队伍，2025 年 7 月的帖子列出发布账户。5 个算例仍沿用决赛记录。','決勝の最低費用とその後の公開表で確認した最低費用を比較します。2024年6月はチーム、2025年7月は発表アカウントを掲載します。5問は決勝記録のままです。'],
    oTimeline:['The recalculated vectors name different teams on setX-03 and setX-04. Each cell shows the best team and its peak load. The full sorted vector decides the result. The qualification points remain separate.','재채점 후 setX-03과 setX-04의 최고 팀이 달라졌습니다. 각 시점의 최고 팀과 최대 부하를 표시합니다. 우열은 정렬된 전체 벡터로 판정하며 예선 점수와 구분합니다.','重算后 setX-03 和 setX-04 的最佳队伍发生变化。表中列出最佳队伍及峰值负载，实际比较使用排序后的完整向量。预选赛积分单列。','再採点でsetX-03とsetX-04の最上位チームが変わりました。各時点の最上位チームと最大負荷を示します。判定は並べ替えた全ベクトルで行い、予選得点とは分けています。'],
    unchanged:['Final record retained','결선 기록 유지','沿用决赛记录','決勝記録を維持'],
    cId:['Case','과제','算例','問題'],
    finTeam:['Final · best team','결선 최고 팀','决赛最佳队伍','決勝の最上位'],
    finCost:['Final cost','결선 비용','决赛成本','決勝費用'],
    newCost:['Cited best','공개 최저','公开最低值','公開最低費用'],
    credit:['Team or reporting account','기록 팀 또는 발표 계정','队伍或发布账户','チーム・発表者'],
    oBefore:['Qualification · Oct 2026','예선 · 2026년 10월','预选赛 · 2026年10月','予選 · 2026年10月'],
    oAfter:['Checker 1.3.0 · 17 Nov 2026','채점기 1.3.0 · 2026년 11월 17일','评分器 1.3.0 · 2026年11月17日','採点ツール1.3.0 · 2026年11月17日'],
    peak:['Peak','최대 부하','峰值','最大負荷'],
    july:['15 Jul 2025','2025년 7월 15일','2025年7月15日','2025年7月15日'],
    june:['6 Jun 2024','2024년 6월 6일','2024年6月6日','2024年6月6日'],
    dates:['Source date','출처 날짜','来源日期','出典日'],
    finalTotal:['Sum of final minima','결선 과제별 최저 합계','决赛最低值之和','決勝の最低費用合計'],
    citedTotal:['Sum of cited minima','최근 공개 최저 합계','所引最低值之和','公開最低費用合計'],
    originals:['Original vectors','예선 원본','原始向量','予選の原表'],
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
    search:['Team, ID or country','팀명·번호·국가 검색','搜索队伍、编号或国家','チーム・ID・国で検索'],
    blank:['No matches','검색 결과가 없습니다','没有匹配项','該当なし'],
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
    renCosts:['Weighted cost','가중비용','加权成本','加重コスト'],
    renSim:['Set C points · 16 teams','C 과제 점수 · 16팀','C 组积分 · 16 支队伍','C 得点 · 16チーム'],
    renOriginal:['Original C points','기존 C 점수','原 C 组积分','元のC得点'],
    renScope:['Set C only · 50 cases','C 과제 50개 기준','仅限 C 组 50 例','Cの全50問のみ'],
    renMethod:['We added Tenconic’s post-event costs to the 15 finalists’ results for Set C. Each valid result earns 15 points minus one for each strictly lower cost, down to zero. ERR scores −1 and INF scores 0. The official final also included Set X.',
      '결선 15팀의 C 과제 결과에 텐코닉의 사후 기록을 넣어 다시 계산했습니다. 유효한 결과는 15점에서 비용이 더 낮은 팀당 1점씩 빼며 최저 0점입니다. ERR은 −1점, INF는 0점입니다. 공식 결선에는 X 과제도 포함됩니다.',
      '把 Tenconic 的赛后成绩加入 15 支决赛队伍的 C 组结果后重新计分。每个有效结果从 15 分开始，每有一支成本更低的队伍就扣 1 分，最低 0 分。ERR 计 −1 分，INF 计 0 分。正式决赛还包括 X 组。',
      '決勝15チームのCの結果に、Tenconicの大会後の記録を加えて再計算しました。有効な解には15点から費用がより低いチームごとに1点を引き、最低0点とします。ERRは−1点、INFは0点です。公式決勝にはXも含まれます。'],
    renRules:['Scoring rules','채점 규정','计分规则','採点規則'],
    renFull:['Total weighted cost · 50 cases','가중비용 합계 · 50개','总加权成本 · 50 例','加重コスト合計 · 全50問'],
    renPoints:['Set C · points by team','C 세트 · 팀별 점수','C 组 · 队伍积分','Cセット · チーム別得点'],
    renCompare:['Tenconic comparison · Lower cost ranks higher. Five of 15 finalists had a numeric result on all 50 C cases. Tenconic used published information and repeated searches after the event.','텐코닉 자체 비교입니다. 비용이 낮을수록 상위입니다. 결선 15개 팀 중 50개 모두 비용이 있는 5개 팀과 대회 후 공개 자료로 반복 탐색한 텐코닉을 비교했습니다.','Tenconic 自制比较，成本越低排名越高。15 支决赛队伍中有 5 支提交了全部 50 例的有效成本。Tenconic 在赛后参考公开资料并多次搜索。','Tenconic独自の比較です。費用が低い順に、全50問で有効な費用を記録した決勝15チーム中5チームと、大会後に公開情報を用いて繰り返し探索したTenconicを掲載しています。'],
    renPtsNote:['Set C subtotal calculated from the final workbook. We sum published points, including −1 for ERR and 0 for INF. The official overall ranking includes other cases.','결선 원본의 C 과제 점수만 합산했습니다. ERR은 −1점, INF는 0점으로 반영했습니다. 대회 전체 공식 순위에는 다른 과제도 포함됩니다.','仅汇总决赛工作簿中的 C 组积分。ERR 计 −1 分，INF 计 0 分。正式总排名还包括其他算例。','決勝の公開表からCセットのみを集計しました。ERRは−1点、INFは0点です。公式総合順位には他の問題も含まれます。'],
    caseCost:['Case comparison · Only numeric final costs and Tenconic’s later plan are ranked. The published post-challenge best appears as a reference below.','과제별 자체 비교입니다. 결선에서 비용이 산출된 팀과 텐코닉의 사후 연구 결과를 비용순으로 정렬했습니다. 사후 공개 최저는 아래에 별도로 표시합니다.','按成本排列决赛中有有效成本的队伍和 Tenconic 赛后方案。赛后公开最低值另列于下方。','決勝で有効な費用を得たチームとTenconicの事後研究を費用順に比較します。公開最低値は別に示します。'],
    cost:['Weighted cost','가중비용','加权成本','加重コスト'],
    period:['Setting','평가 조건','评估条件','評価条件'],
    final:['Challenge final','대회 결선','大赛决赛','大会決勝'],
    later:['Post-event study','사후 연구','赛后研究','大会後の研究'],
    independent:['Tenconic comparison only. Timing and search conditions differ. This ranking has no competition standing.','실행 시간과 탐색 조건이 다른 결과를 텐코닉이 비교한 순위입니다. 대회 공식 순위와 구분됩니다.','Tenconic 自制排名。运行时间和搜索条件不同，不能视为正式比赛名次。','実行時間と探索条件の異なる結果をTenconicが比較した順位です。大会の公式順位とは異なります。'],
    ref:['Lowest cited cost through 15 July 2025','2025년 7월 15일까지 인용한 최저 비용','截至 2025 年 7 月 15 日的最低参考成本','2025年7月15日までの参照最低費用'],
    refSum:['Sum of cited case minima through 15 July 2025','2025년 7월 15일까지 인용한 과제별 최저 비용의 합','截至 2025 年 7 月 15 日各算例最低参考成本之和','2025年7月15日までの問題別の参照最低費用の合計'],
    qualification:['Qualification · 73 teams','예선 · 73개 팀','预选赛 · 73 支队伍','予選 · 73チーム'],
    original:['Official qualification points from October 2026. Recalculated records show the November update. The organizers have yet to publish final results.','2026년 10월에 발표한 공식 예선 점수입니다. 11월 갱신분은 재채점 공개 기록에서 볼 수 있습니다. 결선 결과는 아직 발표되지 않았습니다.','2026 年 10 月的官方预选赛积分。11 月的更新见重算后的公开记录。决赛结果尚未公布。','2026年10月発表の公式予選得点です。11月の更新は再採点の公開記録に掲載しています。決勝結果はまだ発表されていません。'],
    outside:['Tenconic’s post-event study is excluded from these standings.','텐코닉의 사후 연구 결과는 이 순위에서 제외했습니다.','本排名不包含 Tenconic 的赛后研究。','Tenconicの事後研究はこの順位に含まれません。'],
    allCases:['All 12 cases','전체 12개 과제','全部 12 个算例','全12問'],
    position:['First difference','첫 차이 순번','首个差异位置','最初の差の位置'],
    pub:['Best published load','공개 최고 기록','公开最佳值','公開最良値'],
    bestTeam:['Best team · 1.3.0','재채점 최고 팀','重算最佳队伍','再採点の最上位チーム'],
    delta:['Difference','차이','差值','差'],
    tenconic:['Tenconic','텐코닉','Tenconic','Tenconic'],
    caseSearch:['Case, team, ID or country','과제·팀명·번호·국가 검색','搜索算例、队伍、编号或国家','問題・チーム・ID・国で検索'],
    comparisonNote:['The published checker 1.3.0 results list one best team per case. The lower load at the first difference wins. Select a case to see the original qualification standings below the comparison.','채점기 1.3.0 재채점표에는 과제별 최고 팀 한 곳만 공개됐습니다. 부하가 처음 달라지는 지점에서 값이 낮은 쪽이 우세합니다. 과제를 누르면 비교값 아래에 당시 공식 예선 순위가 표시됩니다.','评分器 1.3.0 的重算表仅公布每个算例的最佳队伍。在首个不同位置，负载较低者胜出。选择算例即可在对比下方查看原预选赛排名。','採点ツール1.3.0の再採点表には各問の最上位チームのみが掲載されています。最初に異なる位置の負荷が小さい方が上位です。問題を選ぶと比較の下に当時の公式予選順位が表示されます。'],
    rankScope:['These are the original qualification ranks for valid entries. The 1.3.0 update lists only the best team for each case. Tenconic has no official rank.','아래는 예선 당시 유효한 결과를 낸 팀의 공식 순위입니다. 1.3.0 재채점표는 과제별 최고 팀만 공개했으며 텐코닉은 공식 예선 순위에 포함되지 않습니다.','下表为原预选赛有效成绩的官方排名。1.3.0 重算表只列出各算例最佳队伍。Tenconic 没有官方名次。','以下は予選当時の有効な成績の公式順位です。1.3.0の再採点表には各問の最上位のみが掲載され、Tenconicに公式順位はありません。'],
    lowerLoad:['Lower load at the first difference wins.','첫 차이에서 부하가 낮은 쪽이 우세합니다.','首个差异处负载较低者胜出。','最初に異なる位置で負荷が小さい方が上位です。'],
    validTeams:['Teams with valid results','유효 기록 보유 팀','有有效成绩的队伍','有効な成績のあるチーム'],
    combined:['Overall rankings','종합 순위','综合排名','総合順位'],
    metrics:['Rank by metric','지표별 순위','各指标排名','指標別順位'],
    qRank:['Question-weighted rank','문항 가중 순위','题数加权排名','問題数加重順位'],
    qScore:['Question-weighted score','문항 가중 점수','题数加权得分','問題数加重スコア'],
    eRank:['Equal-weight rank','동일 가중 순위','等权排名','均等加重順位'],
    eScore:['Equal-weight score','동일 가중 점수','等权得分','均等加重スコア'],
    tokenSaving:['Fewer input tokens','입력 토큰 절감률','输入词元减少比例','入力トークン削減率'],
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
  // Keep the original final's 15-point ceiling when inserting the post-event entry.
  function renaultComparison() {
    const limit=15;
    const ownCosts=new Map(R.map(r=>[r.case,Number(r.tenconic)]));
    const entries=data.teams.map(([id,,,,costs])=>[id,costs]);
    entries.push([own,data.ids.map(id=>ownCosts.get(id))]);
    const perCase=new Map();
    const totals=entries.map(([id])=>[id,0,id===own?'—':0,0]);
    data.ids.forEach((id,i)=>{
      const costs=entries.map(entry=>entry[1][i]);
      const original=costs.slice(0,-1);
      function points(cost,field) {
        if(cost==='ERR')return -1;
        if(cost==='INF')return 0;
        if(!Number.isSafeInteger(cost) || cost<=0)throw new Error('Invalid Set C cost for '+id);
        const better=field.filter(v=>Number.isFinite(v) && v<cost).length;
        return Math.max(0,limit-better);
      }
      const result=costs.map((cost,j)=>{
        const total=totals[j],team=total[0],valid=Number.isFinite(cost);
        const score=points(cost,costs),before=team===own?'—':points(cost,original);
        total[1]+=score;
        if(team!==own)total[2]+=before;
        if(valid)total[3]++;
        return [team,score,before,valid?price(cost):cost];
      });
      perCase.set(id,ranks(result,1,true));
    });
    for(const row of totals)row[3]+='/'+data.ids.length;
    return {overall:ranks(totals,1,true),perCase,limit};
  }
  const renBoard=ren?renaultComparison():null;
  const countryNames = new Map();
  function countryName(code) {
    const lang=window.currentLanguage();
    if(!countryNames.has(lang))countryNames.set(lang,new Intl.DisplayNames([lang],{type:'region'}));
    return countryNames.get(lang).of(code);
  }
  const profile=id=>data.profiles?.[id];
  function describe(id){
    const p=profile(id);
    return p?[id,p.label,p.country.map(countryName).join(', '),p.members||''].join(' '):id;
  }
  function teamLabel(id,compact=false){
    const p=profile(id);
    if(!p)return el('span',id);
    const name=el('span',undefined,'team-label');
    name.append(el('b',p.label),el('small',id+' · '+p.country.map(countryName).join(', ')));
    if(p.members && !compact)name.append(el('small',p.members,'members'));
    return name;
  }
  if(opt)window.benchmarkTeam={describe,teamLabel};
  const directory='https://roadef.org/challenge/2022/en/participants.php';
  const finalResults='https://roadef.org/challenge/2022/en/finalresult.php';
  const updates='https://github.com/renault-iaa/challenge-roadef-2022/issues/52#issuecomment-';
  const tabs=el('div',undefined,'record-tabs'),tabButtons=[];
  const views=ren ? [['vs','simulation'],['official','official'],['latest','latest'],['renCosts','teams']]
    : orange ? [['vs','projected'],['officialQual','teams'],['revised','cases']]
    : kind==='evaluation' ? [['vs','summary'],['combined','questions'],['panel','locomo']]
    : [['vs','summary'],['metrics','quality']];
  let mode=views[0][1], expanded=false;
  function activeView(){
    if(ren){
      if(mode==='simulation'||mode.startsWith('sim-'))return 'vs';
      if(mode==='official'||mode==='points')return 'official';
      return mode==='latest'?'latest':'renCosts';
    }
    if(orange){
      if(mode==='projected'||mode.startsWith('p-'))return 'vs';
      return mode==='teams'||mode.startsWith('q-')?'officialQual':'revised';
    }
    if(mode==='summary')return 'vs';
    if(kind==='support')return 'metrics';
    return Object.hasOwn(panels,mode)?'panel':'combined';
  }
  function change(next){
    mode=next;search.value='';expanded=false;wrap.scrollLeft=0;
    makeOptions();render();
  }
  tabs.setAttribute('role','group');
  if(views.length===2)tabs.classList.add('dual');
  for(const [key,first] of views){
    const button=el('button');button.type='button';
    button.addEventListener('click',()=>change(first));
    tabButtons.push([key,button]);tabs.append(button);
  }
  const select=el('select'),search=el('input'),head=el('div',undefined,'board-head');
  const heading=el('h2'),options=el('div',undefined,'options'),explain=el('p',undefined,'explanation');
  const caption=el('div',undefined,'caption'),wrap=el('div',undefined,'board-scroll'),table=el('table');
  const footer=el('div',undefined,'footrow'),note=el('p',undefined,'board-note');
  const count=el('span'),toggle=el('button'),links=el('div');
  const comparison=el('div',undefined,'case-comparison');
  node.classList.add('board',opt?'optimization-board':'memory');
  search.type='search';search.maxLength=125;
  options.append(select); if(opt)options.append(search);
  head.append(heading,options);wrap.append(table);wrap.tabIndex=0;
  const control=el('div');control.append(count,toggle);footer.append(control,links);
  toggle.type='button';count.setAttribute('aria-live','polite');
  const why=el('details',undefined,'checker-difference'),whyTitle=el('summary'),reason=el('p');
  why.append(whyTitle,reason);
  node.append(head,tabs,comparison,explain);
  if(orange)node.append(why);
  node.append(caption,wrap,footer,note);
  const line=(summary,desc)=>caption.replaceChildren(el('b',summary),el('span',desc));
  function makeOptions(){
    const option=(parent,value,label)=>{const opt=el('option',label);opt.value=value;parent.append(opt);};
    select.replaceChildren();
    select.hidden=(ren && mode==='latest')||mode==='summary';
    if(select.hidden)return;
    const view=activeView();
    if(view==='vs' || view==='revised' || view==='renCosts'){
      if(view==='renCosts')option(select,'teams',t('renFull'));
      else if(ren)option(select,'simulation',t('renSim'));
      else if(view==='vs')option(select,'projected',t('projection'));
      else{
        option(select,'cases',t('allCases')+' · 1.3.0');
        option(select,'latest',t('publishedChanges'));
      }
      const group=el('optgroup');group.label=t('casePick');
      const prefix=view==='vs'?(ren?'sim-':'p-'):'';
      (ren?R:O).forEach(r=>option(group,prefix+r.case,t('casePick')+' · '+r.case));select.append(group);
    }else if(view==='official'){
      option(select,'official',t('allFinal'));
      option(select,'points',t('renPoints'));
    }else if(view==='officialQual'){
      option(select,'teams',t('qualification'));
      const qual=el('optgroup');qual.label=t('qualCases');
      O.forEach(r=>option(qual,'q-'+r.case,t('qualCases')+' · '+r.case));select.append(qual);
    }else if(view==='combined'){
      option(select,'questions',t('question'));option(select,'equal',t('equal'));
    }else if(view==='panel'){
      Object.entries(panels).forEach(([key,label])=>option(select,key,label));
    }else ['quality','tokens','first','done'].forEach(k=>option(select,k,t(k)));
    select.value=mode;
  }
  function render(){
    heading.textContent=t('board');select.setAttribute('aria-label',t('view'));
    const overview=orange && mode==='cases';
    const view=activeView();
    search.placeholder=t(overview?'caseSearch':'search');search.setAttribute('aria-label',search.placeholder);
    node.setAttribute('aria-label',t('board'));table.setAttribute('aria-label',t('board'));
    if (select.lang !== document.documentElement.lang) {
      makeOptions();
      select.lang=document.documentElement.lang;
    }
    let columns, rows, intro, detail='', emphasis=2, src=source[kind];
    const history=opt && mode==='latest';
    tabs.setAttribute('aria-label',t('category'));
    for(const [key,button] of tabButtons){
      button.textContent=t(key);button.setAttribute('aria-pressed',String(key===view));
    }
    table.classList.toggle('history',history);
    table.classList.toggle('case-overview',overview);
    comparison.hidden=true;comparison.replaceChildren();
    const revisedSource=source.orange.replace('readme.md','loads_vector.csv.checker1.3.0');
    if(orange){
      why.hidden=view==='officialQual';
      whyTitle.textContent=t('why');
      reason.replaceChildren(document.createTextNode(t('precision')+' '),namedLink(t('release')+' ↗',source.orange.split('/-/')[0]+'/-/issues/24'));
    }
    if(history && ren){
      columns=['cId','finTeam','finCost','credit','newCost','dates'];emphasis=4;
      rows=R.map((r,i)=>{
        const winners=data.teams.filter(v=>v[4][i]===Number(r.final)).map(v=>v[0]);
        return [r.case,winners,price(Number(r.final)),data.post[r.case]||t('unchanged'),price(Number(r.reference)),r.source==='final'?t('final'):r.source];
      });
      intro=t('rTimeline');
      line(t('finalTotal')+' · '+price(R.reduce((s,r)=>s+Number(r.final),0)),t('citedTotal')+' · '+price(R.reduce((s,r)=>s+Number(r.reference),0)));
      src=finalResults;
    }else if(history){
      columns=['cId','oBefore','peak','oAfter','peak'];emphasis=4;
      rows=O.map(r=>[r.case,data.original[r.case][0],data.original[r.case][1].toFixed(6),r.team,Number(r.peak).toFixed(6)]);
      line(t('oBefore'),t('oAfter'));intro=t('oTimeline');
      src=revisedSource;
    }else if(ren && mode==='official'){
      columns=['rank','team','points'];rows=data.overall;
      intro=t('renOfficial');line(t('allFinal'),t('outside'));src=finalResults;
    }else if(kind==='evaluation' && mode==='summary'){
      const equal=new Map(data.boards.equal.map(row=>[row[0],row]));
      columns=['qRank','approach','qScore','eRank','eScore'];
      rows=data.boards.questions.map(([name,rank,score])=>{
        const [,eqRank,eqScore]=equal.get(name);
        return [rank,name,score.toFixed(4),eqRank,eqScore.toFixed(4)];
      });
      const us=rows.find(row=>row[1]===own);
      line(own+' · '+t('qScore')+' '+us[2]+' · '+t('eScore')+' '+us[4],t('memFull'));
      intro=t('mem');detail=t('memMethod');
    }else if(kind==='evaluation'){
      const results=data.boards[mode];
      const us=results.find(item=>item[0]===own);
      const panel=Object.hasOwn(panels,mode);
      columns=['rank','approach','score'];
      rows=results.map(([name,rank,score])=>[rank,name,score.toFixed(panel && name!==own?2:4)]);
      line(own+' · '+t('rank')+' '+us[1]+' / '+results.length,t(panel?'memPanel':'memFull'));
      intro=t('mem');detail=t('memMethod');
    }else if(kind==='support'){
      const field=mode==='summary'?1:['','quality','tokens','first','done'].indexOf(mode);
      const raw=ranks(data.rows,field,field===1);
      const metrics=['qualityShort','tokens','first','done'];
      const order=[field-1,...[0,1,2,3].filter(i=>i!==field-1)];
      columns=['rank','config',...order.map(i=>metrics[i])];
      rows=raw.map(([rank,label,correct,...vals])=>{
        const values=[correct+'/16',...vals.map(n=>n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}))];
        return [rank,label==='Eligible originals'?t('eligible'):label,...order.map(i=>values[i])];
      });
      if(mode==='summary'){
        const us=data.rows.find(r=>r[0]===own),base=data.rows.find(r=>r[0]==='Chroma K=12');
        line(own+' '+us[1]+'/16 · '+base[0]+' '+base[1]+'/16',t('tokenSaving')+' · '+((1-us[2]/base[2])*100).toFixed(1)+'%');
      }else line(own+' · '+t('rank')+' '+rows.find(r=>r[1]===own)[0]+' / '+rows.length,t(mode));
      intro=t('support');detail=t('supportNote');
    }else if(ren && view==='vs'){
      const id=mode==='simulation'?null:mode.slice(4);
      rows=id?renBoard.perCase.get(id):renBoard.overall;
      columns=['projectedRank','team','projectedPts','renOriginal',id?'cost':'scored'];
      const us=rows.find(row=>row[1]===own);
      const max=renBoard.limit*(id?1:data.ids.length);
      line(own+' · '+t('projectedRank')+' '+us[0]+' / '+rows.length+' · '+t('points')+' '+us[2]+' / '+max,id||t('renScope'));
      intro=t('renMethod');detail=t('independent');
    }else if(ren && mode==='points'){
      rows=ranks(data.teams.map(([id,pts,valid,best])=>[id,pts,valid+'/50',best]),1,true);
      columns=['rank','team','points','scored','best'];intro=t('renPtsNote');
      line(t('renPoints'),t('outside'));
    }else if(ren){
      const whole=mode==='teams',i=data.ids.indexOf(mode);
      const scores=data.teams.filter(r=>whole?r[2]===50:Number.isFinite(r[4][i]))
        .map(r=>[r[0],whole?r[4].reduce((s,n)=>s+n,0):r[4][i],t('final')]);
      const value=whole?R.reduce((s,r)=>s+Number(r.tenconic),0):Number(R[i].tenconic);
      scores.push([own,value,t('later')]);columns=['rank','team','cost','period'];
      rows=ranks(scores,1).map(([rank,id,cost,period])=>[rank,id,price(cost),period]);
      const ref=whole?R.reduce((s,r)=>s+Number(r.reference),0):Number(R[i].reference);
      line(own+' · '+price(value),t(whole?'refSum':'ref')+' · '+price(ref));
      intro=t(whole?'renCompare':'caseCost');detail=t('independent');
    }else if(view==='vs'){
      const id=mode==='projected'?null:mode.slice(2);
      columns=['projectedRank','team','projectedPts','actualRank','actualPts'];
      rows=id?data.projection.cases[id]:data.projection.overall;
      const us=rows.find(r=>r[1]===own);
      intro=t('projectionIntro');detail=t('limits');
      line((id?id+' · ':'')+own+' · '+t('projectedRank')+' '+us[0]+' / '+rows.length+' · '+t('points')+' '+us[2],t('localRun'));
    }else if(mode==='teams'){
      columns=['rank','team','points','best','scored'];
      rows=data.teams.map(([id,rank,pts,best,valid])=>[rank,id,pts,best,valid+'/12']);
      intro=t('original');line(t('oBefore')+' · 73',t('outside'));
    }else if(overview){
      columns=['cId','tenconic','pub','bestTeam','delta','position'];emphasis=1;
      rows=O.map(r=>[r.case,r.tenconic,r.reference,r.team,(Number(r.reference)-Number(r.tenconic)).toFixed(6),price(Number(r.rank))]);
      const wins=O.filter(r=>Number(r.tenconic)<Number(r.reference)).length;
      intro=t('comparisonNote');src=revisedSource;
      line(own+' · '+wins+' / '+O.length+' '+t('cases'),t('oAfter'));
    }else{
      const id=view==='revised'?mode:mode.slice(2),idx=O.findIndex(v=>v.case===id);
      columns=['rank','team','points','overall'];
      rows=data.teams.filter(r=>Number.isInteger(r[5][idx])).map(r=>{
        const rank=r[5][idx];
        return [rank,r[0],Math.max(16-rank,0),r[1]];
      }).sort((a,b)=>a[0]-b[0]);
      if(view==='revised'){
        const r=O[idx],back=el('button','← '+t('allCases'));
        back.type='button';back.addEventListener('click',()=>{change('cases');select.focus();});
        const top=el('div',undefined,'comparison-top');
        top.append(el('b',id+' · '+t('oAfter')),back);
        const scores=el('div',undefined,'comparison-values');
        const ours=el('div'),theirs=el('div');
        ours.append(el('span',own+' · '+t('later')),el('strong',r.tenconic));
        theirs.append(teamLabel(r.team,true),el('strong',r.reference));
        scores.append(ours,theirs);
        const info=t('position')+' · '+r.rank+' / '+price(Number(r.entries))+'  ·  '+t('delta')+' '+(Number(r.reference)-Number(r.tenconic)).toFixed(6);
        comparison.append(top,scores,el('div',info+' · '+t('lowerLoad')));comparison.hidden=false;
        intro=t('rankScope');detail=t('qualNote');
        line(t('oBefore')+' · '+id,t('validTeams')+' · '+rows.length+' / '+data.teams.length);
      }else{
        intro=t('qualNote');line(t('qualCases')+' · '+id,t('outside'));
      }
    }
    explain.textContent=intro;note.hidden=!detail;note.textContent=detail;
    search.hidden=!opt || rows.length<6;
    options.hidden=search.hidden && select.hidden;
    const thead=el('thead'),h=el('tr');
    for(const key of columns){const th=el('th',t(key));th.scope='col';h.append(th);}
    thead.append(h);
    const match=search.hidden?'':search.value.trim().toLowerCase();
    const filtered=rows.filter(row=>{
      const fields=overview?[row[0],row[3]]:history?[row[0],row[1],row[3]]:[row[1]];
      return !match||fields.flat().map(describe).join(' ').toLowerCase().includes(match);
    });
    const showAllTeams=ren && (view==='vs' || view==='official');
    const collapsible=!showAllTeams && !overview && mode!=='summary' && !match && rows.length>8;
    const visible=collapsible && !expanded?filtered.slice(0,8):filtered;
    const body=el('tbody');
    visible.forEach(row=>{
      const tr=el('tr');if(row[1]===own)tr.className='own';
      row.forEach((value,i)=>{
        const td=el('td',undefined,i===emphasis?'focus':i===0&&value<=3?'rank-top':'');
        if(overview && i===0){
          const pick=el('button',value,'case-link');pick.type='button';
          pick.setAttribute('aria-label',t('casePick')+' · '+value+' · '+t('qualCases'));
          pick.addEventListener('click',()=>{
            change(value);select.focus({preventScroll:true});node.scrollIntoView({block:'start'});
          });
          td.append(pick);
        }else if(overview?i===3:opt&&(i===1||(history&&i===3))){
          td.classList.add('identity');
          for(const id of [value].flat())td.append(teamLabel(id,history||overview));
        }else td.textContent=value;
        tr.append(td);
      });
      body.append(tr);
    });
    if(!visible.length){const tr=el('tr'),td=el('td',t('blank'));td.colSpan=columns.length;tr.append(td);body.append(tr);}
    table.replaceChildren(thead,body);
    count.textContent=visible.length+' / '+rows.length+' '+t('rows');
    toggle.hidden=!collapsible;
    toggle.setAttribute('aria-expanded',String(expanded));toggle.textContent=t(expanded?'top':'all');
    links.replaceChildren(namedLink(t('source')+' ↗',src));
    if(opt){
      if(ren){
        if(view==='vs')links.append(
          namedLink(t('renRules')+' ↗','https://github.com/renault-iaa/challenge-roadef-2022/blob/main/Rule_Challenge_2022.pdf'),
          namedLink(t('calc')+' ↗',base+'benchmark-results/blob/main/renault-2022/README.md#public-comparison'));
        links.append(namedLink(t('rosters')+' ↗',directory));
        if(history)links.append(namedLink(t('june')+' ↗',updates+'2152275336'),namedLink(t('july')+' ↗',updates+'3073063348'));
      }else if(view==='vs'){
        links.append(namedLink(t('log')+' ↗',source.orange.replace('readme.md','log')),
          namedLink(t('calc')+' ↗',base+'benchmark-results/blob/main/orange-2026/verify_qualification.py'));
      }else if(view==='revised' && !history && !overview){
        links.append(namedLink(t('revised')+' ↗',revisedSource));
      }else if(history || overview){
        links.append(namedLink(t('rosters')+' ↗',source.orange));
        if(history)links.append(namedLink(t('originals')+' ↗',source.orange.replace('readme.md','loads_vector.csv')));
      }
      const go=namedLink(t('compare'),'#case-tables');
      go.addEventListener('click',e=>{e.preventDefault();document.getElementById('case-tables').scrollIntoView({block:'start'});});
      links.append(go);
    }
  }
  select.addEventListener('change',()=>change(select.value));
  search.addEventListener('input',render);
  toggle.addEventListener('click',()=>{expanded=!expanded;render();if(!expanded)node.scrollIntoView({block:'start'});});
  document.addEventListener('languagechange',render);
  render();
})();
