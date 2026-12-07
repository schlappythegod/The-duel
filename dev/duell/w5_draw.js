/* ---------- Welt zeichnen ---------- */
function drawShrine(s){var x=s.x,y=s.y,d=RN.ow.sd[s.id],f=Math.floor(T*10+x)%3;disc(x,y,14,'rgba(255,200,90,'+(d?.09:.04)+')');disc(x,y,8,'rgba(255,220,130,'+(d?.12:.05)+')');
 R(x-4,y+1,9,3,'#3a3a44');R(x-3,y,7,1,'#6a6a76');R(x-1,y-6-f,3,7+f,d?'#ffb347':'#8a6a3a');R(x,y-8-f,1,4,d?'#fff0b0':'#b8905a');
 if(d){R(x,y-26,1,20,'rgba(255,225,150,.22)');R(x-1,y-18,3,12,'rgba(255,225,150,.1)');if(Math.random()<.25)pt.push({x:x+(Math.random()-.5)*6,y:y-4,vx:(Math.random()-.5)*4,vy:-12-Math.random()*8,l:1,c:'#ffd24a',s:1,nd:1})}}
function drawNPCw(n){var oy=[],i;for(i=0;i<8;i++)oy[i]=Math.round(Math.sin(T*2+n.x*.01+i*.3)*(i<4?1:0));R(n.x-6,n.y+5,12,3,'rgba(0,0,0,.35)');sprite(NPCM,n.pal,n.x-8,n.y-11,2,false,null,oy,0,'#0a0a0e');
 if(n.fn=='mara'){R(n.x+9,n.y-1,1,3,'#3a2a1a');R(n.x+8,n.y+1-Math.floor(T*10)%2,3,4,'#ff9a3a');R(n.x+9,n.y+2,1,2,'#fff0b0')}
 var q=npcBadge(n),near=Math.hypot(P.x-n.x,P.y-n.y)<44;if(near||q){var by=n.y-19+Math.round(Math.sin(T*4));R(n.x-4,by,9,6,'#f1e7d0');R(n.x-1,by+6,2,2,'#f1e7d0');
  if(q){R(n.x,by+1,1,3,'#c0392b');R(n.x,by+4,1,1,'#c0392b')}else{R(n.x-2,by+3,1,1,'#333');R(n.x,by+3,1,1,'#333');R(n.x+2,by+3,1,1,'#333')}}}
function pseudoB(o,ix){return o.b||(o.b={D:BS[ix],x:o.bx||o.x,y:o.by||o.y,dx:0,dy:1,st:'idle',t:1,T0:1,kind:0,fl:0,p2:0,wk:0,r:BS[ix].r})}
function drawFBw(f){var b=pseudoB(f,f.ix),d=Math.hypot(P.x-f.x,P.y-f.y);if(d<100&&d>1){b.dx=(P.x-f.x)/d;b.dy=(P.y-f.y)/d}disc(f.x,f.y+4,b.r+9,'rgba(255,40,30,'+(.06+.05*Math.sin(T*3))+')');drawBoss(b);
 if(d<90){var by=f.y-b.r-14+Math.round(Math.sin(T*5)*1.5);R(f.x-1,by,3,6,'#ff3b2f');R(f.x-1,by+7,3,2,'#ff3b2f')}}
