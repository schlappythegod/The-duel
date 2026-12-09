(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));try{localStorage.clear()}catch(e){}
MODE='world';RN={ow:newOW(),xp:0,lv:0,st:{v:10,s:10,d:10,i:10,f:10},ws:['sw0','hm0'],ng:0};
const out=[];let bad=0;
// legacy region counts
RN.ow.seed=0;genWorld();const base={};WFB.forEach(f=>{base[f.r]=(base[f.r]||0)+1});const baseIx=WFB.map(f=>f.ix).sort().join(',');
for(let k=0;k<25;k++){RN.ow.seed=1+Math.floor(Math.random()*2e9);const t0=performance.now();genWorld();const ms=Math.round(performance.now()-t0);
 const N=WN;let unreach=[];WFB.forEach(f=>{const i=(f.y>>3)*N+(f.x>>3);if(!RCH[i]||SOL[i]==1)unreach.push(f.id)});
 let wiBad=WI.filter(it=>{const i=(it.y>>3)*N+(it.x>>3);return !RCH[i]}).length;
 const cnt={};WFB.forEach(f=>{cnt[f.r]=(cnt[f.r]||0)+1});let gateDiff=Object.keys(base).filter(r=>cnt[r]!==base[r]);
 const ixs=WFB.map(f=>f.ix).sort().join(',');
 const shr=WS.filter(s=>{const i=(s.y>>3)*N+(s.x>>3);return !RCH[i]&&!s.ab}).map(s=>s.id);
 const nW=WI.filter(i=>i.c.w).map(i=>i.c.w);
 if(unreach.length||wiBad||gateDiff.length||CAV.ex.length!=3||!CAV.alt||shr.length)bad++;
 out.push([RN.ow.seed,ms,'unreach:'+unreach.join('/'),'wiBad:'+wiBad,'gate:'+gateDiff.join('/'),'ex:'+CAV.ex.length,'alt:'+!!CAV.alt,'shr:'+shr.join('/'),'WEN:'+WEN.length,'ixSame:'+(ixs==baseIx),'w:'+nW.slice(0,4).join('/')].join(' '))}
return {bad:bad,out:out}})()
