/* ===================== WUNDER · skalieren mit Glaube (GLB) ===================== */
var WUN={
 heal:{n:'Heilung',d:'Heilt dich sofort.',fp:24,rq:8,gl:0,xp:0,c:'#9fffb0'},
 orb:{n:'Lichtkugeln',d:'Drei goldene Kugeln suchen den Feind.',fp:14,rq:8,gl:0,xp:0,c:'#ffe08a'},
 spear:{n:'Blitzspeer',d:'Durchbohrt alles und betäubt.',fp:20,rq:12,gl:1,xp:800,c:'#fff6a0'},
 vow:{n:'Goldenes Gelübde',d:'Mehr Schaden, weniger erlittener Schaden.',fp:30,rq:15,gl:2,xp:1500,c:'#ffd24a'},
 ring:{n:'Heiliger Ring',d:'Lichtwelle um dich. Löscht Geschosse.',fp:26,rq:18,gl:4,xp:2500,c:'#fff0c0'},
 flame:{n:'Schwarze Flamme',d:'Verbrennt den Feind langsam.',fp:22,rq:22,gl:6,xp:3500,c:'#b05aff'},
 sky:{n:'Himmelsstrahl',d:'Nach einem Gebet fällt Licht vom Himmel.',fp:40,rq:30,gl:8,xp:5000,c:'#fff8d8'}},
 WORD=['heal','orb','spear','vow','ring','flame','sky'],WFX=[],WNL=null;
function fthF(){return 1+.035*((RN&&RN.st&&RN.st.f)||0)}
function wKnown(){return MODE=='world'?(RN.wk||[]):WORD.slice()}
function wVal(id){var f=fthF(),lv=1+.015*((RN&&RN.lv)||0);return id=='heal'?Math.round((.16+.006*RN.st.f)*100)+' % LP':id=='vow'?Math.round(12+.35*RN.st.f)+' s':Math.round({orb:1.1*3,spear:2.2,ring:2.4,flame:1.6,sky:6}[id]*f*lv*10)+' Schaden'}
function mw(id,dmg,el,col){return{id:'wu_'+id,n:WUN[id].n,t:'mir',dmg:dmg,cd:0,rng:0,el:el,col:col,sc:'F',mel:false,mir:1,k:id}}
function wunLbl(){var e=RN.wu&&WUN[RN.wu];return e?'<br><small>'+e.n+'</small>':''}
function wunUI(){var K=wKnown(),f=RN.st.f,h='<div class=h><b>WUNDER</b> · Glaube (GLB) '+f+'<br><small>Wunder werden mit Glaube stärker. Ausrüsten, dann im Kampf den goldenen Knopf tippen (PC: C).</small></div>';
 if(!K.length)h+='<div class=h>Du kennst noch keine Wunder. Schwester Liora am Startschrein lehrt sie dich.</div>';
 h+='<div class=asl>'+K.map(function(id){var w=WUN[id],ok=f>=w.rq;return '<button data-k="wu_'+id+'" class="'+(RN.wu==id?'on':'')+'"'+(ok?'':' disabled')+'><i class=wi style="background:'+w.c+'"></i><b>'+w.n+'</b><small>'+(ok?w.fp+' FP · '+wVal(id):'Braucht GLB '+w.rq)+'</small></button>'}).join('')+'</div>';
 cls.className='sh asm';cls.innerHTML=h+'<button class=w data-k=ab>Zurück</button>'}
