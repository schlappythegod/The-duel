/* ===================== FEINSCHLIFF: ASCHENRITTER IM SPIEL · PIXEL-PORTRÄT · KURZE WIEDERHOLUNGEN · KAMPFGEFÜHL · TIPPS ===================== */
/* ---------- 1) Held im Spiel = Aschenritter (alle Klassen, Klassenfarbe als Akzent) ---------- */
var _pHpal=hpal;hpal=function(k){var p=_pHpal(k),L=KLOOK[k]||KLOOK.p,robe=k=='m'||k=='c';
 p.A=robe?shH(L.cl,1.1):'#5a5a66';p.B=robe?shH(L.cl,1.45):'#8a8a96';p.a=robe?shH(L.cl,.7):'#3a3a44';p.C=k=='c'?'#8a8070':L.cl;p.c=shH(p.C,.62);p.Cl=shH(p.C,1.4);
 p.K='#6e6e7a';p.k='#4a4a54';p.P='#2e2e36';p.S='#1e1c22';p.s='#3a3640';p.G=L.tr;return p};
hHead=function(r,p,k,v,by,fr){var Y=function(n){return n+by},L=KLOOK[k]||KLOOK.p,H1='#6e6e7a',H2='#9a9aa6',H3='#3a3a44',bk='#07050a',gl='rgb('+L.gl+')',tr=L.tr,cl=L.cl,sc=fr%2;
 if(v=='f'){r(5,Y(3),8,9,H1);r(5,Y(3),8,1,H2);r(5,Y(3),1,9,H2);r(12,Y(4),1,8,H3);r(5,Y(5),8,1,tr);r(6,Y(7),6,1,bk);r(8,Y(8),2,3,bk);r(6,Y(7),2,1,gl);r(10,Y(7),2,1,gl);r(6,Y(9),1,1,bk);r(11,Y(9),1,1,bk);r(5,Y(12),8,1,cl);r(4,Y(11),1,2,cl)}
 else if(v=='b'){r(5,Y(3),8,9,H1);r(5,Y(3),8,1,H2);r(12,Y(4),1,8,H3);r(5,Y(5),8,1,tr);r(5,Y(12),8,1,cl);r(9,Y(13),2,3+sc,cl)}
 else{r(6,Y(3),7,9,H1);r(6,Y(3),7,1,H2);r(6,Y(3),1,9,H2);r(6,Y(5),7,1,tr);r(10,Y(7),3,1,bk);r(11,Y(7),2,1,gl);r(11,Y(8),1,2,bk);r(7,Y(12),5,1,cl);r(3,Y(11)+sc,4,1,cl);r(2,Y(12)+sc,2,1,shH(cl,.7))}
 if(k=='p'){r(8,Y(0),2,3,tr);if(v!='s')r(8,Y(1),2,1,'#fff0b0')}
 else if(k=='m'){r(8,Y(1),2,2,H1);r(8,Y(0),1,1,tr);if(v!='b'){r(7,Y(4),1,1,gl);r(10,Y(4),1,1,gl)}}
 else if(k=='s'){r(5,Y(2),8,2,'#1a1a20');r(4,Y(3),1,6,'#1a1a20');r(13,Y(3),1,6,'#1a1a20')}
 else if(k=='b'){r(4,Y(3),1,3,'#e8dcc0');r(3,Y(1),1,3,'#e8dcc0');r(13,Y(3),1,3,'#b8a888');r(14,Y(1),1,3,'#b8a888')}
 else if(k=='j'){r(12,Y(0),1,4,'#6a7a4a');r(13,Y(-1),1,2,'#4a5a2a')}
 else if(k=='c'){r(5,Y(4),8,1,tr);r(8,Y(0),2,3,tr);r(7,Y(1),4,1,tr)}
 else if(k=='d'){r(5,Y(1),1,3,'#4a1410');r(4,Y(0),1,2,'#4a1410');r(12,Y(1),1,3,'#3a0e0a');r(13,Y(0),1,2,'#3a0e0a');r(8,Y(2),2,1,tr)}};
