/* ===================== GRÖSSERE WELT: VIER NEUE LÄNDER + KRISTALLGROTTEN (UNTERWELT) ===================== */
/* Neue Waffen (Fundstücke, NG+, Herausforderungen, geheimer Boss) */
Object.assign(WP,{kls:['Klippensense','sc',2.6,.5,46,'light','#bfd8ff','d'],grf:['Grabesfaust','ax',3,.6,40,'blood','#a02a3a','s'],gei:['Geisterbogen','bw',2,.44,0,'light','#c8fff0','d'],
 obs:['Obsidianhammer','hm',3.8,.95,42,'fire','#5a3a5a','s'],kri:['Kristallklinge','sw',2.4,.4,40,'frost','#9fe8ff','d'],glh:['Glutherz','st',2.2,.5,0,'fire','#ff5a1f','i'],
 urf:['Urflamme','gs',4.4,.8,50,'fire','#ffd24a','f'],
 ng1:['Aschenschwur','sw',2.8,.38,40,'fire','#ff8a3a','s'],ng2:['Mondsplitter','st',2.4,.48,0,'frost','#c8e8ff','i'],ng3:['Sternenfall','hm',4,.9,44,'light','#ffe07a','s'],
 ng4:['Blutmond','sc',2.8,.45,46,'blood','#ff4a6a','d'],ng5:['Sturmherz','sp',2.8,.42,60,'light','#fff0a0','d'],ng6:['Frostkrone','gs',3.9,.78,50,'frost','#dff6ff','s'],
 ch1:['Siegerklinge','sw',2.9,.36,40,'light','#fff0b0','d'],ch2:['Arenakrone','gs',4,.75,48,'fire','#ffd24a','s']});
/* Neue Regionen (Index 10–14) */
var NRG=[
 {k:'kueste',n:'Splitterküste',c:[232,58],t:3,ar:13,dn:.06,rk:.02,bn:.006,tr:'pine',mt:1,en:['wolf','archer','knight','frost'],tint:[20,30,60,.12],rc:'#46505e',p:['#3a4a52','#40505a','#5a6e74','#2a363e','#6a7276','#1e4a6a','#5a646c'],dk:[8,14,30,.3],lv:30,tg:0},
 {k:'sumpf',n:'Glutsümpfe',c:[230,150],t:4,ar:11,dn:.07,rk:.01,bn:.012,tr:'dead',en:['wyrm','ghul','drake','bat'],tint:[40,50,0,.14],rc:'#3a3626',p:['#3a3a22','#40402a','#5a5a36','#2a2a18','#5c5040','#4a5a1a','#4a4632'],dk:[20,24,0,.36],lv:38,tg:.03},
 {k:'grab',n:'Grabfelder',c:[58,232],t:3,ar:0,dn:.03,rk:.012,bn:.03,tr:'dead',en:['skel','ghul','knight','bat'],tint:[30,40,40,.16],rc:'#40444a',p:['#3a4038','#40463e','#56604e','#2a2e28','#5a5a56','#2a3a4a','#4e544a'],dk:[10,16,20,.38],lv:30,tg:.02},
 {k:'ruin',n:'Versunkene Stadt',c:[150,234],t:4,ar:3,dn:.01,rk:.02,bn:.01,tr:'burnt',camp:1,en:['knight','mage','archer','ghul'],tint:[30,20,40,.14],rc:'#4a4450',p:['#4a4650','#504c56','#6a6670','#363240','#6e6a72','#2a2a4a','#5a5662'],dk:[16,8,24,.3],lv:38,tg:0},
 {k:'hoehle',n:'Kristallgrotten',c:[234,234],w:.85,t:4,ar:3,dn:0,rk:.006,bn:.012,tr:'burnt',en:['bat','skel','frost','wyrm'],tint:[10,20,50,.1],rc:'#2a2a3a',p:['#26242e','#2c2a34','#3e3a48','#1a1820','#4a4656','#2a4a7a','#3a3646'],dk:[2,3,10,.9],lv:42,tg:0,cave:1}];
