(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';DIF=0;go('pick');newRun('p');await sl(80);if(state=='cut')skp.click();await sl(400);
RN.ow.fb={};WFB.forEach(f=>RN.ow.fb[f.id]=1);
const ids=[4,5,6,7,8,9,16,17,18,19,20,21,22];
for(const ix of ids){RN.ow.seen[ix]=1;RN.dk={};RN.dk[ix]=1;
 if(BS[ix].mini){const f=WFB.find(q=>q.ix==ix);RN.ow.seen['f'+f.id]=1;enterFight('fb',f)}else enterFight('mb',WBA.find(a=>a.ix==ix));
 await sl(80);if(state=='cut')skp.click();await sl(500);P.inv=999;B.x=W/2;B.y=H*.35;B.st='rec';B.t=99;await sl(250);await snap('i'+ix);
 B.st='swing';B.t=.25;B.dx=1;B.dy=.3;await sl(90);await snap('s'+ix);B.st='rec';B.t=99;
 hitBoss(B.hp+1);await sl(700);await snap('v'+ix);for(let q=0;q<30&&state!='loot';q++){if(state=='cut')skp.click();await sl(100)}wHandle('lw');await sl(400);L.push(ix+':'+state)}
return L})()
