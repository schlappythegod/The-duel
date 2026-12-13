const pp=require('puppeteer-core');
(async()=>{const file=process.argv[2];
const b=await pp.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-gpu']});
const p=await b.newPage();await p.setViewport({width:844,height:390,deviceScaleFactor:3});
await p.goto('file://'+require('path').resolve(file));await new Promise(r=>setTimeout(r,800));
const c=await p.target().createCDPSession();await c.send('Emulation.setCPUThrottlingRate',{rate:4});
await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{interval:100});await c.send('Profiler.start');
const tm=await p.evaluate(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));try{localStorage.clear()}catch(e){}
 const T={};function wrap(n){const f=window[n];if(typeof f!='function')return;window[n]=function(){const t=performance.now();const r=f.apply(this,arguments);T[n]=(T[n]||0)+performance.now()-t;return r}}
 ['genWorld','prewarm','fixOW','mkP','newOW','buildGCV','drawWorldCache','genCaves','wgPost','enterWorld','newRun','go'].forEach(wrap);
 MODE='world';go('pick');newRun('p');let t0=performance.now();while(state!='play'&&performance.now()-t0<30000){await sl(30);const o=cls.querySelector('[data-k=oa_go]');if(o)o.click();if(state=='cut')try{skp.click()}catch(e){}}
 await sl(500);return T});
const {profile}=await c.send('Profiler.stop');console.log(JSON.stringify(tm,(k,v)=>typeof v=='number'?Math.round(v):v));
const idx={};profile.nodes.forEach(n=>idx[n.id]=n);const par={};profile.nodes.forEach(n=>(n.children||[]).forEach(ch=>par[ch]=n.id));
const self={},incl={};const dt=profile.timeDeltas;profile.samples.forEach((s,i)=>{const d=dt[i]||0;const n=idx[s];const k=n.callFrame.functionName+':'+n.callFrame.lineNumber;self[k]=(self[k]||0)+d;
 const seen=new Set();let id=s;while(id!=null){const m=idx[id];const kk=m.callFrame.functionName+':'+m.callFrame.lineNumber;if(!seen.has(kk)){seen.add(kk);incl[kk]=(incl[kk]||0)+d}id=par[id]}});
console.log('SELF');Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,25).forEach(([k,v])=>console.log(Math.round(v/1000)+'ms',k));
console.log('INCL');Object.entries(incl).sort((a,b)=>b[1]-a[1]).slice(0,40).forEach(([k,v])=>console.log(Math.round(v/1000)+'ms',k));
await b.close()})();
