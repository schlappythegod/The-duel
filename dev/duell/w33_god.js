/* ===================== DER STERNENHIRTE: GOTT DES UNIVERSUMS · LETZTER KAMPF · DREI ENDEN ===================== */
WP.hirt=['Hirtenstab','sp',3.6,.5,62,'light','#e8d8ff','f'];RARM.hirt='l';WNM=null;
WLORE.hirt='Der Stab des Sternenhirten. Mit ihm hat er Welten zusammengetrieben wie Schafe. An der Krümmung hängt eine winzige Laterne – darin brennt kein Feuer, sondern ein Stern, der schläft.';
UNQ.hirt={n:'Weltenhirte',f:function(w,f,T){var x=T.x,y=T.y;for(var k=0;k<9;k++)(function(k){skLater(k*.07,function(){var a=k/9*6.283,px=x+Math.cos(a)*30,py=y+Math.sin(a)*22;pillar(px,py,'200,180,255',5);hitAt(px,py,12,w,.55)})})(k);
 skLater(.75,function(){shake=8;rings.push({x:x,y:y,l:.4,big:1});pillar(x,y,'255,255,255',14);hitAt(x,y,34,w,2.2)})}};
/* ---------- Der Boss ---------- */
BS[24]={n:'Solmareth',sub:'Der Sternenhirte',sub2:'Das Auge hinter den Sternen',fa:'#06040e',fb:'#0a0618',hp:62,sp:1.08,dm:1.7,cs:26,mv:[7,6,28,9],m2:[7,6,28,9,11,20],map:BS[3].map,sc:4,r:24,e1:4,e2:7,er:3,ec:'#c8b8ff',wl:34,b1:'#1a2058',b2:'#c8b8ff',b3:'#ffffff',pal:BS[3].pal,pal2:BS[3].pal2,wp:'hirt'};
BA[24]={w:58,h:66,st:'astral',sn:'Kosmos',ey:[[29,14]],es:1.4,ec:'#ffffff',ec2:'#ff6aa0',hd:[13,10],fc:[29,13],cw:28,ch:24,wp:{t:'none'},
 d:function(o){var p2=o.p2,E=aE,Pg=aPg,Ln=aLn,Rc=aRc,Cp=aCp,RP=aRP,
  robe=p2?RP('#04020a','#10061c','#200836','#340c4c','#4c1262'):RP('#02020a','#06081c','#0e1236','#181e52','#262e70'),
  trim=p2?'#ff7a9a':'#b8a8ff',gold=p2?'#ffd0b0':'#ecd898',skin=RP('#2e2a44','#5e5880','#9e98c0','#dcd8f2'),vd=RP('#000000','#02000a','#060218'),
  gal=p2?RP('#3a0a2a','#a02a6a','#ff6aa0','#ffd8e8','#ffffff'):RP('#0a1a4a','#2a5ab0','#6aa8ff','#c8e8ff','#ffffff'),st=RP(gold,'#ffffff');
  for(var a=0;a<6.283;a+=.16)Ln(29+Math.cos(a)*12,14+Math.sin(a)*10,29+Math.cos(a+.16)*12,14+Math.sin(a+.16)*10,.35,trim,{t:3});
  for(var i=0;i<9;i++){var q=-Math.PI/2+i*6.283/9,x=29+Math.cos(q)*12,y=14+Math.sin(q)*10;Pg([[x,y-1.8],[x+1,y],[x,y+1.8],[x-1,y]],st,{t:9})}
  Cp(13,15,13,64,.8,.8,RP('#4a3a20','#8a7a4a','#d8c890'));Ln(13,15,13,9,1.5,gold);Ln(13,9,15,6,1.5,gold);Ln(15,6,18.5,5.5,1.5,gold);Ln(18.5,5.5,20.5,7.5,1.5,gold);Ln(20.5,7.5,20.5,10.5,1.4,gold);
  Ln(20.5,10.5,20.5,13,.4,'#c8b890');E(20.5,14.6,1.7,1.7,gal,{t:9});
  Pg([[23,19],[35,19],[41,31],[47,51],[52,65],[44,62],[38,65],[32,62],[26,65],[20,62],[13,65],[17,51],[19,31]],robe,{t:2,cyl:.6});
  Ln(23,19,19,31,.5,trim);Ln(19,31,17,51,.5,trim);Ln(17,51,13,65,.5,trim);Ln(35,19,41,31,.5,trim);Ln(41,31,47,51,.5,trim);Ln(47,51,52,65,.5,trim);Ln(29,20,29,63,.4,p2?'#ff5a7a':'#5a4aa8');
  if(p2){Pg([[28,25],[30,25],[33,38],[29,54],[25,38]],gal,{t:9});for(var k2=0;k2<10;k2++){var u=k2/10;Rc(27.5+Math.sin(u*9)*2.4,27+u*24,.8,.8,'#ffffff',{t:9})}}
  Pg([[23,23],[18,27],[14,35],[17,37],[22,31]],robe,{cyl:.8});Pg([[35,23],[41,28],[46,34],[43,36],[37,30]],robe,{cyl:.8});
  E(14.5,35.5,2.1,1.9,skin);E(45,34.8,2.1,1.9,skin);E(46,30.4,1.6,1.6,gal,{t:9});Ln(46,30.4,46,26,.3,trim,{t:3});
  Pg([[21,9],[29,2],[37,9],[39,19],[34,23],[24,23],[19,19]],robe,{cyl:.9});Ln(21,9,29,2,.45,trim);Ln(29,2,37,9,.45,trim);
  E(29,14.5,5.4,6.4,vd,{t:6});E(29,14,2.6,1.9,gal,{t:9});Rc(28.6,13.6,.9,.9,'#ffffff',{t:9});
  if(p2){Rc(25.6,11.6,.7,.7,'#ff9ac0',{t:9});Rc(32,11.6,.7,.7,'#ff9ac0',{t:9});Rc(26.4,17.4,.6,.6,'#ff9ac0',{t:9});Rc(31.4,17.4,.6,.6,'#ff9ac0',{t:9})}
  for(var j=0;j<14;j++){var dx=13+j*2.9,dy=64.5+Math.sin(j*1.7)*1.2;Rc(dx,dy,.7,.7,j%3?trim:'#ffffff',{t:9})}}};
