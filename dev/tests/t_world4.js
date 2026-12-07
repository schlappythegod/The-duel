(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';go('pick');newRun('b');let n=0;while(state=='cut'&&n<60){cutTap();n++}
await sl(300);
// Performance der Weltdarstellung
let t0=performance.now();for(let i=0;i<120;i++)draw();L.push('draw ms/frame='+((performance.now()-t0)/120).toFixed(2));
t0=performance.now();for(let i=0;i<120;i++)update(1/60);L.push('update ms/frame='+((performance.now()-t0)/120).toFixed(2));
// Feldboss auslösen
let f=WFB[0];P.x=f.x;P.y=f.y+60;RN.ow.cd=0;await sl(400);P.y=f.y+30;await sl(400);L.push('fb state='+state+' OW='+OW+' boss='+B.D.n+' arena='+A.n+' ov='+ov.innerText.replace(/\n/g,' | '));await snap('fieldboss');
// Haltung brechen
B.t=99;B.st='rec';B.hp=B.max=1e5;B.pm=40;let po=0;for(let k=0;k<12&&!(B.stun>0);k++){PHV=2;hitW(P.w,3);PHV=0;po=B.po}
L.push('posture broken stun='+B.stun+' rp='+B.rp+' po='+B.po+' ov='+ov.innerText);await sl(150);await snap('posture');
let dn0=dn.length;hitW(P.w,1);L.push('riposte dn='+JSON.stringify(dn[dn.length-1]));await sl(250);await snap('riposte');
// Hüterkampf: neue Angriffe vorführen
B.hp=1;hitBoss(5);await sl(2200);L.push('fb won state='+state+' fb='+JSON.stringify(RN.ow.fb));wHandle('lw');await sl(300);
enterFight('mb',WBA.find(a=>a.ix==3));let m=0;while(state=='cut'&&m<30){cutTap();m++}await sl(300);L.push('final boss '+B.D.n+' mv='+B.D.mv.join(','));
P.x=W/2;P.y=H-50;P.inv=99;
for(const k of [25,26,27,28,29]){B.st='rec';B.t=99;B.x=W/2;B.y=60;B.kind=B.lk=k;B.n=k==26?3:1;if(k==28)B.ro=.3;wind(1,0);let wt={25:B.T0+.3,26:B.T0*.7,27:B.T0+.35,28:B.T0*.8,29:B.T0+.5}[k];await sl(wt*1000);await snap('atk'+k);L.push('atk '+k+' st='+B.st+' mt='+mt.length+' wv='+wv.length+' sl='+sl.length);await sl(1400)}
return L})()