HERO={};
/* ---------- 2) Heldenporträt in Pixeln (gleiche Pixelgröße wie der Rest) ---------- */
var _pHB=heroBust,HBC={};
heroBust=function(x,y,u,o){o=o||{};var k=o.k||hk(),PX=Math.max(1,CZ),uu=u/PX,key=[k,o.talk?1:0,o.blink?1:0,o.mood||'',Math.round(uu*50),o.flip?1:0].join('|'),c=HBC[key];
 if(!c){var w=Math.ceil(170*uu),h=Math.ceil(250*uu);c=mkc(w,h);var c0=cx,ag=addG;addG=function(){};cx=c.getContext('2d');try{_pHB(85*uu,100*uu,uu,{k:k,talk:o.talk,blink:o.blink,mood:o.mood,flip:o.flip})}finally{cx=c0;addG=ag}
  var g=c.getContext('2d'),id=g.getImageData(0,0,w,h),d=id.data;for(var i=0;i<d.length;i+=4){if(d[i+3]<110)d[i+3]=0;else{d[i+3]=255;d[i]=d[i]&0xF8;d[i+1]=d[i+1]&0xF8;d[i+2]=d[i+2]&0xF8}}g.putImageData(id,0,0);
  if(Object.keys(HBC).length>40)HBC={};HBC[key]=c}
 var L=KLOOK[k]||KLOOK.p,pul=o.talk?1:(.75+.25*Math.sin(T*3));addG(function(){rgl(x-11*u,y-1*u,9*u,L.gl,.45*pul);rgl(x+11*u,y-1*u,9*u,L.gl,.45*pul);rgl(x,y+82*u,22*u,'255,120,40',.35+.15*Math.sin(T*4))});
 cx.save();cx.imageSmoothingEnabled=false;cx.drawImage(c,Math.round(x-85*u),Math.round(y-100*u),c.width*PX,c.height*PX);cx.restore()};
/* ---------- 3) Zwischensequenzen beim Wiedersehen kürzer ---------- */
var CSEEN=null;function csLoad(){if(CSEEN)return CSEEN;try{CSEEN=JSON.parse(localStorage.getItem('duellCS')||'{}')}catch(e){CSEEN={}}return CSEEN}
function csMark(k){csLoad()[k]=1;try{localStorage.setItem('duellCS',JSON.stringify(CSEEN))}catch(e){}}
var _pCS=cutShots;cutShots=function(k){var L=_pCS(k);if(['boss','mini','p2','death'].indexOf(k)<0||!L||!L.length||(CUTO&&CUTO.demo))return L;
 var ix=CUTO&&CUTO.ix!=null?CUTO.ix:(B&&B.ix),key=k+'_'+ix;if(!csLoad()[key]){csMark(key);return L}
 var vs=L.filter(function(s){return s.vs})[0],vi=L.indexOf(vs),S=[];
 if(k=='boss'){var a=L[0],of=a.f;a.f=function(t,s){of(t+1.3,s)};a.d=1.5;a.txt='';S=[a];if(vs){vs.d=2.1;S.push(vs)}}
 else if(k=='mini'){if(vs){vs.d=2;S=[vs]}}
 else if(k=='p2'){if(vi>0)S.push(L[vi-1]);if(vs){vs.d=2;S.push(vs)}}
 else if(k=='death'){S=[L[0]];if(L[1]){L[1].fo=1;S.push(L[1])}}
 return S.length?S:L};
/* ---------- 4) Kampfgefühl: Trefferstopp, Warnung vor Angriffen, sichtbare Öffnung ---------- */
var _pHit=hitBoss;hitBoss=function(d,q){var h0=B&&B.hp;_pHit(d,q);if(q||!B||B.off||h0==null)return;var dd=h0-B.hp;if(dd<=0)return;if(CRT)hs=Math.max(hs,.075);else if(dd>B.max*.04)hs=Math.max(hs,.045)};
var _pDB=drawBul;drawBul=function(){_pDB();if(OW||!B||B.off||state!='play')return;
 var open=(B.st=='rec'&&B.t>.15)||B.rp>0,rr=(B.r||10)+4;
 if(open){var a=.45+.35*Math.sin(T*10);cx.save();cx.strokeStyle='rgba(255,210,90,'+a.toFixed(2)+')';cx.lineWidth=1;cx.beginPath();cx.ellipse(B.x,B.y+rr*.45,rr,rr*.38,0,0,6.283);cx.stroke();
  for(var i=0;i<4;i++){var q=T*2.5+i*1.571;R(B.x+Math.cos(q)*rr,B.y+rr*.45+Math.sin(q)*rr*.38,1,1,'#fff0b0')}cx.restore()}
 if(B.st=='wind'&&B.kind!=99&&B.T0>.4&&Math.floor(T*12)%3){var yy=Math.max(Y0+4,B.y-rr-12);R(B.x-1,yy,2,5,'#0a0608');R(B.x-1,yy+6,2,2,'#0a0608');R(B.x,yy,1,4,'#ff4030');R(B.x,yy+6,1,1,'#ff4030')}};