var CAVE_RI=RG.length+NRG.length-1;
NRG.forEach(function(g){RG.push(g)});
ITC.push([{w:'kls'},{up:1},{xp:2000}],[{w:'grf'},{fl:1},{xp:2500}],[{w:'gei'},{up:1},{xp:2000}],[{w:'obs'},{up:1},{xp:2500}],[{w:'kri'},{w:'glh'},{fl:1},{up:1},{xp:4000}]);
SHR.push(['s11','Klippenwacht',230,64],['s12','Moorlicht',224,154],['s13','Grabkapelle',62,226],['s14','Stadttor',146,228],['s15','Grottenlicht',234,234]);
FBD.push([17,222,40],[21,246,84],[19,212,140],[22,248,166],[16,40,240],[8,86,222],[18,126,248],[20,176,226]);
RDS.push([[164,36],[188,44],[210,52],[230,62]],[[168,96],[192,112],[212,134],[224,150]],[[230,62],[238,100],[230,140]],[[34,180],[40,202],[52,220],[62,226]],[[100,186],[118,204],[134,218],[146,228]],[[62,226],[100,238],[146,228]]);
/* Nebelfeld: alte 25er-Karte auf 33er-Raster übertragen */
var _wFO=fixOW;fixOW=function(o){var gw=o&&o.fgw,a0=o&&o.fg;o=_wFO(o);if(gw!=FGW){var a=a0||[],b=[];if(!gw&&a.length){for(var j=0;j<25;j++)for(var i=0;i<25;i++)if(a[j*25+i])b[j*FGW+i]=1}o.fg=b;o.fgw=FGW}return o};
var _wNO=newOW;newOW=function(){var o=_wNO();o.fgw=FGW;return o};
/* ---------- Höhlen-Generator ---------- */
var CAV={done:0,nodes:[],hub:null,ent:[],boss:null,cry:[],ex:[],alt:null,fb0:0};
function wgCave(N){var ri=CAVE_RI,NN=N*N,i,x,y,q,rnd=srng(9917^WSALT);var isC=function(j){return RGN[j]==ri};
 // Tiefe (Abstand zum Rand der Höhlenregion)
 var D=new Int16Array(NN).fill(-1),Q=new Int32Array(NN),qh=0,qt=0;
 for(i=0;i<NN;i++)if(!isC(i)){D[i]=0;Q[qt++]=i}
 while(qh<qt){var c=Q[qh++],cx2=c%N;[c-1,c+1,c-N,c+N].forEach(function(n){if(n<0||n>=NN)return;if((n%N)-cx2>1||cx2-(n%N)>1)return;if(D[n]<0){D[n]=D[c]+1;Q[qt++]=n}})}
 CAV.D=D;
 for(i=0;i<NN;i++)if(isC(i)){TM[i]=6;OB[i]=0}
 function carve(cx,cy,r,kc){for(var yy=Math.floor(cy-r);yy<=cy+r;yy++)for(var xx=Math.floor(cx-r);xx<=cx+r;xx++){if(xx<3||yy<3||xx>N-4||yy>N-4)continue;var j=yy*N+xx;if(!isC(j)||D[j]<3)continue;if(Math.hypot(xx+.5-cx,yy+.5-cy)>r)continue;TM[j]=0;OB[j]=0;if(kc)KC[j]=1}}
 function near(px,py,mind){var best=null,bd=1e9;for(var yy=py-30;yy<=py+30;yy++)for(var xx=px-30;xx<=px+30;xx++){if(xx<3||yy<3||xx>N-4||yy>N-4)continue;var j=yy*N+xx;if(!isC(j)||D[j]<mind)continue;var d=Math.hypot(xx-px,yy-py);if(d<bd){bd=d;best=[xx,yy]}}return best}
 var hub=near(KX(234),KX(234),9)||near(KX(234),KX(234),5),nodes=[],ent=[];if(!hub)return;
 [[192,236],[236,192],[204,204]].map(function(p){return[KX(p[0]),KX(p[1])]}).forEach(function(p,k){var n=near(p[0],p[1],5);if(n){ent.push({n:n,o:p,k:k})}});
 nodes.push({p:hub,r:6});ent.forEach(function(e){nodes.push({p:e.n,r:3.6})});
 for(q=0;q<400&&nodes.length<20;q++){x=3+Math.floor(rnd()*(N-6));y=3+Math.floor(rnd()*(N-6));i=y*N+x;if(!isC(i)||D[i]<6)continue;var ok=1;nodes.forEach(function(n){if(Math.hypot(n.p[0]-x,n.p[1]-y)<12*WK)ok=0});if(ok)nodes.push({p:[x,y],r:3+rnd()*3})}
 // Bosskammer = tiefster, entferntester Punkt
 var bb=null,bs=-1;for(q=0;q<400;q++){x=3+Math.floor(rnd()*(N-6));y=3+Math.floor(rnd()*(N-6));i=y*N+x;if(!isC(i)||D[i]<10)continue;var s=Math.hypot(x-hub[0],y-hub[1])+D[i]*2;if(s>bs){bs=s;bb=[x,y]}}
 if(bb)nodes.push({p:bb,r:7.5,boss:1});
 nodes.forEach(function(n){carve(n.p[0],n.p[1],n.r)});
 // Tunnel: jeder Knoten zum nächsten bereits verbundenen
 function tunnel(a,b){var L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/L,ny=(b[0]-a[0])/L;for(var s=0;s<=L;s+=.4){var u=s/L,w=(vn(a[0]*.21+s*.11,a[1]*.21,71)-.5)*7*Math.sin(u*Math.PI);carve(a[0]+(b[0]-a[0])*u+nx*w+.5,a[1]+(b[1]-a[1])*u+ny*w+.5,1.9,1)}}
 var con=[nodes[0]];for(q=1;q<nodes.length;q++){var n=nodes[q];if(n.boss)continue;var bn2=null,bd2=1e9;con.forEach(function(c){var d=Math.hypot(c.p[0]-n.p[0],c.p[1]-n.p[1]);if(d<bd2){bd2=d;bn2=c}});tunnel(bn2.p,n.p);con.push(n)}
 for(q=0;q<3;q++){var a2=con[1+Math.floor(rnd()*(con.length-1))],b2=con[1+Math.floor(rnd()*(con.length-1))];if(a2!==b2&&Math.hypot(a2.p[0]-b2.p[0],a2.p[1]-b2.p[1])<40*WK)tunnel(a2.p,b2.p)}
 if(bb){var bn3=null,bd3=1e9;con.forEach(function(c){var d=Math.hypot(c.p[0]-bb[0],c.p[1]-bb[1]);if(d<bd3){bd3=d;bn3=c}});tunnel(bn3.p,bb)}
 // kleine Wasserbecken
 nodes.forEach(function(n,k){if(k>4&&!n.boss&&n.r>4.5&&rnd()<.5){var wx=n.p[0]+2,wy=n.p[1]-1;for(var yy=wy-1;yy<=wy+1;yy++)for(var xx=wx-2;xx<=wx+1;xx++){var j=yy*N+xx;if(TM[j]==0&&D[j]>=4)TM[j]=2}}});
 CAV.nodes=nodes;CAV.hub=hub;CAV.ent=ent;CAV.boss=bb;
 // Schrein in die Mitte, zwei Feldbosse in Seitenkammern
 SHR.forEach(function(s){if(s[0]=='s15'){s[2]=hub[0];s[3]=hub[1]}});
 if(!CAV.fb0){CAV.fb0=1;var side=nodes.filter(function(n){return !n.boss&&n.p!==hub&&ent.every(function(e){return e.n!==n.p})}).sort(function(a,b){return b.r-a.r});
  if(side[0])FBD.push([6,side[0].p[0],side[0].p[1]]);if(side[1])FBD.push([7,side[1].p[0],side[1].p[1]])}}