function drawABw(a){var b=pseudoB(a,a.ix);b.dx=0;b.dy=1;drawBoss(b)}
function drawItem(it){var x=it.x,y=it.y,p=Math.sin(T*4+it.x)*.5+.5,q=Math.round(p);disc(x,y,6,'rgba(255,230,150,'+(.1+.1*p)+')');R(x-1,y-1,3,3,'#fff0b0');R(x,y-3-q,1,2,'#fff');R(x,y+2+q,1,2,'#fff');R(x-3-q,y,2,1,'#fff');R(x+2+q,y,2,1,'#fff')}
function drawFire(x,y){var f=Math.floor(T*12+x)%3;disc(x,y,11,'rgba(255,150,60,.08)');R(x-4,y+1,8,2,'#4a2a14');R(x-3,y,2,2,'#5a3a1a');R(x+1,y,2,2,'#5a3a1a');R(x-2,y-3-f,4,4+f,'#ff7a1f');R(x-1,y-5-f,2,3,'#ffd24a');if(Math.random()<.15)pt.push({x:x+(Math.random()-.5)*4,y:y-6,vx:(Math.random()-.5)*6,vy:-14,l:.8,c:'#ffb347',s:1,nd:1})}
function drawLost(o){var p=Math.sin(T*3)*.5+.5;disc(o.x,o.y,9,'rgba(90,255,140,'+(.1+.1*p)+')');R(o.x-1,o.y-2,3,4,'#8affb0');R(o.x,o.y-5-Math.round(p*2),1,2,'#d0ffe0')}
function drawRings(){for(var r=0;r<rings.length;r++){var g=rings[r],rad=(g.big?46:36)*(1-g.l/.35);for(var q=0;q<28;q++){var qa=q/28*6.283;R(g.x+Math.cos(qa)*rad,g.y+Math.sin(qa)*rad,2,2,'rgba(255,210,130,'+(g.l*2.5)+')')}}}
function drawTalk(){if(!TN)return;disc(W/2,50,34,'rgba(255,170,70,.08)');disc(W/2,50,22,'rgba(255,190,100,.08)');drawMara(W/2,44,4,NT.t*42<NT.full.length,TN.pal)}
function hudTop(){R(0,0,W,10,'#0d0c0a');R(11,1,50,5,'#000');R(12,2,48,3,'#3a1a1a');R(12,6,Math.round(48*P.fp/P.fpm),2,'#3a7bd5');R(12,8,Math.round(48*P.sta/P.stm),2,P.sta<10?'#c04030':'#d4c040');R(12,2,Math.round(48*P.hp/P.max),3,P.hp/P.max<.3?'#e0a020':'#58b04a');
 for(var i=0;i<5;i++){var x=W-46+i*9,on=i<GLC;R(x,1,6,8,'#000');R(x+1,4,4,4,on?'#ff7a1f':'#2a1a14');R(x+2,2+(on&&Math.floor(T*8+i)%2?0:1),2,2,on?'#ffd24a':'#2a1a14')}}