/* ---------- 5) Tipps beim ersten Mal ---------- */
var TIPS={w:'An <b>Schreinen</b> rastest du sicher und wirst stärker. Such sie, bevor du in den Nebel gehst.',
 b:'<b>Bosskampf!</b> Rote Flächen und ein <b style="color:#ff5040">!</b> über dem Boss kündigen Angriffe an. Ein <b style="color:#ffd24a">goldener Ring</b> unter ihm heißt: er ist offen – jetzt zuschlagen.',
 hp:'<b>Wenig Leben!</b> Trink eine Heilflasche, bevor der nächste Treffer kommt.',
 mi:'Du kennst ein <b>Wunder</b>. Wunder kosten FP und werden mit <b>Glaube</b> stärker.',
 as:'<b>Geisterasche</b> erhalten. Im Bosskampf kannst du damit einen Geist rufen, der an deiner Seite kämpft.',
 ma:'<b>Waffenbeherrschung</b> gestiegen. Je öfter du eine Waffe nutzt, desto stärker wird sie – ab Stufe 6 gibt es kritische Treffer.',
 gl:'<b>Glut</b> gesammelt! Neun Hüter bewachen je eine Glut. Sammle alle.'};
var TSEEN=null,TQ=[],TEL=null,TT=0,TCK=0;
function tLoad(){if(TSEEN)return TSEEN;try{TSEEN=JSON.parse(localStorage.getItem('duellTips')||'{}')}catch(e){TSEEN={}}return TSEEN}
function tip(k){if(tLoad()[k]||TQ.indexOf(k)>=0)return;TQ.push(k)}
function tipShow(k){TSEEN[k]=1;try{localStorage.setItem('duellTips',JSON.stringify(TSEEN))}catch(e){}
 if(!TEL){TEL=document.createElement('div');TEL.id='tipb';TEL.onclick=function(){TT=0;TEL.style.opacity=0};cv.parentNode.appendChild(TEL)}
 TEL.innerHTML='<i>Tipp</i>'+TIPS[k];TEL.style.opacity=1;TT=6}
function tipTick(dt){if(TEL&&TT>0&&state!='play'){TT=0;TEL.style.opacity=0}if(TT>0){TT-=dt;if(TT<=0&&TEL)TEL.style.opacity=0}TCK-=dt;if(TCK>0)return;TCK=.5;if(state!='play'||adm||pz||!RN||ADM.cine)return;
 if(OW)tip('w');else if(B&&!B.off&&B.D&&!B.D.mini)tip('b');
 if(P&&P.hp>0&&P.hp<P.max*.3)tip('hp');if(RN.wk&&RN.wk.length)tip('mi');if(RN.ash&&RN.ash.length)tip('as');
 if(RN.wm){for(var id in RN.wm)if(ml(id)>0){tip('ma');break}}
 try{if(RN.ow&&RN.ow.bd&&Object.keys(RN.ow.bd).length)tip('gl')}catch(e){}
 if(TT<=0&&TQ.length){var k=TQ.shift();if(!tLoad()[k])tipShow(k)}}
var _pAT=admTick;admTick=function(dt){_pAT(dt);try{tipTick(dt)}catch(e){}};
(function(){var st=document.createElement('style');st.textContent='#tipb{position:absolute;left:50%;bottom:36%;transform:translateX(-50%);width:min(86%,26em);box-sizing:border-box;background:rgba(14,10,16,.93);border:1px solid #8a6a2a;box-shadow:0 0 0 1px #000,0 .3em 1em rgba(0,0,0,.6);color:#e8dcc0;font-family:"Pixelify Sans",monospace;font-size:.82em;line-height:1.35;padding:.6em .8em;z-index:40;opacity:0;transition:opacity .35s;pointer-events:auto}#tipb i{display:block;font-style:normal;color:#d4a73a;font-size:.8em;letter-spacing:.15em;text-transform:uppercase;margin-bottom:.2em}#tipb b{color:#f2d57a}';document.head.appendChild(st)})();
