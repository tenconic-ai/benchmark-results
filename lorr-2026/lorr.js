(() => {
  'use strict';
  const {maps,teams}=window.LORR;
  const byId=id=>document.getElementById(id);
  const t=key=>window.LORR_LABELS[key][{en:0,ko:1,zh:2,ja:3}[window.currentLanguage()]];
  const num=n=>n.toLocaleString('en-US');
  const own='Tenconic';
  const create=(tag,text,cls)=>{
    const node=document.createElement(tag);
    if(text!==undefined)node.textContent=text;
    if(cls)node.className=cls;
    return node;
  };
  function entry(name,counts){
    const score=counts.reduce((sum,n,i)=>sum+n/maps[i][2],0);
    return {name,counts,score,total:counts.reduce((sum,n)=>sum+n,0)};
  }
  const tc=entry(own,maps.map(m=>m[1]));
  const official=teams.map(([name,score,counts])=>{
    const item=entry(name,counts);
    if(Number(item.score.toFixed(3))!==score)throw Error('Inconsistent published score');
    return item;
  }).sort((a,b)=>b.score-a.score);
  const winner=official[0];
  const all=[tc,...official];
  const best=maps.map((_,i)=>official.reduce((a,b)=>a.counts[i]>=b.counts[i]?a:b));
  const wins=maps.filter((_,i)=>tc.counts[i]>best[i].counts[i]).length;
  const gain=(100*(tc.score/winner.score-1)).toFixed(2)+'%';
  const tabButtons=[...byId('views').querySelectorAll('button')];
  const map=byId('map'),search=byId('search'),expand=byId('expand'),system=byId('system');
  let mode='comparison',expanded=false;
  const rank=(items,i)=>{
    const value=item=>i<0?Number(item.score.toFixed(3)):item.counts[i];
    const ordered=items.slice().sort((a,b)=>value(b)-value(a));
    let place=0;
    return ordered.map((item,k)=>{
      if(k===0 || value(item)!==value(ordered[k-1]))place=k+1;
      return {item,place};
    });
  };
  function fillTable(target,labels,rows){
    const head=create('thead'),tr=create('tr'),body=create('tbody');
    for(const label of labels){
      const th=create('th',label);th.scope='col';tr.append(th);
    }
    head.append(tr);
    for(const row of rows){
      const line=create('tr',undefined,row.own?'own':'');
      row.cells.forEach((v,i)=>{
        const td=create('td');
        if(v instanceof HTMLElement)td.append(v);else td.textContent=v;
        if(i===row.team)td.classList.add('team');
        if(i===row.focus)td.classList.add('focus');
        if(i===0 && typeof v==='number' && v<=3)td.classList.add('top');
        line.append(td);
      });
      body.append(line);
    }
    if(!rows.length){
      const td=create('td',t('blank')),empty=create('tr');
      td.colSpan=labels.length;empty.append(td);body.append(empty);
    }
    target.replaceChildren(head,body);
  }
  function choose(next,index=-1){
    mode=next;expanded=false;search.value='';map.value=String(index);
    byId('board-scroll').scrollLeft=0;renderBoard();
  }
  function showMap(index){
    choose('comparison',index);
    map.focus({preventScroll:true});
    byId('leaderboard').scrollIntoView({block:'start'});
  }
  function renderBoard(){
    const summary=mode==='maps',compare=mode==='comparison',i=Number(map.value);
    for(const b of tabButtons)b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
    map.hidden=summary;
    search.placeholder=t(summary?'mapSearch':'search');search.setAttribute('aria-label',search.placeholder);
    byId('board').classList.toggle('map-list',summary);
    const keyword=search.value.toLowerCase().trim();
    let labels,rows,headline,basis,intro;
    if(summary){
      intro=t('mapsIntro');
      headline=t('improved')+' · '+wins+' / '+maps.length;
      basis=t('finished')+' · '+num(tc.total);
      labels=[t('map'),own,t('ref'),t('difference'),t('bestTeam')];
      rows=maps.map(([name,count],idx)=>{
        const btn=create('button',name);btn.type='button';
        btn.setAttribute('aria-label',name+' · '+t('comparison'));
        btn.addEventListener('click',()=>showMap(idx));
        const opponent=best[idx],reference=opponent.counts[idx],delta=count-reference;
        return {search:name+' '+opponent.name,team:4,focus:1,cells:[btn,num(count),num(reference),(delta>0?'+':'')+num(delta),opponent.name]};
      });
    }else{
      const standings=rank(compare?all:official,i);
      const officialRanks=new Map(rank(official,i).map(v=>[v.item.name,v.place]));
      const primary=compare?tc:standings[0].item;
      const place=standings.find(v=>v.item===primary).place;
      intro=i<0?t(compare?'intro':'officialIntro'):t('byCount');
      headline=(i<0?'':maps[i][0]+' · ')+primary.name+' · '+t(compare?'simulated':'rank')+' '+place+' / '+standings.length;
      basis=i<0?t('score')+' '+primary.score.toFixed(3):t('tasks')+' '+num(primary.counts[i]);
      labels=[t(compare?'simulated':'rank'),t('team'),t(i<0?'score':'tasks'),t(i<0?'tasks':'normalized')];
      if(compare)labels.push(i<0?t('officialRank'):t('refRank'));
      rows=standings.map(({place,item})=>{
        const cells=[place,item.name,i<0?item.score.toFixed(3):num(item.counts[i]),i<0?num(item.total):(item.counts[i]/maps[i][2]).toFixed(6)];
        if(compare)cells.push(officialRanks.get(item.name)??'—');
        return {search:item.name,team:1,focus:2,own:item===tc,cells};
      });
    }
    byId('intro').textContent=intro;
    byId('highlight').textContent=headline;
    byId('basis').textContent=basis;
    const filtered=rows.filter(row=>!keyword||row.search.toLowerCase().includes(keyword));
    const collapse=!keyword&&!summary&&rows.length>8;
    const visible=collapse&&!expanded?filtered.slice(0,8):filtered;
    fillTable(byId('board'),labels,visible);
    byId('count').textContent=t(summary?'mapCount':'teamCount')+' · '+visible.length+' / '+rows.length;
    expand.hidden=!collapse;expand.textContent=t(expanded?'fewer':'all');
    expand.setAttribute('aria-expanded',String(expanded));
  }
  function renderCalculation(){
    const item=all[Number(system.value)];
    const rows=maps.map(([name,,den],i)=>({cells:[name,num(item.counts[i]),num(den),(item.counts[i]/den).toFixed(6)],focus:3}));
    fillTable(byId('arithmetic'),[t('map'),t('tasks'),'Virtual Best',t('ratio')],rows);
    byId('sum-title').textContent=item.name+' · '+t('score');
    byId('sum-value').textContent=item.score.toFixed(6)+' → '+item.score.toFixed(3);
  }
  function metric(label,value,note){
    const box=create('div',undefined,'metric');
    box.append(create('span',t(label)),create('b',value),create('small',note));
    return box;
  }
  function localize(){
    for(const [id,key] of Object.entries({
      home:'home',title:'title',lead:'lead',context:'context',jump:'jump','board-title':'board',
      ranking:'ranking','calc-title':'calc',formula:'formula','comparison-note':'unrounded',
      'verify-title':'verify','downloads-note':'instructions',online:'online',limits:'limits',
      'source-title':'sources',eligibility:'eligibility',archive:'archive',review:'review',settings:'settings'
    }))byId(id).textContent=t(key);
    byId('metrics').replaceChildren(
      metric('scoreLabel',tc.score.toFixed(3),t('winnerLabel')+' '+winner.score.toFixed(3)),
      metric('gain','+'+gain,winner.name),
      metric('improved',wins+' / '+maps.length,t('eligibleBest')),
      metric('finished',num(tc.total),t('totalNote'))
    );
    for(const b of tabButtons)b.textContent=t(b.dataset.mode);
    byId('views').setAttribute('aria-label',t('board'));
    map.setAttribute('aria-label',t('choose'));map.options[0].textContent=t('overall');
    system.setAttribute('aria-label',t('system'));
    renderBoard();renderCalculation();
  }
  map.add(new Option('',-1));
  maps.forEach(([label],i)=>map.add(new Option(label,i)));
  all.forEach(({name},i)=>system.add(new Option(name,i)));
  for(const button of tabButtons)button.addEventListener('click',()=>choose(button.dataset.mode));
  map.addEventListener('change',()=>choose(mode,Number(map.value)));
  search.addEventListener('input',renderBoard);
  expand.addEventListener('click',()=>{
    expanded=!expanded;renderBoard();
    if(!expanded)byId('leaderboard').scrollIntoView({block:'start'});
  });
  system.addEventListener('change',renderCalculation);
  byId('jump').addEventListener('click',event=>{
    event.preventDefault();byId('calculation').scrollIntoView({block:'start'});system.focus({preventScroll:true});
  });
  document.addEventListener('languagechange',localize);
  localize();
})();