BS[24].A=BA[24];
BTALK[24]={i:['Kleiner Funke. Du hast das Licht für mich entzündet – so hell, dass man es zwischen den Sternen sieht.','Sie nennen mich Lichtvater. Sternenmutter. Hunger. Schlund. Ich habe viele Namen auf vielen Weiden.','Jede Welt ist eine Weide. Und jede Weide wird geschoren.'],
 p2:'Du willst mein Gesicht sehen? Dann sieh hin.',d:'Ein Hirte … stirbt nicht … er wartet … auf das nächste Licht …'};
HREP[24]={r:'Diese Welt gehört nicht dir. Sie gehörte nie dir.',d:'Dann warte im Dunkeln. Lange.'};
BENV[24]='kosmos';STORY[24]=['Zwischen den Sternen öffnet sich ein Auge. Es hat auf genau dieses Licht gewartet.'];
HINT[24]='Er ist kein Hüter, er ist ein Gott. Bleib in Bewegung, rolle durch die Wellen und halte Abstand, wenn sich ein Schwarzes Loch öffnet. Bei neun Sternen: lauf im Kreis.';
ENVS.kosmos={sky:['#010006','#06031a','#1a0a3a'],night:1,cel:{t:'galaxy'},far:'pillars',fc:'#05020e',mid:'throne',gr:['#0c0618','#020104'],wx:'meteor',fog:'rgba(150,120,255,.16)',lc:'200,180,255',gd:'#b08aff'};
AR[24]={n:'Jenseits der Sterne',fa:'#0a0716',fb:'#0c091c',pa:'#160614',pb:'#1a0818',wl:'#020104',tile:'chk',amb:'star',ob:[]};
try{GAL.push(24)}catch(e){}
SIG[24]=[
 {n:'Sternenregen',w:.8,g:function(p2){var n=p2?18:13;for(var i=0;i<n;i++)(function(i){later(i*.09,function(){var x=cX(P.x+(Math.random()-.5)*90),y=cY(P.y+(Math.random()-.5)*90);if(i%4==0){x=cX(P.x);y=cY(P.y)}Zn({x:x,y:y,r:9,t:.7,dm:22,col:'200,190,255'})})})(i);snd(1200,.6,'sine',.03,300);return 1.4+n*.05}},
 {n:'Hirtenstab',w:.9,g:function(p2){var n=p2?3:2,a0=aimP()+1.2;for(var i=0;i<n;i++)SGX.push({k:'b',x:B.x,y:B.y,a:a0+i*6.283/n,va:p2?1.7:1.3,len:170,w:5,t:2.4,t0:2.4,wu:.55,dm:22,col:'236,216,152'});SGX.push({k:'f',x:B.x,y:B.y,s:26,t:1.4});snd(160,1.2,'sawtooth',.04,520);return 2.6}},
 {n:'Sternbild des Hirten',w:1,g:function(p2){var cx0=P.x,cy0=P.y,pts=[[-50,-30],[-20,-44],[12,-38],[40,-14],[28,22],[-6,34],[-40,18],[-14,-6],[16,6]],Q=pts.map(function(p){return[cX(cx0+p[0]),cY(cy0+p[1])]});
  for(var i=0;i<Q.length-1;i++){var a=Q[i],b=Q[i+1],dx=b[0]-a[0],dy=b[1]-a[1];Zn({x:a[0],y:a[1],sh:'l',a:Math.atan2(dy,dx),len:Math.hypot(dx,dy),w:3,t:.9+i*.12,dm:24,col:'190,170,255'})}
  Q.forEach(function(q,i){Zn({x:q[0],y:q[1],r:7,t:1+i*.12,dm:20,col:'255,255,255'})});if(p2)later(2.2,function(){Wv(B.x,B.y,90,22,'200,180,255')});return 2.4}},
 {n:'Schwarzes Loch',w:.9,g:function(p2){var x=cX(P.x+(Math.random()-.5)*30),y=cY(P.y+(Math.random()-.5)*30);SGX.push({k:'f',x:x,y:y,s:p2?46:36,t:2});Zn({x:x,y:y,r:p2?30:24,t:2,dm:34,col:'120,80,255'});
  later(2,function(){shake=9;for(var k=0;k<(p2?12:8);k++){var q=k/(p2?12:8)*6.283;Pj({x:x,y:y,vx:Math.cos(q)*75,vy:Math.sin(q)*75,r:3,dm:16,sk:'star',col:'220,200,255',l:2.2})}});snd(60,2,'sine',.08,30);return 2.6}},
 {n:'Supernova',w:1.1,g:function(p2){Wv(B.x,B.y,70,26,'255,240,200');later(.5,function(){Wv(B.x,B.y,90,26,'220,200,255')});later(1,function(){Wv(B.x,B.y,110,26,'255,200,230')});if(p2)later(1.5,function(){Wv(B.x,B.y,130,26,'255,255,255')});shake=7;snd(80,1.5,'sawtooth',.07,40);return p2?2.4:2}},
 {n:'Kometenschweif',w:.7,g:function(p2){var n=p2?3:2;for(var j=0;j<n;j++)later(j*.75,function(){var a=aimP(),ox=B.x,oy=B.y,tx=cX(P.x+Math.cos(a)*40),ty=cY(P.y+Math.sin(a)*40),L=Math.hypot(tx-ox,ty-oy);Zn({x:ox,y:oy,sh:'l',a:Math.atan2(ty-oy,tx-ox),len:L,w:7,t:.45,dm:26,ln:2,col:'200,220,255'});later(.45,function(){ghB();B.x=tx;B.y=ty;shake=5})});return .6+n*.75}}];
