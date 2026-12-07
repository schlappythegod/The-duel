/* ===================== NEUE BOSS-ZWISCHENSEQUENZEN (komplett neu inszeniert) ===================== */
/* Ankunft im Profil · Schuss/Gegenschuss mit Heldenporträt · Machtentfaltung · Manga-Panels mit VS · Taumeln & Verwandlung · Finaler Schnitt */
var HREP={
 0:{r:'Dann breche ich es auf. Hinter dir liegt die Glut, die ich brauche.',d:'Ruh dich aus, Ritter. Dein Warten ist vorbei.'},
 1:{r:'Ich habe mich nicht verirrt. Ich bin deinetwegen hier.',d:'Dann leuchten sie eben für jemand anderen.'},
 2:{r:'Klein vielleicht. Aber ich stehe noch.',d:'Leg ihn ab, Riese. Den Rest trage ich.'},
 3:{r:'Dann weißt du ja schon, wie dieser Augenblick endet.',d:'Mein Schicksal schreibe ich selbst.'},
 10:{r:'Ich bin nicht zum Trinken gekommen.',d:'Deine Halle wird endlich still.'},
 11:{r:'Dann erinnere dich gut. Heute endet deine Geschichte.',d:'Schlaf, Alter. Das Feuer vergisst dich nicht.'},
 12:{r:'Ich halte es nicht nur. Ich weiß es auch zu führen.',d:'Ich nehme die Glut. Die Krone kannst du behalten.'},
 13:{r:'Mein Herz schlägt noch. Und es schlägt gegen dich.',d:'Spür ruhig den Frühling. Er kommt zurück.'},
 14:{r:'Dann rede, Donner. Ich höre nicht zu.',d:'Der Turm braucht keine Wache mehr.'},
 15:{r:'Ich tanze nicht. Aber ich führe.',d:'Ja. Und deine Blüten waren es auch.'}};
var HLOOK={p:{h:'#f0c860',hd:'#b8862a',hl:'#fff0b0',ir:'#3a7ad8'},m:{h:'#dfe4f0',hd:'#9aa2bc',hl:'#ffffff',ir:'#9a5ae0'},s:{h:'#2a2a36',hd:'#15151c',hl:'#4a4a5e',ir:'#ffb02a'},
 b:{h:'#c0502a',hd:'#7a2a1a',hl:'#ff8a5a',ir:'#4ab05a'},j:{h:'#7a4a24',hd:'#4a2a12',hl:'#b8784a',ir:'#5aa03a'},c:{h:'#f6e6a0',hd:'#c8aa5a',hl:'#fffbe0',ir:'#d8a020'},d:{h:'#1c1418',hd:'#0a0608',hl:'#4a3a40',ir:'#ff6a2a'}};
var PCACHE={};function pth(d){return PCACHE[d]||(PCACHE[d]=new Path2D(d))}
function pf(d,c,st){var p=pth(d);if(c){cx.fillStyle=c;cx.fill(p)}if(st!==0){cx.strokeStyle='#16121e';cx.lineWidth=st||1.6;cx.stroke(p)}}
function hpS(d,c,w){cx.strokeStyle=c;cx.lineWidth=w;cx.stroke(pth(d))}
function hk(){return(typeof C!='undefined'&&C&&C.k)||(typeof PSEL!='undefined'&&PSEL)||'p'}
function hName(){var k=hk();return(typeof CN!='undefined'&&CN[k])||'Held'}
/* ---------- Heldenporträt (Vektor, Anime-Stil) ---------- */
function heroEye(L,o){var irD=shH(L.ir,.55),irL=shH(L.ir,1.5);
 if(o.blink){hpS('M -19 3 Q -11 7 -4 3','#16121e',2.2);return}
 var ew='M -19 2 Q -15 -5 -6 -4 Q -3 -1 -4 5 Q -11 8 -18 5 Z';pf(ew,'#ffffff',0);
 cx.save();cx.clip(pth(ew));cx.fillStyle=L.ir;cx.beginPath();cx.ellipse(-10.5+(o.lx||0),1.6,4.7,6.2,0,0,6.283);cx.fill();cx.fillStyle=irD;cx.beginPath();cx.ellipse(-10.5+(o.lx||0),-1,4.7,3.6,0,0,6.283);cx.fill();
 cx.fillStyle=irL;cx.beginPath();cx.ellipse(-10.5+(o.lx||0),4.6,3,1.6,0,0,6.283);cx.fill();cx.fillStyle='#16121e';cx.beginPath();cx.ellipse(-10.5+(o.lx||0),1.8,2,3,0,0,6.283);cx.fill();
 cx.fillStyle='#ffffff';cx.beginPath();cx.arc(-12.4+(o.lx||0),-1.4,1.7,0,6.283);cx.fill();cx.beginPath();cx.arc(-8.8+(o.lx||0),4.3,.9,0,6.283);cx.fill();cx.restore();
 hpS('M -20.5 3.5 Q -15 -6.5 -5 -5.5 Q -2.5 -4 -2 -1','#16121e',2.6);hpS('M -20.5 3.5 L -23 1.2','#16121e',1.6);hpS('M -17 6.6 Q -11 8.4 -6 6.4','rgba(22,18,30,.5)',.8)}
