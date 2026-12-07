(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';DIF=0;go('pick');newRun('p');await sl(80);if(state=='cut')skp.click();await sl(300);
for(const ix of [0,10,15,4]){RN.ow.seen[ix]=1;RN.dk={};RN.dk[ix]=1;
 if(BS[ix].mini){const f=WFB.find(q=>q.ix==ix);RN.ow.seen['f'+f.id]=1;enterFight('fb',f)}else enterFight('mb',WBA.find(a=>a.ix==ix));
 await sl(80);for(let q=0;q<10&&state=='cut';q++){skp.click();await sl(80)}await sl(200);
 const st0=JSON.stringify(RN.st);
 for(const lvl of [0,20,45]){for(const k in RN.st)RN.st[k]=Math.max(RN.st[k],lvl);RN.wl=[lvl/9|0,lvl/9|0];
  const raw=wdm(P.w,1),cap=bossCap(raw);L.push(ix+' '+BS[ix].n+' stat'+lvl+' raw='+raw.toFixed(1)+' afterCap='+cap.toFixed(1)+' max='+B.max.toFixed(0)+' hitsToKill~'+Math.ceil(B.max/cap))}
 hitBoss(B.hp+1,1);await sl(600);for(let q=0;q<30&&state!='loot';q++){if(state=='cut')skp.click();await sl(100)}wHandle('lw');await sl(300)}
return L})()
