(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];try{localStorage.clear()}catch(e){}
MODE='world';go('pick');newRun('p');await sl(200);while(state=='cut'){skp.click();await sl(100)}await sl(300);
RN.ow.bd[0]=1;RN.ow.bd[3]=1;QS().boss[0]=1;QS().boss[5]=1;
const s0=WS[0];P.x=s0.x;P.y=s0.y+10;await sl(300);doAct(IA);await sl(300);L.push('state='+state+' btns='+[...cls.querySelectorAll('button')].map(b=>b.dataset.k).join(','));
uiHandle('arn');await sl(200);await snap('arena');L.push('arena btns='+[...cls.querySelectorAll('button')].map(b=>b.dataset.k).join(','));
const xp0=RN.xp;uiHandle('arn_0');await sl(400);while(state=='cut'){skp.click();await sl(100)}await sl(800);L.push('fight '+state+' '+B.D.n+' ARX='+JSON.stringify(ARX));
P.inv=99;hitBoss(B.hp+1,1);for(let q=0;q<60&&state!='loot';q++){if(state=='cut')skp.click();await sl(150)}L.push('loot='+ov.innerText.replace(/\n/g,' | '));await snap('aloot');
uiHandle('lw');await sl(500);L.push('back '+state+' P='+Math.round(P.x)+','+Math.round(P.y)+' ar='+JSON.stringify(RN.ar));
ab.click();await sl(200);ap.querySelector('[data-k=tab_sam]').click();await sl(200);await snap('sam');ab.click();
// fg migration
const o={fg:[]};o.fg[3*25+4]=1;const m=fixOW(o);L.push('mig '+m.fgw+' '+(m.fg[3*33+4]?'ok':'bad'));
L.push('ERRN='+ERRN);return L})()
