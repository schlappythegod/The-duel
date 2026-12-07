const pp=require('puppeteer-core');
(async()=>{const land=process.argv[2]=='land';const b=await pp.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage();await p.setViewport(land?{width:844,height:390,hasTouch:true,isMobile:true}:{width:390,height:844,hasTouch:true,isMobile:true,deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push(e.message));const sl=ms=>new Promise(r=>setTimeout(r,ms));const ev=s=>p.evaluate(s);
await p.goto('file:///home/claude/duell/index.html');await sl(600);await ev('localStorage.clear()');await p.reload();await sl(600);
await p.tap('[data-k=world]');await sl(400);await p.tap('[data-k=c_j]');await sl(200);await p.tap('[data-k=go_]');await sl(800);
for(let i=0;i<80&&await ev('state=="cut"');i++){await p.tap('canvas');await sl(350)}
for(let k=0;k<6;k++){console.log(await ev('state+" P="+Math.round(P.x)+","+Math.round(P.y)+" cam="+Math.round(camX)+","+Math.round(camY)+" W="+W+" H="+H+" OW="+OW+" HC="+(window.HC&&HC.style.display)'));await sl(500)}
await p.screenshot({path:'/tmp/sptap.png'});console.log('errors',errs.join(' | ')||'none');await b.close()})();