var GSIG3={n:'Neun Sterne',w:.9,g:function(p2){for(var i=0;i<9;i++){var a=i/9*6.283;Pj({x:B.x+Math.cos(a)*16,y:B.y+Math.sin(a)*16,vx:-Math.sin(a)*50,vy:Math.cos(a)*50,hm:1.6,r:3,dm:18,sk:'star',col:'255,230,160',l:4.5})}snd(900,.8,'triangle',.05,1800);return 1.6}};
/* Dritte Phase: die Sterne erlöschen */
function godTick(dt){if(OW||!B||B.off||B.ix!==24||state!='play'||adm||pz)return;
 if(B.p2&&!B.g3&&B.hp<B.max*.3){B.g3=1;B.mx=SIG[24].concat([GSIG3,GSIG3]);shake=12;hs=.3;snd(40,1.6,'sawtooth',.12,25);snd(1400,.8,'sine',.05,300);burst(B.x,B.y,50,'#ffffff',130);ov.className='';ov.innerHTML='<b style="color:#c8b8ff">DIE STERNE ERLÖSCHEN</b><br><small>Er hat aufgehört zu spielen.</small>';B.ban=2}
 if(B.g3&&(B.st=='wind'||B.st=='rec'))B.t-=dt*.3}
var _gdAT=admTick;admTick=function(dt){_gdAT(dt);try{godTick(dt)}catch(e){}};
/* Arena: Sternenhimmel unter den Füßen */
function godSky(){var i,t=T;for(i=0;i<90;i++){var x=hsh(i,1,24)*W,y=12+hsh(i,2,24)*(H-14),tw=.4+.6*Math.abs(Math.sin(t*(.6+hsh(i,3,24)*2)+i));R(x,y,1,1,'rgba(220,210,255,'+tw.toFixed(2)+')')}
 var cx0=W/2,cy0=H*.42,g=cx.createRadialGradient(cx0,cy0,0,cx0,cy0,Math.max(W,H)*.6);g.addColorStop(0,B&&B.p2?'rgba(255,90,160,.16)':'rgba(120,100,255,.16)');g.addColorStop(.5,'rgba(60,30,120,.08)');g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.fillRect(0,10,W,H);
 for(i=0;i<60;i++){var a=i*.55+t*.05,r=4+i*1.4;R(cx0+Math.cos(a)*r,cy0+Math.sin(a)*r*.45,1,1,'rgba(255,255,255,'+(.25-i*.003).toFixed(3)+')')}}
