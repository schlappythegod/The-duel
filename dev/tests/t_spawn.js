(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
try{localStorage.clear()}catch(e){}
MODE='world';go('pick');newRun('p');await sl(200);L.push('afterNewRun state='+state+' cut='+(CUT&&CUT.k));
for(let q=0;q<40&&state=='cut';q++){skp.click();await sl(120)}await sl(500);
L.push('state='+state+' OW='+OW+' P='+Math.round(P.x)+','+Math.round(P.y)+' WW='+WW+' WH='+WH+' cam='+Math.round(camX)+','+Math.round(camY)+' sh='+RN.ow.sh+' s0='+JSON.stringify(WS.filter(s=>s.id=='s0').map(s=>[s.x,s.y])));
await snap('sp');return L})()
