const pp=require('puppeteer-core');const {spawn,execSync}=require('child_process');const fs=require('fs');
(async()=>{const dir='/tmp/apptest';execSync('rm -rf '+dir+' && cp -r /home/claude/duell/app '+dir);
const srv=spawn('python3',['-m','http.server','8766','--bind','127.0.0.1'],{cwd:dir,stdio:'ignore'});await new Promise(r=>setTimeout(r,800));
const b=await pp.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage();const sl=ms=>new Promise(r=>setTimeout(r,ms));const ev=s=>p.evaluate(s);
await p.goto('http://127.0.0.1:8766/?app=1');await sl(1500);await p.reload();await sl(1000);console.log('v1',await ev('DUELL_VER'),'ctl',await ev('!!navigator.serviceWorker.controller'));
// deploy "new version"
let h=fs.readFileSync(dir+'/index.html','utf8').replace(/DUELL_VER="[^"]+"/,'DUELL_VER="TEST-NEU"');fs.writeFileSync(dir+'/index.html',h);
let sw=fs.readFileSync(dir+'/sw.js','utf8').replace(/duell-[0-9-]+/g,'duell-TEST-NEU');fs.writeFileSync(dir+'/sw.js',sw);
await p.reload();await sl(1500);console.log('after reload ver',await ev('DUELL_VER'),'toast',await ev("!!document.getElementById('updt')"));await sl(1500);
console.log('caches',await ev("caches.keys()"));
await p.setOfflineMode(true);await p.reload();await sl(1200);console.log('offline ver',await ev('DUELL_VER'));
await b.close();srv.kill()})();
