/* ===================== BOSSE II (w38): härter, eigene Phase 2, Sprüche im Kampf, Geister mit echten Boss-Angriffen ===================== */
/* Präfix bx / BX (Bosse), sp / SP (Geister) */

/* ---------- 1) Bosse etwa doppelt so zäh: mehr Leben, kleinere Höchstwunde pro Treffer (Belohnung bleibt gleich) ---------- */
var BXHP=1.8,BXCAP=.034,BXCAPM=.055,BXCAPR=.07;
bossCap=function(d){var cap=B.max*(CRT==2?BXCAPR:(B.D&&B.D.mini)?BXCAPM:BXCAP);return Math.min(d,cap)};
function bxTough(){if(B&&!B.off&&B.D&&B.D!==WDB&&!B._bx&&B.max<1e8){B._bx=1;B.hp*=BXHP;B.max*=BXHP;B.pm=(B.pm||B.max*.5)*1.25}}
var _bxRS=reset;reset=function(k,kp){_bxRS(k,kp);try{bxTough();bxClear()}catch(e){}};
var _bxEW=enterWorld;enterWorld=function(x,y,full){_bxEW(x,y,full);bxClear()};

/* ---------- 2) Phase 2: jede Gestalt anders (eigene Farben, eigene Aura, eigene Gefahr im Raum) ---------- */
/* g = Farbverlauf dunkel→hell für die neue Gestalt, ac/a2 = Akzente, au = Aura, hz = Raumgefahr, iv = Abstand in s */
var BX2={
 0:{n:'Eidfeuer',g:['#040d0a','#0c2a20','#18503c','#2f8a64','#6fd8a8','#d8fff0'],ac:'#4dffb0',a2:'#d8fff0',ol:'#02140c',au:'flame',hz:'fire',iv:.32},
 1:{n:'Spiegelmond',g:['#0a0716','#241a44','#4a3a7e','#8a76c0','#c8bcf0','#f6f2ff'],ac:'#c8b8ff',a2:'#ffffff',ol:'#0c0618',au:'halo',hz:'mirror',iv:3.4},
 2:{n:'Sternenkern',g:['#05070f','#121d3a','#24406e','#4a7ab0','#a8d0f0','#fff6d8'],ac:'#ffe9a0',a2:'#9fd8ff',ol:'#03050c',au:'orbit',hz:'meteor',iv:2.9},
 3:{n:'Leerenklinge',g:['#05030a','#1a0e2c','#3a2260','#6a40a0','#b088e0','#f4ecff'],ac:'#b070ff',a2:'#f0e0ff',ol:'#06020c',au:'shadow',hz:'slash',iv:2.8},
 10:{n:'Blutmond',g:['#070102','#2a0408','#5e0a14','#a0182a','#e85060','#ffd0d8'],ac:'#ff2a44',a2:'#ffc0c8',ol:'#140004',au:'blood',hz:'blood',iv:2.4},
 11:{n:'Aschenflug',g:['#0a0402','#3a1004','#7a2a06','#d0600c','#ffb030','#fffbe0'],ac:'#ff8a2a',a2:'#ffe08a',ol:'#0c0604',au:'wings',hz:'ash',iv:.85},
 12:{n:'Kriegsbanner',g:['#04060a','#141c2a','#2c3c56','#5a7898','#b8d0e8','#ffffff'],ac:'#ffd060',a2:'#fff4c8',ol:'#100a02',au:'banner',hz:'spears',iv:2.6},
 13:{n:'Ewiger Winter',g:['#010608','#04202a','#0a4250','#1a7a88','#6ae0e8','#f0ffff'],ac:'#6ae0e8',a2:'#ffffff',ol:'#02060c',au:'frost',hz:'icicle',iv:1.5},
 14:{n:'Sturmzorn',g:['#0a0802','#2a2408','#5a4a10','#a08a20','#ffe050','#ffffe0'],ac:'#fff36a',a2:'#9fe8ff',ol:'#04060a',au:'storm',hz:'bolt',iv:1.1},
 15:{n:'Dornenkrone',g:['#040a05','#10261a','#24482c','#4a8a4a','#e070a0','#ffe0ee'],ac:'#ff7ab0',a2:'#9fe89a',ol:'#041006',au:'thorns',hz:'thorn',iv:3.2},
 23:{n:'Wahre Glut',g:['#140402','#5a1404','#b03a08','#f08018','#ffd060','#ffffff'],ac:'#ff9a2a',a2:'#fff8c0',ol:'#100402',au:'flame',hz:'fire',iv:.4},
 24:{n:'Sternenhirte',g:['#000000','#0a0814','#241c3a','#5a4a8a','#e0c070','#ffffff'],ac:'#ffd27a',a2:'#ffffff',ol:'#02020a',au:'halo',hz:'meteor',iv:3.2}};
