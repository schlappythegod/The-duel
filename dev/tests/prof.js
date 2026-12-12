// node prof.js page.html land(0/1) dpr
const pp=require('puppeteer-core');
(async()=>{const [,,file,land,dpr]=process.argv;const L=land=='1';
const b=await pp.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-gpu']});
const p=await b.newPage();await p.setViewport(L?{width:844,height:390,deviceScaleFactor:+dpr||1}:{width:390,height:844,deviceScaleFactor:+dpr||1});
await p.goto('file://'+require('path').resolve(file));await new Promise(r=>setTimeout(r,500));
await p.evaluate(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));try{localStorage.clear()}catch(e){}MODE='world';go('pick');newRun('p');await sl(200);while(state=='cut'){skp.click();await sl(100)}await sl(1500);P.inv=9999;});
const c=await p.target().createCDPSession();await c.send('Emulation.setCPUThrottlingRate',{rate:4});
await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{interval:200});await c.send('Profiler.start');
const ft=await p.evaluate(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));let f=[],last=performance.now(),run=1;function tick(){const n=performance.now();f.push(n-last);last=n;if(run)requestAnimationFrame(tick)}requestAnimationFrame(tick);
 let a=0;for(let i=0;i<40;i++){a+=.4;joy={id:1,ox:40,oy:200,x:40+Math.cos(a)*14,y:200+Math.sin(a)*14};await sl(200)}run=0;joy=null;
 f.sort((x,y)=>x-y);return{n:f.length,med:f[f.length>>1].toFixed(1),p95:f[Math.floor(f.length*.95)].toFixed(1),max:f[f.length-1].toFixed(1),W:W,H:H,cv:cv.width+'x'+cv.height}});
const {profile}=await c.send('Profiler.stop');const self={},idx={};profile.nodes.forEach(n=>idx[n.id]=n);
const dt=profile.timeDeltas;const cnt={};profile.samples.forEach((s,i)=>{cnt[s]=(cnt[s]||0)+(dt[i]||0)});
for(const id in cnt){const n=idx[id];const k=n.callFrame.functionName+':'+n.callFrame.lineNumber;self[k]=(self[k]||0)+cnt[id]}
const tot=Object.values(self).reduce((a,b)=>a+b,0);console.log(JSON.stringify(ft));
Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,22).forEach(([k,v])=>console.log((v/tot*100).toFixed(1)+'%',k));
await b.close()})();