function drawWorld(){var cxp=Math.round(camX),cyp=Math.round(camY),sx=0,sy=0,i,tx,ty,t,o,X,Y,h;
 if(shake>.3){sx=Math.round((Math.random()-.5)*shake);sy=Math.round((Math.random()-.5)*shake);shake*=.85}else shake=0;
 cx.save();cx.translate(-cxp+sx,-cyp+sy);cx.drawImage(GCV,cxp,cyp,W,H,cxp,cyp,W,H);
 var x0=Math.max(0,(cxp>>3)-2),x1=Math.min(WN-1,((cxp+W)>>3)+2),y0=Math.max(0,(cyp>>3)-2),y1=Math.min(WN-1,((cyp+H)>>3)+4),L=[];
 for(ty=y0;ty<=y1;ty++)for(tx=x0;tx<=x1;tx++){i=ty*WN+tx;t=TM[i];X=tx*8;Y=ty*8;
  if(t==2){h=hsh(tx,ty,50);if(RG[RGN[i]].k=='ash'){if((tx+ty)%3==0)addL(X+4-cxp,Y+4-cyp,20,.5,'255,120,40',.1);if(((T*1.5+h*4)|0)%3==0)R(X+(h*7|0)%6,Y+(h*13|0)%6,2,2,'rgba(255,210,90,.55)')}else{var ph=(T*.8+h*6)%3;if(ph<1)R(X+1+((h*5|0)%4)+ph*2,Y+2+(h*7|0)%4,2,1,'rgba(255,255,255,.3)')}}
  else if(t==7&&fogOn(i)){var sz=FGS[FOGB[i]],fc=sz?'255,120,110':'255,240,210';for(var k=0;k<4;k++)R(X+k*2,Y-10+((T*14+k*5)%3),1,18,'rgba('+fc+','+(.16+.14*Math.sin(T*3+k+tx))+')');R(X,Y-4,8,12,'rgba('+fc+',.12)');addL(X+4-cxp,Y-cyp,20,.6,fc,.1)}
  else if(t==9&&GLC<NGL){addL(X+4-cxp,Y-cyp,22,.6,'170,110,255',.14);R(X,Y-8,8,16,'rgba(150,90,220,'+(.22+.12*Math.sin(T*2+tx))+')');if(((T*4+tx)|0)%3==0)R(X+3,Y-6+((T*6+tx*3)|0)%12,2,2,'#ffd24a')}
  o=OB[i];if(o==1||o==4||o==9)L.push([Y+(o==9?6:7),o,tx,ty]);else if(o==5&&RG[RGN[i]].k=='moon')addL(X+4-cxp,Y+4-cyp,11,.5,'90,216,255',.12)}
 for(i=0;i<WS.length;i++){o=WS[i];if(shOn(o)&&vis(o.x,o.y,60)){L.push([o.y,10,o]);addL(o.x-cxp,o.y-cyp-6,RN.ow.sd[o.id]?66:44,1,'255,200,100',.22)}}
 for(i=0;i<WNP.length;i++){o=WNP[i];if(vis(o.x,o.y,30)){L.push([o.y,11,o]);if(o.fn=='mara')addL(o.x+9-cxp,o.y-cyp,30,.9,'255,170,80',.2)}}
 for(i=0;i<WFB.length;i++){o=WFB[i];if(!RN.ow.fb[o.id]&&vis(o.x,o.y,34)){L.push([o.y+8,12,o]);addL(o.x-cxp,o.y-cyp,34,.55,'255,60,40',.14)}}
 for(i=0;i<WBA.length;i++){o=WBA[i];if(!RN.ow.bd[o.ix]&&vis(o.bx,o.by,34)){L.push([o.by+8,13,o]);addL(o.bx-cxp,o.by-cyp,38,.5,rgbS(BS[o.ix].ec),.12)}}
 for(i=0;i<WI.length;i++){o=WI[i];if(!RN.ow.it[o.id]&&vis(o.x,o.y)){L.push([o.y,14,o]);addL(o.x-cxp,o.y-cyp,18,.85,'255,230,150',.16)}}
 for(i=0;i<WDE.length;i++){o=WDE[i];if(vis(o.x,o.y,50)){L.push([o.y,15,o]);addL(o.x-cxp,o.y-cyp-3,48+Math.sin(T*9+o.x)*3,1,'255,150,60',.26)}}
 if(RN.ow.lost&&vis(RN.ow.lost.x,RN.ow.lost.y)){L.push([RN.ow.lost.y,16,RN.ow.lost]);addL(RN.ow.lost.x-cxp,RN.ow.lost.y-cyp,22,.9,'90,255,140',.22)}
 for(i=0;i<EN.length;i++){o=EN[i];if(vis(o.x,o.y,14)){L.push([o.y+o.r*.6,17,o]);if(o.ag||o.el)addL(o.x-cxp,o.y-cyp,16,.45,o.el?'255,210,74':null,.12)}}
 L.push([P.y+5,18]);addL(P.x-cxp,P.y-cyp-4,54,.96,'255,210,160',.07);fxUnder();drawRings();pk.forEach(function(o){R(o.x-2,o.y-2,5,5,'#2a8a2a');R(o.x-1,o.y-1,3,3,'#aaffaa')});
 L.sort(function(a,b){return a[0]-b[0]});
 for(i=0;i<L.length;i++){var d=L[i],k2=d[1];
  if(k2==1){var gg=RG[RGN[d[3]*WN+d[2]]],img=(TRS[gg.tr]||TRS.oak)[hsh(d[2],d[3],51)<.5?0:1];X=d[2]*8;Y=d[3]*8;var bh=P.y<Y+7&&P.y>Y-18&&Math.abs(P.x-X-4)<10;if(bh)cx.globalAlpha=.45;var swy=Math.round(Math.sin(T*1.5+d[2]*.7+d[3]*.3)*.85);cx.drawImage(img,0,13,16,9,X-4,Y-1,16,9);cx.drawImage(img,0,0,16,13,X-4+swy,Y-14,16,13);cx.globalAlpha=1}
  else if(k2==9)drawGrass(d[2],d[3]);
  else if(k2==4)cx.drawImage(PIL,d[2]*8,d[3]*8-12);else if(k2==10)drawShrine(d[2]);else if(k2==11)drawNPCw(d[2]);else if(k2==12)drawFBw(d[2]);else if(k2==13)drawABw(d[2]);
  else if(k2==14)drawItem(d[2]);else if(k2==15)drawFire(d[2].x,d[2].y);else if(k2==16)drawLost(d[2]);else if(k2==17)drawE(d[2]);else drawP2()}
 drawBul();drawPB();fxOver();drawPt();cx.restore();
 var g=WB.r>=0?RG[WB.r]:null,tg=g&&g.dk?g.dk:[0,0,0,0],c=WB.ct;for(i=0;i<4;i++)c[i]+=(tg[i]-c[i])*.04;fxLights(cxp,cyp);lightPass(c);vignette();
 if(g&&g.k=='storm'&&state=='play'){WB.lf-=1/60;if(WB.lf<=0){WB.lf=4+Math.random()*7;WB.fl=.3;snd(55,.9,'sawtooth',.04,30)}}if(WB.fl>0){R(0,10,W,H,'rgba(225,232,255,'+WB.fl.toFixed(2)+')');WB.fl-=.025}
 if(fl2>0)R(0,10,W,H,'rgba(255,40,40,'+Math.min(.35,fl2)+')');
 if(state=='npc')drawNPC();if(state=='talk')drawTalk();
 if(state=='play'&&P.hp<P.max*.3){var va=.12+.1*Math.sin(T*6);R(0,10,W,3,'rgba(255,0,0,'+va+')');R(0,H-3,W,3,'rgba(255,0,0,'+va+')');R(0,10,3,H,'rgba(255,0,0,'+va+')');R(W-3,10,3,H,'rgba(255,0,0,'+va+')')}
 hudNew();if(act._t){act.style.left=Math.round(cl(P.x-camX,40,W-40)*S)+'px';act.style.top=Math.round(Math.max(26,P.y-camY-22)*S)+'px'}
 if(state=='play'&&!MAPO){if(joy){R(joy.ox-14,joy.oy-14,28,28,'rgba(255,255,255,.12)');R(joy.x-5,joy.y-5,10,10,'rgba(255,255,255,.55)')}else{R(10,H-40,28,28,'rgba(255,255,255,.07)');R(19,H-31,10,10,'rgba(255,255,255,.2)')}drawBtns()}
 if(MAPO)drawMap()}
