/* ===================== MARA WIEDER IN PIXELFORM · ASCHENRITTER-PORTRÄT · SPAWN-SICHERUNG ===================== */
/* Mara: wieder ihr Pixel-Ich aus der Spielwelt (Grundgröße, grob hochskaliert, ohne Anime-Filter) */
var MLATE=[];
function maraPix(){var D=npcD('mara');return artImg(D,0,1,0)}
function maraAt(x,y,z){var o=maraPix(),s=Math.max(1,Math.round(z*CZ*.55)),w=o.w*s,h=o.h*s,bob=Math.round(Math.sin(T*2)*s*.5),dx=Math.round(x-w/2),dy=Math.round(y+4*z*CZ-h+bob);
 function dr(){cx.imageSmoothingEnabled=false;cx.drawImage(o.im,dx,dy,w,h)}
 addG(function(){rgl(dx+w*.8,dy+h*.6,w*.9,'255,170,80',.3)});
 if(state=='cut'){var tr=cx.getTransform();MLATE.push(function(){cx.save();cx.setTransform(tr);dr();cx.restore()})}else dr()}
function mlFlush(){var L=MLATE;MLATE=[];L.forEach(function(f){try{f()}catch(e){}})}
var _mlAF=animeFilter;animeFilter=function(){_mlAF();mlFlush()};
var _mlCP=cinePost;cinePost=function(e){_mlCP(e);mlFlush()};
var _mlDC=drawCutI;drawCutI=function(){MLATE=[];_mlDC();mlFlush()};
var MPX=null;function maraURL(){if(MPX)return MPX;var D=npcD('mara'),A=D.A,o=maraPix(),K=6,c=mkc(A.cw*K,A.ch*K),g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#1a1224';g.fillRect(0,0,c.width,c.height);
 g.drawImage(o.im,Math.round(A.fc[0]-A.cw/2),Math.round(A.fc[1]-A.ch/2),A.cw,A.ch,0,0,c.width,c.height);return MPX=c.toDataURL()}
(function(){var st=document.createElement('style');st.textContent='#ov .sub img{image-rendering:pixelated;image-rendering:crisp-edges}';document.head.appendChild(st)})();
/* Aschenritter: eigenes Heldenporträt im Dark-Fantasy-Stil (geschlossener Helm, glühender Sehschlitz, zerfetzter Schal, Glut im Brustpanzer) */
var KLOOK={p:{tr:'#c9a23a',cl:'#7a1a1a',gl:'255,200,90'},m:{tr:'#8a5ad0',cl:'#3a2058',gl:'190,140,255'},s:{tr:'#5a5a6a',cl:'#5a1010',gl:'255,70,50'},b:{tr:'#8a6a4a',cl:'#5a2a18',gl:'255,120,40'},
 j:{tr:'#5a7a3a',cl:'#2e3a22',gl:'190,255,120'},c:{tr:'#e0c870',cl:'#d8d0b8',gl:'255,240,170'},d:{tr:'#a03a2a',cl:'#3a0e0e',gl:'255,110,40'}};
