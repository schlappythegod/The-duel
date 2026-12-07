(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';go('pick');newRun('m');let n=0;while(state=='cut'&&n<60){cutTap();n++}await sl(300);
const go2=async(o,dy)=>{P.x=o.x;P.y=o.y+(dy||10);camX=cl(P.x-W/2,0,WW-W);camY=cl(P.y-H*.54,0,WH-H);await sl(450)};
// Mara in der Welt
await go2(WNP.find(x=>x.id=='mara'));doAct(IA);await sl(200);L.push('mara state='+state);wHandle('back2');await sl(100);L.push('mara back '+state);
// Ilse Geschenk
let fl0=P.flm;await go2(WNP.find(x=>x.id=='ils'));doAct(IA);await sl(200);wHandle('gf');await sl(300);L.push('ilse flm '+fl0+'->'+P.flm+' nt='+NT.full);await snap('ilse');wHandle('bye');
// Pip Glücksspiel
RN.xp=1000;await go2(WNP.find(x=>x.id=='pip'));doAct(IA);await sl(200);wHandle('gam');await sl(200);L.push('pip xp='+RN.xp+' '+NT.full);wHandle('bye');
// Brann veredeln
await go2(WNP.find(x=>x.id=='brn'));doAct(IA);await sl(200);wHandle('inf');await sl(100);wHandle('xfire');L.push('infuse el='+P.w.el+' xp='+RN.xp);await snap('brann');wHandle('xb');wHandle('bye');
// Bernhard: Aufgabe erfüllen
RN.ow.fb={f1:1,f2:1,f3:1};await go2(WNP.find(x=>x.id=='brh'));doAct(IA);await sl(200);await snap('bernhard');wHandle('qr');L.push('bernhard inv='+RN.inv.join(','));wHandle('bye');
// Gegenstand aufheben
let it=WI.find(i=>i.c.w);await go2(it,.001);await sl(200);L.push('item taken='+!!RN.ow.it[it.id]+' inv='+RN.inv.join(','));
// Ausrüsten
let s1=shById('s0');await go2(s1);doAct(IA);await sl(100);wHandle('eq');ES=1;wHandle('ew'+RN.inv[RN.inv.length-1]);L.push('equipped '+RN.ws.join(','));wHandle('eb');wHandle('go');await sl(100);L.push('P.ws='+P.ws.map(w=>w.n).join(','));
// Reisen
RN.ow.sd.s9=1;openMap();await sl(200);await snap('map2');travel('s9');await sl(400);L.push('travel to s9 state='+state+' reg='+RG[WB.r].k+' P='+Math.round(P.x)+','+Math.round(P.y));
// Siegel: noch zu
await go2(SEAL,22);L.push('seal act='+act._t+' sol='+sol(SEAL.x,SEAL.y));
[0,1,2,10,11].forEach(i=>RN.ow.bd[i]=1);GLC=glut();await sl(300);L.push('glut='+GLC+' seal open sol='+sol(SEAL.x,SEAL.y));
keys.w=1;await sl(1400);keys.w=0;L.push('walked into thron y='+Math.round(P.y)+' region='+RG[WB.r].k);await snap('thron');
// Speichern + Fortsetzen
save();let saved=localStorage.getItem('duell_save').length;go('title');await sl(200);load();contWorld();await sl(300);L.push('cont state='+state+' OW='+OW+' sh='+RN.ow.sh+' glut='+GLC+' size='+saved);
return L})()
