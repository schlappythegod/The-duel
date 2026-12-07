(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';DIF=0;go('pick');newRun('p');await sl(80);if(state=='cut')skp.click();await sl(400);
RN.wk=WORD.slice();RN.st.f=20;RN.ow.fb={};WFB.forEach(f=>RN.ow.fb[f.id]=1);RN.ow.seen[0]=1;enterFight('mb',WBA.find(a=>a.ix==0));await sl(100);if(state=='cut')skp.click();await sl(500);
P.inv=999;ADM.frz=1;const ob=hitBoss;let log=[];window.hitBoss=function(d,q){log.push(d.toFixed(2));return ob(d,q)};
for(const id of ['orb','spear','ring','flame','sky']){B.x=W/2;B.y=70;P.x=W/2;P.y=id=='ring'?105:H-60;B.hp=B.max;log=[];RN.wu=id;P.fp=P.fpm;P.cd=0;P.wcd=0;castW();await sl(2200);L.push(id+' hits '+log.join(','))}
return L})()
