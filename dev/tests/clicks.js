const pp=require('puppeteer-core');
(async()=>{const b=await pp.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage();await p.setViewport({width:390,height:844,hasTouch:true,isMobile:true,deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('file:///home/claude/duell/index.html');await new Promise(r=>setTimeout(r,400));
const sl=ms=>new Promise(r=>setTimeout(r,ms));const ev=s=>p.evaluate(s);
// echte Taps: Titel -> Story -> Klasse
await p.tap('[data-k=world]');await sl(200);await p.tap('[data-k=p]');await sl(300);
for(let i=0;i<14;i++){await p.tap('canvas');await sl(60)}await sl(500);
console.log('state',await ev('state'),'act',await ev('act._t'));
await p.tap('#act');await sl(300);console.log('after act tap:',await ev('state'));
await p.tap('[data-k=go]');await sl(300);console.log('after go:',await ev('state'));
await p.tap('#mp');await sl(300);console.log('map open:',await ev('MAPO'));await p.screenshot({path:'/tmp/c_map.png'});
await p.tap('[data-k=mx]');await sl(200);console.log('map closed:',await ev('MAPO'));
// Joystick ziehen (linke Hälfte) nach oben
const t=await p.touchscreen;await p.touchscreen.touchStart(80,650);for(let i=0;i<12;i++){await p.touchscreen.touchMove(80,650-i*4);await sl(40)}await sl(600);
console.log('moved to y',await ev('Math.round(P.y)'));await p.touchscreen.touchEnd();
// Angriff rechts tippen
await p.tap('canvas',{offset:{x:300,y:300}});await sl(100);console.log('swing',await ev('P.sw'));
console.log('errors',errs.join(' | '));await b.close()})();