function wgSeeds(N){var L=[];if(!CAV.hub)return L;L.push(CAV.hub[1]*N+CAV.hub[0]);CAV.nodes.forEach(function(n){L.push(n.p[1]*N+n.p[0])});return L}
function wgPost(N,snap){var rnd=srng(4411^WSALT),ri=CAVE_RI;CAV.ex=[];CAV.cry=[];
 // Eingänge: außen nächstes erreichbares Feld außerhalb der Höhle, innen die Eingangskammer
 CAV.ent.forEach(function(e,k){var best=null,bd=1e9;for(var yy=e.o[1]-36;yy<=e.o[1]+36;yy++)for(var xx=e.o[0]-36;xx<=e.o[0]+36;xx++){if(xx<3||yy<3||xx>N-4||yy>N-4)continue;var j=yy*N+xx;if(RGN[j]==ri||!RCH[j]||SOL[j]||TM[j]==1)continue;var d=Math.hypot(xx-e.n[0],yy-e.n[1]);if(d<bd){bd=d;best=[xx,yy]}}
  if(best)CAV.ex.push({k:k,ox:best[0]*8+4,oy:best[1]*8+4,ix:e.n[0]*8+4,iy:e.n[1]*8+4,n:['Westgang','Nordgang','Kluft'][k]})});
 // Kristalle an Höhlenwänden
 for(var y=3;y<N-3;y++)for(var x=3;x<N-3;x++){var j=y*N+x;if(RGN[j]!=ri||TM[j]!=0||OB[j]||KC[j])continue;if(TM[j-N]!=6)continue;if(rnd()<.16)CAV.cry.push({x:x*8+4,y:y*8+5,c:rnd()<.65?0:1,s:1+(rnd()*3|0)})}
 if(CAV.boss)CAV.alt={x:CAV.boss[0]*8+4,y:CAV.boss[1]*8+4}}
