(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];const IX=window.__IX!=null?window.__IX:13;
MODE='world';DIF=0;go('pick');newRun('j');await sl(80);if(state=='cut')skp.click();await sl(300);
RN.ow.fb={};WFB.forEach(f=>RN.ow.fb[f.id]=1);
async function shots(tag,times){for(let i=0;i<CUT.S.length;i++){const tt=times[i]!=null?times[i]:(CUT.S[i].txt?1.6:1.2);CUT.i=i;CUT.t=tt;CUT.h=null;await sl(90);await snap(tag+i);L.push(tag+i+' t='+tt+' '+(CUT.S[i].txt||CUT.S[i].card||'').slice(0,30))}}
const a=WBA.find(a=>a.ix==IX);if(a)enterFight('mb',a);else{const f=WFB.find(q=>q.ix==IX);enterFight('fb',f)}
await sl(300);if(!CUT){L.push('nocut');return L}
await shots('b',[2.6,1.6,1.6,1.6,1.4,1.4,1.0]);while(state=='cut'){skp.click();await sl(100)}await sl(300);
if(!B.D.mini){P.inv=999;B.hp=B.max*.49;hitBoss(.1,1);await sl(200);if(CUT){await shots('p',[0.4,1.6,1.0,1.4]);while(state=='cut'){skp.click();await sl(100)}}}
await sl(300);RN.dk={};hitBoss(B.hp+1,1);for(let q=0;q<40&&!CUT;q++)await sl(100);if(CUT&&CUT.k=='death'){await shots('d',[0.5,1.8,1.6]);}
while(state=='cut'){skp.click();await sl(100)}
return L})()