function drawMap(){var ms=LAND?H-18:Math.min(W-6,Math.round(H*.55)),x0=LAND?6:Math.round((W-ms)/2),y0=LAND?14:12,sc=ms/WN,cs=ms/FGW,i,j,fg=RN.ow.fg;
 R(0,10,W,H,'rgba(10,8,6,.95)');R(x0-2,y0-2,ms+4,ms+4,'#d4a73a');R(x0-1,y0-1,ms+2,ms+2,'#0d0c0a');cx.imageSmoothingEnabled=true;cx.drawImage(MCV,x0,y0,ms,ms);cx.imageSmoothingEnabled=false;
 for(j=0;j<FGW;j++)for(i=0;i<FGW;i++)if(!fg[j*FGW+i])R(x0+i*cs,y0+j*cs,Math.ceil(cs)+1,Math.ceil(cs)+1,'#15120e');
 function on(x,y){return fg[(y/64|0)*FGW+(x/64|0)]}function pm(x,y,s,c){R(x0+x/8*sc-s/2,y0+y/8*sc-s/2,s,s,c)}
 WBA.forEach(function(a){if(on(a.gx,a.gy)){pm(a.bx,a.by,5,'#000');pm(a.bx,a.by,3,RN.ow.bd[a.ix]?'#7a7a7a':(a.ix==3?'#ffd24a':'#e03020'))}});
 WFB.forEach(function(f){if(on(f.x,f.y)&&!RN.ow.fb[f.id])pm(f.x,f.y,2,'#ff8a5a')});WNP.forEach(function(n){if(on(n.x,n.y))pm(n.x,n.y,2,'#6aff8a')});
 WS.forEach(function(s){if(RN.ow.sd[s.id]&&shOn(s)){pm(s.x,s.y,4,'#000');pm(s.x,s.y,2,'#ffd24a')}});
 if(RN.ow.lost&&Math.floor(T*4)%2)pm(RN.ow.lost.x,RN.ow.lost.y,3,'#8affb0');pm(P.x,P.y,4,Math.floor(T*3)%2?'#fff':'#000');pm(P.x,P.y,2,'#ff3b2f')}

var FGS={};
function drawGrass(tx,ty){var g=RG[RGN[ty*WN+tx]],X=tx*8,Y=ty*8,c1=g.k=='moon'?'#2a6a7a':g.k=='bloom'?'#7a3a6a':g.k=='war'?'#8a7a3a':'#3a7a32',c2=g.k=='moon'?'#5ab0c0':g.k=='bloom'?'#c86a9a':g.k=='war'?'#c8b060':'#6ab04a',dx=P.x-X-4,dy=P.y-Y-6,near=Math.abs(dx)<7&&Math.abs(dy)<6,bend=near?(dx>0?-2:2):Math.round(Math.sin(T*2.2+tx*.9+ty*.5)*1.1);
 for(var k=0;k<4;k++){var bx=X+1+k*2,h=3+((tx*3+ty*5+k*7)%3);R(bx,Y+7-h,1,h,c1);R(bx+Math.round(bend*.6),Y+7-h-1,1,2,c2);R(bx+bend,Y+6-h-1,1,1,c2)}}