var _gdAD=arenaDraw;arenaDraw=function(){if(!OW&&B&&B.ix==24)try{godSky()}catch(e){}_gdAD()};
/* ---------- Ablauf: nach der Schwarzen Klinge kommt der Hirte ---------- */
var GODNEXT=0;
var _gdSC=startCut;startCut=function(k,done,o){if(k=='end'&&GODNEXT){GODNEXT=0;_gdSC('godcut',function(){godFight()},o);return}_gdSC(k,done,o)};
function godFight(){if(!RN||!RN.ow)return;RN.ow.f={k:'god',id:24,ix:24,tier:4,rx:GODR.x,ry:GODR.y+26};RN.ow.ps=null;setAct(null);joy=null;MAPO=0;reset();if(state=='play'&&ov.innerHTML)ov.innerHTML='<b style="color:#c8b8ff">DER STERNENHIRTE</b><br>Solmareth<br><small>Jenseits der Sterne</small>'}
var GODR={x:TX*8+4,y:(TY-9)*8+4};
var _gdFW=fightWon;fightWon=function(){var f=RN.ow&&RN.ow.f;if(f&&f.k=='god'){godWon();return}if(f&&f.k=='mb'&&B&&B.ix==3&&!RN.ow.gd)GODNEXT=1;_gdFW();GODNEXT=0};
function godWon(){RN.ow.gd=1;RN.godN=(RN.godN||0)+1;loreAdd('s1',1);loreAdd('s2',1);var d=RN.drop;RN.drop=null;var s=d?addW(d):'';RN.ow.f=null;RN.ow.ps=null;save();
 var nt=Object.keys(RN.mtr||{}).length,h='<div class=vh><b>DAS ENDE DER HERDE</b><small>Der Hirte ist gefallen. Das Erste Feuer brennt auf dem Thron – hell genug, um es zwischen den Sternen zu sehen. Was tust du damit?</small></div>';
 if(s)h+='<div class=h><small>'+s+'</small></div>';
 h+='<button class=vc style="--c:#ffb347" data-k=end_f><b>Das Feuer bewahren</b><small>Setz dich auf den Thron. Die Welt bleibt warm … und sichtbar. Mara wartet auf dich.</small></button>';
 h+='<button class=vc style="--c:#a8a8a8" data-k=end_a><b>Das Feuer löschen</b><small>Lösch das Erste Feuer für immer. Kalt, still – und verborgen vor den Sternen.</small></button>';
 h+=nt>=3?'<button class=vc style="--c:#c8e8ff" data-k=end_m><b>Das Feuer dem Mond schenken</b><small>Drei Tränen leuchten in deiner Hand. Ilun wartet seit tausend Jahren.</small></button>':'<button class=vc style="--c:#4a4a5a" data-k=end_x disabled><b>???</b><small>Etwas fehlt dir noch. Tränen des Mondes: '+nt+' / 3</small></button>';
 go('ende');cls.className='vx';cls.innerHTML=h}
