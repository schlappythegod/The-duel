// node shot2.js page.html script.js outprefix  -- script may call await snap('name')
const pp=require('puppeteer-core');
(async()=>{const [,,file,scr,pre]=process.argv;
const b=await pp.launch({protocolTimeout:900000,executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-gpu','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage();await p.setViewport({width:1400,height:270,deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push('PAGEERROR '+e.message+' '+(e.stack||'').split('\n').slice(0,3).join(' | ')));p.on('console',m=>errs.push(m.type()+': '+m.text()));
await p.exposeFunction('snap',async n=>{await p.screenshot({path:'/tmp/'+pre+'_'+n+'.png'});return 1});
await p.goto('file://'+require('path').resolve(file));await new Promise(r=>setTimeout(r,400));
const code=require('fs').readFileSync(scr,'utf8');
try{const res=await p.evaluate(code);console.log('RESULT',JSON.stringify(res,null,0))}catch(e){console.log('EVAL FAIL',e.message)}
console.log(errs.slice(0,30).join('\n'));await b.close()})().catch(e=>{console.error('FAIL',e);process.exit(1)});