function wunHandle(v){if(!v)return 0;if(state=='lvl'&&v=='wun'){wunUI();return 1}if(state=='lvl'&&v.slice(0,3)=='wu_'){RN.wu=v.slice(3);save();snd(880,.25,'triangle',.05,1320);wunUI();return 1}return 0}
function castW(){if(state!='play'||!P||!RN.wu||!WUN[RN.wu]||adm||MAPO||pz)return;var id=RN.wu,w=WUN[id],f=Math.atan2(P.fy,P.fx),T0=TG(),k;
 if(RN.st.f<w.rq){WNL={t:1.2,n:'Glaube zu niedrig'};return}if(P.fp<w.fp){WNL={t:.8,n:'Zu wenig FP'};return}if(P.dr>0||P.roll>0||P.cd>.15||(P.wcd||0)>0||P.gd>0||P.hv)return;
 P.fp-=w.fp;P.cd=.45;P.wcd=.7;P.wc=.45;P.sr=.6;WNL={t:1.1,n:w.n};snd(660,.35,'sine',.06,990);snd(990,.3,'triangle',.03,1480);
 for(k=0;k<14;k++){var a=k/14*6.283;pt.push({x:P.x+Math.cos(a)*9,y:P.y+Math.sin(a)*4,vx:0,vy:-18-Math.random()*14,l:.6,c:k%2?'#ffe08a':'#fff',s:1})}
 if(T0&&T0!==P){var dx=T0.x-P.x,dy=T0.y-P.y,d=Math.hypot(dx,dy)||1;if(d<180){f=Math.atan2(dy,dx);P.fx=dx/d;P.fy=dy/d}}
 if(id=='heal'){var hv=Math.round(P.max*(.16+.006*RN.st.f));P.hp=Math.min(P.max,P.hp+hv);dn.push({x:P.x,y:P.y-16,v:hv,l:1,c:'#9fffb0',s:1});rings.push({x:P.x,y:P.y,l:.35});WFX.push({k:'col',x:P.x,y:P.y,l:.7,l0:.7,c:'159,255,176'});alz.forEach(function(a2){if(a2.sp)a2.life=Math.min(a2.l0,a2.life+3)})}
 else if(id=='orb'){for(k=-1;k<2;k++)shoot(mw('orb',1.1,'','#ffe08a'),f+k*.35,1,95,{l:1.6,hm:1})}
 else if(id=='spear'){shoot(mw('spear',2.2,'light','#fff6a0'),f,1,230,{pi:1,l:.9});shake=Math.max(shake,2)}
 else if(id=='vow'){P.gv=12+.35*RN.st.f;rings.push({x:P.x,y:P.y,l:.4,big:1});WFX.push({k:'col',x:P.x,y:P.y,l:.8,l0:.8,c:'255,210,74'})}
 else if(id=='ring'){var R0=52,rw=mw('ring',2.4,'','#fff0c0');rings.push({x:P.x,y:P.y,l:.35,big:1});WFX.push({k:'ring',x:P.x,y:P.y,l:.45,l0:.45,r:R0});
  if(!OW&&B&&!B.off&&!ivn()&&Math.hypot(B.x-P.x,B.y-P.y)<R0+B.r)hitW(rw,1);if(state!='play')return;aoeE(P.x,P.y,R0,rw,1);EN.forEach(function(e){var dx2=e.x-P.x,dy2=e.y-P.y,d2=Math.hypot(dx2,dy2)||1;if(d2<R0+e.r){e.x+=dx2/d2*14;e.y+=dy2/d2*14}});bul=bul.filter(function(b){return Math.hypot(b.x-P.x,b.y-P.y)>R0})}
 else if(id=='flame'){shoot(mw('flame',1.6,'fire','#b05aff'),f,1,105,{l:1.4,pi:1})}
 else if(id=='sky'){var tx=T0&&T0!==P?T0.x:P.x+P.fx*40,ty=T0&&T0!==P?T0.y:P.y+P.fy*40;WFX.push({k:'sky',x:tx,y:ty,l:1.15,l0:1.15,hit:0})}}
function wunTick(dt){if(!P||state!='play'||adm||pz||MAPO)return;if(P.gv>0)P.gv-=dt;if(P.wcd>0)P.wcd-=dt;if(P.wc>0)P.wc-=dt;if(WNL){WNL.t-=dt;if(WNL.t<=0)WNL=null}
 pb.forEach(function(o){if(!o.hm)return;var T0=TG();if(!T0||T0===P)return;var a=Math.atan2(o.vy,o.vx),b=Math.atan2(T0.y-o.y,T0.x-o.x),d=Math.atan2(Math.sin(b-a),Math.cos(b-a)),sp=Math.hypot(o.vx,o.vy);a+=Math.max(-3*dt,Math.min(3*dt,d));o.vx=Math.cos(a)*sp;o.vy=Math.sin(a)*sp});
 if(P.gv>0&&Math.random()<.3)pt.push({x:P.x+(Math.random()-.5)*10,y:P.y-Math.random()*14,vx:0,vy:-10,l:.5,c:'#ffd24a',s:1});
 for(var i=WFX.length-1;i>=0;i--){var e=WFX[i];e.l-=dt;if(e.k=='sky'&&!e.hit&&e.l<.35){e.hit=1;shake=7;snd(60,.5,'sawtooth',.08,30);snd(1200,.3,'triangle',.04,400);rings.push({x:e.x,y:e.y,l:.4,big:1});burst(e.x,e.y,30,'#fff8d8',120);var sw=mw('sky',6,'light','#fff8d8');
   if(!OW&&B&&!B.off&&!ivn()&&Math.hypot(B.x-e.x,B.y-e.y)<22+B.r)hitW(sw,1);if(state!='play')return;aoeE(e.x,e.y,26,sw,1)}if(e.l<=0)WFX.splice(i,1)}}
