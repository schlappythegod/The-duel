/* ===================== SCHADEN AUSBALANCIERT + EIGENE SIGNATUR-ATTACKEN FÜR JEDEN BOSS ===================== */
function sfac(b){return 1+.04*Math.min(b,20)+.02*Math.max(0,Math.min(b,40)-20)+.007*Math.max(0,b-40)}
function bossCap(d){var cap=B.max*(CRT==2?.12:(B.D&&B.D.mini)?.1:.065);return Math.min(d,cap)}
var SGX=[],SGT=[],SGB=null,SGN=null;
function sigReset(){SGX=[];SGT=[];SGN=null}
function later(t,f){SGT.push({t:t,f:f})}
function aimP(){return Math.atan2(P.y-B.y,P.x-B.x)}
function cX(x){return cl(x,10,W-10)}function cY(y){return cl(y,Y0+6,H-10)}
function Zn(o){o.k='z';o.t0=o.t;o.r=o.r||12;o.sh=o.sh||'c';SGX.push(o);return o}
function Pj(o){o.k='p';o.l=o.l||3;o.r=o.r||3;SGX.push(o);return o}
function Wv(x,y,vr,dm,col,mx){SGX.push({k:'w',x:x,y:y,r:8,vr:vr,w:4,dm:dm,col:col,max:mx||170})}
function zHit(z,px,py){var dx=px-z.x,dy=py-z.y,d=Math.hypot(dx,dy);if(z.sh=='c')return d<z.r+3;if(z.sh=='d')return d>z.r0-3&&d<z.r+3;
 if(z.sh=='l'){var c=Math.cos(z.a),s=Math.sin(z.a),al=dx*c+dy*s,pp=Math.abs(-dx*s+dy*c);return al>=-3&&al<=z.len+3&&pp<z.w+3}
 if(z.sh=='cone'){var df=Math.atan2(dy,dx)-z.a;df=Math.atan2(Math.sin(df),Math.cos(df));return d<z.r&&Math.abs(df)<z.hw}return false}
