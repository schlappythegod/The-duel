(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];window.__E=[];console.error=function(x){if(window.__E.length<5)window.__E.push(String(x&&x.stack||x).slice(0,300))};try{localStorage.clear()}catch(e){}
MODE='world';go('pick');await sl(100);
const clk=k=>{const b=cls.querySelector('[data-k="'+k+'"]');if(!b){L.push('NO BTN '+k);return 0}b.click();return 1};
clk('go_');await sl(200);clk('oa_go');await sl(300);while(state=='cut'){skp.click();await sl(100)}await sl(300);
RN.lv=40;RN.st.v=60;RN.st.s=40;
// fight the Schwarze Klinge
const a=WBA.find(a=>a.ix==3);RN.ow.bd={0:1,1:1,2:1,10:1,11:1,12:1,13:1,14:1,15:1};GLC=glut();enterFight('mb',a);await sl(200);while(state=='cut'){skp.click();await sl(100)}await sl(400);
L.push('fight='+B.D.n);P.inv=99;hitBoss(B.hp+1,1);for(let q=0;q<60&&state!='cut';q++)await sl(100);L.push('after klinge state='+state+' cut='+(CUT&&CUT.k));
// watch godcut a bit
for(let i=0;i<3;i++){await sl(1200)}await snap('godcut');while(state=='cut'&&CUT&&CUT.k=='godcut'){if(CUT.i>=3){await snap('rift')}skp.click();await sl(150)}
await sl(400);L.push('state='+state+' cut='+(CUT&&CUT.k));for(let q=0;q<5&&state=='cut';q++){await sl(1500);await snap('intro'+q);skp.click();await sl(200)}while(state=='cut'){skp.click();await sl(100)}
await sl(800);L.push('god fight: B='+B.D.n+' hp='+Math.round(B.hp)+' ix='+B.ix+' A='+(A&&A.n));P.inv=99;await sl(2500);await snap('godfight');
B.hp=B.max*.45;hitBoss(.1,1);await sl(300);while(state=='cut'){skp.click();await sl(100)}await sl(2000);L.push('p2='+B.p2);await snap('godp2');
B.hp=B.max*.25;await sl(1500);L.push('g3='+B.g3);await snap('godp3');
hitBoss(B.hp+1,1);for(let q=0;q<80&&state!='ende';q++){if(state=='cut')skp.click();await sl(150)}L.push('state='+state);await snap('ende');
clk('end_f');await sl(500);for(let q=0;q<4;q++){await sl(1200);await snap('endf'+q);skp.click();await sl(200)}for(let q=0;q<30&&state=='cut';q++){skp.click();await sl(150)}
await sl(500);L.push('final state='+state+' ov='+ov.innerText.replace(/\n/g,' | '));await snap('win');
L.push('lore s1='+loreHas('s1')+' gd='+RN.ow.gd+' ends='+JSON.stringify(RN.ends)+' inv has hirt='+RN.inv.includes('hirt'));
L.push('ERRN='+ERRN);L.push(...window.__E);return L})()
