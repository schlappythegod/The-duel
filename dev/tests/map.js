const pp=require('puppeteer-core'),fs=require('fs');
(async()=>{const [,,file,out,mode,ax,ay,aw,ah]=process.argv;
const b=await pp.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--disable-gpu']});
const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERROR '+e.message));p.on('console',m=>errs.push(m.type()+': '+m.text()));
await p.goto('file://'+file);await new Promise(r=>setTimeout(r,300));
const res=await p.evaluate((mode,ax,ay,aw,ah)=>{const t0=performance.now();genWorld();const gt=performance.now()-t0;
 let c=document.createElement('canvas'),g=c.getContext('2d');
 if(mode=='map'){c.width=800;c.height=800;g.imageSmoothingEnabled=false;g.drawImage(MCV,0,0,800,800);
  g.font='10px monospace';
  WS.forEach(s=>{g.fillStyle='#ffd24a';g.fillRect(s.x/2-4,s.y/2-4,8,8);g.fillStyle='#fff';g.fillText(s.id,s.x/2+5,s.y/2)});
  WBA.forEach(a=>{g.fillStyle='#f00';g.fillRect(a.gx/2-3,a.gy/2-3,6,6)});
  WFB.forEach(f=>{g.fillStyle='#f80';g.beginPath();g.arc(f.x/2,f.y/2,4,0,7);g.fill()});
  WNP.forEach(n=>{g.fillStyle='#0f0';g.fillRect(n.x/2-3,n.y/2-3,6,6);g.fillStyle='#afa';g.fillText(n.id,n.x/2+4,n.y/2+10)});
  WI.forEach(i=>{g.fillStyle='#0ff';g.fillRect(i.x/2-2,i.y/2-2,4,4)});
  WEN.forEach(e=>{g.fillStyle='#f0f';g.fillRect(e.x/2-1,e.y/2-1,2,2)});
  // unreachable overlay
  g.fillStyle='rgba(255,0,0,.25)';for(let i=0;i<WN*WN;i++){if(!RCH[i]&&SOL[i]==0&&TM[i]!=5&&TM[i]!=7)g.fillRect((i%WN)*4,((i/WN)|0)*4,4,4)}
 } else {const Z=3;c.width=+aw*Z;c.height=+ah*Z;g.imageSmoothingEnabled=false;g.scale(Z,Z);g.drawImage(GCV,+ax,+ay,+aw,+ah,0,0,+aw,+ah);
  // draw trees
  for(let ty=(ay>>3)-2;ty<(+ay+ +ah)/8+3;ty++)for(let tx=(ax>>3)-1;tx<(+ax+ +aw)/8+1;tx++){if(tx<0||ty<0||tx>=WN||ty>=WN)continue;const i=ty*WN+tx;if(OB[i]==1){const gg=RG[RGN[i]];g.drawImage(TRS[gg.tr][hsh(tx,ty,51)<.5?0:1],tx*8-4-ax,ty*8-14-ay)}if(OB[i]==4)g.drawImage(PIL,tx*8-ax,ty*8-12-ay)}
 }
 const chk={ws:WS.map(s=>[s.id,s.x>>3,s.y>>3,RCH[(s.y>>3)*WN+(s.x>>3)]]),gates:WBA.map(a=>[a.ix,a.gx>>3,a.gy>>3,RCH[(a.gy>>3)*WN+(a.gx>>3)]]),fb:WFB.filter(f=>!RCH[(f.y>>3)*WN+(f.x>>3)]).length,npc:WNP.map(n=>[n.id,RCH[(n.y>>3)*WN+(n.x>>3)]]),items:WI.length,enemies:WEN.length,gt:Math.round(gt),reach:RCH.reduce((a,b)=>a+b,0)};
 return {url:c.toDataURL(),chk}},mode,ax,ay,aw,ah);
fs.writeFileSync(out,Buffer.from(res.url.split(',')[1],'base64'));console.log(JSON.stringify(res.chk));console.log(errs.join('\n'));await b.close()})();