function sigBoom(o){var c=o.col||'255,160,90';if(!o.dm)return;rings.push({x:o.x,y:o.y,l:.3});if(o.sh=='c')pl.push({x:o.x,y:o.y,w:o.r*.7,h:22,c:c,l:.25,l0:.25});burst(o.x,o.y,o.sh=='l'?6:10,'rgb('+c+')',70);shake=Math.max(shake,3);snd(80,.18,'sawtooth',.05,40)}
/* Signaturen: je Boss eigene Muster (n = Name, w = Ausholzeit, g = Auslösung → Erholzeit) */
var SIG={
 0:[{n:'Schwurschnitt',w:.8,g:function(p2){var n=p2?3:2;for(var i=0;i<n;i++)later(i*.32,function(){Zn({x:B.x,y:B.y,sh:'l',a:aimP(),len:150,w:7,t:.46,dm:22,col:'205,115,60'});snd(240,.15,'square',.04,120)});return .6+n*.32}},
    {n:'Rostgeysir',w:.9,g:function(p2){var x=P.x,y=P.y;for(var j=0;j<(p2?2:1);j++)for(var i=0;i<8;i++){var a=i/8*6.283+j*.4;Zn({x:cX(x+Math.cos(a)*(28+j*22)),y:cY(y+Math.sin(a)*(28+j*22)),r:9,t:.7+j*.25,dm:22,col:'175,95,45'})}Zn({x:x,y:y,r:12,t:1.15,dm:24,col:'175,95,45'});return 1.25}}],
 1:[{n:'Mondsichel',w:.7,g:function(p2){var n=p2?4:2;for(var i=0;i<n;i++){var a=aimP()+(i-(n-1)/2)*.7;Pj({x:B.x,y:B.y,vx:Math.cos(a)*115,vy:Math.sin(a)*115,cu:i%2?2.4:-2.4,back:.95,r:4,dm:20,sk:'cres',col:'190,220,255',l:3.5,heavy:1})}snd(700,.3,'sine',.04,300);return 1}},
    {n:'Sternbild',w:1,g:function(p2){var n=p2?6:5,Q=[];for(var i=0;i<n;i++)Q.push([cX(P.x+(Math.random()-.5)*110),cY(P.y+(Math.random()-.5)*110)]);for(i=0;i<n;i++){var a=Q[i],b=Q[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1];Zn({x:a[0],y:a[1],sh:'l',a:Math.atan2(dy,dx),len:Math.hypot(dx,dy),w:3,t:1.1,dm:22,col:'160,200,255'})}return 1.35}}],
 2:[{n:'Himmelslast',w:.6,g:function(p2){var z=Zn({x:P.x,y:P.y,r:34,t:1.5,fol:2.2,dm:34,col:'255,205,120'});later(1.5,function(){shake=9;for(var i=0;i<(p2?16:12);i++){var a=i/(p2?16:12)*6.283;Pj({x:z.x,y:z.y,vx:Math.cos(a)*55,vy:Math.sin(a)*55,r:3,dm:16,sk:'star',col:'255,230,140',l:2.6})}});return 1.9}},
    {n:'Gravitationsfaust',w:.8,g:function(p2){SGX.push({k:'f',x:B.x,y:B.y,s:58,t:1});later(1,function(){var a0=aimP(),n=p2?8:4;for(var i=0;i<n;i++)Zn({x:B.x,y:B.y,sh:'l',a:a0+i*6.283/n,len:170,w:7,t:.44,dm:24,col:'255,180,90'});shake=6});return 1.6}}],
 3:[{n:'Tuscheschnitt',w:.55,g:function(p2){var n=p2?3:2;for(var i=0;i<n;i++)later(i*.45,function(){var a=aimP(),d=Math.hypot(P.x-B.x,P.y-B.y)+34,ox=B.x,oy=B.y;ghB();B.x=cX(B.x+Math.cos(a)*d);B.y=cY(B.y+Math.sin(a)*d);Zn({x:ox,y:oy,sh:'l',a:Math.atan2(B.y-oy,B.x-ox),len:Math.hypot(B.x-ox,B.y-oy),w:6,t:.42,dm:26,col:'230,40,50'});snd(900,.12,'sawtooth',.05,200)});return .7+n*.45}},
    {n:'Schicksalsfäden',w:.8,g:function(p2){var n=p2?8:5;for(var i=0;i<n;i++){var a=Math.random()*3.14,px=P.x+(Math.random()-.5)*30,py=P.y+(Math.random()-.5)*30;Zn({x:px-Math.cos(a)*130,y:py-Math.sin(a)*130,sh:'l',a:a,len:260,w:3,t:.9+i*.13,dm:24,col:'255,60,70'})}return 1.6}}],
 10:[{n:'Blutlanzen',w:.6,g:function(p2){var n=p2?7:5;for(var i=0;i<n;i++)later(i*.22,function(){Zn({x:cX(P.x+(P.vx||0)*.12),y:cY(P.y+(P.vy||0)*.12),r:10,t:.42,dm:22,col:'210,20,40'})});return .5+n*.22}},
    {n:'Fledermausschwarm',w:.7,g:function(p2){for(var i=0;i<(p2?9:6);i++){var a=aimP()+(Math.random()-.5)*1.8,v=55+Math.random()*20;Pj({x:B.x,y:B.y-6,vx:Math.cos(a)*v,vy:Math.sin(a)*v,hm:1.5,wv:9,r:3,dm:16,sk:'bat',col:'70,10,25',l:3.2})}snd(1200,.3,'square',.02,1800);return 1.1}}],
 11:[{n:'Flammenteppich',w:.8,g:function(p2){var a0=aimP();for(var i=0;i<(p2?9:7);i++)(function(i){later(i*.08,function(){var a=a0+(i-3)*.22,r=42+(i%2)*16;Zn({x:cX(B.x+Math.cos(a)*r),y:cY(B.y+Math.sin(a)*r),r:13,t:.35,dm:22,ln:2.2,col:'255,110,30'})})})(i);return 1.3}},
     {n:'Aschesturm',w:.7,g:function(p2){SGX.push({k:'f',x:B.x,y:B.y,s:-70,t:1.3});for(var i=0;i<(p2?14:9);i++)Zn({x:12+Math.random()*(W-24),y:Y0+12+Math.random()*(H-Y0-24),r:10,t:.6+i*.09,dm:20,col:'255,140,60'});return 1.6}}],
 12:[{n:'Kriegstrommel',w:.8,g:function(p2){for(var j=0;j<(p2?3:2);j++)later(j*.5,function(){Wv(B.x,B.y,85,24,'255,190,80');shake=5;snd(55,.35,'triangle',.09,40)});return 1.5}},
     {n:'Löwensprung',w:.7,g:function(p2){var tx=cX(P.x),ty=cY(P.y);Zn({x:tx,y:ty,r:22,t:.55,dm:28,col:'255,170,60'});later(.55,function(){ghB();B.x=tx;B.y=ty;Zn({x:tx,y:ty,sh:'cone',a:aimP(),r:75,hw:p2?.8:.55,t:.45,dm:26,col:'255,140,40'});snd(90,.5,'sawtooth',.08,50)});return 1.45}}],
 13:[{n:'Eiszapfenregen',w:.8,g:function(p2){var n=6,g=Math.floor(Math.random()*6)+1;for(var r=0;r<n;r++)(function(r,g2){later(r*.2,function(){var y=Y0+14+r*((H-Y0-24)/(n-.5));for(var c=0;c<8;c++)if(c!=g2&&c!=g2+1)Zn({x:(c+.5)*W/8,y:y,r:8,t:.5,dm:20,col:'160,220,255'})})})(r,g=cl(g+(Math.random()<.5?-1:1),0,6));return 1.7}},
     {n:'Frostspiegel',w:.9,g:function(p2){var a0=Math.random()*6.283;for(var i=0;i<3;i++){var m={k:'m',x:cX(P.x+Math.cos(a0+i*2.094)*58),y:cY(P.y+Math.sin(a0+i*2.094)*58),t:2.1};SGX.push(m);(function(m){[.6,1.1,1.6].forEach(function(d,j){if(j<(p2?3:2))later(d,function(){var a=Math.atan2(P.y-m.y,P.x-m.x);Pj({x:m.x,y:m.y,vx:Math.cos(a)*105,vy:Math.sin(a)*105,r:3,dm:18,sk:'ice',col:'190,240,255',l:2})})})})(m)}return 1.9}}],
 14:[{n:'Kettenblitz',w:.7,g:function(p2){var Q=[[B.x,B.y]];for(var i=0;i<(p2?5:4);i++)Q.push([12+Math.random()*(W-24),Y0+12+Math.random()*(H-Y0-24)]);Q.push([P.x,P.y]);for(i=0;i<Q.length-1;i++){var a=Q[i],b=Q[i+1];Zn({x:a[0],y:a[1],sh:'l',a:Math.atan2(b[1]-a[1],b[0]-a[0]),len:Math.hypot(b[0]-a[0],b[1]-a[1]),w:4,t:.7+i*.14,dm:24,col:'255,230,90'})}return 1.6}},
     {n:'Sturmkreis',w:.9,g:function(p2){var n=p2?3:2,a0=aimP()+.9;for(var i=0;i<n;i++)SGX.push({k:'b',x:B.x,y:B.y,a:a0+i*6.283/n,va:p2?1.5:1.15,len:160,w:4,t:2.4,t0:2.4,wu:.6,dm:18,col:'255,240,140'});snd(180,1.2,'sawtooth',.04,600);return 2.6}}],
 15:[{n:'Blütenwirbel',w:.6,g:function(p2){var a0=aimP()+3.14;for(var i=0;i<(p2?8:6);i++)(function(i){later(i*.2,function(){var a=a0+i*1.05;ghB();B.x=cX(P.x+Math.cos(a)*44);B.y=cY(P.y+Math.sin(a)*44);Zn({x:B.x,y:B.y,r:9,t:.9,dm:20,col:'255,150,200'})})})(i);return .5+(p2?8:6)*.2}},
     {n:'Dornenranken',w:.8,g:function(p2){var a0=aimP();for(var v=0;v<(p2?4:3);v++)for(var s=0;s<9;s++)(function(v,s){later(s*.07+v*.05,function(){var a=a0+(v-1)*.5,d=16+s*15,zz=Math.sin(s*1.3+v)*8;Zn({x:cX(B.x+Math.cos(a)*d-Math.sin(a)*zz),y:cY(B.y+Math.sin(a)*d+Math.cos(a)*zz),r:8,t:.35,dm:18,col:p2?'140,255,90':'90,200,90'})})})(v,s);return 1.4}}],
 4:[{n:'Speerwall',w:.7,g:function(){var a=aimP();for(var k=-1;k<2;k++)Zn({x:B.x-Math.sin(a)*k*14,y:B.y+Math.cos(a)*k*14,sh:'l',a:a,len:95,w:5,t:.5,dm:20,col:'225,205,160'});return 1}}],
 5:[{n:'Knochenwurf',w:.6,g:function(){for(var i=-1;i<2;i++){var a=aimP()+i*.45;Pj({x:B.x,y:B.y,vx:Math.cos(a)*82,vy:Math.sin(a)*82,bo:2,r:3,dm:16,sk:'bone',col:'235,225,195',l:4})}return 1}}],
 6:[{n:'Irrlichter',w:.7,g:function(){for(var i=0;i<3;i++){var a=i*2.094;Pj({x:B.x+Math.cos(a)*12,y:B.y+Math.sin(a)*12,vx:-Math.sin(a)*55,vy:Math.cos(a)*55,hm:2.4,r:3,dm:16,sk:'wisp',col:'140,255,190',l:4})}return 1.2}}],
 7:[{n:'Felswurf',w:.8,g:function(){var a=aimP();Pj({x:B.x,y:B.y-6,vx:Math.cos(a)*75,vy:Math.sin(a)*75,r:6,heavy:1,dm:24,sk:'rock',col:'140,130,110',l:Math.min(1.6,Math.hypot(P.x-B.x,P.y-B.y)/75),spl:function(o){shake=5;for(var i=0;i<6;i++){var q=i/6*6.283;Pj({x:o.x,y:o.y,vx:Math.cos(q)*70,vy:Math.sin(q)*70,r:2,dm:12,sk:'frag',col:'150,140,120',l:1.2})}}});return 1.3}}],
 8:[{n:'Schattenritt',w:.7,g:function(){for(var j=0;j<2;j++)later(j*.75,function(){var y=cY(P.y),l=B.x>W/2;Zn({x:l?W-4:4,y:y,sh:'l',a:l?3.14159:0,len:W-8,w:8,t:.45,dm:24,col:'150,130,255'});later(.45,function(){ghB();B.x=l?14:W-14;B.y=y})});return 1.7}}],
 9:[{n:'Glutgebet',w:.7,g:function(){var a0=aimP();for(var i=0;i<12;i++)(function(i){later(i*.08,function(){var a=a0+i*.8,r=14+i*7;Zn({x:cX(B.x+Math.cos(a)*r),y:cY(B.y+Math.sin(a)*r),r:9,t:.4,dm:18,col:'255,140,40'})})})(i);return 1.5}}],
 16:[{n:'Grabglocke',w:.8,g:function(){for(var j=0;j<2;j++)later(j*.55,function(){Wv(B.x,B.y,72,20,'170,230,170');snd(420,.6,'sine',.06,410)});return 1.5}}],
 17:[{n:'Eisblock',w:.7,g:function(){[[1,0],[-1,0],[0,1]].forEach(function(d){Pj({x:B.x,y:B.y,vx:d[0]*72,vy:d[1]*72,bo:2,heavy:1,r:5,dm:20,sk:'cube',col:'170,230,255',l:4})});return 1.2}}],
 18:[{n:'Sandgrube',w:.8,g:function(){var x=P.x,y=P.y;SGX.push({k:'f',x:x,y:y,s:32,t:2});Zn({x:x,y:y,r:28,t:.4,dm:18,ln:2,col:'220,180,110'});for(var i=0;i<4;i++){var a=i*1.571+.78;Zn({x:cX(x+Math.cos(a)*40),y:cY(y+Math.sin(a)*40),r:9,t:1.1,dm:20,col:'240,200,120'})}return 1.9}}],
 19:[{n:'Sägefallen',w:.6,g:function(){for(var i=0;i<3;i++){var a=Math.random()*6.283;SGX.push({k:'t',x:cX(P.x+Math.cos(a)*24),y:cY(P.y+Math.sin(a)*24),t:.8,dm:22})}snd(600,.2,'square',.04,900);return 1}}],
 20:[{n:'Pollenwolke',w:.7,g:function(){for(var i=-1;i<2;i++){var a=aimP()+i*.6;Pj({x:B.x,y:B.y,vx:Math.cos(a)*26,vy:Math.sin(a)*26,hm:.6,pi:1,r:9,dm:12,sk:'gas',col:'210,235,100',l:4.5})}return 1.2}}],
 21:[{n:'Speerhagel',w:.7,g:function(){for(var i=0;i<10;i++)later(i*.07,function(){var x=cX(P.x+(Math.random()-.5)*70),y=cY(P.y+(Math.random()-.5)*60);Zn({x:x-Math.cos(1.2)*30,y:y-Math.sin(1.2)*30,sh:'l',a:1.2,len:60,w:4,t:.45,dm:18,col:'170,230,255'})});return 1.3}}],
 22:[{n:'Aschefontäne',w:.6,g:function(){for(var i=0;i<3;i++)later(i*.38,function(){Zn({x:P.x,y:P.y,r:14,t:.5,dm:22,ln:1.2,col:'170,160,150'})});return 1.6}}]};