/* ---------- Höhleneingänge benutzen ---------- */
function caveIA(){if(!OW||!CAV.ex.length)return null;for(var i=0;i<CAV.ex.length;i++){var e=CAV.ex[i];if(Math.hypot(P.x-e.ox,P.y-e.oy)<14)return{k:'cv',o:e,in:1,t:'Höhle betreten · '+e.n};if(Math.hypot(P.x-e.ix,P.y-e.iy)<14)return{k:'cv',o:e,in:0,t:'Hinaufsteigen'}}
 if(CAV.alt&&Math.hypot(P.x-CAV.alt.x,P.y-CAV.alt.y)<48&&!egWon())return{k:'sl',t:'Uraltes Siegel'};return null}
function caveGo(e,inn){var x=inn?e.ix:e.ox,y=(inn?e.iy:e.oy)+12;if(sol2(x,y+2,3))y-=12;P.x=x;P.y=y;camX=cl(P.x-W/2,0,WW-W);camY=cl(P.y-H*.54,0,WH-H);RN.ow.cd=1.4;bul=[];pb=[];shake=3;snd(inn?120:300,.6,'sine',.06,inn?60:700);burst(P.x,P.y,16,inn?'#7fd8ff':'#ffd24a',50);
 if(inn)msg('<b>KRISTALLGROTTEN</b><br><small>Die Unterwelt · Empfohlen ab Level 42</small>',2.4);save()}
