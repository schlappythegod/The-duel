(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';go('pick');newRun('s');let n=0;while(state=='cut'&&n<60){cutTap();n++}
await sl(300);
// nächste Gegnergruppe suchen (außerhalb Startbereich)
let e0=EN.filter(e=>Math.hypot(e.hx-P.x,e.hy-P.y)>170).sort((a,b)=>Math.hypot(a.hx-P.x,a.hy-P.y)-Math.hypot(b.hx-P.x,b.hy-P.y))[0];
P.x=e0.hx+30;P.y=e0.hy+30;camX=cl(P.x-W/2,0,WW-W);camY=cl(P.y-H*.54,0,WH-H);await sl(900);
let ag=EN.filter(e=>e.ag).length;L.push('aggro='+ag+' AGG='+AGG+' type='+e0.t);await snap('aggro');
let xp0=RN.xp,hp0=P.hp;
// kämpfen: immer zum nächsten Gegner laufen und angreifen
for(let k=0;k<60;k++){let t=TG();if(t&&t.hp){let dx=t.x-P.x,dy=t.y-P.y,d=Math.hypot(dx,dy);keys.d=dx>8?1:0;keys.a=dx<-8?1:0;keys.s=dy>8?1:0;keys.w=dy<-8?1:0;if(d<30)atk=true}if(k==12)await snap('combat');await sl(100);if(state!='play')break}
keys.a=keys.d=keys.w=keys.s=0;
L.push('xp '+xp0+'->'+RN.xp+' hp '+Math.round(hp0)+'->'+Math.round(P.hp)+' state='+state+' alive near='+EN.filter(e=>Math.hypot(e.x-P.x,e.y-P.y)<80).length);
L.push('player solid? '+sol2(P.x,P.y+2,3));
// Tod in der Welt
RN.xp+=500;let dx0=P.x,dy0=P.y;P.inv=0;hurt(9999);await sl(300);L.push('lose state='+state+' lost='+JSON.stringify(RN.ow.lost)+' xp='+RN.xp);await snap('lose');
wHandle('wake');await sl(500);L.push('wake state='+state+' at '+Math.round(P.x)+','+Math.round(P.y)+' hp='+Math.round(P.hp)+'/'+P.max);
P.x=RN.ow.lost.x+20;P.y=RN.ow.lost.y;await sl(200);P.x=RN.ow.lost.x;await sl(400);L.push('recovered xp='+RN.xp+' lost='+RN.ow.lost);
// Rasten am Schrein
let s=shById('s0');P.x=s.x;P.y=s.y+10;await sl(500);L.push('act='+act._t);doAct(IA);await sl(300);L.push('shrine state='+state);await snap('shrine');
wHandle('eq');await sl(200);await snap('equip');wHandle('eb');wHandle('go');await sl(200);L.push('after shrine '+state+' hp='+Math.round(P.hp)+'/'+P.max);
return L})()
