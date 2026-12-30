/* Public, conditional comparison. The case positions are Tenconic's reported
   inputs for checkers 1.2.2 and 1.2.3, independent of the 1.3.0 comparison. */
(() => {
  'use strict';
  const data=window.STANDINGS;
  const placements={
    'setX-01':[1], 'setX-02':[1], 'setX-03':[5,6], 'setX-04':[2,3],
    'setX-05':[1], 'setX-06':[1], 'setX-07':[1], 'setX-08':[1],
    'setX-09':[2], 'setX-10':[1], 'setX-11':[1], 'setX-12':[2]
  };
  const names=Object.keys(placements);
  const entrants=['Tenconic',...data.teams.map(team=>team[0])];
  const points=rank=>rank===null?0:Math.max(0,16-rank);
  const options=names.map((name,i)=>{
    const [first,last]=placements[name];
    const originals=data.teams.map(team=>team[5][i]);
    // Only one published team is unresolved in each of X-03 and X-04.
    // A tie gives both entrants the same rank and moves only those below.
    if(last && originals.filter(rank=>rank===first).length!==1)throw Error('Unexpected tie group');
    const choices=last?[[first,false],[first,true],[last,false]]:[[first,false]];
    return choices.map(([place,tied])=>[place,...originals.map(rank=>
      rank===null?null:rank+Number(rank>place || (rank===place && !tied))
    )]);
  });
  const scenarios=options.reduce((list,choices)=>list.flatMap(s=>choices.map(c=>[...s,c])),[[]]);
  const totals=scenarios.map(cases=>{
    const scores=entrants.map((_,i)=>cases.reduce((sum,ranks)=>sum+points(ranks[i]),0));
    return scores.map(score=>[1+scores.filter(other=>other>score).length,score]);
  });
  function range(values){
    const lo=Math.min(...values),hi=Math.max(...values);
    return lo===hi?lo:lo+'–'+hi;
  }
  function board(index){
    const overall=index===-1;
    const rows=[];
    entrants.forEach((name,i)=>{
      const team=data.teams[i-1];
      if(!overall && team && team[5][index]===null)return;
      const ranks=overall?totals.map(s=>s[i][0]):options[index].map(s=>s[i]);
      const scores=overall?totals.map(s=>s[i][1]):ranks.map(points);
      const official=team?(overall?[team[1],team[2]]:[team[5][index],points(team[5][index])]):['—','—'];
      rows.push([range(ranks),name,range(scores),...official]);
    });
    return rows.sort((a,b)=>parseInt(a[0],10)-parseInt(b[0],10));
  }
  data.projection={overall:board(-1),cases:Object.fromEntries(names.map((name,i)=>[name,board(i)]))};
})();