var _gdDR=draw;draw=function(){if(state=='ende'){drawTitle();return}_gdDR()};
var ENDN={f:'Das Feuer der Königin',a:'Die Stille',m:'Der Mond erwacht'};
var _gdUH=uiHandle;uiHandle=function(v){if(state=='ende'){if(v=='end_f'||v=='end_a'||(v=='end_m'&&Object.keys(RN.mtr||{}).length>=3)){var k=v[4];RN.end=k;RN.ends=RN.ends||{};RN.ends[k]=1;loreAdd('s6',1);if(k=='f')loreAdd('s4',1);if(k=='m'){loreAdd('s4',1);loreAdd('s5',1)}save();
   startCut('end'+k.toUpperCase(),function(){go('win');ov.innerHTML=(k=='m'?'WAHRES ENDE':'ENDE')+'<br><br><span style="color:'+(k=='f'?'#ffb347':k=='a'?'#c8c8c8':'#c8e8ff')+'">'+ENDN[k]+'</span><br><small>Zeit '+fmt(RN.t||0)+' · Level '+(RN.lv+1)+' · Tode '+(RN.dth||0)+'</small><br><small>Enden gefunden: '+Object.keys(RN.ends).length+' / 3</small>'})}return 1}return _gdUH(v)};
/* ---------- Der Sternenriss am Thron (auch für alte Spielstände, die schon gesiegt haben) ---------- */
function riftOn(){return !!(OW&&RN&&RN.ow&&RN.ow.bd&&RN.ow.bd[3]&&!RN.ow.gd)}
var _gdSA=setAct;setAct=function(ia){if(!ia&&riftOn()&&state=='play'&&!MAPO&&Math.hypot(P.x-GODR.x,P.y-GODR.y)<22)ia={k:'rift',t:'Sternenriss berühren'};_gdSA(ia)};
var _gdDA=doAct;doAct=function(ia){if(ia&&ia.k=='rift'&&state=='play'&&!MAPO){ac();_gdSC('godrift',function(){godFight()});return}_gdDA(ia)};
function drawRift(){if(!riftOn()||!vis(GODR.x,GODR.y,60))return;var x=GODR.x,y=GODR.y,h=34+Math.sin(T*2)*2;
 for(var i=0;i<h;i++){var w=Math.sin(i/h*Math.PI)*(5+Math.sin(T*3+i*.4)*1.2);R(x-w,y-i,w*2,1,i%3?'#0a0418':'#140830');if(Math.random()<.05)R(x+(Math.random()-.5)*w*2,y-i,1,1,'#ffffff')}
 R(x,y-h,1,h,'rgba(200,180,255,.55)');addL(x-camX,y-camY-h/2,60,1,'180,150,255',.3);if(Math.random()<.4)pt.push({x:x+(Math.random()-.5)*12,y:y-Math.random()*h,vx:(Math.random()-.5)*8,vy:-12,l:1,c:Math.random()<.5?'#c8b8ff':'#ffffff',s:1,nd:1})}