function heroBust(x,y,u,o){o=o||{};var k=o.k||hk(),L=HLOOK[k]||HLOOK.p,Cc=(typeof CL!='undefined'&&CL[k])||{tc:'#c9a23a',tl:'#f2d57a',cp:'#7a1a1a'},A=Cc.tc,Al=Cc.tl,Cp=Cc.cp,sk='#f6d2b0',skd='#dca27c';
 cx.save();cx.translate(x,y);cx.scale(u*(o.flip?-1:1),u);cx.lineJoin='round';cx.lineCap='round';
 // Rumpf
 if(k=='c'||k=='m')pf('M -34 -18 Q -42 22 -32 48 L 32 48 Q 42 22 34 -18 Z',L.hd);
 pf('M -74 130 L -66 72 Q -58 52 -30 46 L -12 40 L 12 40 Q 40 46 58 54 Q 70 64 74 130 Z',A);
 pf('M -64 84 Q -54 62 -32 54 L -30 62 Q -48 68 -56 88 Z',Al,0);pf('M 40 56 Q 58 62 64 84 L 58 86 Q 52 68 38 62 Z',shH(A,.7),0);
 pf('M -30 46 Q -18 62 0 64 Q 18 62 30 46 L 14 38 L -14 38 Z',Cp);
 if(k=='p'||k=='c')pf('M -6 70 L 6 70 L 6 100 L -6 100 Z M -16 80 L 16 80 L 16 88 L -16 88 Z',k=='p'?'#c0392b':'#e0b040',1);
 if(k=='d')pf('M -20 76 Q 0 66 20 76 Q 10 84 0 96 Q -10 84 -20 76 Z','#2a1a1a',1);
 if(k=='j')hpS('M -50 60 L 30 120','#5a3a1a',5);
 // Hals + Gesicht
 pf('M -10 20 L -9 42 Q 0 48 9 42 L 10 20 Z',skd);
 pf('M -27 -2 Q -34 -5 -33 4 Q -32 13 -25 12 Z',sk);pf('M 27 -2 Q 34 -5 33 4 Q 32 13 25 12 Z',skd);
 pf('M -27 -14 Q -28 8 -20 20 Q -10 33 0 36 Q 10 33 20 20 Q 28 8 27 -14 Q 26 -40 0 -42 Q -26 -40 -27 -14 Z',sk);
 pf('M 27 -14 Q 28 8 20 20 Q 10 33 0 36 Q 12 24 16 8 Q 19 -4 27 -14 Z',skd,0);
 if(k=='b'){hpS('M -20 9 L -12 11 M -21 13 L -13 15','#c0392b',1.6);hpS('M 14 -8 L 21 12','#a04a3a',1.4)}
 // Augen
 heroEye(L,o);cx.save();cx.scale(-1,1);heroEye(L,o);cx.restore();
 var bw=o.mood=='calm'?'M -19 -12 Q -12 -15 -5 -12':'M -20 -13 Q -12 -14 -5 -8';hpS(bw,L.hd,2.4);cx.save();cx.scale(-1,1);hpS(bw,L.hd,2.4);cx.restore();
 hpS('M 1 10 L -1.2 14.5 L 1.8 14.5',skd,1.1);
 if(k!='s'){if(o.talk)pf('M -5 22 Q 0 21 5 22 Q 3.5 28.5 0 28.5 Q -3.5 28.5 -5 22 Z','#6a1a24',1);else if(o.mood=='calm')hpS('M -6 22 Q 0 26.5 6 22','#5a2a2a',1.5);else hpS('M -5 23 Q 0 24.4 5 23','#5a2a2a',1.4)}
 // Haare / Kopfbedeckung
 var bangs='M -30 -8 Q -35 -42 -6 -47 Q 24 -50 31 -24 Q 33 -14 29 -6 Q 27 -14 21 -20 Q 23 -11 19 -3 Q 15 -14 9 -21 Q 10 -11 6 -2 Q 2 -14 -3 -22 Q -3 -12 -8 -3 Q -10 -14 -15 -21 Q -15 -11 -19 -4 Q -21 -13 -24 -18 Q -25 -10 -30 -8 Z';
 if(k=='s'||k=='j'){var hc=k=='s'?'#1c2028':'#3a6a3a',he=k=='s'?'#3a4256':'#6aa86a';pf(bangs,L.h);
  pf('M -42 46 Q -46 -8 -32 -40 Q -12 -64 14 -58 Q 42 -48 44 -6 Q 46 22 42 46 L 31 46 Q 34 2 29 -22 Q 16 -44 0 -44 Q -22 -42 -30 -18 Q -34 8 -31 46 Z',hc);hpS('M -30 -18 Q -22 -42 0 -44 Q 16 -44 29 -22',he,2);
  if(k=='s'){pf('M -29 13 Q 0 22 29 13 L 31 38 Q 0 48 -31 38 Z','#a02020');hpS('M -22 24 Q 0 30 22 24','#d04040',1.4)}
  else pf('M 32 -30 Q 54 -62 46 -86 Q 40 -60 26 -36 Z','#d04040')}
 else if(k=='m'){pf('M -31 -10 Q -37 22 -28 42 L -21 40 Q -25 14 -23 -4 Z',L.h);pf('M 31 -10 Q 37 22 28 42 L 21 40 Q 25 14 23 -4 Z',L.hd);pf(bangs,L.h);
  pf('M -31 -32 Q -10 -62 12 -96 Q 21 -100 27 -90 Q 23 -62 31 -34 Z','#4a2a80');pf('M 12 -96 Q 21 -100 27 -90 Q 23 -62 31 -34 L 14 -36 Q 14 -64 12 -96 Z','#2a1450',0);
  pf('M -54 -26 Q 0 -46 54 -26 Q 0 -12 -54 -26 Z','#4a2a80');pf('M -31 -33 Q 0 -41 31 -35 L 31 -28 Q 0 -34 -31 -26 Z','#e0b040');kStar(10,-62,4.5)}
 else if(k=='c'){pf('M -31 -10 Q -38 26 -30 46 L -22 44 Q -26 16 -24 -4 Z',L.h);pf('M 31 -10 Q 38 26 30 46 L 22 44 Q 26 16 24 -4 Z',L.hd);pf(bangs,L.h);
  pf('M -25 -30 Q -27 -72 0 -88 Q 27 -72 25 -30 Q 0 -38 -25 -30 Z','#f0ead0');pf('M 0 -88 Q 27 -72 25 -30 Q 12 -34 4 -34 Q 8 -62 0 -88 Z','#b8ae88',0);
  pf('M -3 -74 L 3 -74 L 3 -40 L -3 -40 Z M -11 -62 L 11 -62 L 11 -56 L -11 -56 Z','#e0b040',1);pf('M -25 -36 Q 0 -44 25 -36 L 25 -30 Q 0 -38 -25 -30 Z','#e0b040',1)}
 else if(k=='b'){pf('M -31 -4 L -46 -20 L -31 -26 L -40 -48 L -18 -41 L -14 -62 L 0 -47 L 12 -64 L 18 -43 L 40 -52 L 31 -28 L 46 -18 L 31 -6 Z',L.h);pf(bangs,L.h);
  pf('M -31 -26 Q 0 -34 31 -26 L 31 -17 Q 0 -25 -31 -17 Z','#5a5a62');pf('M -30 -24 Q -52 -32 -54 -56 Q -44 -38 -28 -31 Z','#e8dcc0');pf('M 30 -24 Q 52 -32 54 -56 Q 44 -38 28 -31 Z','#b8a888')}
 else if(k=='d'){pf(bangs,L.h);pf('M -34 -18 Q -36 -56 0 -58 Q 36 -56 34 -18 Q 18 -30 0 -30 Q -18 -30 -34 -18 Z','#9a3a2a');pf('M -34 -18 L -36 10 Q -31 14 -27 8 L -28 -16 Z','#9a3a2a');pf('M 34 -18 L 36 10 Q 31 14 27 8 L 28 -16 Z','#6a2418');
  pf('M -24 -46 Q -48 -60 -44 -88 Q -36 -64 -14 -52 Z','#2a1a1a');pf('M 24 -46 Q 48 -60 44 -88 Q 36 -64 14 -52 Z','#2a1a1a');pf('M -3 -58 L 3 -58 L 2 -30 L -2 -30 Z','#d86a3a',0)}
 else{pf(bangs,L.h);pf('M 0 -56 Q 22 -80 50 -66 Q 36 -67 26 -59 Q 36 -57 42 -46 Q 22 -55 6 -51 Z','#c0392b');
  pf('M -33 -20 Q -34 -57 0 -58 Q 34 -57 33 -20 Q 18 -31 0 -31 Q -18 -31 -33 -20 Z','#c9a23a');pf('M -24 -44 Q -8 -54 10 -52 L 10 -48 Q -8 -50 -22 -40 Z','#f2d57a',0);
  pf('M -33 -20 L -35 10 Q -30 14 -26 8 L -27 -16 Z','#c9a23a');pf('M 33 -20 L 35 10 Q 30 14 26 8 L 27 -16 Z','#8a6a1a');pf('M -3 -58 L 3 -58 L 3 -31 L -3 -31 Z','#f2d57a',1)}
 if(k!='s'&&k!='j'&&k!='d'&&k!='p'&&k!='b')pf('M -18 -38 Q -4 -44 12 -40 L 11 -37 Q -4 -40 -17 -35 Z',L.hl,0);
 else if(k=='b')pf('M -16 -40 Q -4 -46 10 -42 L 9 -39 Q -4 -42 -15 -37 Z',L.hl,0);
 cx.restore()}
