(async()=>{const Z=3,c=document.createElement('canvas');c.width=1000;c.height=980;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#2a2630';g.fillRect(0,0,c.width,c.height);
let x=8,y=8,rowH=0;
for(let i=0;i<23;i++){const D=BS[i];if(!D)continue;const o=bossImg(D,0),o2=bossImg(D,1);
 // alt: sprite() auf temp canvas
 const tc=document.createElement('canvas');tc.width=o.w+4;tc.height=o.h+4;const tg=tc.getContext('2d');const old=cx;cx=tg;sprite(D.map,D.pal,2,2,D.sc,false,null,null,0,'#0a0a0e');cx=old;
 const nc=document.createElement('canvas');nc.width=o.w+4;nc.height=o.h+4;const ng=nc.getContext('2d');cx=ng;bossDraw(D,0,2,2,null,null,false,0,'#0a0a0e');cx=old;
 const pc=document.createElement('canvas');pc.width=o.w+4;pc.height=o.h+4;cx=pc.getContext('2d');bossDraw(D,1,2,2,null,null,false,0,'#2a0408');cx=old;
 const w=(o.w+4)*Z*3+20;if(x+w>c.width){x=8;y+=rowH+8;rowH=0}
 g.drawImage(tc,x,y,tc.width*Z,tc.height*Z);g.drawImage(nc,x+tc.width*Z+4,y,nc.width*Z,nc.height*Z);g.drawImage(pc,x+2*tc.width*Z+8,y,pc.width*Z,pc.height*Z);
 rowH=Math.max(rowH,(o.h+4)*Z);x+=w}
document.body.innerHTML='';document.body.style.margin='0';document.body.style.display='block';document.body.appendChild(c);await new Promise(r=>setTimeout(r,100));await snap('gallery');return 1})()