function sigPick(sp,fast){var L=B.mx||SIG[B.ix];if(!L||!B.D||OW)return 0;if((B.wsg||0)>=(L.length<2?1:2)||Math.random()>(B.D.mini?.45:B.p3?.75:B.ix==23?.62:.55)){B.wsg=0;return 0}B.wsg=(B.wsg||0)+1;var c=L.filter(function(s){return s!==B.sg});if(!c.length)c=L;var s=c[Math.floor(Math.random()*c.length)];
 B.sg=s;B.kind=99;B.lk=99;B.n=1;B.st='wind';B.ls=0;B.as=0;B.T0=B.t=s.w*(fast?.7:1)/sp;var ax=P.x-B.x,ay=P.y-B.y,al=Math.hypot(ax,ay)||1;B.dx=ax/al;B.dy=ay/al;B.tx=B.x;B.ty=B.y;SGN={n:s.n,t:1.4};snd(110,.35,'triangle',.06,80);return 1}
var SGH=0;function sHurt(d){if(SGH>=2)return;var h=P.hp;hurt(d);if(P.hp<h)SGH++}
function sigGo(sp){SGH=0;var s=B.sg,r=1;try{r=s.g(B.p2||((RN&&RN.ng)>0)||B.ix==23)}catch(e){}B.st='rec';B.t=r/sp}
function sigUp(dt){if(OW||!B||B.off){if(SGX.length||SGT.length)sigReset();return}if(SGB!==B){SGB=B;sigReset()}if(state=='vic'||state=='lose'){sigReset();return}if(state!='play'||adm||pz)return;
 var i,o;for(i=SGT.length-1;i>=0;i--){SGT[i].t-=dt;if(SGT[i].t<=0){var f=SGT[i].f;SGT.splice(i,1);f();if(state!='play')return}}
 for(i=SGX.length-1;i>=0;i--){o=SGX[i];if(!o)continue;
  if(o.k=='z'){if(o.fol&&o.t>o.t0*.35){o.x+=(P.x-o.x)*Math.min(1,dt*o.fol);o.y+=(P.y-o.y)*Math.min(1,dt*o.fol)}o.t-=dt;
   if(o.t<=0&&!o.done){o.done=1;sigBoom(o);if(o.dm&&zHit(o,P.x,P.y))sHurt(o.dm);if(state!='play')return;if(o.ln)o.lt=o.ln;else{SGX.splice(i,1);continue}}
   if(o.done){o.lt-=dt;o.tk=(o.tk||.3)-dt;if(o.tk<=0){o.tk=.45;if(zHit(o,P.x,P.y)){sHurt(o.dm*.35);if(state!='play')return}}if(o.lt<=0)SGX.splice(i,1)}}
  else if(o.k=='p'){o.l-=dt;o.age=(o.age||0)+dt;var sp=Math.hypot(o.vx,o.vy),a=Math.atan2(o.vy,o.vx);
   if(o.hm){var b=Math.atan2(P.y-o.y,P.x-o.x),df=Math.atan2(Math.sin(b-a),Math.cos(b-a));a+=cl(df,-o.hm*dt,o.hm*dt);o.vx=Math.cos(a)*sp;o.vy=Math.sin(a)*sp}
   if(o.cu&&!(o.back&&o.age>o.back)){a+=o.cu*dt;o.vx=Math.cos(a)*sp;o.vy=Math.sin(a)*sp}
   if(o.back&&o.age>o.back){var ex=B.x-o.x,ey=B.y-o.y,el=Math.hypot(ex,ey)||1;o.vx+=(ex/el*120-o.vx)*Math.min(1,dt*4);o.vy+=(ey/el*120-o.vy)*Math.min(1,dt*4);if(el<10){SGX.splice(i,1);continue}}
   var wo=o.wv?Math.sin(o.age*o.wv)*30*dt:0;o.x+=o.vx*dt-Math.sin(a)*wo;o.y+=o.vy*dt+Math.cos(a)*wo;
   if(o.bo){if(o.x<6||o.x>W-6){o.vx*=-1;o.x=cl(o.x,6,W-6);o.bo--}if(o.y<Y0+2||o.y>H-6){o.vy*=-1;o.y=cl(o.y,Y0+2,H-6);o.bo--}}
   var out=o.x<-12||o.x>W+12||o.y<-4||o.y>H+12;if(o.l<=0||(out&&!o.back)){if(o.spl)o.spl(o);SGX.splice(i,1);continue}
   if(!o.heavy&&P.sw>=0&&P.w.mel&&Math.hypot(o.x-P.x,o.y-P.y)<16){burst(o.x,o.y,5,'rgb('+o.col+')',50);SGX.splice(i,1);continue}
   if(Math.hypot(o.x-P.x,o.y-P.y)<o.r+4){if(!o.pi||!(o.hc>0)){sHurt(o.dm);o.hc=.5}if(state!='play')return;if(!o.pi){if(o.spl)o.spl(o);SGX.splice(i,1);continue}}if(o.hc>0)o.hc-=dt}
  else if(o.k=='b'){o.t-=dt;if(o.t<o.t0-o.wu){o.a+=o.va*dt;var rx=P.x-o.x,ry=P.y-o.y,al2=rx*Math.cos(o.a)+ry*Math.sin(o.a),pp=Math.abs(-rx*Math.sin(o.a)+ry*Math.cos(o.a));if(al2>0&&al2<o.len&&pp<o.w+2){sHurt(o.dm);if(state!='play')return}}if(o.t<=0)SGX.splice(i,1)}
  else if(o.k=='f'){o.t-=dt;var fx=o.x-P.x,fy=o.y-P.y,fl=Math.hypot(fx,fy)||1;if(fl>6){P.x=cl(P.x+fx/fl*o.s*dt,8,W-8);P.y=cl(P.y+fy/fl*o.s*dt,Y0,H-8)}if(o.t<=0)SGX.splice(i,1)}
  else if(o.k=='w'){o.r+=o.vr*dt;var dd=Math.hypot(P.x-o.x,P.y-o.y);if(!o.hit&&Math.abs(dd-o.r)<o.w+3&&P.roll<=0){o.hit=1;sHurt(o.dm);if(state!='play')return}if(o.r>o.max)SGX.splice(i,1)}
  else if(o.k=='m'){o.t-=dt;if(o.t<=0){burst(o.x,o.y,10,'#cfefff',60);SGX.splice(i,1)}}
  else if(o.k=='t'){o.t-=dt;if(o.t<=0&&!o.snap&&Math.hypot(P.x-o.x,P.y-o.y)<12){o.snap=.3;sHurt(o.dm);burst(o.x,o.y,10,'#dddddd',80);snd(500,.15,'square',.06,200);if(state!='play')return}if(o.snap){o.snap-=dt;if(o.snap<=0)SGX.splice(i,1)}else if(o.t<-6)SGX.splice(i,1)}}
 if(SGN){SGN.t-=dt;if(SGN.t<=0)SGN=null}}