var _gdDB=drawBul;drawBul=function(){_gdDB();if(OW&&TM)try{drawRift()}catch(e){}};
var _gdDM=drawMap;drawMap=function(){_gdDM();try{if(!riftOn())return;var ms=LAND?H-18:Math.min(W-6,Math.round(H*.55)),x0=LAND?6:Math.round((W-ms)/2),y0=LAND?14:12,sc=ms/WN,X=x0+GODR.x/8*sc,Y=y0+GODR.y/8*sc;if(Math.floor(T*3)%2){R(X-3,Y-3,7,7,'#000');R(X-2,Y-2,5,5,'#c8b8ff')}}catch(e){}};
var _gdEW=enterWorld;enterWorld=function(x,y,full){_gdEW(x,y,full);if(riftOn()&&!RN.ow.rfm){RN.ow.rfm=1;setTimeout(function(){if(state=='play'&&OW)msg('<div class=evb style="--c:#c8b8ff"><i>Der Himmel</i><b>Ein Riss am Thron</b><small>Etwas sieht durch ihn hindurch. Der Kampf ist noch nicht vorbei.</small></div>',4)},2600)}};
/* ---------- Szenen ---------- */
function scBeacon(t){var d=Math.min(1,t/3.5);skyG('#04030e','#0e0a26',mixH('#2a1a3a','#7a5aaa',d),'#08060c');stars(90,.6);var kx=W/2,b=Math.round(H*.72),sc=H/230*1.2,top=b-sc*96;ridge(H*.64,H*.12,'#1a1430',1,0);castle(kx,b,sc,1);ridge(H*.78,H*.08,'#0c0a16',2,0);
 var h=top*Math.min(1,t/1.6),bw=Math.max(3,9*CZ*(1+Math.sin(T*9)*.15)),gr=cx.createLinearGradient(0,top-h,0,top);gr.addColorStop(0,'rgba(255,250,230,.25)');gr.addColorStop(1,'rgba(255,230,180,.95)');cx.fillStyle=gr;cx.fillRect(kx-bw*1.6,top-h,bw*3.2,h);cx.fillStyle='rgba(255,255,240,.9)';cx.fillRect(kx-bw/2,top-h,bw,h);
 if(t>1.6){var g2=cx.createRadialGradient(kx,0,0,kx,0,H*.5);g2.addColorStop(0,'rgba(255,240,210,'+(.35*Math.min(1,(t-1.6))).toFixed(2)+')');g2.addColorStop(1,'rgba(255,240,210,0)');cx.fillStyle=g2;cx.fillRect(0,0,W,H)}embers(kx,b,24,16)}
function scRift(t){skyG('#020108','#08041a','#180a30','#040208');stars(120,.7);ridge(H*.74,H*.1,'#0a0814',1,0);castle(W/2,Math.round(H*.9),H/230*.55,1);var c0=W/2,c1=H*.3,o=Math.min(1,t/2.4),rw=W*.44*o+1,rh=H*.15*o+1,i;
 cx.save();cx.beginPath();cx.moveTo(c0-rw,c1);for(i=0;i<=14;i++){var u=i/14;cx.lineTo(c0-rw+2*rw*u,c1-Math.sin(u*Math.PI)*rh+(hsh(i,1,9)-.5)*5*CZ)}for(i=14;i>=0;i--){var u2=i/14;cx.lineTo(c0-rw+2*rw*u2,c1+Math.sin(u2*Math.PI)*rh+(hsh(i,2,9)-.5)*5*CZ)}cx.closePath();
 var gr=cx.createRadialGradient(c0,c1,0,c0,c1,rw);gr.addColorStop(0,'#ffffff');gr.addColorStop(.1,'#d8e0ff');gr.addColorStop(.32,'#6a4aff');gr.addColorStop(.7,'#2a0a5a');gr.addColorStop(1,'#05020e');cx.fillStyle=gr;cx.fill();cx.clip();
 for(var k=0;k<90;k++){var a=k*.42+T*.5,r=k*rw/90;R(c0+Math.cos(a)*r,c1+Math.sin(a)*r*.35,1+(k%4==0?1:0),1,'#ffffff')}
 var e=Math.max(.15,Math.min(1,(t-1.2)/1.6));cx.fillStyle='rgba(0,0,0,.9)';cx.beginPath();cx.ellipse(c0,c1,(2.5*CZ+1)*e,rh*.85*e,0,0,6.283);cx.fill();disc(c0,c1,1.6*CZ,'#ffffff');cx.restore();for(var j=0;j<50;j++)R(hsh(j,5,3)*W,H-((T*26+hsh(j,6,3)*H)%H),1,2,'rgba(200,190,255,.45)')}
