(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];try{localStorage.clear()}catch(e){}
MODE='world';go('pick');newRun('p');await sl(200);while(state=='cut'){skp.click();await sl(100)}await sl(300);
const t0=performance.now();TM=null;genWorld();L.push('genWorld ms='+Math.round(performance.now()-t0)+' cry='+CAV.cry.length);
document.body.innerHTML='';const c=document.createElement('canvas');c.width=780;c.height=780;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(MCV,0,0,780,780);
const s=780/WN;g.fillStyle='#0ff';CAV.ex.forEach(e=>{g.fillRect(e.ox/8*s-4,e.oy/8*s-4,8,8)});g.fillStyle='#f0f';CAV.ex.forEach(e=>{g.fillRect(e.ix/8*s-3,e.iy/8*s-3,6,6)});g.fillStyle='#ff0';WS.forEach(w=>g.fillRect(w.x/8*s-3,w.y/8*s-3,6,6));g.fillStyle='#f00';WFB.forEach(w=>g.fillRect(w.x/8*s-2,w.y/8*s-2,4,4));
document.body.appendChild(c);await snap('map');return L})()