var _wSA=setAct;setAct=function(ia){if(!ia&&OW&&state=='play'&&!MAPO){var c=caveIA();if(c)ia=c}_wSA(ia)};
var _wDA=doAct;doAct=function(ia){if(ia&&ia.k=='cv'&&state=='play'&&!MAPO){ac();caveGo(ia.o,ia.in);return}if(ia&&ia.k=='sl'&&state=='play'){ac();msg('<b>DAS SIEGEL SCHLÄFT</b><br><small>Etwas atmet hinter dem Kristall. Erst wenn das Erste Feuer wieder brennt, öffnet es sich.</small>',3);snd(90,.6,'sawtooth',.05,60);return}_wDA(ia)};
/* ---------- Höhle zeichnen (im Weltkoordinatensystem) ---------- */
function drawCaveW(){if(!OW||!TM)return;var cxp=Math.round(camX),cyp=Math.round(camY),i,o;
 for(i=0;i<CAV.cry.length;i++){o=CAV.cry[i];if(!vis(o.x,o.y,20))continue;var c1=o.c?'#b07aff':'#5ad8ff',c2=o.c?'#e8d0ff':'#d8f8ff',tw=.6+.4*Math.sin(T*2+i);
  for(var k=0;k<o.s;k++){var dx=(k-1)*3,hh=4+((k+i)%3)*2;R(o.x+dx,o.y-hh,2,hh,c1);R(o.x+dx,o.y-hh,1,hh-1,c2)}
  addL(o.x-cxp,o.y-cyp-3,22+o.s*4,.85*tw,o.c?'176,122,255':'90,216,255',.2*tw)}
 for(i=0;i<CAV.ex.length;i++){o=CAV.ex[i];
  if(vis(o.ox,o.oy,30)){var x=o.ox,y=o.oy;R(x-9,y-13,18,4,'#3a3640');R(x-11,y-10,4,12,'#3a3640');R(x+7,y-10,4,12,'#3a3640');R(x-7,y-9,14,11,'#050308');R(x-5,y-11,10,2,'#050308');R(x-10,y-13,3,3,'#5a5660');R(x+6,y-12,3,2,'#5a5660');
   for(k=0;k<3;k++)R(x-4+k*3,y-6+((T*8+k*5)|0)%6,1,1,'rgba(120,200,255,.5)');addL(x-cxp,y-cyp-4,16,.5,'120,200,255',.12)}
  if(vis(o.ix,o.iy,30)){var a=.25+.1*Math.sin(T*1.5);cx.fillStyle='rgba(255,240,200,'+a.toFixed(2)+')';cx.beginPath();cx.moveTo(o.ix-5,o.iy-60);cx.lineTo(o.ix+5,o.iy-60);cx.lineTo(o.ix+11,o.iy+4);cx.lineTo(o.ix-11,o.iy+4);cx.fill();
   for(k=0;k<4;k++)R(o.ix-3,o.iy-2-k*4,7,1,'#7a5a3a');R(o.ix-4,o.iy-16,1,16,'#5a3a24');R(o.ix+4,o.iy-16,1,16,'#5a3a24');addL(o.ix-cxp,o.iy-cyp-8,46,1,'255,240,200',.18)}}
 if(CAV.alt&&vis(CAV.alt.x,CAV.alt.y,60)){var ax=CAV.alt.x,ay=CAV.alt.y,won=egWon(),beat=RN.sbd;
  cx.save();cx.fillStyle='#120c16';cx.beginPath();cx.ellipse(ax,ay,30,13,0,0,6.283);cx.fill();cx.strokeStyle=beat?'#5a4a3a':won?'rgba(255,140,60,'+(.5+.3*Math.sin(T*3)).toFixed(2)+')':'rgba(176,122,255,'+(.5+.3*Math.sin(T*2)).toFixed(2)+')';cx.lineWidth=1;cx.beginPath();cx.ellipse(ax,ay,26,11,0,0,6.283);cx.stroke();
  for(k=0;k<8;k++){var q=k/8*6.283+T*(won?.6:.2);R(ax+Math.cos(q)*26,ay+Math.sin(q)*11,2,2,won?'#ffb347':'#b07aff')}cx.restore();
  if(!beat&&BS[23]&&BS[23].A){var im=artImg(BS[23],0,1,0);cx.save();cx.globalAlpha=won?.85:.55;cx.drawImage(im.im,Math.round(ax-im.w/2),Math.round(ay-im.h+4));cx.globalAlpha=1;
   if(!won){cx.fillStyle='rgba(120,90,200,.35)';cx.fillRect(ax-im.w/2,ay-im.h+4,im.w,im.h)}cx.restore()}
  addL(ax-cxp,ay-cyp-12,70,1,won?'255,140,60':'176,122,255',.22)}
 if(WB.r==CAVE_RI){addL(P.x-cxp,P.y-cyp-4,76,.9,'255,200,140',.06);if(Math.floor(T*3)%7==0){var dx2=P.x+(Math.random()-.5)*W,dy2=P.y-H*.4+Math.random()*H*.6;R(dx2,dy2,1,2,'rgba(150,200,255,.5)')}}}
var _wDB=drawBul;drawBul=function(){_wDB();try{if(OW)drawCaveW()}catch(e){}};
/* Karte: Höhleneingänge markieren */
var _wDM=drawMap;drawMap=function(){_wDM();var ms=LAND?H-18:Math.min(W-6,Math.round(H*.55)),x0=LAND?6:Math.round((W-ms)/2),y0=LAND?14:12,sc=ms/WN,fg=RN.ow.fg;
 CAV.ex.forEach(function(e){if(fg[(e.oy/64|0)*FGW+(e.ox/64|0)]){R(x0+e.ox/8*sc-2,y0+e.oy/8*sc-2,4,4,'#000');R(x0+e.ox/8*sc-1,y0+e.oy/8*sc-1,2,2,'#5ad8ff')}})};
function egWon(){return !!(RN&&(RN.won||(RN.ng||0)>0||(RN.ow&&RN.ow.bd&&RN.ow.bd[3])))}
