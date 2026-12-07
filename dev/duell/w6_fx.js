/* ---------- Kampf-Effekte ---------- */
function arcD(x,y,a,w,r0,r1,c,al,f,d){if(al<=0||f<=0)return;var a0=a-w,a1=a+w,sp=2*w*Math.min(1,f);if(d<0)a0=a1-sp;else a1=a0+sp;
 var st=Math.max(.035,1.6/r1),tm=Math.min(6,Math.max(2,(r1-r0)*.3)),A0=Math.min(1,al);
 for(var q=a0;q<=a1;q+=st){var u=(q-(a-w))/(2*w),ld=d<0?(q-a0)/(sp||1):(a1-q)/(sp||1),th=Math.max(1,tm*(1-Math.pow(2*u-1,2))),co=Math.cos(q),si=Math.sin(q);
  cx.globalAlpha=A0*(1-.75*ld);for(var rr=r1-th;rr<=r1;rr+=1.5)R(x+co*rr-1,y+si*rr-1,2,2,rr>r1-1.6?'#fff':c)}cx.globalAlpha=1}
function crack(x,y,n,len,g){var s=[];for(var k=0;k<n;k++){var a=k/n*6.283+Math.random()*.6,sg=[];for(var j=0;j<3;j++)sg.push([a+(Math.random()-.5)*.9,len*(.28+Math.random()*.22)]);s.push(sg)}ck.push({x:x,y:y,s:s,l:1.7,l0:1.7,g:g})}
function line2(x0,y0,x1,y1,c,c2){var n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));for(var t=0;t<=n;t++){var px=x0+(x1-x0)*t/n,py=y0+(y1-y0)*t/n;R(px,py,2,2,c);if(c2)R(px,py,1,1,c2)}}
function ghB(){var D=B.D,mw=D.map[0].length,mh=D.map.length;gh.push({k:'b',D:D,pal:B.p2?(D.pal2||D.pal):D.pal,ox:Math.round(B.x-mw*D.sc/2),oy:Math.round(B.y-mh*D.sc/2-(B.z||0)),c:B.p2?'#ff5a2a':D.ec,l:.24,l0:.24})}
function ghostD(g){var al=Math.max(0,g.l/g.l0);if(g.k=='p'){cx.globalAlpha=.5*al;R(g.x-4,g.y-3,8,10,g.c);R(g.x-3,g.y-10,6,7,g.c);cx.globalAlpha=1}else{cx.globalAlpha=.38*al;cx.drawImage(bossSil(bossImg(g.D,0),g.c),g.ox,g.oy);cx.globalAlpha=1}}
function fxUp(dt){var i,v,live=state=='play'&&!pz&&!adm&&!MAPO&&hs<=0;
 for(i=sl.length-1;i>=0;i--){sl[i].l-=dt;if(sl[i].l<=0)sl.splice(i,1)}
 for(i=wv.length-1;i>=0;i--){v=wv[i];if(!live)continue;v.r+=v.v*dt;if(!v.h&&!OW&&P&&Math.abs(Math.hypot(P.x-v.x,P.y-v.y)-v.r)<5){v.h=1;hurt(v.dm)}if(v.r>v.m)wv.splice(i,1)}
 for(i=ck.length-1;i>=0;i--){ck[i].l-=dt;if(ck[i].l<=0)ck.splice(i,1)}
 for(i=gh.length-1;i>=0;i--){gh[i].l-=dt;if(gh[i].l<=0)gh.splice(i,1)}
 for(i=pl.length-1;i>=0;i--){pl[i].l-=dt;if(pl[i].l<=0)pl.splice(i,1)}}
function fxUnder(){var i,k,j,c,v;
 for(i=0;i<ck.length;i++){c=ck[i];var al=Math.min(1,c.l/.6),gl=c.g?c.l/c.l0:0;for(k=0;k<c.s.length;k++){var sg=c.s[k],x=c.x,y=c.y;for(j=0;j<sg.length;j++){var nx=x+Math.cos(sg[j][0])*sg[j][1],ny=y+Math.sin(sg[j][0])*sg[j][1];line2(x,y,nx,ny,'rgba(18,10,6,'+(.55*al).toFixed(2)+')',gl>.05?'rgba(255,150,60,'+(.8*gl).toFixed(2)+')':null);x=nx;y=ny}}}
 for(i=0;i<wv.length;i++){v=wv[i];var n=Math.max(18,v.r*.9|0);for(k=0;k<n;k++){var q=k/n*6.283;R(v.x+Math.cos(q)*v.r-1,v.y+Math.sin(q)*v.r-1,3,3,'rgba('+v.c+',.9)');if(k%2==0)R(v.x+Math.cos(q)*(v.r-5),v.y+Math.sin(q)*(v.r-5),2,2,'rgba('+v.c+',.35)')}}
 for(i=0;i<gh.length;i++)ghostD(gh[i])}
