(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];try{localStorage.clear()}catch(e){}
MODE='world';go('pick');newRun('j');await sl(200);for(let q=0;q<40&&state=='cut';q++){skp.click();await sl(120)}await sl(1200);
await snap('world');L.push('tip='+(document.getElementById('tipb')||{}).innerHTML);
keys.d=1;await sl(500);keys.d=0;keys.s=1;await sl(400);keys.s=0;await snap('walk');
const a=WBA.find(a=>a.ix==0);enterFight('mb',a);await sl(300);while(state=='cut'){skp.click();await sl(100)}await sl(1500);await snap('fight');
L.push('tip2='+(document.getElementById('tipb')||{}).innerHTML.slice(0,60));
B.st='rec';B.t=1;await sl(150);await snap('open');
// repeat cut short
P.inv=99;hitBoss(B.hp+1,1);for(let q=0;q<40&&!CUT;q++)await sl(100);L.push('death shots='+(CUT&&CUT.S.length));while(state=='cut'){skp.click();await sl(100)}
await sl(500);for(let q=0;q<30&&state!='loot'&&state!='play';q++){await sl(100)}
L.push('ERRN='+ERRN);return L})()
