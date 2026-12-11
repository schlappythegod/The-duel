(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];try{localStorage.clear()}catch(e){}
MODE='world';go('pick');newRun('p');await sl(200);while(state=='cut'){skp.click();await sl(100)}await sl(300);
for(const k of (window.__K||['godcut','endM','endA'])){startCut(k,function(){go('play')});await sl(200);let n=0;while(state=='cut'&&n<7){await sl(2900);await snap(k+n);n++;cutNext();await sl(100)}let g=0;while(state=='cut'&&g++<30){skp.click();await sl(100)}go('play');await sl(200)}
L.push('ERRN='+ERRN);return L})()