function scMoonWake(t){var d=Math.min(1,t/4);skyG(mixH('#02030a','#0a1a3a',d),mixH('#06102a','#2a4a7a',d),mixH('#10183a','#8ab0d8',d),'#060810');stars(70,.5);var mx=W*.5,my=H*.3,r=(14+10*d)*CZ;
 disc(mx,my,r*2.4,'rgba(200,230,255,'+(.08+.1*d).toFixed(2)+')');disc(mx,my,r*1.5,'rgba(220,240,255,'+(.12+.12*d).toFixed(2)+')');disc(mx,my,r,mixH('#8a9ab0','#fff8e0',d));disc(mx-r*.3,my-r*.2,r*.25,'rgba(150,160,180,'+(.5*(1-d)).toFixed(2)+')');
 if(t>2){var e=Math.min(1,(t-2)/1.5);cx.fillStyle='rgba(40,60,90,'+(.8*e).toFixed(2)+')';cx.beginPath();cx.ellipse(mx,my+r*.1,r*.5,r*.12*e,0,0,6.283);cx.fill()}
 ridge(H*.66,H*.1,mixH('#0a1020','#3a5070',d),1,0);castle(W*.5,Math.round(H*.76),H/230,1);ridge(H*.8,H*.06,mixH('#060810','#1a2a40',d),2,0)}
function scAshEnd(t){var d=Math.min(1,t/4);skyG('#020202',mixH('#141418','#050506',d),mixH('#2a2a30','#0a0a0c',d),'#030303');stars(Math.round(40+80*d),.4+.4*d);ridge(H*.64,H*.1,'#0c0c10',1,0);castle(W*.5,Math.round(H*.74),H/230,0);
 for(var i=0;i<40;i++)R(hsh(i,7,4)*W,((T*12+hsh(i,8,4)*H)%H),1,1,'rgba(160,160,170,.5)');if(t>1)heroAt('b',0,W*.5,H*.86,LAND?1.4:1.8)}