function kStar(x,y,r){var d='';for(var i=0;i<10;i++){var a=-1.5708+i*.6283,rr=i%2?r*.45:r;d+=(i?'L ':'M ')+(x+Math.cos(a)*rr).toFixed(2)+' '+(y+Math.sin(a)*rr).toFixed(2)+' '}pf(d+'Z','#ffe14a',.8)}
/* ---------- Hilfen ---------- */
function fitK(A,fw,fh){var k=Math.min(W*fw/(A.w*CZ),H*fh/(A.h*CZ));return Math.max(.5,Math.min(6,Math.floor(k*2)/2))}
function ease(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
function heroSide(x,gy,z,walk,flip,white){var zz=z,x0=x;cx.save();if(flip){cx.translate(x,0);cx.scale(-1,1);x=0}heroAt('s',walk?Math.floor(T*9)%4:0,x,gy-9*zz*CZ,zz,white);cx.restore();cx.fillStyle='rgba(0,0,0,.35)';cx.beginPath();cx.ellipse(x0,gy,7*zz*CZ,2*zz*CZ,0,0,6.283);cx.fill()}
function lcHex(e){var c=(e&&e.lc||'255,220,180').split(',').map(Number);return'#'+((1<<24)+(c[0]<<16)+(c[1]<<8)+c[2]).toString(16).slice(1)}
function fgDust(e,cam,a){for(var i=0;i<18;i++){var x=wrapX(hsh(i,1,44)*W*1.3-cam.x*2.2,W*1.3)-W*.15,y=H*(.9+hsh(i,2,44)*.1),r=H*(.03+hsh(i,3,44)*.05);disc(x,y,r,'rgba(6,4,8,'+a+')')}}
var VSC=null;function bustCrop(D,p2,K,m){if(!VSC)VSC=mkc(4,4);var c0=cx;cx=VSC.getContext('2d');try{bossBust(D,p2,0,0,K,m)}finally{cx=c0}return bossBust.c}
function eyeC(A,K){var sx=Math.round((A.fc[0]-A.cw/2)*K),sy=Math.max(0,Math.round((A.fc[1]-A.ch/2)*K)),ex=0,ey=0,n=0;(A.ey||[]).forEach(function(q){ex+=q[0];ey+=q[1];n++});if(!n)return[A.cw*K/2,A.ch*K*.4];return[ex/n*K-sx,ey/n*K-sy]}
function onceAt(s,key,t,at,f){if(t>=at&&!s[key]){s[key]=1;f()}}
/* ---------- Einstellungen ---------- */
function scArrive(e,D,t,s,o){o=o||{};AN.k='est';AN.t=t;var cam={x:t*10-12},hz=envHz(),gy=Math.round(H*(LAND?.93:.87)),A=D.A,kb=fitK(A,LAND?.32:.66,LAND?.62:.46),bx=W*(LAND?.7:.64)-cam.x*.35,rv=o.lit||t>1.75;
 envDraw(e,cam,.1);
 addG(function(){rgl(bx,gy-A.h*kb*CZ*.5,A.h*kb*CZ*1.1,e.lc,rv?.26:.16);for(var i=0;i<5;i++){var a=-1.5708+(i-2)*.32+Math.sin(T*.5+i)*.04,Rr=H*.9;cx.fillStyle='rgba('+e.lc+','+(.05+.03*Math.sin(T+i)).toFixed(3)+')';cx.beginPath();cx.moveTo(bx,gy-A.h*kb*CZ*.6);cx.lineTo(bx+Math.cos(a-.06)*Rr,gy+Math.sin(a-.06)*Rr);cx.lineTo(bx+Math.cos(a+.06)*Rr,gy+Math.sin(a+.06)*Rr);cx.fill()}});
 if(!rv)bossLit(D,0,bx,gy,kb,{sil:'#05030a'});else bossLit(D,0,bx,gy,kb,{rim:lcHex(e)});
 if(!o.lit&&t>1.75&&t<2.1)R(0,0,W,H,'rgba(255,250,240,'+((2.1-t)*1.6).toFixed(2)+')');
 if(s)onceAt(s,'_ig',t,1.75,function(){snd(70,.6,'sawtooth',.08,40);shake=4});
 var u=o.lit?1:Math.min(1,t/2.3),hx=W*(-.12+(LAND?.4:.32)*ease(u));heroSide(hx,gy,LAND?1.6:1.3,u<1&&u>0);
 envWx(e,cam);fgDust(e,cam,.85)}
function scBTalk(e,D,p2,t,s,j){AN.k='talk';AN.t=t;AN.j=j;var cam={x:30+j*40+t*5},A=D.A,K=bustK(A),bx=Math.round(W*.5),by=Math.round(H*(LAND?.43:.47)),ec=p2?'255,60,40':e.lc;
 envDraw(e,cam,.62);
 cx.save();cx.globalAlpha=.5;cx.fillStyle=cg(0,H,['rgba('+ec+',0)','rgba('+ec+',.45)','rgba('+ec+',0)']);cx.beginPath();cx.moveTo(0,H*.62);cx.lineTo(W,H*.22);cx.lineTo(W,H*.5);cx.lineTo(0,H*.9);cx.fill();cx.restore();
 addG(function(){rgl(bx,by-A.ch*K*.15,A.cw*K*.62,ec,.3+.05*Math.sin(T*2))});
 disc(bx,by-A.ch*K*.12,A.cw*K*.42,'rgba('+ec+',.18)');
 for(var i=0;i<26;i++){var ph=(T*.25+hsh(i,1,55))%1,x=W*hsh(i,2,55),y=H*(1-ph);R(x,y,CZ,CZ*2,'rgba('+ec+','+(.6*(1-ph)).toFixed(2)+')')}
 var typing=CUT&&CUT.t*30<(s.txt||'').length,m=typing&&Math.floor(T*8)%2,push=Math.round(Math.min(1,t/3)*4*CZ);
 bossBust(D,p2,bx,by-push,K,m);envWx(e,cam)}
function scHTalk(e,D,t,s,mood){AN.k='htalk';AN.t=t;var cam={x:-70+t*4},A=D.A;envDraw(e,cam,.3);
 var kb=Math.max(.5,fitK(A,.34,.3)*.5),bx=W*(LAND?.78:.74),by=H*(LAND?.7:.6);cx.save();cx.globalAlpha=.75;bossLit(D,0,bx,by,kb,{sil:'#0c0812',ns:1});cx.restore();
 addG(function(){rgl(W*.2,H*.2,H*.5,e.lc,.22)});
 var u=LAND?H*.0062:W*.0118,hx=W*(LAND?.36:.42),hy=H*(LAND?.5:.56)+Math.round((1-Math.min(1,t/.4))*H*.04);
 cx.save();
 var typing=CUT&&CUT.t*30<(s.txt||'').length;heroBust(hx,hy,u,{talk:typing&&Math.floor(T*9)%2,blink:(T%3.3)<.12,mood:mood});cx.restore();
 envWx(e,cam)}
function scPower(e,D,t,s,p2){AN.k='pow';AN.t=t;var A=D.A,sh=Math.min(1,t/1.6)*3*CZ,cam={x:(Math.random()-.5)*sh},gy=Math.round(H*(LAND?.95:.9)),kb=fitK(A,LAND?.42:.82,LAND?.72:.56),bx=W/2+(Math.random()-.5)*sh,c=p2?'255,70,40':e.lc;
 envDraw(e,cam,.45);if(s)onceAt(s,'_rb',t,0,function(){snd(45,1.6,'sawtooth',.1,30);snd(90,1.2,'triangle',.06,60)});
 var bh=A.h*kb*CZ,bw=A.w*kb*CZ,g=Math.min(1,t/1.2);
 addG(function(){rgl(bx,gy-bh*.5,bh*(.8+.3*g),c,.25+.2*g);cx.fillStyle=cg(0,gy,['rgba('+c+',0)','rgba('+c+','+(.18*g).toFixed(2)+')']);cx.fillRect(bx-bw*.45*g,0,bw*.9*g,gy)});
 for(var i=0;i<11;i++){var a=Math.PI+(i/10)*Math.PI,len=(W*.15+W*.5*hsh(i,1,66))*g,x2=bx+Math.cos(a)*len,y2=gy+Math.abs(Math.sin(a))*len*.18+H*.01;cx.strokeStyle='rgba('+c+',.9)';cx.lineWidth=CZ*1.5;cx.beginPath();cx.moveTo(bx,gy);cx.lineTo((bx+x2)/2+(hsh(i,2,66)-.5)*W*.06,(gy+y2)/2);cx.lineTo(x2,y2);cx.stroke()}
 for(i=0;i<14;i++){var ph=((t*.6+hsh(i,3,66))%1),rx=bx+(hsh(i,4,66)-.5)*W*.9,ry=gy-ph*H*.6,rs=CZ*(2+hsh(i,5,66)*4);ePoly([[rx-rs,ry],[rx-rs*.3,ry-rs],[rx+rs,ry-rs*.4],[rx+rs*.6,ry+rs*.6]],'#1a1214')}
 bossLit(D,p2?1:0,bx,gy,kb,{rim:p2?'#ff3b2f':lcHex(e)});
 addG(function(){for(var i=0;i<44;i++){var ph=(T*1.3+hsh(i,6,66))%1,x=bx+(hsh(i,7,66)-.5)*bw*1.1+Math.sin(T*6+i)*CZ*2,y=gy-bh*(.1+.9*hsh(i,8,66))-ph*bh*.4;R(x,y,CZ*(1+(i%3)),CZ*(2+(i%4)),'rgba('+c+','+(1-ph).toFixed(2)+')')}});
 envWx(e,cam)}
function vsPolys(){var tY=H*.09,bY=H*.885,h=bY-tY;if(LAND){var w3=W/3,s=W*.04;return[[[0,tY],[w3+s,tY],[w3-s,bY],[0,bY]],[[w3+s,tY],[2*w3+s,tY],[2*w3-s,bY],[w3-s,bY]],[[2*w3+s,tY],[W,tY],[W,bY],[2*w3-s,bY]]]}
 var a=tY+h*.33,b=tY+h*.62,d=H*.035;return[[[0,tY],[W,tY],[W,a-d],[0,a+d]],[[0,a+d],[W,a-d],[W,b+d],[0,b-d]],[[0,b-d],[W,b+d],[W,bY],[0,bY]]]}
function pBox(P){var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;P.forEach(function(p){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])});return{x:x0,y:y0,w:x1-x0,h:y1-y0,cx:(x0+x1)/2,cy:(y0+y1)/2}}
function scVS(e,D,t,s,mini,p2){AN.k='vs';AN.t=t;var A=D.A,PS=vsPolys(),ec=p2?'255,60,40':e.lc,i;R(0,0,W,H,'#08060c');spdLines(W/2,H/2,'rgba('+ec+',1)',40,H*.08,.16);
 if(s)onceAt(s,'_v1',t,.02,function(){snd(300,.12,'square',.05,600)});if(s)onceAt(s,'_v2',t,.16,function(){snd(340,.12,'square',.05,700)});if(s)onceAt(s,'_v3',t,.3,function(){snd(80,.5,'sawtooth',.1,40);shake=5});
 for(i=0;i<3;i++){var d0=i*.14,u=ease((t-d0)/.22);if(u<=0)continue;var P=PS[i],bb=pBox(P),dx=LAND?0:(i==1?-1:1)*(1-u)*W,dy=LAND?(i==1?-1:1)*(1-u)*H:0;
  cx.save();cx.translate(dx,dy);cx.beginPath();P.forEach(function(p,q){q?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1])});cx.closePath();cx.save();cx.clip();
  if(i==0){R(bb.x,bb.y,bb.w,bb.h,'rgb('+ec+')');spdLines(bb.cx,bb.cy,'#000000',30,Math.min(bb.w,bb.h)*.3,.3);var K=bustK(A),Cc=bustCrop(D,p2,K,0),E=eyeC(A,K),z=Math.max(1.5,Math.min(bb.w/(A.cw*K*.55),bb.h/(A.ch*K*.32))),cw2=bb.w/z,ch2=bb.h/z,pan=(1-ease(t/1.4))*cw2*.08;
   cx.imageSmoothingEnabled=false;cx.drawImage(Cc,E[0]-cw2/2+pan,E[1]-ch2/2,cw2,ch2,bb.x,bb.y,bb.w,bb.h);
   var ec2=p2?(A.ec2||'#ff3b2f'):(A.ec||D.ec||'#ffd24a');addG(function(){(A.ey||[]).forEach(function(q){var sx=Math.round((A.fc[0]-A.cw/2)*K),sy=Math.max(0,Math.round((A.fc[1]-A.ch/2)*K));var x=bb.x+(q[0]*K-sx-(E[0]-cw2/2+pan))*z,y=bb.y+(q[1]*K-sy-(E[1]-ch2/2))*z;rgl(x,y,K*z*1.6,rgbS(ec2),.55)})})}
  else if(i==1){var hc=(typeof CL!='undefined'&&CL[hk()])||{tc:'#c9a23a'};R(bb.x,bb.y,bb.w,bb.h,hc.tc);R(bb.x,bb.y,bb.w,bb.h,'rgba(0,0,0,.25)');spdLines(bb.cx,bb.cy,'#000000',26,Math.min(bb.w,bb.h)*.35,.25);
   var uu=LAND?bb.h/64:bb.h/52;heroBust(bb.cx+(LAND?0:-W*.02)+(1-ease((t-.14)/1.2))*W*.03,bb.cy+uu*(LAND?20:8),uu,{blink:0})}
  else{envDraw(e,{x:t*8},.25);var kb=fitK(A,LAND?.3:.7,LAND?.62:.3);bossLit(D,p2?1:0,bb.cx,bb.y+bb.h*.97,kb,{rim:p2?'#ff3b2f':lcHex(e)});spdLines(bb.cx,bb.cy,'#000000',24,Math.min(bb.w,bb.h)*.5,.3)}
  cx.restore();cx.lineWidth=CZ*3;cx.strokeStyle='#c9a23a';cx.stroke();cx.lineWidth=CZ;cx.strokeStyle='#16121e';cx.stroke();cx.restore()}
 if(t>.55){var vu=ease((t-.55)/.15),sz=H*(LAND?.2:.11)*(2.4-1.4*vu),vx=LAND?W*.5:W*.74,vy=LAND?H*.5:PS[1][1][1]-H*.005;cx.save();cx.globalAlpha=Math.min(1,vu*1.5);cx.translate(vx,vy);cx.font='bold '+Math.round(sz)+'px "Pixelify Sans",monospace';cx.textAlign='center';cx.textBaseline='middle';
  cx.lineJoin='round';cx.lineWidth=sz*.16;cx.strokeStyle='#0a080c';cx.strokeText('VS',0,0);var vg=cx.createLinearGradient(0,-sz*.45,0,sz*.45);vg.addColorStop(0,p2?'#ffd0c0':'#fff0b0');vg.addColorStop(.5,p2?'#e03a2a':'#d4a73a');vg.addColorStop(1,p2?'#5a0a08':'#6a4210');cx.fillStyle=vg;cx.fillText('VS',0,0);cx.restore();
  if(t<.64)AN.imp=p2?2:1;if(s)onceAt(s,'_vs',t,.55,function(){snd(60,.8,'sawtooth',.12,30);snd(500,.3,'square',.05,120);shake=8})}}