function fxOver(){var i,s,p;
 for(i=0;i<pl.length;i++){p=pl[i];var f=p.l/p.l0,h=p.h*(.7+.3*f),w=Math.max(2,p.w*f);cx.globalAlpha=Math.min(1,f*1.6);R(p.x-w/2,p.y-h,w,h,'rgb('+p.c+')');R(p.x-w/4,p.y-h,Math.max(1,w/2),h,'#fff');cx.globalAlpha=1}
 for(i=0;i<sl.length;i++){s=sl[i];var pr=1-s.l/s.l0,al=pr<.45?1:1-(pr-.45)/.55;
  if(s.k=='t'){cx.globalAlpha=Math.max(0,al);var L2=s.r*Math.min(1,pr*3.2);for(var j=0;j<L2;j+=1.5){var wd=Math.max(1,3.5*(1-j/s.r));R(s.x+Math.cos(s.a)*j-wd/2,s.y+Math.sin(s.a)*j-wd/2,wd,wd,j>L2-3?'#fff':s.c)}cx.globalAlpha=1}
  else arcD(s.x,s.y,s.a,s.w,s.r0,s.r1,s.c,al,pr*2.6,s.d||1)}}
function critFX(x,y){hs=.2;shake=9;burst(x,y,26,'#ffd24a',120);rings.push({x:x,y:y,l:.3,big:1});sl.push({x:x,y:y,a:Math.atan2(P.fy,P.fx),w:1.4,r0:6,r1:30,c:'#ffd24a',l:.32,l0:.32,d:1});snd(1100,.3,'square',.08,300);if(!OW){ov.className='';ov.innerHTML='<b style=color:#ffd24a>KRITISCHER TREFFER</b>';B.ban=1.1}}
function postureBreak(){B.po=0;B.stun=2.4;B.rp=2.4;if(B.st!='trans'){B.st='rec';B.t=.6}B.z=0;rings.push({x:B.x,y:B.y,l:.35,big:1});shake=7;hs=.12;snd(180,.5,'square',.08,60);burst(B.x,B.y,24,'#ffd24a',100);ov.className='';ov.innerHTML='<b style=color:#ffd24a>HALTUNG GEBROCHEN</b>';B.ban=1.3}
function drawBul(){for(var i=0;i<bul.length;i++){var b=bul[i],gc=B.p2?(Math.floor(T*20)%2?'#ff5a2a':'#ffb347'):(Math.floor(T*20)%2?'#ffd24a':'#ffb020');
 if(!b.ax)R(b.x-3,b.y-3,7,7,b.fm?'rgba(255,120,30,.3)':b.o?'rgba(150,210,255,.3)':'rgba(255,200,80,.26)');
 if(b.ax){var ar=Math.floor(T*20)%4;R(b.x-3,b.y-3,7,7,'#c9a23a');R(b.x-ar,b.y-3+ar,3,3,'#e8eef5');R(b.x-1,b.y-1,3,3,'#6b4a1a')}else if(b.fm){R(b.x-2,b.y-2,4,4,Math.floor(T*25)%2?'#ff7a1f':'#ffd24a');R(b.x-1,b.y-1,2,2,'#fff0b0')}else if(b.o){R(b.x-2,b.y-2,4,4,Math.floor(T*14)%2?'#9fd8ff':'#e8f6ff');R(b.x-1,b.y-1,2,2,'#fff')}else if(Math.abs(b.vx)>Math.abs(b.vy)){R(b.x-3,b.y-1,6,2,gc);R(b.x+(b.vx>0?2:-3),b.y-1,1,2,'#fff')}else{R(b.x-1,b.y-3,2,6,gc);R(b.x-1,b.y+(b.vy>0?2:-3),2,1,'#fff')}}}
function drawPB(){for(var u=0;u<pb.length;u++){if(pb[u].w.mir&&typeof drawMirPB=='function'){drawMirPB(pb[u]);continue}var o=pb[u],oc=o.w.el?EC[o.w.el]:o.w.col,a=Math.atan2(o.vy,o.vx),co=Math.cos(a),si=Math.sin(a),j;
 if(o.wv||(o.big&&o.w.mel))arcD(o.x-co*8,o.y-si*8,a,.95,4,o.big?12:10,oc,.9,1,1);
 else if(o.sk){for(var k=0;k<2;k++){var q=T*20+k*3.14;R(o.x+Math.cos(q)*4-1,o.y+Math.sin(q)*4-1,3,3,oc)}R(o.x-1,o.y-1,2,2,'#fff')}
 else if(o.w.t=='bw'){if(o.big||o.pi)R(o.x-3,o.y-3,7,7,ra(oc,.25));for(j=0;j<8;j++)R(o.x-co*j,o.y-si*j,1,1,j<2?'#fff':j>5?oc:'#c8b088');R(o.x-co*7-si,o.y-si*7+co,1,1,oc);R(o.x-co*7+si,o.y-si*7-co,1,1,oc)}
 else{R(o.x-3,o.y-3,7,7,ra(oc,.24));if(o.big)R(o.x-5,o.y-5,11,11,ra(oc,.12));R(o.x-2,o.y-2,4,4,oc);R(o.x-1,o.y-1,2,2,'#fff');for(j=1;j<4;j++)R(o.x-co*j*3,o.y-si*j*3,1,1,ra(oc,.7-j*.15))}}}
function drawPt(){for(var pi=0;pi<pt.length;pi++){var p=pt[pi];R(p.x,p.y,p.s||2,p.s||2,p.c)}for(var di=0;di<dn.length;di++){var d2=dn[di],z=d2.s||1;num(d2.x+z,d2.y+z,d2.v,'#000',z);num(d2.x,d2.y,d2.v,d2.c,z)}}
