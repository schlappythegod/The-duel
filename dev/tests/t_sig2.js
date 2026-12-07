(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';DIF=0;go('pick');newRun('p');await sl(80);if(state=='cut')skp.click();await sl(400);
RN.ow.fb={};WFB.forEach(f=>RN.ow.fb[f.id]=1);
let ns=0,nn=0;const op=pickAtk;pickAtk=function(sp,f){nn++;const r=op(sp,f);if(B.kind==99)ns++;return r};
for(const ix of [0,3,9,13,16,17,22]){RN.ow.seen[ix]=1;RN.dk={};RN.dk[ix]=1;
 if(BS[ix].mini){const f=WFB.find(q=>q.ix==ix);RN.ow.seen['f'+f.id]=1;enterFight('fb',f)}else enterFight('mb',WBA.find(a=>a.ix==ix));
 await sl(80);for(let q=0;q<10&&state=='cut';q++){skp.click();await sl(80)}await sl(300);ns=0;nn=0;let st={};
 for(let k=0;k<100;k++){P.hp=P.max;keys.a=(k%20<10)?1:0;keys.d=(k%20>=10)?1:0;st[B.st]=(st[B.st]||0)+1;await sl(100);if(state!='play')break}
 keys.a=keys.d=0;L.push(ix+' picks='+nn+' sig='+ns+' '+JSON.stringify(st));
 hitBoss(B.hp+1,1);await sl(600);for(let q=0;q<30&&state!='loot';q++){if(state=='cut')skp.click();await sl(100)}wHandle('lw');await sl(300)}
return L})()
