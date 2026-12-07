(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];const IX=window.__IX||10;
MODE='world';DIF=0;go('pick');newRun('p');await sl(80);if(state=='cut')skp.click();await sl(300);
RN.ow.fb={};WFB.forEach(f=>RN.ow.fb[f.id]=1);
enterFight('mb',WBA.find(a=>a.ix==IX));await sl(200);L.push('state='+state+' shots='+(CUT&&CUT.S.length));
for(let i=0;i<8&&state=='cut';i++){await sl(i==0?1500:900);await snap('c'+i);L.push('shot '+CUT.i+' '+(CUT.S[CUT.i].txt||CUT.S[CUT.i].card||'').slice(0,40));cutNext();await sl(50)}
await sl(600);L.push('after intro '+state);P.inv=999;await sl(900);await snap('fight');
B.hp=B.max*.49;hitBoss(.1,1);await sl(100);L.push('p2 cut '+state+' n='+(CUT&&CUT.S.length));
for(let i=0;i<4&&state=='cut';i++){await sl(i==1?1400:800);await snap('p'+i);cutNext();await sl(50)}
await sl(800);await snap('fight2');hitBoss(99999);await sl(1000);await snap('vic');await sl(1200);L.push('after vic '+state+' '+(CUT&&CUT.k));
await sl(1800);await snap('death');while(state=='cut'){skp.click();await sl(100)}await sl(300);L.push('final '+state+' '+ov.innerText.replace(/\n/g,' | ').slice(0,80));
return L})()
