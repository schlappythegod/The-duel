// usage: node shot.js file.html out.png [script.js]  -- runs optional script in page, then screenshots
const pp=require('puppeteer-core');
(async()=>{const [,,file,out,scr]=process.argv;
const b=await pp.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-gpu','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage();await p.setViewport({width:390,height:844,deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));p.on('console',m=>{if(m.type()=='error'||m.type()=='log')errs.push(m.type()+': '+m.text())});
await p.goto('file://'+require('path').resolve(file));await new Promise(r=>setTimeout(r,500));
if(scr){const code=require('fs').readFileSync(scr,'utf8');const res=await p.evaluate(code);if(res)console.log('RESULT',typeof res=='string'?res:JSON.stringify(res));}
await p.screenshot({path:out});console.log(errs.join('\n'));await b.close()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
