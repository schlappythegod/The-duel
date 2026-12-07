const pp=require('puppeteer-core');const {spawn}=require('child_process');
(async()=>{const srv=spawn('python3',['-m','http.server','8765','--bind','127.0.0.1'],{cwd:'/home/claude/duell/app',stdio:'ignore'});await new Promise(r=>setTimeout(r,800));
const b=await pp.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage();
await p.setViewport({width:412,height:915,hasTouch:true,isMobile:true,deviceScaleFactor:1});await p.setUserAgent('Mozilla/5.0 (Linux; Android 14; SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36');
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push('console: '+m.text())});
const sl=ms=>new Promise(r=>setTimeout(r,ms));const ev=s=>p.evaluate(s);
await p.goto('http://127.0.0.1:8765/?app=1');await sl(1500);
const cdp=await p.target().createCDPSession();
const man=await cdp.send('Page.getAppManifest');console.log('manifest url',man.url,'errors',JSON.stringify(man.errors));
console.log('sw ready',await ev("navigator.serviceWorker.ready.then(r=>r.active&&r.active.state)"));
await p.reload();await sl(1200);console.log('controlled',await ev('!!navigator.serviceWorker.controller'));
try{const ie=await cdp.send('Page.getInstallabilityErrors');console.log('installability',JSON.stringify(ie.installabilityErrors))}catch(e){console.log('installability n/a',e.message)}
console.log('caches',await ev("caches.keys().then(k=>Promise.all(k.map(n=>caches.open(n).then(c=>c.keys()).then(r=>n+':'+r.length))))"));
// offline
await p.setOfflineMode(true);await p.reload();await sl(1500);console.log('offline title buttons',await ev("[...document.querySelectorAll('#cls button')].map(b=>b.dataset.k).join(',')"),'state',await ev('state'));
await p.screenshot({path:'/tmp/pwa_offline.png'});
// play offline briefly
await ev("MODE='world';go('pick');newRun('s')");await sl(500);for(let i=0;i<30&&await ev("state=='cut'");i++){await ev('skp.click()');await sl(100)}await sl(800);
console.log('offline play',await ev("state+' OW='+OW"));await ev('save()');
// export -> wipe -> import
const code=await ev('svExport()');console.log('code len',code&&code.length,code&&code.slice(0,12));
await ev("Object.keys(localStorage).forEach(k=>localStorage.removeItem(k))");console.log('after wipe save?',await ev("!!localStorage.getItem('duell_save')"));
await ev(`svParse(${JSON.stringify(code)}).then(o=>{window.__o=o;return 1})`);console.log('info',await ev('svInfo(window.__o)'));
await ev("Object.keys(__o.d).forEach(k=>localStorage.setItem(k,__o.d[k]))");await p.reload();await sl(1500);
console.log('after import title',await ev("[...document.querySelectorAll('#cls button')].map(b=>b.dataset.k+':'+b.innerText.replace(/\\n/g,' ')).join(' | ')"));
// UI: open gear -> system -> export modal
await p.setOfflineMode(false);
await ev("ab.click()");await sl(200);await ev("ap.querySelector('[data-k=tab_sys]').click()");await sl(200);await ev("ap.querySelector('[data-k=sv_ex]').click()");await sl(800);await p.screenshot({path:'/tmp/pwa_export.png'});
await ev("SVM.querySelector('[data-s=x]').click()");await ev("ap.querySelector('[data-k=sv_im]').click()");await sl(300);await p.screenshot({path:'/tmp/pwa_import.png'});
await ev(`SVM.querySelector('.sc').value=${JSON.stringify(code)};SVM.querySelector('[data-s=chk]').click()`);await sl(600);await p.screenshot({path:'/tmp/pwa_confirm.png'});
console.log('confirm text',await ev("SVM.innerText.replace(/\\n/g,' | ')"));
await ev("SVM.querySelector('[data-s=x]').click()");
// typing in textarea should not move hero (key isolation)
console.log('errors',errs.join(' || ')||'none');await b.close();srv.kill()})();
