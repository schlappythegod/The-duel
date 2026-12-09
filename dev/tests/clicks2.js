const pp=require('puppeteer-core');
(async()=>{const land=process.argv[2]=='land';const vw=land?{width:844,height:390}:{width:390,height:844};
const b=await pp.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage();await p.setViewport({...vw,hasTouch:true,isMobile:true,deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file:///home/claude/duell/index.html');await new Promise(r=>setTimeout(r,500));
const sl=ms=>new Promise(r=>setTimeout(r,ms));const ev=s=>p.evaluate(s);const pre=land?'cl':'cp';
await p.screenshot({path:'/tmp/'+pre+'_title.png'});
await p.tap('[data-k=world]');await sl(300);await p.screenshot({path:'/tmp/'+pre+'_pick.png'});
await p.tap('[data-k=c_s]');await sl(200);
await p.tap('[data-k=go_]');await sl(600);console.log('oath screen:',await ev('state'));await p.screenshot({path:'/tmp/'+pre+'_oath.png'});await p.tap('[data-k=oa_go]');await sl(1500);console.log('after go:',await ev('state+" "+(CUT&&CUT.k)'));
await p.screenshot({path:'/tmp/'+pre+'_intro.png'});
// tap canvas a few times: should advance shots, not crash
for(let i=0;i<3;i++){await p.tap('canvas');await sl(500)}console.log('shot idx',await ev('CUT&&CUT.i'));
await p.tap('#skp');await sl(600);console.log('after skip:',await ev('state'),'cls',await ev('P.cl||RN.cl'));
console.log('act',await ev('act._t'));
await p.tap('#act');await sl(300);console.log('after act tap:',await ev('state'));
await p.screenshot({path:'/tmp/'+pre+'_talk.png'});
// close dialog via any button
const ks=await ev('[...cls.querySelectorAll("[data-k]")].map(e=>e.dataset.k).join(",")');console.log('buttons',ks);
await p.tap('[data-k=go]');await sl(300);console.log('after leave:',await ev('state'));
await p.tap('#mp').catch(e=>console.log('mp tap fail',e.message));await sl(300);console.log('map open:',await ev('MAPO'));
await p.screenshot({path:'/tmp/'+pre+'_map.png'});
const mx=await ev('!!cls.querySelector("[data-k=mx]")');if(mx){await p.tap('[data-k=mx]');await sl(200)}console.log('map closed:',await ev('MAPO'),'state',await ev('state'));
const y0=await ev('Math.round(P.y)');const jx=land?120:80,jy=land?300:650;
await p.touchscreen.touchStart(jx,jy);for(let i=0;i<12;i++){await p.touchscreen.touchMove(jx,jy-i*4);await sl(40)}await sl(600);
console.log('moved y',y0,'->',await ev('Math.round(P.y)'));await p.touchscreen.touchEnd();
await p.tap('canvas',{offset:{x:vw.width-120,y:land?200:300}});await sl(80);console.log('swing',await ev('P.sw'));
await p.screenshot({path:'/tmp/'+pre+'_play.png'});
console.log('errors',errs.join(' | ')||'none');await b.close()})();
