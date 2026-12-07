(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';DIF=0;go('pick');newRun('p');await sl(80);if(state=='cut')skp.click();await sl(400);
RN.wk=WORD.slice();RN.st.f=20;RN.ow.fb={};WFB.forEach(f=>RN.ow.fb[f.id]=1);RN.ow.seen[0]=1;enterFight('mb',WBA.find(a=>a.ix==0));await sl(100);if(state=='cut')skp.click();await sl(500);
P.inv=999;ADM.frz=1;
for(const id of ['flame','sky']){B.x=W/2;B.y=70;P.x=W/2;P.y=H-60;RN.wu=id;P.fp=P.fpm;P.cd=0;P.wcd=0;castW();L.push(id+' pb='+pb.length+' wfx='+WFX.length+' st='+state+' dr='+P.dr+' roll='+P.roll+' gd='+P.gd+' hv='+P.hv+' fp='+P.fp);await sl(100);L.push('after100 pb='+pb.map(o=>o.w.k+':'+Math.round(o.x)+','+Math.round(o.y)).join('|')+' B '+Math.round(B.x)+','+Math.round(B.y)+' r='+B.r+' ivn='+ivn());await sl(1500)}
return L})()