var _gdCS=cutStory;cutStory=function(k){var L=[],M={who:'Mara',wc:'#e8b0ff',port:'mara'};function S(o){L.push(o)}function MS(txt,f,x){var o={txt:txt,who:'Mara',wc:'#e8b0ff',port:'mara',f:f};for(var q in x||{})o[q]=x[q];L.push(o)}
 if(k=='godcut'){S({d:3,txt:'Die Schwarze Klinge zerfällt zu Asche.',f:scDissolve});S({d:4.2,txt:'Neun Gluten kehren heim. Der Erste Flammenthron erwacht.',f:scRekindle});
  S({d:4,txt:'Doch das Licht steigt weiter. Höher. Bis zwischen die Sterne.',f:scBeacon});S({d:4.4,txt:'Und etwas dort oben … öffnet die Augen.',f:scRift});
  MS('Nein … nicht so früh. Er hat es gesehen. Der Hirte kommt!',scRift);MS('Hör mir zu, Funke: Was immer er dir verspricht – er lügt nicht. Das ist das Schlimmste an ihm.',scRift);return L}
 if(k=='godrift'){S({d:3.4,txt:'Hinter dem Riss ist kein Himmel. Nur Sterne, die dich ansehen.',f:scRift});MS('Er wartet. Er hat Zeit. Wir nicht.',scRift);return L}
 if(k=='endF'){S({d:4.2,txt:'Du setzt dich auf den Ersten Flammenthron. Das Feuer erkennt dich.',f:scRekindle});S({d:4,txt:'Zum ersten Mal seit Jahrhunderten geht über dem Reich die Sonne auf.',f:scDawn});
  MS('Willkommen zurück, mein König.',scCamp);MS('Er wird wiederkommen. Er kommt immer wieder. Aber bis dahin … ist es warm.',scCamp);
  S({d:4,txt:'Irgendwo zwischen den Sternen heilt eine Wunde. Langsam. Geduldig.',f:scRift});endCard(L,'Das Feuer der Königin','#ffb347');return L}
 if(k=='endA'){S({d:4.2,txt:'Du legst die Hand in die Flamme und drückst sie aus.',f:scRekindle});S({d:4.4,txt:'Die Welt wird kalt. Still. Und für die Sterne wieder unsichtbar.',f:scAshEnd});
  S({txt:'Irgendjemand musste es tun.',who:'Vater Sedrin',wc:'#c8c8c8',f:scAshEnd});MS('Du hast ihn ausgesperrt … und mich mit ihm. Ich werde dich nie wieder wecken können.',scAshEnd);
  S({d:4,txt:'Die Welt schläft. Ob sie je wieder aufwacht, weiß niemand.',f:scAshEnd});endCard(L,'Die Stille','#c8c8c8');return L}
 if(k=='endM'){S({d:4,txt:'Drei Tränen des Mondes leuchten in deiner Hand – eine von der Priesterin, eine vom Rudel, eine vom Stern unter der Welt.',f:scMoonWake});
  S({d:4.4,txt:'Du hebst das Erste Feuer in den Himmel. Der Mond trinkt es.',f:scMoonWake});S({d:4.2,txt:'Ilun öffnet die Augen. Ihr Licht ist warm – und kein Hirte kann es von draußen sehen.',f:scMoonWake});
  MS('In tausend Zyklen habe ich diesen Weg nicht gesehen. Du schon.',scMoonWake);MS('Dann darf ich jetzt endlich aufhören zu schreiben. Danke, Aurel.',scMoonWake);endCard(L,'Der Mond erwacht','#c8e8ff');return L}
 return _gdCS(k)};
function endCard(L,n,c){var t0=Math.floor(RN.t||0);L.push({hold:1,card:'<div class=bn style="font-size:1.5em;color:'+c+'">'+n+'</div><div class=bl></div><div class=bs>'+CN[C.k]+' · Level '+(RN.lv+1)+'</div><div class=bs>Spielzeit '+Math.floor(t0/3600)+':'+('0'+Math.floor(t0%3600/60)).slice(-2)+' h · Tode '+(RN.dth||0)+'</div><div class=bs style="margin-top:1em;color:#ffd24a">Danke fürs Spielen!</div><div class=bs style="opacity:.6">tippen</div>',f:scCredits})}
/* NG+ nach einem Ende: der Kreislauf */
var _gdEW2=enterWorld;enterWorld=function(x,y,full){_gdEW2(x,y,full);if(full&&RN&&RN.end&&(RN.ng||0)>0&&!RN.ow.cym){RN.ow.cym=1;var t=RN.end=='a'?'Jemand hat ein neues Feuer entzündet. Mara hat dich trotzdem gefunden.':RN.end=='m'?'Selbst unter dem Mond kommt der Hirte zurück. Er hat Zeit.':'Der Hirte hat die Welt neu geformt. Andere Wege, dieselben Kronen.';
 setTimeout(function(){if(state=='play'&&OW)msg('<div class=evb style="--c:#c8b8ff"><i>Ein neuer Zyklus</i><b>Die Welt ist anders</b><small>'+t+'</small></div>',4.2)},4200)}};
/* Sammlung */
var _gdSam=samHtml;samHtml=function(){var h=_gdSam();if(!RN)return h;var i=h.indexOf('<b>Herausforderungen'),e=RN.ends||{},s='<b>Enden ('+Object.keys(e).length+' / 3)</b><p>'+['f','a','m'].map(function(k){return e[k]?'<span style=color:#7fe08a>✓</span> '+ENDN[k]:'<span style=color:#6a5a4a>○</span> ???'}).join('<br>')+'<br><small>Sternenhirte besiegt: '+(RN.godN||0)+'×</small></p>';return i>=0?h.slice(0,i)+s+h.slice(i):h+s};