function scStagger(e,D,t,s){AN.k='kneel';AN.t=t;var cam={x:0},gy=Math.round(H*(LAND?.93:.87)),A=D.A,kb=fitK(A,LAND?.32:.66,LAND?.62:.46),kn=Math.min(1,Math.max(0,(t-.55)/.3)),kx=(1-Math.exp(-t*6))*W*.08,bx=W*(LAND?.7:.67)+kx+(Math.random()-.5)*CZ*2*(t<.6?2:kn);
 envDraw(e,cam,.3+.15*kn);if(s)onceAt(s,'_hit',t,0,function(){snd(140,.3,'square',.1,60);shake=7});
 bossLit(D,0,bx,gy+kn*A.h*kb*CZ*.12,kb,{white:t<.12||(t>.55&&Math.floor(T*14)%5==0)});
 for(var i=0;i<22;i++){var ph=Math.min(1,t*1.6),a=hsh(i,1,71)*6.283,r=ph*W*(.08+.2*hsh(i,2,71));R(bx-A.w*kb*CZ*.2+Math.cos(a)*r,gy-A.h*kb*CZ*.55+Math.sin(a)*r,CZ*2,CZ*2,i%2?'#ffffff':'#ffd24a')}
 heroSide(W*(LAND?.26:.18),gy,LAND?1.6:1.3,0);if(t>.55&&Math.floor(T*8)%5==0)R(0,0,W,H,'rgba(255,30,20,.14)');envWx(e,cam)}