function zPath(o){cx.beginPath();if(o.sh=='c')cx.arc(o.x,o.y,o.r,0,6.283);else if(o.sh=='d'){cx.arc(o.x,o.y,o.r,0,6.283);cx.arc(o.x,o.y,o.r0,0,6.283,true)}
 else if(o.sh=='l'){var c=Math.cos(o.a),s=Math.sin(o.a),w=o.w;cx.moveTo(o.x-s*w,o.y+c*w);cx.lineTo(o.x+c*o.len-s*w,o.y+s*o.len+c*w);cx.lineTo(o.x+c*o.len+s*w,o.y+s*o.len-c*w);cx.lineTo(o.x+s*w,o.y-c*w);cx.closePath()}
 else if(o.sh=='cone'){cx.moveTo(o.x,o.y);cx.arc(o.x,o.y,o.r,o.a-o.hw,o.a+o.hw);cx.closePath()}}
function drawSk(o){var x=Math.round(o.x),y=Math.round(o.y),a=Math.atan2(o.vy,o.vx),g=(o.age||0)*12,c='rgb('+o.col+')',i;
 if(o.sk=='cres'){for(i=0;i<9;i++){var q=g+i*.35;R(x+Math.cos(q)*5,y+Math.sin(q)*5,2,2,i<3?'#ffffff':c)}}
 else if(o.sk=='star'){R(x-2,y,5,1,c);R(x,y-2,1,5,c);R(x,y,1,1,'#fff')}
 else if(o.sk=='bat'){var f=Math.floor(g)%2;R(x-1,y-1,3,2,c);R(x-4,y-1-f,3,1,c);R(x+2,y-1-f,3,1,c);R(x,y-1,1,1,'#ff3b2f')}
 else if(o.sk=='bone'){var cs=Math.cos(g),sn=Math.sin(g);for(i=-3;i<=3;i++)R(x+cs*i,y+sn*i,1,1,c);R(x+cs*3-1,y+sn*3-1,2,2,c);R(x-cs*3-1,y-sn*3-1,2,2,c)}
 else if(o.sk=='ice'){var cc=Math.cos(a),ss=Math.sin(a);for(i=-3;i<=3;i++)R(x+cc*i,y+ss*i,i>1?1:2,i>1?1:2,i>1?'#ffffff':c)}
 else if(o.sk=='wisp'){disc(x,y,4,'rgba('+o.col+',.3)');R(x-1,y-1,3,3,c);R(x,y,1,1,'#fff')}
 else if(o.sk=='rock'){disc(x,y,6,'#4a4238');disc(x-1,y-1,4,c);R(x-2,y-3,2,1,'#c8bea8')}
 else if(o.sk=='frag'){R(x-1,y-1,2,2,c)}
 else if(o.sk=='cube'){R(x-4,y-4,9,9,'#1e4a7a');R(x-4,y-4,8,8,c);R(x-4,y-4,8,2,'#ffffff')}
 else if(o.sk=='gas'){disc(x,y,o.r,'rgba('+o.col+',.22)');disc(x+Math.sin(g*.3)*2,y,o.r*.6,'rgba('+o.col+',.3)')}
 else{R(x-1,y-1,3,3,c)}}
