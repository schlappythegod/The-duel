(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';DIF=0;go('pick');newRun('p');await sl(80);if(state=='cut')skp.click();await sl(400);
RN.ow.fb={};WFB.forEach(f=>RN.ow.fb[f.id]=1);
let hc=0;const oh=hurt;hurt=function(d){hc++;return oh(d)};
for(let ix=0;ix<23;ix++){if(!SIG[ix]){L.push(ix+':NOSIG');continue}RN.ow.seen[ix]=1;RN.dk={};RN.dk[ix]=1;
 if(BS[ix].mini){const f=WFB.find(q=>q.ix==ix);if(!f){L.push(ix+':nofb');continue}RN.ow.seen['f'+f.id]=1;enterFight('fb',f)}else{const a=WBA.find(a=>a.ix==ix);if(!a){L.push(ix+':noarena');continue}enterFight('mb',a)}
 await sl(80);for(let q=0;q<10&&state=='cut';q++){skp.click();await sl(80)}await sl(300);
 let names=[];
 for(let si=0;si<SIG[ix].length;si++){const s=SIG[ix][si];P.hp=P.max;P.inv=0;P.x=W/2;P.y=H*.7;B.x=W/2;B.y=H*.32;
  B.sg=s;B.kind=99;B.st='wind';B.T0=B.t=.4;SGN={n:s.n,t:1.4};hc=0;
  await sl(700);await snap('sig'+ix+'_'+si);await sl(1600);names.push(s.n+'(hits '+hc+',st '+B.st+')');B.st='rec';B.t=99;await sl(200)}
 // natural fight 6s check sig chosen
 let seen99=0;B.t=.1;for(let k=0;k<60;k++){P.hp=P.max;if(B.kind==99)seen99++;await sl(100);if(state!='play')break}
 for(const v of [P.x,P.y,B.x,B.y,B.hp])if(!isFinite(v))L.push('NaN '+ix);
 L.push(ix+' '+BS[ix].n+': '+names.join(', ')+' natural99='+seen99+' state='+state);
 hitBoss(B.hp+1,1);await sl(600);for(let q=0;q<30&&state!='loot';q++){if(state=='cut')skp.click();await sl(100)}wHandle('lw');await sl(300)}
return L})()