function scTransform(e,D,t,s){AN.k='p2';AN.t=t;AN.noimp=1;var A=D.A,gy=Math.round(H*(LAND?.95:.88)),kb=fitK(A,LAND?.4:.78,LAND?.7:.5),bx=W/2,fin=t>1.35,bh=A.h*kb*CZ;
 envDraw(e,{x:0},.55);if(s)onceAt(s,'_tf',t,0,function(){snd(50,2,'sawtooth',.1,200)});if(s)onceAt(s,'_tf2',t,1.35,function(){snd(40,1,'sawtooth',.14,25);shake=10});
 var pw=Math.min(1,t/1.3);addG(function(){cx.fillStyle=cg(0,gy,['rgba(255,60,40,0)','rgba(255,90,60,'+(.35*pw).toFixed(2)+')']);cx.fillRect(bx-W*.22*pw,0,W*.44*pw,gy);rgl(bx,gy-bh*.5,bh,'255,50,30',.2+.25*pw)});
 var ph=Math.sin(t*t*26)>0;if(fin)bossLit(D,1,bx,gy,kb,{rim:'#ff3b2f'});else if(ph)bossLit(D,1,bx,gy,kb,{rim:'#ffffff'});else bossLit(D,0,bx,gy,kb,{white:Math.floor(T*20)%2});
 for(var i=0;i<16;i++){var a=T*2.2+i*.393,r=bh*(.55+.12*Math.sin(T*3+i)),x=bx+Math.cos(a)*r*.8,y=gy-bh*.5+Math.sin(a)*r*.35,ss=CZ*3;ePoly([[x,y-ss*1.6],[x+ss*.6,y],[x,y+ss*1.6],[x-ss*.6,y]],i%2?'#ff3b2f':'#ffb347')}
 if(t>1.35&&t<1.48)AN.imp=2;envWx(e,{x:0})}