function drawMirPB(o){var k=o.w.k,a=Math.atan2(o.vy,o.vx),co=Math.cos(a),si=Math.sin(a),j;
 if(k=='spear'){R(o.x-4,o.y-4,9,9,'rgba(255,246,160,.18)');for(j=0;j<14;j++)R(o.x-co*j,o.y-si*j,j<3?2:1,j<3?2:1,j<3?'#ffffff':j<9?'#fff6a0':'rgba(255,230,120,.5)');for(j=0;j<3;j++)R(o.x-co*(4+j*4)+(Math.random()-.5)*4,o.y-si*(4+j*4)+(Math.random()-.5)*4,1,1,'#ffffff')}
 else if(k=='orb'){R(o.x-3,o.y-3,7,7,'rgba(255,224,138,.25)');R(o.x-2,o.y-2,4,4,'#ffe08a');R(o.x-1,o.y-1,2,2,'#fff');for(j=1;j<4;j++)R(o.x-co*j*2.5,o.y-si*j*2.5,1,1,'rgba(255,224,138,'+(.7-j*.18)+')')}
 else if(k=='flame'){for(j=0;j<6;j++){var q=T*14+j;R(o.x+Math.cos(q)*3-1-co*j*1.5,o.y+Math.sin(q)*3-1-si*j*1.5,3-j*.3,3-j*.3,j%2?'#b05aff':'#2a0a3a')}R(o.x-1,o.y-1,2,2,'#e8c0ff')}}
function drawWBtn(){if(!RN||!RN.wu||!WUN[RN.wu])return;var w=WUN[RN.wu],bx=W-26,by=H-26-78,ok=P.fp>=w.fp&&RN.st.f>=w.rq,c=ok?'#ffd24a':'#6a5a3a',x=bx+11,y=by+11;
 R(bx+1,by,20,22,'rgba(16,12,8,.58)');R(bx,by+1,22,20,'rgba(16,12,8,.58)');R(bx+1,by,20,1,'rgba(255,210,74,.7)');R(bx,by+1,1,20,'rgba(255,210,74,.35)');
 if(ok)disc(x,y,8,'rgba(255,210,74,'+(.12+.06*Math.sin(T*4)).toFixed(2)+')');R(x-1,y-7,3,14,c);R(x-5,y-3,11,3,c);R(x-3,y-6,1,1,c);R(x+3,y-6,1,1,c);R(x-3,y+4,1,1,c);R(x+3,y+4,1,1,c);
 if((P.wcd||0)>0)R(bx+1,by+19,Math.round(20*P.wcd/.7),2,'#fff')}
function wunDraw(){if(state!='play'||!P)return;var ox=OW?-camX:0,oy=OW?-camY:0,i;
 WFX.forEach(function(e){var p=1-e.l/e.l0,x=e.x+ox,y=e.y+oy;
  if(e.k=='col'){cx.save();cx.globalCompositeOperation='lighter';var g=cx.createLinearGradient(0,y-60,0,y);g.addColorStop(0,'rgba('+e.c+',0)');g.addColorStop(1,'rgba('+e.c+','+(.35*(1-p)).toFixed(2)+')');cx.fillStyle=g;cx.fillRect(x-8,y-60,16,62);cx.restore()}
  else if(e.k=='ring'){var r=e.r*Math.min(1,p*1.6);for(i=0;i<40;i++){var a=i/40*6.283;R(x+Math.cos(a)*r,y+Math.sin(a)*r*.7,2,2,'rgba(255,240,192,'+(1-p).toFixed(2)+')')}}
  else if(e.k=='sky'){if(!e.hit){var rr=22*(1-(e.l-.35)/(e.l0-.35)*.6);for(i=0;i<24;i++){var a2=i/24*6.283+T*2;R(x+Math.cos(a2)*rr,y+Math.sin(a2)*rr*.6,1,1,'#fff8d8')}R(x-1,0,2,y,'rgba(255,248,216,'+(.15+.2*p).toFixed(2)+')')}
   else{var al=e.l/.35;cx.save();cx.globalCompositeOperation='lighter';var g2=cx.createLinearGradient(x-14,0,x+14,0);g2.addColorStop(0,'rgba(255,240,200,0)');g2.addColorStop(.5,'rgba(255,250,230,'+(.85*al).toFixed(2)+')');g2.addColorStop(1,'rgba(255,240,200,0)');cx.fillStyle=g2;cx.fillRect(x-14,0,28,y+4);cx.restore()}}});
 if(P.wc>0){var px=P.x+ox,py=P.y+oy,q=P.wc/.45;for(i=0;i<20;i++){var a3=i/20*6.283-T*3;R(px+Math.cos(a3)*11*(1.2-q*.3),py+3+Math.sin(a3)*4,1,1,'rgba(255,210,74,'+q.toFixed(2)+')')}}
 if(P.gv>0){var gx=P.x+ox,gy=P.y+oy;for(i=0;i<6;i++){var a4=T*2+i*1.05;R(gx+Math.cos(a4)*9,gy-6+Math.sin(a4)*3,1,1,'#ffd24a')}}
 if(WNL){cx.font='bold 6px "Pixelify Sans",monospace';cx.textAlign='center';var tx=P.x+ox,ty=P.y+oy-24-(1.1-WNL.t)*6;cx.fillStyle='rgba(0,0,0,.7)';cx.fillText(WNL.n,tx+1,ty+1);cx.fillStyle='#ffe08a';cx.fillText(WNL.n,tx,ty);cx.textAlign='left'}}
