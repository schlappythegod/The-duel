(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];try{localStorage.clear()}catch(e){}
const t0=performance.now();MODE='world';go('pick');newRun('p');await sl(200);while(state=='cut'){skp.click();await sl(100)}await sl(400);
L.push('gen+start ms='+Math.round(performance.now()-t0)+' WN='+WN+' P='+Math.round(P.x)+','+Math.round(P.y));
L.push('ex='+JSON.stringify(CAV.ex.map(e=>[e.n,e.ox,e.oy,e.ix,e.iy])));L.push('alt='+JSON.stringify(CAV.alt)+' nodes='+CAV.nodes.length+' cry='+CAV.cry.length);
L.push('shrines='+WS.filter(s=>/s1[1-5]/.test(s.id)).map(s=>s.id+':'+s.x+','+s.y).join(' '));L.push('WFB='+WFB.length+' WI cave='+WI.filter(i=>i.r==CAVE_RI).length+' WEN='+WEN.length);
// map dump
const c=document.createElement('canvas');c.width=520;c.height=520;c.getContext('2d').drawImage(MCV,0,0,520,520);window.__map=c.toDataURL();
// go to entrance 0
const e=CAV.ex[0];P.x=e.ox;P.y=e.oy+6;await sl(300);L.push('act='+act._t);await snap('ent');doAct(IA);await sl(800);L.push('in region='+WB.r+' P='+Math.round(P.x)+','+Math.round(P.y));await snap('cave');
P.x=CAV.alt.x;P.y=CAV.alt.y+40;await sl(500);await snap('alt');L.push('act2='+act._t);
RN.won=1;RN.ow.cd=0;P.y=CAV.alt.y+20;await sl(400);L.push('state='+state+' boss='+(B&&B.D&&B.D.n));
if(state=='cut'){await sl(600);await snap('sbcut');while(state=='cut'){skp.click();await sl(100)}}
await sl(1500);await snap('sbfight');L.push('B='+B.D.n+' hp='+Math.round(B.hp));
B.hp=B.max*.45;hitBoss(.1,1);await sl(300);while(state=='cut'){skp.click();await sl(100)}B.hp=B.max*.25;await sl(600);L.push('p3='+B.p3);await snap('p3');
P.inv=99;hitBoss(B.hp+1,1);for(let q=0;q<60&&state!='loot';q++){if(state=='cut')skp.click();await sl(150)}L.push('loot='+ov.innerText.replace(/\n/g,' | '));
return L})()
