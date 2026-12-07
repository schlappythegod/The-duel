(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';go('pick');newRun('p');let n=0;while(state=='cut'&&n<60){cutTap();n++}
await sl(300);
// 1) Karte
openMap();await sl(300);await snap('map');closeMap();
// 2) Händler Gerold
let g=WNP.find(x=>x.id=='ger');P.x=g.x;P.y=g.y+10;await sl(600);L.push('act@ger='+act._t);doAct(IA);await sl(300);L.push('state='+state);await snap('talk');
wHandle('shop');await sl(200);await snap('shop');wHandle('sb');wHandle('bye');await sl(100);L.push('after talk '+state);
// 3) Zur Nebelwand des Tor-Hüters
let a=WBA.find(x=>x.ix==0);P.x=a.gx;P.y=a.gy+6;await sl(700);L.push('act@gate='+act._t);await snap('gate');
doAct(IA);await sl(200);L.push('fight state='+state+' OW='+OW+' boss='+B.D.n);let m=0;while(state=='cut'&&m<30){cutTap();m++}
await sl(1500);await snap('fight');
// Boss besiegen
hitBoss(9999);await sl(2300);L.push('after vic state='+state+' ov='+ov.innerText.replace(/\n/g,' | '));await snap('loot');
wHandle('lw');await sl(800);L.push('back state='+state+' OW='+OW+' glut='+GLC+' P='+Math.round(P.x)+','+Math.round(P.y));await snap('afterboss');
// in die Arena laufen (Nebel weg?)
keys.w=1;await sl(1200);keys.w=0;L.push('walked into arena y='+Math.round(P.y)+' gate y='+a.gy+' act='+act._t);await snap('arena_in');
return L})()