function scFinal(e,D,t,s){AN.k='fin';AN.t=t;var cam={x:0},gy=Math.round(H*(LAND?.93:.87)),A=D.A,kb=fitK(A,LAND?.32:.66,LAND?.62:.46),bx=W*(LAND?.62:.6),z=LAND?1.6:1.3,bh=A.h*kb*CZ,bw=A.w*kb*CZ;
 envDraw(e,cam,.25+(t>.42?.35:0));var x0=W*.14,x1=W*(LAND?.9:.88),u=ease((t-.22)/.16),hx=x0+(x1-x0)*u;
 bossLit(D,D.mini?0:1,bx,gy,kb,{white:t>.42&&t<.6});
 if(t>.22&&t<.5)for(var g=1;g<6;g++){var gx=x0+(x1-x0)*ease((t-.22-g*.025)/.16);cx.save();cx.globalAlpha=.5-g*.08;heroSide(gx,gy,z,0,0,1);cx.restore()}
 heroSide(hx,gy,z,0,t>.42);
 if(s)onceAt(s,'_sl',t,.36,function(){snd(1400,.18,'sawtooth',.08,200);snd(90,.5,'square',.08,40)});
 if(t>.4){var sp=ease((t-.4)/.1),cxp=bx,cyp=gy-bh*.5,L2=Math.max(bw,bh)*.9,a=-.55;cx.save();cx.translate(cxp,cyp);cx.rotate(a);cx.fillStyle='#16121e';cx.fillRect(-L2*sp,-CZ*3,2*L2*sp,CZ*6);cx.fillStyle='#ffffff';cx.fillRect(-L2*sp,-CZ*1.5,2*L2*sp,CZ*3);cx.restore();
  if(t>.6)for(var i=0;i<26;i++){var ph=Math.min(1,(t-.6)*1.2),aa=a+(hsh(i,1,81)>.5?1.5708:-1.5708)+(hsh(i,2,81)-.5)*.6,r=ph*W*(.05+.3*hsh(i,3,81)),pp=(hsh(i,4,81)-.5)*L2*1.4;disc(cxp+Math.cos(a)*pp+Math.cos(aa)*r,cyp+Math.sin(a)*pp+Math.sin(aa)*r,CZ*(1+2*hsh(i,5,81))*(1-ph*.6),'#16121e')}}
 if(t>.44&&t<.56)AN.imp=1;envWx(e,cam)}
