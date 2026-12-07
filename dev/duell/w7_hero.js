/* ---------- Held: neue Pixel-Figuren (7 Klassen × 3 Ansichten × 4 Lauf-Frames + Rolle) ---------- */
var HERO={};
function shH(h,f){var n=parseInt(h.slice(1),16),r=Math.min(255,(n>>16)*f|0),g=Math.min(255,(n>>8&255)*f|0),b=Math.min(255,(n&255)*f|0);return '#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)}
function hcv(f){var c=document.createElement('canvas');c.width=18;c.height=26;var g=c.getContext('2d');f(function(x,y,w,h,col){if(!col||w<=0||h<=0)return;g.fillStyle=col;g.fillRect(x,y,w,h)});
 var d=g.getImageData(0,0,18,26),D=d.data,o=new Uint8Array(468),i,x,y;for(i=0;i<468;i++)o[i]=D[i*4+3]>0?1:0;
 for(y=0;y<26;y++)for(x=0;x<18;x++){i=y*18+x;if(o[i])continue;if((x>0&&o[i-1])||(x<17&&o[i+1])||(y>0&&o[i-18])||(y<25&&o[i+18])){D[i*4]=12;D[i*4+1]=10;D[i*4+2]=16;D[i*4+3]=255}}
 g.putImageData(d,0,0);var w=document.createElement('canvas');w.width=18;w.height=26;var wg=w.getContext('2d');wg.drawImage(c,0,0);wg.globalCompositeOperation='source-in';wg.fillStyle='#fff';wg.fillRect(0,0,18,26);c.wh=w;return c}
function hpal(k){var C2=CL[k]||CL.p;return{A:C2.tc,B:C2.tl,a:shH(C2.tc,.62),C:C2.cp,c:shH(C2.cp,.62),Cl:shH(C2.cp,1.45),K:'#f2cba2',k:'#c8966a',S:'#3a2a1a',s:'#6a4a2e',P:k=='j'?'#4a3a24':'#2a2430',G:k=='m'?'#e0b040':k=='s'?'#6a6a72':'#d8b048'}}
function eyes(r,x1,x2,y,c){r(x1,y,1,1,c||'#1a1418');r(x2,y,1,1,c||'#1a1418')}
/* Kopf je Klasse und Ansicht */
function hHead(r,p,k,v,by,fr){var Y=function(n){return n+by};
 if(v!='b'){var fx=v=='s'?9:6;r(fx,Y(6),v=='s'?4:6,6,p.K);if(v=='f'){r(6,Y(6),1,6,p.k);r(7,Y(11),4,1,p.k)}else r(9,Y(6),1,6,p.k)}
 if(k=='p'){var g1='#c9a23a',g2='#f2d57a',g3='#7a5a14';
  if(v=='f'){r(5,Y(3),8,9,g1);r(5,Y(3),8,1,g2);r(5,Y(3),1,9,g2);r(12,Y(4),1,8,g3);r(6,Y(8),6,1,'#1a1208');r(8,Y(8),2,3,'#1a1208');r(8,Y(0),2,3,'#c0392b');r(10,Y(1),1,2,'#8a1a1a');r(8,Y(0),1,1,'#ff7a6a')}
  else if(v=='b'){r(5,Y(3),8,9,g1);r(5,Y(3),8,1,g2);r(8,Y(3),2,8,g2);r(12,Y(4),1,8,g3);r(8,Y(0),2,3,'#c0392b');r(7,Y(1),1,3,'#8a1a1a')}
  else{r(6,Y(3),7,9,g1);r(6,Y(3),7,1,g2);r(6,Y(3),1,9,g2);r(10,Y(8),3,1,'#1a1208');r(11,Y(7),1,3,'#1a1208');r(6,Y(0),3,3,'#c0392b');r(4,Y(1),2,2,'#8a1a1a');r(3,Y(2),1,1,'#8a1a1a')}}
 else if(k=='m'){var h1='#4a2a80',h2='#6a4ab0',h3='#2a1450';
  if(v=='f'){r(4,Y(7),10,1,h3);r(6,Y(5),6,2,h1);r(7,Y(3),4,2,h1);r(8,Y(1),3,2,h1);r(10,Y(0),2,1,h1);r(6,Y(5),1,2,h2);r(6,Y(6),6,1,p.G);r(8,Y(3),1,1,'#ffe14a');eyes(r,7,10,Y(9));r(7,Y(10),4,2,'#d8d8e0');r(8,Y(12),2,1,'#d8d8e0')}
  else if(v=='b'){r(4,Y(7),10,1,h3);r(6,Y(5),6,2,h1);r(7,Y(3),4,2,h1);r(8,Y(1),3,2,h1);r(6,Y(0),2,1,h1);r(6,Y(6),6,1,p.G);r(6,Y(8),6,3,'#b8b8c0')}
  else{r(5,Y(7),9,1,h3);r(6,Y(5),6,2,h1);r(6,Y(3),4,2,h1);r(5,Y(1),3,2,h1);r(3,Y(0),3,1,h1);r(6,Y(6),6,1,p.G);r(7,Y(8),2,3,'#b8b8c0');eyes(r,11,11,Y(9));r(10,Y(10),3,2,'#d8d8e0')}}
 else if(k=='s'){var o1='#1c2028',o2='#3a4256',sc=(fr%2)?1:0;
  if(v=='f'){r(5,Y(4),8,8,o1);r(8,Y(3),2,1,o1);r(5,Y(4),1,8,o2);r(6,Y(4),6,1,o2);r(7,Y(7),4,4,'#0a0a0e');eyes(r,7,10,Y(8),'#ffe8a0');r(6,Y(11),6,2,'#a02020');r(6,Y(11),2,1,'#d04040')}
  else if(v=='b'){r(5,Y(3),8,9,o1);r(8,Y(2),2,1,o1);r(6,Y(3),6,1,o2);r(6,Y(11),6,1,'#a02020');r(9,Y(12),2,4+sc,'#a02020')}
  else{r(6,Y(3),7,9,o1);r(7,Y(2),2,1,o1);r(6,Y(3),6,1,o2);r(10,Y(7),3,4,'#0a0a0e');eyes(r,11,11,Y(8),'#ffe8a0');r(7,Y(11),5,1,'#a02020');r(3,Y(11)+sc,4,1,'#a02020');r(2,Y(12)+sc,2,1,'#801818')}}
 else if(k=='b'){var i1='#5a5a62',i2='#8a8a94',bn='#e8dcc0',bd='#b8a888';
  if(v=='f'){r(6,Y(4),6,4,i1);r(6,Y(4),6,1,i2);r(4,Y(3),2,3,bn);r(3,Y(1),1,3,bn);r(12,Y(3),2,3,bn);r(14,Y(1),1,3,bn);r(4,Y(5),2,1,bd);r(12,Y(5),2,1,bd);eyes(r,7,10,Y(8));r(7,Y(7),2,1,'#3a1a10');r(9,Y(7),2,1,'#3a1a10');r(6,Y(10),6,3,'#8a3a1a');r(7,Y(12),4,1,'#6a2a10')}
  else if(v=='b'){r(6,Y(4),6,4,i1);r(6,Y(4),6,1,i2);r(4,Y(3),2,3,bn);r(3,Y(1),1,3,bn);r(12,Y(3),2,3,bn);r(14,Y(1),1,3,bn);r(6,Y(8),6,4,'#6a2a10')}
  else{r(7,Y(4),6,4,i1);r(7,Y(4),6,1,i2);r(12,Y(2),2,3,bn);r(13,Y(0),1,2,bn);r(6,Y(3),2,3,bd);r(5,Y(1),1,2,bd);r(7,Y(8),3,4,'#6a2a10');eyes(r,11,11,Y(8));r(10,Y(10),3,3,'#8a3a1a')}}
 else if(k=='j'){var j1='#3a6a3a',j2='#6aa86a',j3='#24442a';
  if(v=='f'){r(5,Y(4),8,4,j1);r(5,Y(4),8,1,j2);r(5,Y(5),1,6,j1);r(12,Y(5),1,6,j3);r(8,Y(3),2,1,j1);eyes(r,7,10,Y(8));r(12,Y(1),2,4,'#d04040');r(13,Y(0),1,2,'#ff6a5a')}
  else if(v=='b'){r(5,Y(3),8,9,j1);r(5,Y(3),8,1,j2);r(8,Y(11),2,2,j3);r(4,Y(1),2,4,'#d04040')}
  else{r(6,Y(4),6,4,j1);r(6,Y(4),6,1,j2);r(6,Y(5),3,7,j1);r(4,Y(3),3,2,j3);r(4,Y(1),2,3,'#d04040');eyes(r,11,11,Y(8))}}
 else if(k=='c'){var w1='#f0ead0',w2='#ffffff',w3='#b8ae88';
  if(v=='f'){r(7,Y(1),4,6,w1);r(6,Y(3),6,4,w1);r(6,Y(3),1,4,w2);r(11,Y(3),1,4,w3);r(8,Y(2),2,4,p.G);r(7,Y(3),4,1,p.G);r(6,Y(7),6,1,p.G);eyes(r,7,10,Y(9))}
  else if(v=='b'){r(7,Y(1),4,6,w1);r(6,Y(3),6,4,w1);r(11,Y(3),1,4,w3);r(6,Y(7),6,1,p.G);r(6,Y(8),6,3,'#7a5a3a')}
  else{r(8,Y(1),4,6,w1);r(7,Y(3),5,4,w1);r(7,Y(3),1,4,w2);r(9,Y(2),2,4,p.G);r(7,Y(7),5,1,p.G);r(7,Y(8),2,3,'#7a5a3a');eyes(r,11,11,Y(9))}}
 else{var d1='#9a3a2a',d2='#d86a3a',d3='#5a1a12',dh='#2a1a14';
  if(v=='f'){r(5,Y(4),8,8,d1);r(5,Y(4),8,1,d2);r(5,Y(4),1,8,d2);r(12,Y(5),1,7,d3);r(6,Y(8),6,1,'#ffb030');r(4,Y(2),1,4,dh);r(13,Y(2),1,4,dh);r(3,Y(1),1,2,dh);r(14,Y(1),1,2,dh);r(8,Y(2),2,2,d2)}
  else if(v=='b'){r(5,Y(4),8,8,d1);r(5,Y(4),8,1,d2);r(8,Y(3),2,8,d3);r(4,Y(2),1,4,dh);r(13,Y(2),1,4,dh);r(3,Y(1),1,2,dh);r(14,Y(1),1,2,dh)}
  else{r(6,Y(4),7,8,d1);r(6,Y(4),7,1,d2);r(6,Y(4),1,8,d2);r(10,Y(8),3,1,'#ffb030');r(5,Y(2),2,3,dh);r(4,Y(1),1,2,dh);r(8,Y(2),3,2,d2)}}}
/* Körper je Ansicht */
function hBody(r,p,k,v,fr){var robe=k=='m'||k=='c',lp=[1,0,-1,0][fr],by=fr%2?-1:0,Y=function(n){return n+by},arm=k=='b'?p.K:p.a,armL=k=='b'?p.k:p.B;
 if(v=='f'){r(4,Y(13),10,9-by,p.c);r(4,Y(13),1,9,p.C);
  if(!robe){var ll=lp>0?1:0,rl=lp<0?1:0;r(6,18,2,4+ll,p.P);r(10,18,2,4+rl,p.P);r(6,21+ll,3,2,p.S);r(10,21+rl,3,2,p.S);r(6,21+ll,3,1,p.s);r(10,21+rl,3,1,p.s)}
  else{r(5,Y(17),8,6-by,p.A);r(4,20,10,3,p.A);r(5,Y(17),1,6,p.B);r(12,Y(17),1,6,p.a);r(4,22,10,1,p.a);r(lp>0?5:6,23,3,1,p.S);r(lp<0?10:9,23,3,1,p.S)}
  r(5,Y(12),8,6,p.A);r(5,Y(12),2,6,p.B);r(11,Y(12),2,6,p.a);r(5,Y(16),8,1,p.G);r(8,Y(16),2,1,'#fff3b0');r(7,Y(12),4,1,shH(p.A,1.2));
  var al=lp>0?1:0,ar=lp<0?1:0;r(3,Y(12)+al,2,5,arm);r(13,Y(12)+ar,2,5,arm);r(3,Y(12),2,2,armL);r(13,Y(12),2,2,armL);r(3,Y(17)+al,2,1,p.K);r(13,Y(17)+ar,2,1,p.K);
  if(k=='p'){r(1,Y(13),4,6,'#d4a73a');r(2,Y(14),2,4,'#8a1a1a');r(2,Y(15),2,1,'#e8d070');r(2,Y(19),2,1,'#d4a73a')}
  if(k=='b'){r(4,Y(11),10,2,'#6a5a4a');r(5,Y(11),2,1,'#8a7a6a');r(10,Y(11),2,1,'#8a7a6a')}}
 else if(v=='b'){
  if(!robe){var ll2=lp>0?1:0,rl2=lp<0?1:0;r(6,18,2,4+ll2,p.P);r(10,18,2,4+rl2,p.P);r(6,21+ll2,3,2,p.S);r(10,21+rl2,3,2,p.S)}
  else{r(4,Y(17),10,6-by,p.a);r(lp>0?5:6,23,3,1,p.S);r(lp<0?10:9,23,3,1,p.S)}
  r(5,Y(12),8,6,p.a);r(3,Y(12)+(lp<0?1:0),2,5,arm);r(13,Y(12)+(lp>0?1:0),2,5,arm);r(3,Y(12),2,2,armL);r(13,Y(12),2,2,armL);
  var hem=fr%2;r(5,Y(12),8,10-by,p.C);r(5,Y(12),2,10,p.Cl);r(11,Y(12),2,10,p.c);r(5+hem,Y(21),2,1,p.c);r(9+hem,Y(21),2,1,p.c);
  if(k=='p'){r(6,Y(13),6,6,'#d4a73a');r(7,Y(14),4,4,'#8a1a1a');r(8,Y(14),2,4,'#e8d070');r(7,Y(15),4,1,'#e8d070')}
  if(k=='j'){r(10,Y(10),3,8,'#6a4a2a');r(10,Y(10),1,8,'#8a6a3a');r(10,Y(9),1,1,'#fff');r(12,Y(9),1,1,'#d04040')}
  if(k=='b'){r(4,Y(11),10,2,'#6a5a4a')}}
 else{var fl=[0,1,0,-1][fr];r(3+fl,Y(13),4,8,p.c);r(2+fl*2,Y(19),3,2,p.c);r(4+fl,Y(13),1,7,p.C);
  if(k=='p'){r(4,Y(13),3,6,'#d4a73a');r(5,Y(14),1,4,'#8a1a1a')}
  if(k=='j'){r(5,Y(10),2,8,'#6a4a2a');r(5,Y(9),1,1,'#fff')}
  r(9,Y(12),2,5,shH(arm,.8));
  if(!robe){var fx=[11,9,7,9][fr],bx=[7,9,11,9][fr];r(bx,18,2,4,shH(p.P,.7));r(bx,21,3,2,shH(p.S,.8));r(fx,18,2,4,p.P);r(fx,21,3,2,p.S);r(fx,21,3,1,p.s)}
  else{r(6,Y(16),7,7-by,p.A);r(6,Y(16),1,7,p.B);r(12,Y(17),1,6,p.a);r(fr==0?11:fr==2?6:9,23,3,1,p.S)}
  r(7,Y(12),5,6,p.A);r(7,Y(12),1,6,p.B);r(11,Y(12),1,6,p.a);r(7,Y(16),5,1,p.G);
  var ax=[-1,0,1,0][fr];r(8+ax,Y(12),2,5,arm);r(8+ax,Y(12),2,1,armL);r(8+ax,Y(17),2,1,p.K);
  if(k=='b'){r(6,Y(11),6,2,'#6a5a4a')}}
 return by}
function mkHero(k){var p=hpal(k),o={f:[],b:[],s:[],r:[]};['f','b','s'].forEach(function(v){for(var fr=0;fr<4;fr++)o[v].push(hShade(hcv(function(r){var by=hBody(r,p,k,v,fr);hHead(r,p,k,v,by,fr)})))});o.p=p;
 for(var q=0;q<4;q++)o.r.push(hShade(hcv(function(r){var a=q*1.5708;for(var yy=-5;yy<=5;yy++)for(var xx=-5;xx<=5;xx++){var d=xx*xx+yy*yy;if(d<=26)r(9+xx,17+yy,1,1,d<12?p.A:p.C)}r(9+Math.round(Math.cos(a)*3)-1,17+Math.round(Math.sin(a)*3)-1,3,3,k=='p'?'#c9a23a':k=='m'?'#4a2a80':p.K);r(9+Math.round(Math.cos(a+3.14)*3),17+Math.round(Math.sin(a+3.14)*3),2,2,p.S);r(8,13,3,1,p.Cl)})));return o}
/* neue Spielerdarstellung */
function drawP2(){var x=Math.round(P.x),y=Math.round(P.y),w=P.w,fa=Math.atan2(P.fy,P.fx),a=fa+1.1,ex=0,Hh=HERO[C.k]||(HERO[C.k]=mkHero(C.k));
 if(P.inv>0&&P.roll<=0&&P.inv<.95&&Math.floor(T*20)%2)return;
 R(x-5,y+4,11,2,'rgba(0,0,0,.32)');R(x-3,y+3,7,4,'rgba(0,0,0,.18)');
 if(C.k=='c'){var hg=.25+.15*Math.sin(T*3);R(x-4,y-19,9,1,'rgba(255,230,140,'+hg+')');R(x-5,y-18,1,1,'rgba(255,230,140,'+hg+')');R(x+5,y-18,1,1,'rgba(255,230,140,'+hg+')')}
 if(P.roll>0){var rf=Math.floor(T*16)%4;cx.drawImage(Hh.r[rf],x-9,y-17);if(Math.random()<.4)pt.push({x:x+(Math.random()-.5)*6,y:y+4,vx:(Math.random()-.5)*10,vy:-4,l:.35,c:'rgba(200,190,170,.6)',s:1});return}
 var mvg=Math.hypot(P.vx,P.vy)>6,v=Math.abs(P.fx)>Math.abs(P.fy)*1.1?'s':(P.fy<0?'b':'f'),fr=mvg?Math.floor(P.walk*.8)%4:0,flip=v=='s'&&P.fx<0,img=Hh[v][fr],bob=(!mvg&&Math.sin(T*2.4)>.55)?1:0;
 if(P.sw>=0){var s=P.sw,sq=P.stp||STP[0];if(w.t=='sp'||w.t=='dg'){a=fa;ex=Math.sin(s*3.14)*(9+sq.r)}else if(w.mel){var ah=Math.min(w.arc*sq.a,2.2);a=fa-ah*sq.d+2*ah*sq.d*s}else a=fa}
 var back=v=='b'||(v=='s'&&P.sw<0&&!P.dr);if(back&&!P.dr)drawW(x,y,a,w,ex);
 if(P.inv>=.95&&P.roll<=0)img=img.wh;
 if(flip){cx.save();cx.translate(x,0);cx.scale(-1,1);cx.drawImage(img,-9,y-17+bob);cx.restore()}else cx.drawImage(img,x-9,y-17+bob);
 if(P.dr>0){R(x+2,y-14,3,2,'#ffd24a');R(x+1,y-12,5,5,'#ffb020');R(x+2,y-12,1,3,'#fff0b0');if(Math.floor(T*14)%2)R(x-4,y-11-Math.floor(T*10)%4,1,1,'#ffd24a');return}
 if(mvg&&(fr==0||fr==2)&&P._fs!==fr){P._fs=fr;for(var di=0;di<2;di++)pt.push({x:x+(fr?3:-3)+(Math.random()-.5)*3,y:y+5,vx:(Math.random()-.5)*12,vy:-5-Math.random()*6,l:.35,c:'rgba(200,185,160,.55)',s:1})}if(!mvg)P._fs=-1;
 if(P.sw>=0&&w.mel){var sx0=x+(v=='s'?(flip?-1:1):(Math.cos(a)>0?4:-4)),sy0=y-6+bob,hx0=x+Math.cos(a)*3,hy0=y-2+Math.sin(a)*3;line2(sx0-.5,sy0-.5,hx0-.5,hy0-.5,'#0c0a10');line2(sx0,sy0,hx0,hy0,C.k=='b'?'#f2cba2':Hh.p.a,C.k=='b'?null:Hh.p.B);R(hx0-1,hy0-1,2,2,'#f2cba2')}
 if(!back)drawW(x,y,a,w,ex);
 if(P.gd>0){var gx=x+Math.cos(fa)*8,gy=y-3+Math.sin(fa)*8,pc=P.gd<.22;if(pc){R(gx-5,gy-6,11,13,'rgba(255,255,255,.35)')}R(gx-3,gy-4,7,8,'#0c0a10');R(gx-2,gy-3,5,6,pc?'#ffffff':'#8a9aaa');R(gx-1,gy-2,3,4,pc?'#fff8c0':'#c8d4e0');R(gx-2,gy+3,5,1,'#0c0a10');R(gx-1,gy+4,3,1,pc?'#fff':'#6a7a8a')}
 if(P.hv){var hr=6+P.ch*7,q=T*6;for(var i=0;i<6;i++){var qa=q+i*1.047;R(x+Math.cos(qa)*hr-1,y-4+Math.sin(qa)*hr*.7-1,2,2,P.ch>=.98?'#fff':w.col)}}
 if(P.bf>0){R(x+(Math.random()-.5)*12,y-8+(Math.random()-.5)*12,2,2,'#ff3b2f');if(Math.random()<.3)R(x+(Math.random()-.5)*10,y-14,1,3,'#ff7a6a')}}
/* bessere Waffen */
function drawW(x,y,a,w,ex){var t=w.t,L=({sw:12,gs:17,sp:18,dg:7,hm:13,ax:13,sc:16,bw:0,st:15})[t]+ex,c=w.col,co=Math.cos(a),si=Math.sin(a),hx=x+co*3,hy=y-2+si*3,i,px,py,big=t=='gs'||t=='hm'?3:2,nx=-si,ny=co,lit=shH(c.length==7?c:'#cccccc',1.35);
 if(t=='bw'){for(i=-5;i<=5;i++){var q=a+i*.2;R(x+Math.cos(q)*8-1,y-2+Math.sin(q)*8-1,3,3,'#0c0a10')}for(i=-5;i<=5;i++){var q2=a+i*.2;R(x+Math.cos(q2)*8-1,y-2+Math.sin(q2)*8-1,2,2,i==0?'#c8a060':'#8a6a3a')}
  var ta=a-1,tb=a+1;for(i=0;i<=8;i++){var u=i/8,sx2=x+Math.cos(ta)*8*(1-u)+Math.cos(tb)*8*u,sy2=y-2+Math.sin(ta)*8*(1-u)+Math.sin(tb)*8*u;R(sx2-co*(P.sw>=0&&P.sw<.5?3*(1-Math.abs(u-.5)*2):0),sy2-si*(P.sw>=0&&P.sw<.5?3*(1-Math.abs(u-.5)*2):0),1,1,'#e8e8e8')}return}
 var blade=t=='sw'||t=='gs'||t=='dg',grip=blade?3:2;
 for(i=0;i<L;i++){px=hx+co*i;py=hy+si*i;R(px-1-(big>2?.5:0)-.5,py-1-.5,big+1,big+1,'#0c0a10')}
 for(i=0;i<L;i++){px=hx+co*i;py=hy+si*i;var col=i<grip?'#5a3a1a':(blade?c:(i<L-4?'#7a5a32':c));R(px-1,py-1,big,big,col);if(blade&&i>=grip&&i<L-1)R(px+nx-.5,py+ny-.5,1,1,lit)}
 if(blade){var gx=hx+co*grip,gy=hy+si*grip;for(i=-2;i<=2;i++)R(gx+nx*i-1,gy+ny*i-1,2,2,i==0?'#ffe8a0':'#c9a23a');R(hx-co-1,hy-si-1,2,2,'#c9a23a')}
 var ex2=hx+co*L,ey2=hy+si*L;
 if(t=='hm'){R(ex2-4,ey2-4,9,8,'#0c0a10');R(ex2-3,ey2-3,7,6,'#8a8a90');R(ex2-3,ey2-3,7,2,'#c8c8d0');R(ex2+2,ey2-3,1,6,'#5a5a60')}
 else if(t=='ax'){R(ex2-4,ey2-3,8,7,'#0c0a10');R(ex2-3,ey2-2,6,5,c);R(ex2-3,ey2-2,6,1,'#fff');R(ex2-3,ey2+2,6,1,shH(c.length==7?c:'#888888',.6))}
 else if(t=='st'){var pg=.5+.5*Math.sin(T*5);R(ex2-4,ey2-4,9,9,ra(c,.18+.12*pg));R(ex2-3,ey2-3,7,7,'#0c0a10');R(ex2-2,ey2-2,5,5,c);R(ex2-1,ey2-2,2,2,'#fff')}
 else if(t=='sp'){R(ex2-2,ey2-2,5,5,'#0c0a10');R(ex2-1,ey2-1,3,3,'#e8eef5');R(ex2+co*2-1,ey2+si*2-1,2,2,'#fff')}
 else if(t=='sc'){for(i=0;i<7;i++){var qa=a+1.6-i*.3;R(ex2+Math.cos(qa)*4-1,ey2+Math.sin(qa)*4-1,3,3,'#0c0a10')}for(i=0;i<7;i++){var qb=a+1.6-i*.3;R(ex2+Math.cos(qb)*4-.5,ey2+Math.sin(qb)*4-.5,2,2,i<2?'#fff':c)}}
 else if(blade)R(ex2-1,ey2-1,2,2,'#fff');
 if(RN.wl&&P.ws&&w===P.w&&RN.wl[P.ci]>=5)R(ex2+(Math.random()-.5)*8,ey2+(Math.random()-.5)*8,1,1,'#ffd24a');if(w.el)R(ex2+(Math.random()-.5)*6,ey2+(Math.random()-.5)*6,2,2,EC[w.el])}
