const pp=require('puppeteer-core');
(async()=>{const ids=(process.argv[2]||'0').split(',').map(Number);const out=process.argv[3]||'/tmp/gal2.png';const Z=+(process.argv[4]||5);
const b=await pp.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage();await p.setViewport({width:1400,height:1000});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('file:///home/claude/duell/index.html');await new Promise(r=>setTimeout(r,300));
for(const f of ['w12_art.js','w12b_bosses.js'])await p.addScriptTag({path:'/home/claude/duell/'+f});
await p.evaluate((ids,Z)=>{const c=document.createElement('canvas');c.width=1400;c.height=1000;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#4a4450';g.fillRect(0,0,c.width,c.height);
 let x=6,y=6,rh=0;
 for(const i of ids){const D=BS[i],A=D.A,o1=artImg(D,0,1,0),o2=artImg(D,1,1,0),o3=artImg(D,0,3,1);const fr=artFrame(D,0,o1,false,A.ec,0);
  const w=o1.w*Z*2+A.cw*3*2+30;if(x+w>c.width){x=6;y+=rh+14;rh=0}
  g.drawImage(fr,x,y,o1.w*Z,o1.h*Z);const f2=artFrame(D,1,o2,false,A.ec2,0);g.drawImage(f2,x+o1.w*Z+6,y,o2.w*Z,o2.h*Z);
  const f3=artFrame(D,0,o3,false,A.ec,0);g.drawImage(f3,(A.fc[0]-A.cw/2)*3,(A.fc[1]-A.ch/2)*3,A.cw*3,A.ch*3,x+o1.w*Z*2+14,y,A.cw*6,A.ch*6);
  g.fillStyle='#fff';g.font='12px sans-serif';g.fillText(i+' '+D.n+' · '+A.sn,x,y+Math.max(o1.h*Z,A.ch*6)+12);rh=Math.max(rh,Math.max(o1.h*Z,A.ch*6)+14);x+=w}
 document.body.innerHTML='';document.body.style.margin='0';document.body.appendChild(c)},ids,Z);
await new Promise(r=>setTimeout(r,100));await p.screenshot({path:out});console.log('errors:',errs.join(' | ')||'none');await b.close()})();