function heroBust(x,y,u,o){o=o||{};var k=o.k||hk(),L=KLOOK[k]||KLOOK.p,st='#4c4c56',sh='#2c2c34',hl='#8c8c98',gc='rgb('+L.gl+')',pul=o.talk?1:(.75+.25*Math.sin(T*3)),calm=o.mood=='calm';
 addG(function(){rgl(x-11*u,y-1*u,9*u,L.gl,.45*pul);rgl(x+11*u,y-1*u,9*u,L.gl,.45*pul);rgl(x,y+82*u,22*u,'255,120,40',.4+.15*Math.sin(T*4))});
 cx.save();cx.translate(x,y);cx.scale(u*(o.flip?-1:1),u);cx.lineJoin='round';cx.lineCap='round';
 // zerfetzter Umhang hinten
 pf('M -46 30 Q -64 74 -72 134 L -60 126 L -54 136 L -44 124 L 44 124 L 54 136 L 60 126 L 72 134 Q 64 74 46 30 Z','#2a262c');
 // Rumpf
 pf('M -66 134 L -60 76 Q -54 54 -30 48 L 30 48 Q 54 54 60 76 L 66 134 Z',st);
 pf('M -56 90 Q -50 66 -32 58 L -30 66 Q -44 72 -50 94 Z',hl,0);pf('M 34 58 Q 52 66 56 92 L 50 94 Q 46 74 32 66 Z',sh,0);
 pf('M -30 50 L 30 50 L 24 110 L -24 110 Z','#3a3a44',1.2);hpS('M -30 50 L -24 110 M 30 50 L 24 110',L.tr,2);
 // Glut im Brustpanzer
 pf('M -4 74 L 3 80 L -1 86 L 5 92 L -2 96 L -6 88 L -2 82 Z','rgb(255,140,50)',1);pf('M -2 80 L 1 84 L -1 88 L 1 92 L -1 92 L -3 87 Z','#fff0b0',0);
 // Schulterplatten
 pf('M -74 88 Q -78 56 -48 46 Q -30 44 -26 58 Q -42 62 -50 90 Z',st);pf('M -70 80 Q -70 60 -50 52 L -48 56 Q -64 62 -66 82 Z',hl,0);
 pf('M 74 88 Q 78 56 48 46 Q 30 44 26 58 Q 42 62 50 90 Z',sh);
 [[-60,64],[-52,56],[-42,52],[60,64],[52,56],[42,52]].forEach(function(p){cx.fillStyle='#a0a0ac';cx.beginPath();cx.arc(p[0],p[1],1.6,0,6.283);cx.fill()});
 hpS('M -74 88 Q -62 86 -50 90 M 74 88 Q 62 86 50 90',L.tr,2.2);
 // Schal
 pf('M -32 30 Q 0 46 32 30 L 36 48 Q 0 64 -36 48 Z',L.cl);hpS('M -28 40 Q 0 52 28 40','rgba(0,0,0,.35)',1.4);
 pf('M -30 46 L -42 96 L -35 89 L -32 104 L -25 86 L -18 54 Z',L.cl);
 // Helm
 pf('M -31 32 L -33 -16 Q -33 -54 0 -56 Q 33 -54 33 -16 L 31 32 Q 0 40 -31 32 Z',st);
 pf('M 33 -16 L 31 32 Q 20 36 13 37 Q 21 0 15 -52 Q 33 -48 33 -16 Z',sh,0);
 pf('M -25 -36 Q -19 -47 -6 -50 L -6 -45 Q -16 -43 -21 -32 Z',hl,0);pf('M -29 6 Q -28 24 -26 30 L -22 30 Q -24 20 -24 6 Z',hl,0);
 hpS('M -33 -16 Q 0 -24 33 -16',L.tr,2.4);
 for(var i=-28;i<=28;i+=9){cx.fillStyle='#a0a0ac';cx.beginPath();cx.arc(i,-17-Math.cos(i/28*1.3)*3.2,1.3,0,6.283);cx.fill()}
 // Sehschlitz (T-Form) mit Glühen
 pf('M -23 -5 L 23 -5 L 23 2 L -23 2 Z M -3.5 2 L 3.5 2 L 3.5 24 L -3.5 24 Z','#07050a',1.2);
 cx.fillStyle=gc;cx.globalAlpha=calm?.6:pul;[-11,11].forEach(function(ex){cx.beginPath();cx.ellipse(ex,-1.5,calm?3.6:4.4,calm?1.2:2,0,0,6.283);cx.fill()});cx.globalAlpha=1;
 cx.fillStyle='#ffffff';[-11,11].forEach(function(ex){cx.beginPath();cx.ellipse(ex,-1.6,1.4,.7,0,0,6.283);cx.fill()});
 [[13,10],[18,10],[13,16],[18,16],[-13,10],[-18,10],[-13,16],[-18,16]].forEach(function(p){cx.fillStyle='#07050a';cx.beginPath();cx.arc(p[0],p[1],1.3,0,6.283);cx.fill()});
 // Klassen-Kamm
 if(k=='p'){pf('M -3 -56 L 3 -56 L 3 -20 L -3 -20 Z',L.tr,1)}
 else if(k=='m'){hpS('M -20 -38 L -12 -44 L -6 -36 M 8 -44 L 16 -36 L 22 -42','rgb('+L.gl+')',1.6);pf('M -6 -56 L 0 -70 L 6 -56 Z',L.tr,1)}
 else if(k=='s'){pf('M -33 -16 Q -40 -50 -8 -60 Q 30 -64 38 -26 Q 34 -44 10 -52 Q -20 -54 -33 -16 Z','#1a1a20')}
 else if(k=='b'){pf('M -30 -30 Q -54 -38 -58 -64 Q -44 -46 -26 -40 Z','#d8ccb0');pf('M 30 -30 Q 54 -38 58 -64 Q 44 -46 26 -40 Z','#a89c80')}
 else if(k=='j'){pf('M 28 -36 Q 46 -60 40 -80 Q 36 -58 24 -40 Z','#6a7a4a');hpS('M 28 -38 Q 38 -56 39 -74','#2a3a1a',1)}
 else if(k=='c'){pf('M -26 -42 Q 0 -60 26 -42 L 24 -36 Q 0 -52 -24 -36 Z',L.tr,1);pf('M -3 -64 L 3 -64 L 3 -50 L -3 -50 Z M -8 -60 L 8 -60 L 8 -55 L -8 -55 Z',L.tr,.8)}
 else if(k=='d'){pf('M -16 -50 Q -30 -70 -22 -92 Q -14 -70 -4 -56 Z','#4a1410');pf('M 16 -50 Q 30 -70 22 -92 Q 14 -70 4 -56 Z','#3a0e0a');pf('M -2 -58 L 2 -58 L 1 -20 L -1 -20 Z',L.tr,0)}
 cx.restore()}
/* Spawn-Sicherung: Held nie in der oberen linken Ecke oder an ungültiger Position */
function spawnFix(){if(!OW||!P||!WS||!WS.length)return;var bad=!isFinite(P.x)||!isFinite(P.y)||(P.x<48&&P.y<48)||P.x<0||P.y<0||P.x>WW||P.y>WH;
 if(bad){var s=shById((RN&&RN.ow&&RN.ow.sh)||'s0')||WS[0];P.x=s.x;P.y=s.y+12;camX=cl(P.x-W/2,0,WW-W);camY=cl(P.y-H*.54,0,WH-H)}
 if(!isFinite(camX)||!isFinite(camY)){camX=cl(P.x-W/2,0,WW-W);camY=cl(P.y-H*.54,0,WH-H)}}
var _fxEW=enterWorld;enterWorld=function(x,y,full){if(!isFinite(x)||!isFinite(y)){genWorld();var s=shById((RN&&RN.ow&&RN.ow.sh)||'s0');x=s.x;y=s.y+12}_fxEW(x,y,full);spawnFix()};
var _fxAT=admTick;admTick=function(dt){_fxAT(dt);try{spawnFix()}catch(e){}};