function scFade(e,D,t,s){AN.k='death';AN.t=t;var cam={x:t*2},p2=!D.mini,A=D.A,K=bustK(A),bx=Math.round(W*.5),by=Math.round(H*(LAND?.42:.46)),need=cutNeed(s),pg=.7*Math.max(0,Math.min(1,(t-1)/Math.max(1,need-1.5)));
 envDraw(e,cam,.35);addG(function(){rgl(W*.5,-H*.1,H*.9,'255,240,210',.16);for(var i=0;i<6;i++){var a=1.2+i*.12,Rr=H*1.3;cx.fillStyle='rgba(255,240,210,'+(.04+.02*Math.sin(T+i)).toFixed(3)+')';cx.beginPath();cx.moveTo(W*.3,-H*.05);cx.lineTo(W*.3+Math.cos(a-.04)*Rr,-H*.05+Math.sin(a-.04)*Rr);cx.lineTo(W*.3+Math.cos(a+.04)*Rr,-H*.05+Math.sin(a+.04)*Rr);cx.fill()}});
 var typing=CUT&&CUT.t*30<(s.txt||'').length,m=typing&&Math.floor(T*6)%2;bossBust(D,p2,bx,by,K,m,pg);
 addG(function(){for(var i=0;i<40;i++){var ph=(T*.25+hsh(i,1,77))%1,x=bx+(hsh(i,2,77)-.5)*A.cw*K*1.2+Math.sin(T+i)*CZ*3,y=by+A.ch*K*.35-ph*H*.6;R(x,y,CZ,CZ,'rgba('+e.lc+','+((1-ph)*Math.max(.25,pg)).toFixed(2)+')')}});envWx(e,cam)}
function scAfter(e,D,t,s){AN.k='htalk';AN.t=t;var cam={x:-20+t*3};envDraw(e,cam,.2);addG(function(){rgl(W*.7,H*.35,H*.5,e.lc,.25);for(var i=0;i<30;i++){var ph=(T*.2+hsh(i,1,88))%1,x=W*(.55+.35*hsh(i,2,88))+Math.sin(T+i)*CZ*4,y=H*(.8-ph*.8);R(x,y,CZ,CZ*2,'rgba('+e.lc+','+(1-ph).toFixed(2)+')')}});
 var u=LAND?H*.0062:W*.0118,typing=CUT&&CUT.t*30<(s.txt||'').length;cx.save();heroBust(W*(LAND?.34:.4),H*(LAND?.5:.56),u,{talk:typing&&Math.floor(T*9)%2,blink:(T%3.1)<.12,mood:'calm'});cx.restore();envWx(e,cam)}