for(var _bxk in BX2){var _bxD=BS[_bxk];if(_bxD&&_bxD.A)_bxD.A.ec2=BX2[_bxk].ac}
function bxHex(h){var n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]}
/* Farbverlauf-Umfärbung: hält alle Schattierungen, ändert die ganze Farbstimmung */
function bxMap(src,c){var w=src.width,h=src.height,cv2=mkc(w,h),g=cv2.getContext('2d');g.drawImage(src,0,0);if(!w||!h)return cv2;var id=g.getImageData(0,0,w,h),d=id.data,i,mn=1,mx=0,L=c.g.map(bxHex),n=L.length-1;
 for(i=0;i<d.length;i+=4)if(d[i+3]>0){var l=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255;if(l<mn)mn=l;if(l>mx)mx=l}
 var sp=Math.max(.05,mx-mn);
 for(i=0;i<d.length;i+=4)if(d[i+3]>0){var l2=((d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255-mn)/sp;l2=Math.pow(Math.max(0,Math.min(1,l2)),.8)*n;var j=Math.min(n-1,Math.floor(l2)),f=l2-j,a=L[j],b=L[j+1];d[i]=a[0]+(b[0]-a[0])*f;d[i+1]=a[1]+(b[1]-a[1])*f;d[i+2]=a[2]+(b[2]-a[2])*f}
 g.putImageData(id,0,0);return cv2}
var BXG={};
var _bxAI=artImg;artImg=function(D,p2,k,m){if(!p2)return _bxAI(D,p2,k,m);var ix=BS.indexOf(D),c=BX2[ix];if(!c)return _bxAI(D,p2,k,m);
 var key=ix+'|'+k+'|'+(m?1:0),o=BXG[key];if(o)return o;var b=_bxAI(D,1,k,m);o=Object.assign({},b);o.im=bxMap(b.im,c);o.sil={};BXG[key]=o;return o};
function bxAc(b,d){var c=b&&BX2[b.ix];return c?c.ac:d}function bxAcD(D,d){var c=BX2[BS.indexOf(D)];return c?c.ac:d}function bxBC2(){var c=B&&BX2[B.ix];return c?c.a2:'#ff7a5a'}
var _bxBB=bossBlade;bossBlade=function(hx,hy,sa,D,pal,p2){var c=p2&&BX2[BS.indexOf(D)];if(!c)return _bxBB(hx,hy,sa,D,pal,p2);if(!c._D){c._D=Object.create(D);c._D.b2=c.ac;c._P=Object.assign({},pal,{g:c.a2})}return _bxBB(hx,hy,sa,c._D,c._P,p2)};
function bxOl(b){var c=b&&BX2[b.ix];return c?c.ol:'#2a0408'}
function bxBC(){var c=B&&BX2[B.ix];return c?(Math.floor(T*20)%2?c.ac:c.a2):(Math.floor(T*20)%2?'#ff5a2a':'#ffb347')}
function bxOrb(b,i){var q=T*1.7+i*1.5708,rr=b.r+13;return[b.x+Math.cos(q)*rr,b.y+Math.sin(q)*rr*.72]}
/* Auren (werden hinter dem Boss gezeichnet) */
function bxAura(b,tr){var c=BX2[b.ix];if(!c||!b.p2||tr)return 0;var x=b.x,y=b.y,r=b.r,au=c.au,ac=c.ac,a2=c.a2,i,q;
 if(au=='flame'){for(i=0;i<16;i++){q=i/16*6.283+T*.5;var fx=x+Math.cos(q)*r*.95,fy=y+r*.5+Math.sin(q)*r*.32,hh=3+((i*7+Math.floor(T*14))%5)*2;R(fx-1,fy-hh,3,hh,ac);R(fx,fy-hh-2,1,2,a2)}
  if(Math.random()<.6)pt.push({x:x+(Math.random()-.5)*r*1.8,y:y+r*.45,vx:(Math.random()-.5)*8,vy:-22-Math.random()*26,l:.7,c:Math.random()<.6?ac:a2,s:1})}
 else if(au=='halo'){for(i=0;i<10;i++){q=T*1.3+i*.628;R(x+Math.cos(q)*r*.95-1,y-r*1.25+Math.sin(q)*r*.22-1,i%3?2:3,i%3?2:3,i%2?ac:a2)}
  for(i=0;i<24;i++){q=i/24*6.283-T*.4;R(x+Math.cos(q)*(r+10),y+r*.45+Math.sin(q)*(r+10)*.35,1,1,i%4?'rgba(200,190,255,.45)':a2)}}
 else if(au=='orbit'){for(i=0;i<4;i++){var o=bxOrb(b,i);R(o[0]-1,o[1]-3,3,7,ac);R(o[0]-3,o[1]-1,7,3,ac);R(o[0]-1,o[1]-1,3,3,'#fff');if(Math.random()<.25)pt.push({x:o[0],y:o[1],vx:0,vy:0,l:.3,c:a2,s:1})}}
 else if(au=='shadow'){for(i=0;i<9;i++){q=i/9*6.283+Math.sin(T+i)*.2;var bx0=x+Math.cos(q)*r*.9,by0=y+r*.45+Math.sin(q)*r*.3;for(var j=0;j<6;j++){var wx=bx0+Math.sin(T*4+i+j*.7)*2;R(wx,by0-j*3,2,3,j<3?'#2a1640':'rgba(150,90,220,'+(.5-j*.07).toFixed(2)+')')}}
  if(Math.random()<.3)pt.push({x:x+(Math.random()-.5)*r*2,y:y+(Math.random()-.3)*r,vx:0,vy:-12,l:.5,c:'#b070ff',s:1})}
 else if(au=='blood'){cx.globalAlpha=.35;for(i=0;i<20;i++){q=i/20*6.283;R(x+Math.cos(q)*r*.8-2,y+r*.5+Math.sin(q)*r*.22-1,4,2,'#7a0a18')}cx.globalAlpha=1;
  R(x-5,y-r*1.6-5,11,11,'rgba(160,10,30,.35)');R(x-3,y-r*1.6-3,7,7,'#c0182a');R(x-1,y-r*1.6-4,3,1,'#ff8090');
  if(Math.random()<.5)pt.push({x:x+(Math.random()-.5)*r*1.4,y:y-r*.6,vx:0,vy:30,l:.5,c:Math.random()<.5?'#c0182a':'#ff2a44',s:1})}
 else if(au=='wings'){var fl=Math.sin(T*5)*.35;for(var sd=-1;sd<=1;sd+=2)for(i=0;i<6;i++){var an=-1.57+sd*(.5+i*.22)+sd*fl,ln=r*1.1+i*2,sx=x+sd*4,sy=y-r*.3;for(var k=4;k<ln;k+=2){var px=sx+Math.cos(an)*k,py=sy+Math.sin(an)*k*.8;R(px,py,2,2,k>ln-5?a2:(i%2?ac:'#8a3a10'))}}
  if(Math.random()<.5)pt.push({x:x+(Math.random()-.5)*r*3,y:y-r*.4+(Math.random()-.5)*r,vx:(Math.random()-.5)*10,vy:-10-Math.random()*14,l:.7,c:Math.random()<.5?ac:'#5a5048',s:1})}
 else if(au=='banner'){for(var s2=-1;s2<=1;s2+=2){var px2=x+s2*(r+6),top=y-r*1.7;R(px2,top,1,r*2.2,'rgba(255,220,140,.55)');for(var yy=0;yy<10;yy++){var wv=Math.round(Math.sin(T*4+yy*.5)*2);R(px2+(s2<0?-10:1)+wv,top+1+yy,10,1,yy%3?'rgba(216,176,80,.6)':'rgba(255,244,200,.6)')}}}
 else if(au=='frost'){for(i=0;i<6;i++){q=T*.8+i*1.047;var ix2=x+Math.cos(q)*(r+8),iy=y+Math.sin(q)*(r+8)*.6;R(ix2,iy-3,1,7,ac);R(ix2-2,iy-1,5,3,'rgba(190,240,255,.6)');R(ix2,iy-1,1,3,'#fff')}
  for(i=0;i<28;i++){q=i/28*6.283;if((i+Math.floor(T*4))%3)R(x+Math.cos(q)*(r+4),y+r*.5+Math.sin(q)*(r+4)*.32,2,1,'rgba(200,240,255,.55)')}
  if(Math.random()<.4)pt.push({x:x+(Math.random()-.5)*r*3,y:y-r*1.5,vx:(Math.random()-.5)*6,vy:12,l:1,c:'#fff',s:1})}
 else if(au=='storm'){if(!b._bxS||T-b._bxS.t>.09){b._bxS={t:T,L:[]};for(i=0;i<3;i++){var a0=Math.random()*6.283,pp=[[x,y-r*.4]],cxp=x,cyp=y-r*.4;for(var s3=0;s3<5;s3++){cxp+=Math.cos(a0)*5+(Math.random()-.5)*6;cyp+=Math.sin(a0)*4+(Math.random()-.5)*6;pp.push([cxp,cyp])}b._bxS.L.push(pp)}}
  b._bxS.L.forEach(function(pp){for(var k2=1;k2<pp.length;k2++)line2(pp[k2-1][0],pp[k2-1][1],pp[k2][0],pp[k2][1],k2%2?ac:a2)});R(x-2,y-r*1.5,5,1,ac)}
 else if(au=='thorns'){for(i=0;i<14;i++){q=i/14*6.283+T*.35;var tx=x+Math.cos(q)*(r+7),ty=y+r*.45+Math.sin(q)*(r+7)*.35;R(tx-1,ty-3,2,4,'#2a6a30');R(tx,ty-5,1,2,a2);if(i%3==0){R(tx-1,ty-6,3,3,ac);R(tx,ty-5,1,1,'#fff')}}}
 return 1}
/* Zeichen-Funktionen gezielt anpassen (Phase-2-Ring, Umriss, Geschossfarbe) */
var BXPT=[];(function(){function pat(fn,a,b){try{var f=window[fn],s=f.toString();if(s.indexOf(a)<0)return;window[fn]=(0,eval)('('+s.split(a).join(b)+')');BXPT.push(fn)}catch(e){}}
 pat('glow',"var c=p2?'#ff3b2f':D.ec","var c=p2?bxAc(b,'#ff3b2f'):D.ec");
 pat('arenaLight',"rgbS(B.p2?'#ff5a2a':B.D.ec)","rgbS(B.p2?bxAc(B,'#ff5a2a'):B.D.ec)");
 pat('scPower',"{rim:p2?'#ff3b2f'","{rim:p2?bxAcD(D,'#ff3b2f')");pat('scVS',"{rim:p2?'#ff3b2f'","{rim:p2?bxAcD(D,'#ff3b2f')");
 pat('sigDraw',"cx.fillStyle=B.p2?'#ff7a5a':'#ffe08a'","cx.fillStyle=B.p2?bxBC2():'#ffe08a'");
 pat('drawBoss',"if(p2||tr){for(var i=0;i<10;i++)","if((p2||tr)&&!bxAura(b,tr)){for(var i=0;i<10;i++)");
 pat('bodyDraw',"(p2?'#2a0408':'#0a0a0e')","(p2?bxOl(b):'#0a0a0e')");
 pat('_sgDB',"gc=B.p2?(Math.floor(T*20)%2?'#ff5a2a':'#ffb347'):","gc=B.p2?bxBC():")})();
/* Raum-Gefahren der zweiten Phase */
var BXT=0,BXF=[],BXM=[];
function bxClear(){BXF=[];BXM=[];SPB=[];SPM=[];SPL=[];BXT=1.5;BXB.t=0;bxBub(0)}
function cX2(x){return cl(x,10,W-10)}function cY2(y){return cl(y,(Y0||12)+6,H-10)}
function bxHz(c){var h=c.hz,i;
 if(h=='fire'){if(!B._fp||Math.hypot(B.x-B._fp[0],B.y-B._fp[1])>7){B._fp=[B.x,B.y];BXF.push({x:B.x,y:B.y+B.r*.45,r:9,l:3.4,l0:3.4,c:c.ac,c2:c.a2,dm:12})}}
 else if(h=='mirror'){for(i=0;i<2;i++)BXM.push({x:cX2(24+Math.random()*(W-48)),y:cY2(30+Math.random()*(H-60)),t:2.4,f:1.1,c:c})}
 else if(h=='meteor'){mt.push({x:cX2(P.x),y:cY2(P.y),t:1.05,t0:1.05,r:15,dm:24,c:'160,200,255'});for(i=0;i<2;i++)mt.push({x:cX2(P.x+(Math.random()-.5)*90),y:cY2(P.y+(Math.random()-.5)*70),t:1.3+i*.2,t0:1.3+i*.2,r:13,dm:20,c:'255,230,160'})}
 else if(h=='slash'){var a0=Math.random()*3.14;ln.push({x:P.x,y:P.y,a:a0,t:.85,t0:.85});ln.push({x:P.x,y:P.y,a:a0+1.571,t:1.05,t0:1.05})}
 else if(h=='blood'){for(i=0;i<2;i++)BXF.push({x:cX2(P.x+(Math.random()-.5)*60),y:cY2(P.y+(Math.random()-.5)*40),r:11,l:4.5,l0:4.5,c:'#a0182a',c2:'#ff5a70',dm:10,ls:1,g:.7})}
 else if(h=='ash'){mt.push({x:cX2(12+Math.random()*(W-24)),y:cY2(20+Math.random()*(H-32)),t:1.1,t0:1.1,r:11,dm:16,c:'255,140,60'});if(Math.random()<.35)mt.push({x:cX2(P.x),y:cY2(P.y),t:1.2,t0:1.2,r:11,dm:16,c:'255,140,60'})}
 else if(h=='spears'){var a1=Math.random()*3.14;for(i=-1;i<=1;i++)ln.push({x:P.x+Math.cos(a1+1.571)*i*22,y:P.y+Math.sin(a1+1.571)*i*22,a:a1,t:.9+Math.abs(i)*.15,t0:.9+Math.abs(i)*.15})}
 else if(h=='icicle'){mt.push({x:cX2(P.x+(Math.random()-.5)*16),y:cY2(P.y+(Math.random()-.5)*16),t:.95,t0:.95,r:12,ns:1,dm:20,c:'200,235,255'})}
 else if(h=='bolt'){mt.push({x:cX2(P.x),y:cY2(P.y),t:.6,t0:.6,r:9,ns:1,dm:18,c:'255,245,140'})}
 else if(h=='thorn'){var o0=Math.random()*6.283;for(i=0;i<7;i++){var q=o0+i/7*6.283;mt.push({x:cX2(P.x+Math.cos(q)*32),y:cY2(P.y+Math.sin(q)*26),t:1.25,t0:1.25,r:11,dm:16,c:'255,120,180'})}}}
function bxP2Up(dt){var c=BX2[B.ix],i;
 for(i=BXF.length-1;i>=0;i--){var f=BXF[i];f.l-=dt;if(f.l<=0){BXF.splice(i,1);continue}if(f.l<f.l0-.35&&Math.hypot(P.x-f.x,P.y-f.y)<f.r&&P.inv<=0){var h0=P.hp;hurt(f.dm);if(f.ls&&P.hp<h0&&!B.off)B.hp=Math.min(B.max,B.hp+B.max*.006)}}
 for(i=BXM.length-1;i>=0;i--){var m=BXM[i];m.t-=dt;if(m.f>0){m.f-=dt;if(m.f<=0){var a0=Math.atan2(P.y-m.y,P.x-m.x);for(var k=-1;k<=1;k++)bul.push({x:m.x,y:m.y,vx:Math.cos(a0+k*.32)*58,vy:Math.sin(a0+k*.32)*58,o:1});snd(700,.15,'triangle',.04,300)}}if(m.t<=0)BXM.splice(i,1)}
 if(!c||!B.p2||B.st=='trans'||B.off||OW)return;
 if(c.au=='orbit')for(i=0;i<4;i++){var o=bxOrb(B,i);if(Math.hypot(P.x-o[0],P.y-o[1])<6)hurt(16)}
 BXT-=dt;if(BXT>0)return;BXT=c.iv*(.85+Math.random()*.3)*(DIF?.9:1);bxHz(c)}
function bxDrawUnder(){var i;
 for(i=0;i<BXF.length;i++){var f=BXF[i],a=Math.min(1,f.l/.6)*Math.min(1,(f.l0-f.l)/.35),n=10;cx.globalAlpha=.55*a;for(var k=0;k<n;k++){var q=k/n*6.283+T;R(f.x+Math.cos(q)*f.r*.7-1,f.y+Math.sin(q)*f.r*.4-1,3,2,f.c)}
  cx.globalAlpha=.8*a;for(k=0;k<4;k++){var hh=2+((k*5+Math.floor(T*12))%4);R(f.x-5+k*3,f.y-hh,2,hh,k%2?f.c:f.c2)}cx.globalAlpha=1}
 for(i=0;i<BXM.length;i++){var m=BXM[i],D=B.D,o=artImg(D,1,.85,0),al=Math.min(1,m.t/.4)*Math.min(1,(2.4-m.t)/.3)*.55;if(!o||!o.im)continue;cx.globalAlpha=al;cx.drawImage(o.im,Math.round(m.x-o.w/2),Math.round(m.y-o.h+6));cx.globalCompositeOperation='lighter';cx.globalAlpha=al*.6;cx.drawImage(bossSil(o,'#a890ff'),Math.round(m.x-o.w/2),Math.round(m.y-o.h+6));cx.globalCompositeOperation='source-over';cx.globalAlpha=1;
  if(m.f>0&&m.f<.5)R(m.x-1,m.y-o.h*.5,3,3,'#fff')}}
var _bxFU=fxUnder;fxUnder=function(){_bxFU();if(!OW)try{bxDrawUnder()}catch(e){}};

/* ---------- 3) Sprüche im Kampf (Sprechblase über dem Boss) ---------- */
var BXL={
 0:{s:['Für den König ... wer er auch war.','Mein Eid steht. Du fällst.'],p2:['Grünes Feuer ... das Feuer meines Eides!','Der Schwur brennt kälter als der Tod.'],low:['Noch ... nicht. Das Tor ... bleibt zu.','Mein König ... vergib mir.'],hit:['Knie nieder!','Spürst du das Gewicht des Eides?'],heal:['Trink nur. Der Eid wartet.','Ein Ritter blutet, statt zu trinken.'],pb:['Meine Deckung ... gebrochen?!','Unmöglich ...']},
 1:{s:['Tanz für mich, kleines Licht.','Der Mond sieht zu. Enttäusch ihn nicht.'],p2:['Welche von uns ist die echte? Rate!','Spiegel, Spiegel ... und alle zielen auf dich.'],low:['Mein Mond ... erlischt?','Nein ... nicht im Dunkeln sterben ...'],hit:['Hihi! Wie hübsch du fällst.','Stern um Stern ...'],heal:['Ein Schlückchen Mut? Wie rührend.','Trink. Es ändert nichts.'],pb:['Du ... hast mich berührt?!','Wie unhöflich!']},
 2:{s:['ZERTRETEN.','DER HIMMEL ... IST SCHWER.'],p2:['MEIN KERN ... BRENNT WIE EIN STERN!','STERNE ... KREISEN UM MICH.'],low:['DER HIMMEL ... FÄLLT ... MIT MIR.','SO ... KLEIN ... UND DOCH ...'],hit:['STAUB.','FLACH WIE DIE WÜSTE.'],heal:['DU ... FLICKST DICH? SINNLOS.','TRINK. DANN FALLE.'],pb:['WANKE ... ICH?','RISS ... IM STEIN.']},
 3:{s:['Dein Faden ist kurz. Ich habe ihn gemessen.','Kein Zögern. Kein Erbarmen.'],p2:['Jetzt führt die Leere meine Klinge.','Kein Faden hält die Leere auf.'],low:['Mein eigener Faden ... reißt?','Das ... stand nicht geschrieben.'],hit:['Geschnitten.','Ein Faden weniger.'],heal:['Du flickst, was ich zerschneide.','Zwecklos. Das Ende ist geschrieben.'],pb:['Du hast ... das Schicksal pariert?','Interessant.']},
 10:{s:['Zum Wohl, mein Gast. Der erste Tropfen gehört mir.','Bleib zum Essen. Du bist das Essen.'],p2:['Der Blutmond steigt. Die Tafel ist gedeckt!','Jeder Tropfen, den du verlierst, nährt mich.'],low:['Mein Blut ... ist doch so edel ...','Wie unhöflich ... den Gastgeber zu töten.'],hit:['Köstlich.','Ein vorzüglicher Jahrgang.'],heal:['Trink nur. Danach trinke ich dich.','Ah, du würzt dich nach.'],pb:['Du wagst es, mich zu berühren?!','Mein Wams! Ruiniert!']},
 11:{s:['ICH SAH DIE ERSTE FLAMME. DU BIST NUR RAUCH.','ASCHE ZU ASCHE.'],p2:['ICH ERHEBE MICH – UND ES REGNET ASCHE!','MEINE SCHWINGEN TRAGEN DAS ALTE FEUER!'],low:['DIE GLUT ... WIRD KALT ...','SO ENDET ... DAS ALTE FEUER?'],hit:['BRENN!','NUR RAUCH ... UND KNOCHEN.'],heal:['DEIN WASSER LÖSCHT KEIN FEUER.','TRINK. ICH WARTE.'],pb:['UNMÖGLICH! MEINE SCHUPPEN!','GRRR ...']},
 12:{s:['HAH! Zeig mir, was du kannst!','Endlich ein würdiger Kampf!'],p2:['Banner hoch! Speere los!','Meine alten Krieger kämpfen mit mir!'],low:['Hah ... so fühlt sich ... ein guter Tod an.','Was für ein Kampf ... was für ein Kampf!'],hit:['HA! Steh auf, Krieger!','Mehr! MEHR!'],heal:['Trink, Krieger! Und dann weiter!','Eine Pause? Na schön, eine kurze!'],pb:['Gut gekontert! Ha!','DAS war ein Schlag!']},
 13:{s:['Rühr dich nicht. Bald rührst du dich nie mehr.','Hier ist alles still. Auch du wirst still.'],p2:['Der ewige Winter beginnt.','Fallendes Eis. Kein Entkommen.'],low:['Ich ... schmelze?','Wärme ... wie lange schon nicht mehr ...'],hit:['Erstarre.','Kalt, nicht wahr?'],heal:['Trink. Dein Trank gefriert ohnehin.','Wärme. Wie vergänglich.'],pb:['Ein Riss ... im Eis?!','Unerhört.']},
 14:{s:['ZIEL ERFASST. VERNICHTUNG BEGINNT.','SPANNUNG: MAXIMAL.'],p2:['STURMZORN. BLITZE AUTOMATISCH.','SCHUTZPROTOKOLL AUFGEHOBEN.'],low:['FEHLER ... FEHLER ... TURM ... VERLOREN ...','ENERGIE ... KRITISCH.'],hit:['TREFFER BESTÄTIGT.','WIDERSTAND ZWECKLOS.'],heal:['REPARATUR ERKANNT. IRRELEVANT.','ZIEL REGENERIERT. ERHÖHE LEISTUNG.'],pb:['STÖRUNG. GLEICHGEWICHT VERLOREN.','SYSTEM ÜBERLASTET.']},
 15:{s:['Eins, zwei, drei – und du drehst dich!','Halt mich fest, Tanzpartner!'],p2:['Dornen gehören zu jeder Rose!','Jetzt tanzen wir auf Dornen!'],low:['Die Musik ... wird so leise ...','Ich ... welke ...'],hit:['Hoppla! Aus dem Takt?','Und Drehung!'],heal:['Trink, trink! Der Tanz geht weiter!','Eine Pause? Die Musik wartet nicht!'],pb:['Du bist mir auf den Fuß getreten!','Ups!']},
 23:{s:['Ich war das Feuer, bevor es Welten gab.','Brenn hell, kleiner Funke. Nur kurz.'],p2:['Sieh mein wahres Feuer!','Alles kehrt in die Glut zurück.'],low:['Ich ... erlösche? Nein!','Das Erste Feuer ... flackert ...'],hit:['Brenn.','Nur Funken.'],heal:['Dein Trank zischt in meiner Hitze.','Trink. Ich habe Zeit. Ewigkeiten.'],pb:['Wie kannst du es wagen?!','Die Flamme ... wankt?']},
 24:{s:['Komm, kleiner Funke. Kehr heim zur Herde.','Alle Sterne gehören mir. Auch du.'],p2:['Sieh die Sterne fallen – für dich.','Mein Stab zählt jeden Stern. Deiner verlischt.'],low:['Ein Funke ... löscht den Hirten?','Die Herde ... zerstreut sich ...'],hit:['Zurück in die Dunkelheit.','Ein Stern weniger.'],heal:['Dein Licht flackert. Ich sehe es.','Trink. Die Nacht ist lang.'],pb:['Du kämpfst gegen den Himmel. Interessant.','Wie ... unerwartet.']}};
var BXLM={s:['Noch einer, der hier stirbt.','Du kommst nicht vorbei.','Frisches Fleisch.'],hit:['Hah!','Liegen bleiben!'],low:['Nein ... nicht so ...','Ich ... falle ...'],pb:['Was?!']};
var BXB={t:0,cd:{},lb:null,st:0,low:0,lp2:0,q:null,el:null};
function bxLines(k){var L=BXL[B.ix]||(B.D&&B.D.mini?BXLM:null);return L&&L[k]}
function bxSay(k,force){if(!B||B.off||OW||!B.D||B.D===WDB)return;var L=bxLines(k);if(!L||!L.length)return;var n=performance.now()/1000;if(!force&&((BXB.cd[k]||0)>n||BXB.t>0&&BXB.st>n-2.5))return;
 var tx=L[Math.floor(Math.random()*L.length)];BXB.cd[k]=n+({hit:11,heal:13,pb:9}[k]||0);BXB.st=n;BXB.t=2.2+tx.length*.045;bxBub(1,tx)}
function bxBub(on,tx){if(!BXB.el){var e=document.createElement('div');e.id='bxb';document.body.appendChild(e);BXB.el=e}var el=BXB.el;
 if(!on){el.style.display='none';BXB.t=0;return}var c=BX2[B.ix],nm=B.D.n||'';el.innerHTML='<b style="color:'+(B.p2&&c?c.ac:(B.D.ec||'#ffd24a'))+'">'+nm+'</b>'+tx;el.style.display='block';el.className='';void el.offsetWidth;el.className='on';bxPos()}
function bxPos(){var el=BXB.el;if(!el||!B)return;try{var rc=cv.getBoundingClientRect(),k=rc.width/W,x=rc.left+B.x*k,y=rc.top+(B.y-B.r-24)*k;x=Math.max(90,Math.min(innerWidth-90,x));y=Math.max(64,y);el.style.left=Math.round(x)+'px';el.style.top=Math.round(y)+'px'}catch(e){}}
function bxTalkUp(dt){var fight=state=='play'&&!OW&&B&&!B.off&&B.D&&B.D!==WDB;
 if(BXB.t>0){BXB.t-=dt;if(BXB.t<=0||!fight)bxBub(0);else bxPos()}
 if(!fight)return;
 if(BXB.lb!==B){BXB.lb=B;BXB.low=0;BXB.lp2=B.p2;BXB.q=['s',1.1];BXB.cd={}}
 if(BXB.q){BXB.q[1]-=dt;if(BXB.q[1]<=0){var k=BXB.q[0];BXB.q=null;bxSay(k,1)}}
 if(B.p2&&!BXB.lp2){BXB.lp2=1;BXB.q=['p2',.5];var c=BX2[B.ix];if(c){ov.className='';ov.innerHTML='<b style="color:'+c.ac+'">'+c.n.toUpperCase()+'</b>';B.ban=1.6;BXT=1.4}}
 if(!BXB.low&&B.hp<B.max*.2&&B.hp>0){BXB.low=1;bxSay('low',1)}}
var _bxHU=hurt;hurt=function(d){var h0=P&&P.hp;var r=_bxHU(d);try{if(P&&h0!=null&&!OW&&B&&!B.off&&h0-P.hp>=P.max*.14&&P.hp>0)bxSay('hit')}catch(e){}return r};
var _bxDR=drink;drink=function(){var f=P&&P.fl;_bxDR();try{if(P&&f!=null&&P.fl<f&&!OW)bxSay('heal')}catch(e){}};
var _bxPB=postureBreak;postureBreak=function(){_bxPB();try{bxSay('pb')}catch(e){}};

/* ---------- 4) Geister kämpfen mit den echten Angriffen ihres Bosses (deutlich weniger Schaden als früher) ---------- */
var SPB=[],SPM=[],SPL=[];
var SPK={0:'slam',1:'fan',2:'dash',3:'swing',4:'rain',5:'ring',6:'slam',7:'blink',8:'line',9:'beam',10:'rain',11:'spin',12:'line',13:'breath',14:'shot',15:'line3',16:'spiral',17:'circle',18:'cross',19:'dash',20:'slam',21:'ring',22:'ring',23:'rain',24:'dash',25:'slam',26:'dash',27:'dash',28:'radial',29:'rain'};
var SPMEL={slam:1,dash:1,swing:1,blink:1,spin:1};
function spDM(a,T1){if(T1===B&&!B.off)return B.max*(a.D.mini?.0042:.0062);return Math.max(1,(T1.max||8)*.28)}
function spCapOK(a){return !(B&&!B.off&&a.dd>B.max*(a.D.mini?.065:.095))}
function spHitAt(a,x,y,r,dm,once){var hit=0;if(!spCapOK(a))return 0;
 if(B&&!B.off){if(!ivn()&&Math.hypot(B.x-x,B.y-y)<B.r*.85+r){hitBoss(dm,1);a.dd+=dm;B.fl=Math.max(B.fl,.05);dn.push({x:B.x+(Math.random()-.5)*12,y:B.y-B.r-4,v:Math.max(1,Math.round(dm*10)),l:.7,c:'#9fe8ff',s:1});burst(x,y,5,'#9fe8ff',50);hit=1}}
 else for(var i=EN.length-1;i>=0;i--){var e=EN[i];if(e.hp>0&&Math.hypot(e.x-x,e.y-y)<(e.r||6)+r){hitE(e,dm);hit=1;burst(x,y,4,'#9fe8ff',40);if(once)break}}
 return hit}
function spUp(a,dt){a.life-=dt;a.in=Math.max(0,a.in-dt);if(a.life<=0){a.dead=1;burst(a.x,a.y-10,24,'#9fe8ff',70);snd(500,.4,'sine',.05,200);return}
 a.dd=a.dd||0;var T1=TG(),dx=T1.x-a.x,dy=T1.y-a.y,d=Math.hypot(dx,dy)||1,tr=(T1===B?B.r:(T1.r||6)),XW2=OW?WW:W,YH2=OW?WH:H;a.wk+=dt*6;a.cd-=dt;
 if(a.in>0)return;
 var st=a.st;
 if(st=='swing'||st=='rec'){a.t-=dt;if(a.t<=0)a.st='chase'}
 else if(st=='wind'){a.t-=dt;a.dx=dx/d;a.dy=dy/d;if(SPMEL[a.ty]&&d>tr+10){a.x+=a.dx*40*dt;a.y+=a.dy*40*dt}if(a.t<=0)spGo(a,T1,d,tr)}
 else if(st=='dash'){a.t-=dt;a.x+=a.vx*190*dt;a.y+=a.vy*190*dt;if(Math.random()<.6)pt.push({x:a.x,y:a.y-6,vx:0,vy:0,l:.3,c:'#9fe8ff',s:1});if(!a.hd&&Math.hypot(T1.x-a.x,T1.y-a.y)<tr+7){a.hd=1;spHitAt(a,T1.x,T1.y,4,a.dm,1)}if(a.t<=0){a.st='rec';a.t=.35}}
 else if(st=='leap'){a.t-=dt;var p=1-a.t/a.T0;a.x=a.sx+(a.lx-a.sx)*p;a.y=a.sy+(a.ly-a.sy)*p;a.z=Math.sin(p*Math.PI)*22;if(a.t<=0){a.z=0;a.st='rec';a.t=.45;rings.push({x:a.x,y:a.y,l:.35});pl.push({x:a.x,y:a.y,w:16,h:26,c:'140,220,255',l:.3,l0:.3});shake=Math.max(shake,3);snd(90,.3,'sawtooth',.05,40);spHitAt(a,a.x,a.y,24,a.dm)}}
 else if(st=='spin'){a.t-=dt;a.bt-=dt;if(a.bt<=0){a.bt=.15;spHitAt(a,a.x,a.y-4,20,a.dm/3)}if(a.t<=0){a.st='rec';a.t=.35}}
 else if(st=='beam'){a.t-=dt;a.bt-=dt;if(a.bt<=0){a.bt=.1;var ex=a.x+Math.cos(a.ba)*170,ey=a.y-6+Math.sin(a.ba)*170;var tx=T1.x-a.x,ty=T1.y-(a.y-6),pr=tx*Math.cos(a.ba)+ty*Math.sin(a.ba),pd=Math.abs(-tx*Math.sin(a.ba)+ty*Math.cos(a.ba));if(pr>0&&pd<tr*.8+3)spHitAt(a,T1.x,T1.y,2,a.dm/6,1)}if(a.t<=0){a.st='rec';a.t=.3}}
 else if(st=='spiral'||st=='breath'){a.t-=dt;a.bt-=dt;if(a.bt<=0){if(st=='spiral'){a.bt=.08;for(var k=0;k<2;k++){var q=a.ro+k*3.1416;SPB.push({x:a.x,y:a.y-6,vx:Math.cos(q)*85,vy:Math.sin(q)*85,l:1.4,r:3,dm:a.dm/4,a:a});}a.ro+=.45}else{a.bt=.06;var q2=Math.atan2(dy,dx)+(Math.random()-.5)*.5;SPB.push({x:a.x,y:a.y-6,vx:Math.cos(q2)*125,vy:Math.sin(q2)*125,l:.9,r:3,dm:a.dm/6,a:a,fm:1})}}if(a.t<=0){a.st='rec';a.t=.3}}
 else{/* chase: Abstand halten, dann Angriff wählen */
  var want=a.ty&&SPMEL[a.ty]?tr+8:Math.max(tr+22,44);if(d>want+6){a.x+=dx/d*58*dt;a.y+=dy/d*58*dt}else if(d<want-8){a.x-=dx/d*30*dt;a.y-=dy/d*30*dt}else{var sg=a.ix%2?1:-1;a.x+=-dy/d*16*dt*sg;a.y+=dx/d*16*dt*sg}
  if(a.cd<=0&&state=='play'&&d<190){var mv=a.D.mv||[3],k2,tr2=0;do{k2=mv[Math.floor(Math.random()*mv.length)];tr2++}while(tr2<6&&k2===a.lk&&mv.length>1);a.lk=k2;a.ty=SPK[k2]||'swing';a.st='wind';a.t=a.T0=.42;a.dm=spDM(a,T1);snd(260,.2,'sine',.035,520)}}
 a.x=cl(a.x,6,XW2-6);a.y=cl(a.y,(OW?8:Y0)+6,YH2-6)}
function spGo(a,T1,d,tr){var ty=a.ty,an=Math.atan2(T1.y-a.y,T1.x-a.x),i,DM=a.dm;a.cd=(a.D.mini?1.45:1.2)+Math.random()*.4;a.st='rec';a.t=.4;snd(420,.12,'triangle',.04,800);
 function sh(q,v,dm,l){SPB.push({x:a.x,y:a.y-6,vx:Math.cos(q)*v,vy:Math.sin(q)*v,l:l||1.3,r:3,dm:dm,a:a})}
 function mk(x,y,t,r,dm){SPM.push({x:cl(x,8,(OW?WW:W)-8),y:cl(y,(OW?8:Y0)+8,(OW?WH:H)-8),t:t,t0:t,r:r,dm:dm,a:a})}
 if(ty=='fan'){for(i=0;i<5;i++)sh(an+(i/4-.5)*1,115,DM/3)}
 else if(ty=='shot'){for(i=-1;i<=1;i++)sh(an+i*.12,150,DM/2)}
 else if(ty=='ring'){for(i=0;i<12;i++)sh(i/12*6.283+T,92,DM/2.5,1.2)}
 else if(ty=='spiral'){a.st='spiral';a.t=.8;a.bt=0;a.ro=an}
 else if(ty=='breath'){a.st='breath';a.t=.7;a.bt=0}
 else if(ty=='rain'){for(i=0;i<4;i++)mk(T1.x+(i?(Math.random()-.5)*28:0),T1.y+(i?(Math.random()-.5)*22:0),.45+i*.12,12,DM/2)}
 else if(ty=='circle'){for(i=0;i<6;i++){var q=i/6*6.283;mk(T1.x+Math.cos(q)*tr*.8,T1.y+Math.sin(q)*tr*.6,.55,12,DM/3)}}
 else if(ty=='line'){for(i=0;i<6;i++)mk(a.x+Math.cos(an)*(16+i*16),a.y+Math.sin(an)*(16+i*16),.1+i*.08,11,DM/2)}
 else if(ty=='line3'){for(var s=-1;s<=1;s++)for(i=0;i<4;i++)mk(a.x+Math.cos(an+s*.35)*(18+i*17),a.y+Math.sin(an+s*.35)*(18+i*17),.12+i*.09,10,DM/3)}
 else if(ty=='radial'){for(i=0;i<6;i++){var q3=i/6*6.283;for(var j=0;j<2;j++)mk(T1.x+Math.cos(q3)*(8+j*12),T1.y+Math.sin(q3)*(8+j*12),.3+j*.1,9,DM/4)}}
 else if(ty=='cross'){var a0=Math.random()*3;for(i=0;i<2;i++)SPL.push({x:T1.x,y:T1.y,a:a0+i*1.571,t:.5,t0:.5,dm:DM/2,a2:a})}
 else if(ty=='slam'){a.st='leap';a.t=a.T0=.45;a.sx=a.x;a.sy=a.y;var la=Math.atan2(a.y-T1.y,a.x-T1.x);a.lx=T1.x+Math.cos(la)*(tr*.6);a.ly=T1.y+Math.sin(la)*(tr*.6)}
 else if(ty=='dash'){a.st='dash';a.t=.32;a.vx=Math.cos(an);a.vy=Math.sin(an);a.hd=0}
 else if(ty=='blink'){var ba=an;a.x=T1.x+Math.cos(ba)*(tr+6);a.y=T1.y+Math.sin(ba)*(tr+6);burst(a.x,a.y-8,12,'#9fe8ff',60);a.dx=-Math.cos(ba);a.dy=-Math.sin(ba);a.st='swing';a.t=.3;spHitAt(a,T1.x,T1.y,4,DM,1)}
 else if(ty=='spin'){a.st='spin';a.t=.5;a.bt=0}
 else if(ty=='beam'){a.st='beam';a.t=.6;a.bt=0;a.ba=an;snd(240,.5,'sawtooth',.04,520)}
 else{a.dx=Math.cos(an);a.dy=Math.sin(an);a.st='swing';a.t=.3;if(d<=tr+14)spHitAt(a,T1.x,T1.y,4,DM,1)}}
function spUpAll(dt){var i,XW2=OW?WW:W,YH2=OW?WH:H;
 for(i=SPB.length-1;i>=0;i--){var b=SPB[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;if(b.l<=0||b.x<2||b.y<2||b.x>XW2-2||b.y>YH2-2){SPB.splice(i,1);continue}if(spHitAt(b.a,b.x,b.y,b.r,b.dm,1)){SPB.splice(i,1)}}
 for(i=SPM.length-1;i>=0;i--){var m=SPM[i];m.t-=dt;if(m.t<=0){pl.push({x:m.x,y:m.y,w:m.r*.8,h:24,c:'130,215,255',l:.28,l0:.28});rings.push({x:m.x,y:m.y,l:.3});spHitAt(m.a,m.x,m.y,m.r,m.dm);SPM.splice(i,1)}}
 for(i=SPL.length-1;i>=0;i--){var l=SPL[i];l.t-=dt;if(l.t<=0&&!l.d){l.d=1;var T1=TG(),rx=T1.x-l.x,ry=T1.y-l.y;if(Math.abs(rx*Math.sin(l.a)-ry*Math.cos(l.a))<((T1===B?B.r:6)*.7+4))spHitAt(l.a2,T1.x,T1.y,2,l.dm,1);snd(500,.15,'square',.03,200)}if(l.t<-.2)SPL.splice(i,1)}}
function spDraw(){var i;
 for(i=0;i<SPM.length;i++){var m=SPM[i],f=1-m.t/m.t0,n=14;for(var k=0;k<n;k++){var q=k/n*6.283;R(m.x+Math.cos(q)*m.r-1,m.y+Math.sin(q)*m.r*.7-1,2,1,'rgba(140,220,255,'+(.35+.5*f).toFixed(2)+')')}R(m.x-1,m.y-1,3,3,f>.7?'#ffffff':'#7fd8ff')}
 for(i=0;i<SPL.length;i++){var l=SPL[i],al=l.t>0?.25+.5*(1-l.t/l.t0):Math.max(0,1+l.t*5);for(var s=-80;s<=80;s+=3)R(l.x+Math.cos(l.a)*s,l.y+Math.sin(l.a)*s,l.t>0?1:2,l.t>0?1:2,'rgba(170,235,255,'+al.toFixed(2)+')')}
 for(i=0;i<SPB.length;i++){var b=SPB[i];R(b.x-3,b.y-3,7,7,'rgba(120,210,255,.28)');R(b.x-2,b.y-2,4,4,b.fm?(Math.floor(T*25)%2?'#9fe8ff':'#ffffff'):'#9fe8ff');R(b.x-1,b.y-1,2,2,'#ffffff')}
 alz.forEach(function(a){if(!a.sp||a.dead)return;if(a.st=='wind'){var p=1-a.t/a.T0;for(var k=0;k<12;k++){var q=k/12*6.283+T*4;R(a.x+Math.cos(q)*(14-p*8),a.y-8+Math.sin(q)*(14-p*8)*.7,2,2,'rgba(170,235,255,'+(.3+.6*p).toFixed(2)+')')}}
  if(a.st=='beam'){var x0=a.x,y0=a.y-6;for(var s2=4;s2<170;s2+=2){var bx=x0+Math.cos(a.ba)*s2,by=y0+Math.sin(a.ba)*s2;R(bx-2,by-2,4,4,'rgba(120,210,255,.35)');R(bx-1,by-1,2,2,'#e8fbff')}}
  if(a.st=='spin')for(var k9=0;k9<2;k9++)arcD(a.x,a.y-6,T*22+k9*3.14,1,8,20,'#9fe8ff',.6,1,1)})}
var _bxAU=allyUp;allyUp=function(a,dt){if(!a.sp)return _bxAU(a,dt);spUp(a,dt)};
var _bxSD=spiritDraw;spiritDraw=function(a){var y0=a.y;a.y-=a.z||0;try{_bxSD(a)}finally{a.y=y0}};
var _bxDB=drawBul;drawBul=function(){_bxDB();try{spDraw()}catch(e){}};
var _bxUP=update;update=function(dt){_bxUP(dt);if(state!='play')return;try{spUpAll(dt);if(!OW&&B&&!B.off)bxP2Up(dt);bxTalkUp(dt)}catch(e){}};
var _bxAT=admTick;admTick=function(dt){_bxAT(dt);if(state!='play'&&BXB.t>0)bxBub(0)};
var _bxWF=winFight;winFight=function(){_bxWF();SPB=[];SPM=[];SPL=[];BXF=[];BXM=[];bxBub(0)};
/* Hinweis im Geister-Menü */
var _bxASH=ashUI;ashUI=function(){_bxASH();try{var s=cls.querySelector('.h small');if(s)s.textContent='Einmal pro Bosskampf rufst du den Geist eines besiegten Bosses. Er kämpft etwa 25 Sekunden mit den Angriffen, die er selbst im Kampf hatte – nur schwächer.'}catch(e){}};
(function(){var st=document.createElement('style');st.textContent=
'#bxb{position:fixed;z-index:35;display:none;transform:translate(-50%,-100%);max-width:min(70vw,320px);padding:5px 9px 6px;background:rgba(10,8,12,.9);border:2px solid #4a3a2a;color:#efe3c8;font-family:"Pixelify Sans",monospace;font-size:13px;line-height:1.3;text-align:center;pointer-events:none;box-shadow:0 2px 0 #000;opacity:0;transition:opacity .18s}'+
'#bxb.on{opacity:1}#bxb b{display:block;font-size:10px;font-weight:400;letter-spacing:.5px;margin-bottom:1px}'+
'#bxb:after{content:"";position:absolute;left:50%;bottom:-8px;margin-left:-5px;border:5px solid transparent;border-top:5px solid #4a3a2a}';
document.head.appendChild(st)})();
