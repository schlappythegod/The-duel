// node prof_start.js page.html land(0/1) rate  -> Start-Ablauf messen (Titel, Neues Spiel, Fortsetzen)
const pp=require('puppeteer-core');
(async()=>{const [,,file,land,rate]=process.argv;const L=land=='1';
const b=await pp.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-gpu']});
const p=await b.newPage();await p.setViewport(L?{width:844,height:390,deviceScaleFactor:3}:{width:390,height:844,deviceScaleFactor:3});
await p.evaluateOnNewDocument(()=>{window.__LT=[];try{new PerformanceObserver(l=>{l.getEntries().forEach(e=>__LT.push([Math.round(e.startTime),Math.round(e.duration)]))}).observe({type:'longtask',buffered:true})}catch(e){}
 window.__F=[];let last=0;function tk(t){if(last)__F.push([Math.round(t),+(t-last).toFixed(1)]);last=t;requestAnimationFrame(tk)}requestAnimationFrame(tk);
 window.__M=[];window.__mark=k=>__M.push([k,Math.round(performance.now())]);
 window.__E=[];const ce=console.error;console.error=function(){__E.push([...arguments].map(String).join(' '));ce.apply(console,arguments)};
 window.addEventListener('error',e=>__E.push(String(e.message)));});
const c=await p.target().createCDPSession();await c.send('Emulation.setCPUThrottlingRate',{rate:+rate||4});
const url='file://'+require('path').resolve(file);
function st(F,a,b2){const f=F.filter(x=>x[0]>=a&&x[0]<=b2).map(x=>x[1]).sort((x,y)=>x-y);if(!f.length)return'-';
 return 'n'+f.length+' med'+f[f.length>>1]+' p95 '+f[Math.floor(f.length*.95)]+' max'+f[f.length-1]+' >50ms:'+f.filter(x=>x>50).length}
async function drive(cont){return p.evaluate(async cont=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));
 let t0=performance.now();while(typeof state=='undefined'||state!='title'){await sl(20);if(performance.now()-t0>60000)break}__mark('title');
 await sl(3000);__mark('title_end');
 if(cont){const bt=cls.querySelector('[data-k=cont]');__mark('click');bt.click()}
 else{try{localStorage.clear()}catch(e){}__mark('click');MODE='world';go('pick');newRun('p')}
 let ovs=0;t0=performance.now();while(state!='play'&&performance.now()-t0<60000){await sl(30);const o=cls.querySelector('[data-k=oa_go]')||ov.querySelector('[data-k=oa_go]');if(o)o.click();if(state=='cut'){try{skp.click()}catch(e){}}const L=document.getElementById('pqld');if(L&&L.style.display=='flex')ovs=1}
 __mark('play');
 let a=0;for(let i=0;i<40;i++){a+=.4;joy={id:1,ox:40,oy:200,x:40+Math.cos(a)*14,y:200+Math.sin(a)*14};await sl(200)}joy=null;__mark('end');
 try{if(typeof save=='function')save()}catch(e){}
 return{M:__M,F:__F,LT:__LT,E:__E.slice(0,5),ovs:ovs,hs:typeof hasSave=='function'&&hasSave()}},cont)}
for(const cont of [0,1]){await p.goto(url,{waitUntil:'domcontentloaded'});const r=await drive(cont);const m={};r.M.forEach(x=>m[x[0]]=x[1]);
 console.log(cont?'== FORTSETZEN':'== NEUES SPIEL','title@'+m.title+'ms','klick->play '+(m.play-m.click)+'ms','save:'+r.hs,'ladeschirm:'+r.ovs);
 console.log(' Titel-Frames ',st(r.F,m.title,m.title_end));
 console.log(' Spiel-Frames ',st(r.F,m.play,m.end),' erste 3s:',st(r.F,m.play,m.play+3000));
 console.log(' Lange Tasks (>200ms):',r.LT.filter(x=>x[1]>200).map(x=>x[0]+':'+x[1]).join(' '));
 if(r.E.length)console.log(' Fehler',r.E);}
await b.close()})();
