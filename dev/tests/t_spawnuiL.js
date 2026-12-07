const pp=require('puppeteer-core');
(async()=>{const b=await pp.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage();await p.setViewport({width:844,height:390,hasTouch:true,isMobile:true,deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push(e.message));const sl=ms=>new Promise(r=>setTimeout(r,ms));const ev=s=>p.evaluate(s);
for(let run=0;run<3;run++){await p.goto('file:///home/claude/duell/index.html');await sl(600);
 console.log('title buttons',await ev('[...document.querySelectorAll("[data-k]")].filter(e=>e.offsetParent).map(e=>e.dataset.k+":"+e.textContent.trim().slice(0,14)).join(" | ")'));
 await p.tap('[data-k=world]');await sl(400);
 console.log('pick buttons',await ev('[...document.querySelectorAll("[data-k]")].filter(e=>e.offsetParent).map(e=>e.dataset.k+":"+e.textContent.trim().slice(0,14)).join(" | ")'));
 const cls=['c_p','c_j','c_s'][run];if(await ev('!!document.querySelector("[data-k='+cls+']")')){await p.tap('[data-k='+cls+']');await sl(200)}
 if(await ev('!!document.querySelector("[data-k=go_]")'))await p.tap('[data-k=go_]');await sl(1200);
 for(let i=0;i<30&&await ev('state=="cut"');i++){await p.tap('#skp').catch(()=>{});await sl(250)}await sl(800);
 console.log('run',run,await ev('state+" OW="+OW+" P="+Math.round(P.x)+","+Math.round(P.y)+" cam="+Math.round(camX)+","+Math.round(camY)+" sh="+(RN.ow&&RN.ow.sh)'));
 await p.screenshot({path:'/tmp/spuiL'+run+'.png'});
 await ev('P.x=300;P.y=300;save&&save()');await sl(300)}
console.log('errors',errs.join(' | ')||'none');await b.close()})();