function sigDraw(){if(OW||!SGX.length&&!SGN)return;var i,o;cx.save();
 for(i=0;i<SGX.length;i++){o=SGX[i];var c=o.col||'255,120,80';
  if(o.k=='z'){var p=o.done?1:1-o.t/o.t0;zPath(o);if(!o.done){cx.globalAlpha=.12+.28*p;cx.fillStyle='rgb('+c+')';cx.fill();cx.globalAlpha=.5+.5*Math.sin(T*22);cx.strokeStyle='rgb('+c+')';cx.lineWidth=1;cx.stroke()}else{cx.globalAlpha=Math.min(1,o.lt/(o.ln||1))*.5;cx.fillStyle='rgb('+c+')';cx.fill()}cx.globalAlpha=1}
  else if(o.k=='p')drawSk(o);
  else if(o.k=='b'){var act=o.t<o.t0-o.wu,ex=o.x+Math.cos(o.a)*o.len,ey=o.y+Math.sin(o.a)*o.len;cx.strokeStyle=act?'rgba('+c+',.9)':'rgba('+c+','+(.3+.3*Math.sin(T*25))+')';cx.lineWidth=act?o.w*2:1;cx.beginPath();cx.moveTo(o.x,o.y);cx.lineTo(ex,ey);cx.stroke();if(act){cx.strokeStyle='#ffffff';cx.lineWidth=1;cx.stroke()}}
  else if(o.k=='w'){cx.strokeStyle='rgba('+c+','+Math.max(0,1-o.r/o.max).toFixed(2)+')';cx.lineWidth=o.w;cx.beginPath();cx.arc(o.x,o.y,o.r,0,6.283);cx.stroke()}
  else if(o.k=='f'){var inw=o.s>0;for(var k=0;k<22;k++){var ph=((T*(inw?-1.2:1.2)+k*.137)%1+1)%1,qa=k*2.399+T*.8,rr=12+ph*70;var px=o.x+Math.cos(qa)*rr,py=o.y+Math.sin(qa)*rr;R(px,py,2,1,inw?'rgba(255,220,150,'+(.25+.5*ph).toFixed(2)+')':'rgba(255,170,120,'+(.7-.6*ph).toFixed(2)+')')}cx.strokeStyle=inw?'rgba(255,210,140,.35)':'rgba(255,150,90,.35)';cx.lineWidth=1;cx.beginPath();cx.arc(o.x,o.y,10+((T*40)%30)*(inw?-1:1)+(inw?30:0),0,6.283);cx.stroke()}
  else if(o.k=='m'){R(o.x-3,o.y-12,7,14,'#2a5a8a');R(o.x-2,o.y-12,5,13,'#a8e0ff');R(o.x-1,o.y-11,1,10,'#ffffff')}
  else if(o.k=='t'){var arm=o.t<=0;disc(o.x,o.y,6,arm?'#5a1010':'#3a3a3a');for(var k=0;k<8;k++){var q=k/8*6.283+(arm?T*6:0);R(o.x+Math.cos(q)*6,o.y+Math.sin(q)*6,1,1,arm?'#ff5a4a':'#cccccc')}R(o.x-1,o.y-1,2,2,'#dddddd')}}
 if(B&&!B.off&&B.st=='wind'&&B.kind==99&&state=='play'){var pq=1-B.t/B.T0,rc=B.r+6+6*(1-pq);for(var q=0;q<16;q++){var qa=q/16*6.283+T*5;R(B.x+Math.cos(qa)*rc,B.y+Math.sin(qa)*rc,2,2,'rgba(255,'+(B.p2?90:200)+',80,'+(.3+.6*pq).toFixed(2)+')')}}
 cx.restore();
 if(SGN&&B&&!B.off&&state=='play'){cx.font='bold 6px "Pixelify Sans",monospace';cx.textAlign='center';var ty=Math.max(Y0+8,B.y-B.r-14);cx.fillStyle='rgba(0,0,0,.75)';cx.fillText(SGN.n,B.x+1,ty+1);cx.fillStyle=B.p2?'#ff7a5a':'#ffe08a';cx.fillText(SGN.n,B.x,ty);cx.textAlign='left'}}
var _sgDB=drawBul;drawBul=function(){_sgDB();sigDraw()};
var _sgAT=admTick;admTick=function(dt){_sgAT(dt);try{sigUp(dt)}catch(e){sigReset()}};