/* ---------- Ablauf ---------- */
function cutShots(k){var o=CUTO||{},D=o.D||(B&&B.D),ix=o.ix!=null?o.ix:(B&&B.ix),L=[],TK=(D&&BTALK[ix])||{},HR=HREP[ix]||{},e=ENVS[BENV[ix]]||ENVS.tor,nm=D&&D.n,wc=D&&bcol(D),hn=hName(),hc=((typeof CL!='undefined'&&CL[hk()])||{}).tl||'#ffd24a';
 function S(x){x.e=e;L.push(x)}
 if(k=='boss'&&D&&D.A){var lore=(STORY[ix]||[])[0]||'',bl=TK.i||[];
  S({d:3.4,txt:lore,f:function(t,s){scArrive(e,D,t,s)}});
  if(bl[0])S({txt:bl[0],who:nm,wc:wc,talk:1,f:function(t,s){scBTalk(e,D,0,t,s,0)}});
  if(HR.r)S({txt:HR.r,who:hn,wc:hc,talk:1,f:function(t,s){scHTalk(e,D,t,s)}});
  for(var q=1;q<bl.length;q++)(function(q){S({txt:bl[q],who:nm,wc:wc,talk:1,f:function(t,s){scBTalk(e,D,0,t,s,q)}})})(q);
  S({d:1.9,f:function(t,s){scPower(e,D,t,s,0)}});
  S({d:2.9,card:'<div class=vsd><div class=bn>'+nm+'</div><div class=bl></div><div class=bs>'+(D.sub||'')+'</div></div>',vs:1,f:function(t,s){scVS(e,D,t,s,0,0)}});
  if(HINT[ix]&&!o.demo)S({txt:HINT[ix],who:'Mara',wc:'#e8b0ff',port:'mara',f:function(t){scArrive(e,D,3+t,null,{lit:1})}});return L}
 if(k=='mini'&&D&&D.A){S({d:2.6,f:function(t,s){scArrive(e,D,t*1.2,s)}});if(TK.i)S({txt:TK.i[0],who:nm,wc:wc,talk:1,f:function(t,s){scBTalk(e,D,0,t,s,0)}});
  S({d:2.5,card:'<div class=vsd><div class=bn>'+nm+'</div><div class=bl></div><div class=bs>Feldboss</div></div>',vs:1,f:function(t,s){scVS(e,D,t,s,1,0)}});return L}
 if(k=='p2'&&D&&D.A){S({d:1.6,f:function(t,s){scStagger(e,D,t,s)}});if(TK.p2)S({txt:TK.p2,who:nm,wc:'#ff5a4a',talk:1,f:function(t,s){scBTalk(e,D,1,t,s,1)}});
  S({d:2.1,f:function(t,s){scTransform(e,D,t,s)}});
  S({d:2.6,card:'<div class=vsd><div class=bs>ZWEITE PHASE</div><div class=bl></div><div class=bn>'+(D.sub2||D.n)+'</div></div>',vs:1,f:function(t,s){scVS(e,D,t,s,0,1)}});return L}
 if(k=='death'&&D&&D.A){S({d:1.7,f:function(t,s){scFinal(e,D,t,s)}});S({txt:TK.d||'...',who:nm,wc:wc,talk:1,fo:!HR.d,f:function(t,s){scFade(e,D,t,s)}});
  if(HR.d)S({txt:HR.d,who:hn,wc:hc,talk:1,fo:1,f:function(t,s){scAfter(e,D,t,s)}});return L}
 if(k=='boss'||k=='mini'||k=='p2'||k=='death')return cutShots_o(k);
 return cutStory(k)}
function cutPrewarm(k){PREW=[];var D=(CUT&&CUT.o&&CUT.o.D)||(B&&B.D);if(!D||!D.A||['boss','mini','p2','death'].indexOf(k)<0)return;var A=D.A;
 function at(fn){return function(){var W0=W,H0=H,C0=CZ;W*=CQ;H*=CQ;CZ=CQ;try{fn()}finally{W=W0;H=H0;CZ=C0}}}
 function img(p2,k2){return at(function(){artImg(D,p2,k2()*CZ,0)})}
 var p2=k=='p2'||(k=='death'&&!D.mini);
 PREW.push(img(0,function(){return fitK(A,LAND?.32:.66,LAND?.62:.46)}));
 PREW.push(at(function(){var K=bustK(A);artImg(D,p2?1:0,K,0);artImg(D,p2?1:0,K,1)}));
 if(k=='boss')PREW.push(img(0,function(){return fitK(A,LAND?.42:.82,LAND?.72:.56)}));
 if(k!='death')PREW.push(img(k=='p2'?1:0,function(){return fitK(A,LAND?.3:.7,LAND?.62:.3)}));
 if(k=='p2'){PREW.push(img(1,function(){return fitK(A,LAND?.4:.78,LAND?.7:.5)}),img(0,function(){return fitK(A,LAND?.4:.78,LAND?.7:.5)}),img(1,function(){return fitK(A,LAND?.32:.66,LAND?.62:.46)}))}
 if(k=='death')PREW.push(img(D.mini?0:1,function(){return fitK(A,LAND?.32:.66,LAND?.62:.46)}))}
(function(){var st=document.createElement('style');st.textContent=
'#ov.cut2 .card2 .vsd{display:flex;flex-direction:column;align-items:center;animation:vsin .35s .62s both}'+
'#ov.cut2 .card2.vs{justify-content:flex-end;padding-bottom:22%}'+
'body.land #ov.cut2 .card2.vs{padding-bottom:9%}body.land #tipb{bottom:auto;top:16%}'+
'@keyframes vsin{0%{transform:translateY(1.2em) scale(1.6);opacity:0}100%{transform:none;opacity:1}}';document.head.appendChild(st)})();

cutNext=function(){if(!CUT)return;CUT.i++;CUT.t=0;CUT.h=null;if(CUT.i>=CUT.S.length)endCut()};
