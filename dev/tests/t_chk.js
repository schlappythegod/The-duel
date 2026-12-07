(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';go('pick');newRun('p');let n=0;while(state=='cut'&&n<60){cutTap();n++}await sl(400);
let t0=performance.now();for(let i=0;i<120;i++)draw();L.push('world draw ms='+((performance.now()-t0)/120).toFixed(2));
L.push('gates '+WBA.map(a=>RG[a.r].k+':'+gateNeed(a)[1]).join(' '));
L.push('fb regions '+WFB.map(f=>f.id+'='+RG[f.r].k).join(' '));
L.push('enemies '+WEN.length+' elites '+WEN.filter(e=>e.el).length);
enterFight('mb',WBA.find(a=>a.ix==3));let m=0;while(state=='cut'&&m<30){cutTap();m++}await sl(300);
t0=performance.now();for(let i=0;i<120;i++)draw();L.push('arena draw ms='+((performance.now()-t0)/120).toFixed(2));
L.push('final boss hp='+Math.round(B.max)+' f='+B.f.toFixed(2));
return L})()
