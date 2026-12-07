(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';DIF=0;go('pick');newRun('p');await sl(80);if(state=='cut')skp.click();await sl(300);
RN.ow.fb={};WFB.forEach(f=>RN.ow.fb[f.id]=1);
for(const IX of ([3,15])){
enterFight('mb',WBA.find(a=>a.ix==IX));await sl(150);if(!CUT){L.push(IX+" nocut");continue}
// shots: 0 est,1 talk
const tk=CUT.S.findIndex(s=>s.talk),ti=CUT.S.findIndex(s=>s.card);
CUT.i=tk;CUT.t=0;await sl(420);await snap('k'+IX);
CUT.i=ti;CUT.t=0;CUT.S[ti]._s=1;await sl(110);await snap('i'+IX);await sl(700);await snap('t'+IX);
while(state=='cut'){skp.click();await sl(100)}await sl(200);
hitBoss(B.hp+1,1);await sl(600);for(let q=0;q<30&&state!='loot';q++){if(state=='cut')skp.click();await sl(100)}wHandle('lw');await sl(300)}
return L})()
