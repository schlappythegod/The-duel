(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';DIF=0;go('pick');newRun('p');await sl(80);if(state=='cut')skp.click();await sl(400);
RN.wk=WORD.slice();RN.st.f=30;RN.ow.fb={};WFB.forEach(f=>RN.ow.fb[f.id]=1);RN.ow.seen[0]=1;enterFight('mb',WBA.find(a=>a.ix==0));await sl(100);if(state=='cut')skp.click();await sl(500);
P.inv=999;ADM.frz=1;B.x=W/2;B.y=60;P.x=W/2;P.y=H-60;
for(const id of WORD){RN.wu=id;P.fp=P.fpm;P.cd=0;P.wcd=0;const h0=B.hp,hp0=P.hp;P.hp=P.max*.5;castW();await sl(id=='sky'?500:120);await snap('w_'+id);await sl(id=='sky'?900:700);L.push(id+': boss '+h0.toFixed(1)+'->'+B.hp.toFixed(1)+' php '+Math.round(P.hp)+'/'+P.max+' gv='+(P.gv||0).toFixed(1))}
return L})()
