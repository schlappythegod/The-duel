(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';DIF=0;go('pick');newRun('p');await sl(50);if(state=='cut')skp.click();await sl(300);
let a=WBA.find(x=>x.ix==0);P.x=a.gx;P.y=a.gy+6;await sl(500);L.push('gate act='+act._t);doAct(IA);await sl(200);L.push('sealed msg='+ov.innerText.replace(/\n/g,' ')+' state='+state);
for(const f of WFB.filter(f=>f.r==a.r)){P.x=f.x;P.y=f.y+60;RN.ow.cd=0;await sl(300);P.y=f.y+30;await sl(500);L.push('fb fight '+state+' '+B.D.n+' hp='+Math.round(B.max));hitBoss(9999);await sl(2300);for(let q=0;q<20&&state=='cut';q++){skp.click();await sl(120)}wHandle('lw');await sl(400)}
P.x=a.gx;P.y=a.gy+6;await sl(500);L.push('gate act after='+act._t);doAct(IA);await sl(50);if(state=='cut')skp.click();await sl(400);L.push('hueter fight='+state+' OW='+OW+' boss='+B.D.n+' hp='+Math.round(B.max));
hitBoss(9999);await sl(2300);for(let q=0;q<20&&state=='cut';q++){skp.click();await sl(120)}L.push('loot='+ov.innerText.replace(/\n/g,' | '));wHandle('lw');await sl(300);
[1,2,10,11,12,13,14].forEach(i=>RN.ow.bd[i]=1);GLC=glut();L.push('glut8='+GLC+' seal solid='+sol(SEAL.x,SEAL.y));RN.ow.bd[15]=1;GLC=glut();L.push('glut9='+GLC+' seal solid='+sol(SEAL.x,SEAL.y));
L.push('level cost L1='+cost()+' L30='+(RN.lv=30,cost()));RN.lv=0;L.push('wc0='+wc(0)+' wc9='+wc(9));
return L})()
