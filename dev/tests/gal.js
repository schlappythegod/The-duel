const pp=require('puppeteer-core');
(async()=>{const which=(process.argv[2]||'').split(',').filter(Boolean).map(Number);const out=process.argv[3]||'/tmp/gal.png';
const b=await pp.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage();await p.setViewport({width:1300,height:1000});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto('file:///home/claude/duell/index.html');await new Promise(r=>setTimeout(r,300));
for(const f of ['w12_art.js','w12b_bosses.js'])await p.addScriptTag({path:'/home/claude/duell/'+f});
const res=await p.evaluate((which)=>{const ids=which.length?which:[0,1,2,3,10,11,12,13,14,15,4,5,6,7,8,9,16,17,18,19,20,21,22];
 const c=document.createElement('canvas');c.width=1300;c.height=1000;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#2a2630';g.fillRect(0,0,c.width,c.height);
 let x=6,y=6,rh=0,t0=performance.now();
 for(const i of ids){const D=BS[i];const o1=artImg(D,0,1,0),o2=artImg(D,1,1,0),o3=artImg(D,0,3,0),o4=artImg(D,0,3,1);const A=D.A;
  const cw=A.cw*3,ch=A.ch*3,w=o1.w*3+o2.w*3+cw*2+30;if(x+w>c.width){x=6;y+=rh+16;rh=0}
  g.fillStyle='#3a3440';g.fillRect(x-2,y-2,w-6,Math.max(o1.h*3,ch)+16);
  g.drawImage(o1.im,x,y,o1.w*3,o1.h*3);g.drawImage(o2.im,x+o1.w*3+4,y,o2.w*3,o2.h*3);
  const bx=x+o1.w*3+o2.w*3+10;g.drawImage(o3.im,(A.fc[0]-A.cw/2)*3,(A.fc[1]-A.ch/2)*3,cw,ch,bx,y,cw,ch);g.drawImage(o4.im,(A.fc[0]-A.cw/2)*3,(A.fc[1]-A.ch/2)*3,cw,ch,bx+cw+4,y,cw,ch);
  g.fillStyle='#fff';g.font='11px sans-serif';g.fillText(i+' '+D.n+' · '+A.sn,x,y+Math.max(o1.h*3,ch)+11);
  rh=Math.max(rh,Math.max(o1.h*3,ch)+12);x+=w}
 document.body.innerHTML='';document.body.style.margin='0';document.body.appendChild(c);return Math.round(performance.now()-t0)},which);
await new Promise(r=>setTimeout(r,100));await p.screenshot({path:out});console.log('render ms',res,'errors:',errs.join(' | ')||'none');await b.close()})().catch(e=>{console.error('FAIL',e.message);process.exit(1)});
