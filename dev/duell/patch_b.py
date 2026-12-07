# Patches Teil B: Kampf, Bosse, Welt-Physik, Zeichnen
PB=[
# --- update(): Weltgrenzen, Reisetempo, Kollision, Eingabepuffer
("function update(dt){\n var mx=0,my=0;","function update(dt){\n if(OW){XW=WW;YH=WH;Y0=8}else{XW=W;YH=H;Y0=20}var ox0=P.x,oy0=P.y,mx=0,my=0;"),
("var ps=P.spd*(P.dr>0?.4:1)*(P.gd>0?.45:1)*(P.hv?.5:1);","var ps=P.spd*(P.dr>0?.4:1)*(P.gd>0?.45:1)*(P.hv?.5:1)*(OW&&!AGG?1.4:1);"),
("A.ice&&P.roll<=0?3:40","!OW&&A.ice&&P.roll<=0?3:40"),
("P.x=Math.max(8,Math.min(W-8,P.x+P.vx*dt));P.y=Math.max(20,Math.min(H-8,P.y+P.vy*dt));coll();","P.x=Math.max(8,Math.min(XW-8,P.x+P.vx*dt));P.y=Math.max(Y0,Math.min(YH-8,P.y+P.vy*dt));coll();"),
("if(atk){atk=false;doAtk()}","if(atk){atk=false;P.ab=.3}if(P.ab>0){P.ab-=dt;if(doAtk())P.ab=0}"),
("if(rq.swap){rq.swap=0;P.ci^=1;P.w=P.ws[P.ci];RN.ci=P.ci;hud()}","if(rq.swap){rq.swap=0;P.ci^=1;P.w=P.ws[P.ci];RN.ci=P.ci;hud()}if(OW)fixPos(P,ox0,oy0,3,2);"),
# --- Boss: Haltung, Konterfenster
("var d0=dt;RN.t=(RN.t||0)+dt;B.sc=(B.sc||0)-dt;","var d0=dt;RN.t=(RN.t||0)+dt;B.sc=(B.sc||0)-dt;if(B.rp>0)B.rp-=d0;if(B.pt>0)B.pt-=d0;else if(B.po>0)B.po=Math.max(0,B.po-B.pm*.16*d0);"),
("||B.kind==15||B.kind==19||B.kind==24)&&B.t>B.T0*(DIF?.22:.35)","||B.kind==15||B.kind==19||B.kind==24||B.kind==26||B.kind==27)&&B.t>B.T0*(DIF?.22:.35)"),
("if(B.kind==20&&B.t>B.T0*(DIF?.22:.35)){B.tx=cl(P.x,24,W-24);B.ty=cl(P.y,34,H-24)}",
 "if(B.kind==20&&B.t>B.T0*(DIF?.22:.35)){B.tx=cl(P.x,24,W-24);B.ty=cl(P.y,34,H-24)}\n  if(B.kind==26&&bd>26){var s26=(45+70*(1-B.t/B.T0))*dt;B.x+=B.dx*s26;B.y+=B.dy*s26}"),
("if(B.kind==0){B.x=B.tx;B.y=B.ty;rings.push({x:B.x,y:B.y,l:.35});","if(B.kind==0){B.x=B.tx;B.y=B.ty;rings.push({x:B.x,y:B.y,l:.35});crack(B.x,B.y,6,24,0);"),
("else if(B.kind==6){rings.push({x:B.x,y:B.y,l:.35,big:1});shake=8;","else if(B.kind==6){rings.push({x:B.x,y:B.y,l:.35,big:1});shake=8;crack(B.x,B.y,7,30,1);"),
# neue Angriffe ausführen
("\n   else{B.st='swing';B.t=.25;B.dm=0}}}",
 "\n   else if(B.kind==25){B.st='leap';B.t=.8;B.z=0;B.dm=0;B.tx=cl(P.x,24,W-24);B.ty=cl(P.y,34,H-24);snd(120,.4,'triangle',.06,400)}"
 "\n   else if(B.kind==27){B.st='sdash';B.t=1.05;var a7=Math.atan2(P.y-B.y,P.x-B.x);B.vx=Math.cos(a7);B.vy=Math.sin(a7);snd(200,.6,'sawtooth',.05,600)}"
 "\n   else if(B.kind==28){var nr=p2?10:8,o28=B.ro||0;for(var i=0;i<nr;i++){var q8=o28+i/nr*6.283;for(var j=0;j<6;j++){var mx2=B.x+Math.cos(q8)*(22+j*15),my2=B.y+Math.sin(q8)*(22+j*15);if(mx2<6||mx2>W-6||my2<14||my2>H-6)break;mt.push({x:mx2,y:my2,t:.3+j*.1,t0:.3+j*.1,r:9,ns:1,dm:22,c:p2?'255,90,40':'255,150,60'})}}shake=3;if(--B.n>0){B.ro=o28+3.1416/nr;wind(sp,1)}else{B.st='rec';B.t=1.1/sp}}"
 "\n   else if(B.kind==29){var cs=26,gx0=((P.x%cs)+cs)%cs,gy0=((P.y-14)%cs+cs)%cs+14;for(var gx=gx0;gx<W;gx+=cs)for(var gy=gy0;gy<H;gy+=cs){if(gx<6||gx>W-6||gy<16||gy>H-6)continue;var par=(Math.round((gx-P.x)/cs)+Math.round((gy-P.y)/cs))&1;mt.push(par?{x:gx,y:gy,w:.9,t:.85,t0:.85,r:12,dm:20,c:'200,220,255'}:{x:gx,y:gy,t:1.05,t0:1.05,r:12,dm:20})}snd(300,.6,'sine',.05,90);B.st='rec';B.t=1.3/sp}"
 "\n   else{B.st='swing';B.t=.25;B.dm=0}}}"),
# Ansturm: Nachbilder + Anschlussschlag
("else if(B.st=='dash'){B.x+=B.dx*150*sp*dt;B.y+=B.dy*150*sp*dt;","else if(B.st=='dash'){B.x+=B.dx*150*sp*dt;B.y+=B.dy*150*sp*dt;B.gt=(B.gt||0)-dt;if(B.gt<=0){B.gt=.045;ghB()}"),
("if(B.x<16||B.x>W-16||B.y<28||B.y>H-16){shake=5;B.t=0}\n  if(B.t<=0){if(--B.n>0)wind(sp,1);else{B.st='rec';B.t=.7/sp}}}",
 "if(B.x<16||B.x>W-16||B.y<28||B.y>H-16){shake=5;B.t=0}\n  if(B.t<=0){if(--B.n>0)wind(sp,1);else if(!B.D.kite&&B.D.wl&&Math.hypot(P.x-B.x,P.y-B.y)<46&&Math.random()<.45){B.kind=B.lk=3;B.n=1;wind(sp,1)}else{B.st='rec';B.t=.7/sp}}}"),
# Hieb- und Wirbel-Bögen
("else if(B.st=='swing'){\n  if(!B.dm&&B.t<.12){","else if(B.st=='swing'){\n  if(!B.as){B.as=1;sl.push({x:B.x,y:B.y,a:Math.atan2(B.dy,B.dx),w:1.25,r0:B.r*.45,r1:44+B.r-14,c:B.p2?'#ff7a3a':(B.D.b2||'#fff'),l:.3,l0:.3,d:(B.sd=-(B.sd||1))})}\n  if(!B.dm&&B.t<.12){"),
("else if(B.st=='spin'){if(!B.dm&&B.t<.25){B.dm=1;shake=4;","else if(B.st=='spin'){if(!B.dm&&B.t<.25){B.dm=1;shake=4;sl.push({x:B.x,y:B.y,a:0,w:3.14,r0:20,r1:52,c:B.p2?'#ff7a3a':(B.D.b2||'#fff'),l:.3,l0:.3,d:1});"),
# neue Zustände: Sprung und Wirbelansturm
(" else if(B.t<=0){if(Math.random()<.18+.16*DIF+(B.p2?.12:0)){pickAtk(sp,1)}",
 " else if(B.st=='leap'){var lpp=1-B.t/.8;if(lpp<.62){B.tx+=(cl(P.x,24,W-24)-B.tx)*Math.min(1,dt*3.5);B.ty+=(cl(P.y,34,H-24)-B.ty)*Math.min(1,dt*3.5)}B.x+=(B.tx-B.x)*Math.min(1,dt*6);B.y+=(B.ty-B.y)*Math.min(1,dt*6);B.z=lpp<.88?Math.sin(lpp/.88*Math.PI)*50:0;"
 "if(lpp>=.88&&!B.dm){B.dm=1;B.x=B.tx;B.y=B.ty;shake=10;rings.push({x:B.x,y:B.y,l:.35,big:1});crack(B.x,B.y,8,34,1);burst(B.x,B.y,30,'#c8b090',110);snd(50,.5,'sawtooth',.1,25);wv.push({x:B.x,y:B.y,r:8,v:85,m:110,dm:24,c:B.p2?'255,90,40':'255,220,150'});if(Math.hypot(P.x-B.x,P.y-B.y)<B.r+12)hurt(32)}"
 "if(B.t<=0){B.st='rec';B.t=.9/sp;B.z=0}}\n"
 " else if(B.st=='sdash'){var ta=Math.atan2(P.y-B.y,P.x-B.x),ca=Math.atan2(B.vy,B.vx),df=Math.atan2(Math.sin(ta-ca),Math.cos(ta-ca));ca+=cl(df,-2.2*dt,2.2*dt);B.vx=Math.cos(ca);B.vy=Math.sin(ca);B.dx=B.vx;B.dy=B.vy;B.x+=B.vx*118*sp*dt;B.y+=B.vy*118*sp*dt;"
 "if(B.x<18||B.x>W-18){B.vx=-B.vx;B.x=cl(B.x,18,W-18);shake=3}if(B.y<30||B.y>H-18){B.vy=-B.vy;B.y=cl(B.y,30,H-18);shake=3}if(Math.hypot(P.x-B.x,P.y-B.y)<B.r+3)hurt(20);B.gt=(B.gt||0)-dt;if(B.gt<=0){B.gt=.05;ghB()}if(B.t<=0){B.st='rec';B.t=1/sp}}\n"
 " else if(B.t<=0){if(Math.random()<.18+.16*DIF+(B.p2?.12:0)){pickAtk(sp,1)}"),
# Einschläge mit Lichtsäule
("if(mm.t<=0){rings.push({x:mm.x,y:mm.y,l:.35});shake=5;","if(mm.t<=0){rings.push({x:mm.x,y:mm.y,l:.35});pl.push({x:mm.x,y:mm.y,w:(mm.r||22)*.75,h:30,c:mm.c||'255,190,90',l:.3,l0:.3});shake=5;"),
# Grenzen für Geschosse
("if(o.l<=0||o.x<4||o.x>W-4||o.y<12||o.y>H-4){pb.splice(u,1);continue}","if(o.l<=0||o.x<4||o.x>XW-4||o.y<(OW?4:12)||o.y>YH-4||(OW&&sol(o.x,o.y))){pb.splice(u,1);continue}"),
("if(b.x<4||b.x>W-4||b.y<12||b.y>H-4||blk(b.x,b.y)||","if(b.x<4||b.x>XW-4||b.y<(OW?4:12)||b.y>YH-4||blk(b.x,b.y)||"),
(" if(A.storm){ST-=dt;"," if(!OW&&A.storm){ST-=dt;"),
("snd(80,.4,'sawtooth',.05,40)}}\n}\n\nfunction drawBoss(bb){","snd(80,.4,'sawtooth',.05,40)}}\n if(OW&&state=='play')worldUp(dt);\n}\n\nfunction drawBoss(bb){"),
("function roomUp(dt){RM.al=EN.length;","function roomUp(dt){if(OW)return;RM.al=EN.length;"),
("function blk(x,y){for(var i=0;i<OBS.length;i++)","function blk(x,y){if(OW)return sol(x,y);for(var i=0;i<OBS.length;i++)"),
# --- Gegner in der Welt
("ux=dx/d,uy=dy/d,ai=T0.ai;\n e.fl-=dt;e.wk+=dt*6;","ux=dx/d,uy=dy/d,ai=T0.ai,ox1=e.x,oy1=e.y;if(OW&&!wE(e,d,dt))continue;\n e.fl-=dt;e.wk+=dt*6;if(e.rp>0)e.rp-=dt;"),
("for(var j=0;j<EN.length;j++){if(j==i)continue;var o=EN[j],","for(var j=0;j<EN.length;j++){if(j==i||(OW&&Math.abs(EN[j].x-e.x)+Math.abs(EN[j].y-e.y)>30))continue;var o=EN[j],"),
(" e.x=cl(e.x,8,W-8);e.y=cl(e.y,18,H-8);pushE(e)}}"," if(OW){e.x=cl(e.x,8,XW-8);e.y=cl(e.y,8,YH-8);if(ai!='s')fixPos(e,ox1,oy1,3,1)}else{e.x=cl(e.x,8,W-8);e.y=cl(e.y,18,H-8);pushE(e)}}}"),
# --- Angriffsauswahl nach Abstand
("var D=B.D,p2=B.p2,mv=p2?D.m2:D.mv,k;do{k=mv[Math.floor(Math.random()*mv.length)]}while(k==B.lk&&mv.length>1);",
 "var D=B.D,p2=B.p2,mv=p2?D.m2:D.mv,k,tr=0,bd=Math.hypot(P.x-B.x,P.y-B.y),pf=D.kite?0:bd<46?1:bd>86?2:0;do{k=mv[Math.floor(Math.random()*mv.length)];tr++}while(tr<14&&((k==B.lk&&mv.length>1)||(pf&&tr<8&&(pf==1)!=!!MEL[k])));"),
("p2?2:1,1,1,p2?2:1,1,1,1,1,2,1,1,1,6,5][k];wind(sp,fast)}","p2?2:1,1,1,p2?2:1,1,1,1,1,2,1,1,1,6,5,1,p2?4:3,1,p2?2:1,1][k];if(k==28)B.ro=Math.random()*.8;wind(sp,fast)}"),
("function wind(sp,fast){B.st='wind';B.ls=0;","function wind(sp,fast){B.st='wind';B.ls=0;B.as=0;"),
(".5,.5,.5,.6,.6,.3,.6,.5,.5,.35,.28]:[",".5,.5,.5,.6,.6,.3,.6,.5,.5,.35,.28,.6,.3,.5,.5,.6]:["),
("1.1,1,.6,1.2,.8,.9,.6,.5])[B.kind]/sp;","1.1,1,.6,1.2,.8,.9,.6,.5,1.05,.55,.85,.95,1.05])[B.kind]/sp;"),
("[0,2,3,7,8,15].indexOf(B.kind)>=0){B.T0+=.28;B.t+=.28}","[0,2,3,7,8,15,25,26].indexOf(B.kind)>=0){B.T0+=.28;B.t+=.28}if(B.kind==26&&B.n==1&&fast&&B.lk==26){B.T0+=.3;B.t+=.3}"),
# --- Treffer: Konter, Haltung, kritische Zahlen
("function hitW(w,m){if(B.off)return;var d=wdm(w,m),cr=(ml(w.id)>=6&&Math.random()<.15)||(C.k=='s'&&Math.random()<.1);if(cr){d*=2;burst(B.x,B.y,8,'#ffd24a',90)}hitBoss(d);if(state!='play')return;hs=.045;",
 "function hitW(w,m){if(B.off)return;var d=wdm(w,m),cr=(ml(w.id)>=6&&Math.random()<.15)||(C.k=='s'&&Math.random()<.1),rip=B.rp>0&&B.st!='trans';if(cr){d*=2;burst(B.x,B.y,8,'#ffd24a',90);CRT=1}if(rip){d*=2.5;B.rp=0;CRT=2;critFX(B.x,B.y)}hitBoss(d);CRT=0;if(state!='play')return;"
 "if(!rip&&B.pm&&B.st!='trans'){B.po+=d*((m>=2||PHV)?1.2:.5)*({hm:1,gs:1,ax:1}[w.t]?1.3:1)*(PHV>1.9?1.4:1);B.pt=2;if(B.po>=B.pm)postureBreak()}hs=Math.max(hs,.045);"),
("dn.push({x:B.x+(Math.random()-.5)*10,y:B.y-B.r-6,v:Math.round(d*10),l:.8,c:'#fff'})","dn.push({x:B.x+(Math.random()-.5)*10,y:B.y-B.r-6,v:Math.round(d*10),l:CRT>1?1.2:.8,c:CRT?'#ffd24a':'#fff',s:CRT>1?2:1})"),
("if(cr){d*=2;burst(e.x,e.y,8,'#ffd24a',90)}hitE(e,d);mast(w);hs=.03;","if(cr){d*=2;burst(e.x,e.y,8,'#ffd24a',90);CRT=1}if(e.rp>0){d*=2.5;e.rp=0;CRT=2;critFX(e.x,e.y)}hitE(e,d);CRT=0;mast(w);hs=Math.max(hs,.03);"),
("dn.push({x:e.x+(Math.random()-.5)*8,y:e.y-e.r-4,v:Math.round(d*10),l:.7,c:'#fff'})","dn.push({x:e.x+(Math.random()-.5)*8,y:e.y-e.r-4,v:Math.round(d*10),l:CRT>1?1.1:.7,c:CRT?'#ffd24a':'#fff',s:CRT>1?2:1})"),
("EN.forEach(function(e){e.stun=1.2});B.stun=1.3;B.sc=0;","EN.forEach(function(e){if(Math.hypot(e.x-P.x,e.y-P.y)<64){e.stun=1.2;e.rp=1.4}});B.stun=1.3;B.sc=0;B.rp=1.5;"),
("*[1.15,1.4,1.8][DIF]*(1+.25*(RN.ng||0));","*[1.15,1.4,1.8][DIF]*(1+.25*(RN.ng||0))*(MODE=='world'&&!OW&&RN.ow&&RN.ow.f?TDM[RN.ow.f.tier]:1);"),
# --- Spieler: Hiebbögen
("P.sw=0;P.hit=!w.mel;P.sid=(P.sid||0)+1;P.me=w.mel;",
 "P.sw=0;P.hit=!w.mel;P.sid=(P.sid||0)+1;P.me=w.mel;if(w.mel){var fa0=Math.atan2(P.fy,P.fx),cc0=w.el?EC[w.el]:w.col,bg0=st==2||ra;if(w.t=='sp'||w.t=='dg')sl.push({k:'t',x:P.x,y:P.y-2,a:fa0,r:w.rng+sp.r+(bg0?6:0),c:cc0,l:.16,l0:.16});else sl.push({x:P.x,y:P.y-2,a:fa0,w:Math.min(w.arc*sp.a,2.2),r0:Math.max(5,w.rng*.3),r1:w.rng*.72+sp.r*.5+(bg0?5:0),c:cc0,l:bg0?.26:.2,l0:bg0?.26:.2,d:sp.d})}"),
("else shoot(w,f,sp.m,v,(st==2||ra)?{pi:1}:null)}}","else shoot(w,f,sp.m,v,(st==2||ra)?{pi:1}:null)}return true}"),
(" if(sp.lg){P.x=cl(P.x+P.fx*16,8,W-8);P.y=cl(P.y+P.fy*16,20,H-8);"," if(sp.lg){P.x=cl(P.x+P.fx*16,8,XW-8);P.y=cl(P.y+P.fy*16,Y0,YH-8);"),
# schwere Angriffe
(" if(t=='sw'){P.x=cl(P.x+Math.cos(f)*22,8,W-8);P.y=cl(P.y+Math.sin(f)*22,20,H-8);",
 " PHV=1+ch;var cc=w.el?EC[w.el]:w.col;if(ch>.95){rings.push({x:P.x,y:P.y,l:.35,big:1});crack(P.x,P.y,6,22,1);shake=Math.max(shake,6)}\n if(t=='sw'){P.x=cl(P.x+Math.cos(f)*22,8,XW-8);P.y=cl(P.y+Math.sin(f)*22,Y0,YH-8);sl.push({x:P.x,y:P.y-2,a:f,w:1.7,r0:6,r1:w.rng*.8+8,c:cc,l:.3,l0:.3,d:1});"),
(" else if(t=='gs'||t=='ax'){rings.push({x:P.x,y:P.y,l:.3});shake=5;"," else if(t=='gs'||t=='ax'){rings.push({x:P.x,y:P.y,l:.3});shake=5;sl.push({x:P.x,y:P.y-2,a:f,w:3.1,r0:12,r1:(t=='gs'?48:42),c:cc,l:.34,l0:.34,d:1});"),
(" else if(t=='hm'){shake=7;"," else if(t=='hm'){shake=7;crack(P.x+Math.cos(f)*20,P.y+Math.sin(f)*20,6,20,0);"),
(" else if(t=='dg'){burst(P.x,P.y,12,w.col,80);"," else if(t=='dg'){burst(P.x,P.y,12,w.col,80);for(k=0;k<3;k++)sl.push({k:'t',x:P.x,y:P.y-2,a:f+(k-1)*.35,r:34,c:cc,l:.16+k*.05,l0:.26});"),
(" else shoot(w,f,3*M,70,{l:1.6,big:1})}"," else shoot(w,f,3*M,70,{l:1.6,big:1});PHV=0}"),
# Waffenkünste
(" if(t=='sw')shoot(w,f,1.6,110,{pi:1,l:.9});"," var cc=w.el?EC[w.el]:w.col;\n if(t=='sw')shoot(w,f,1.6,110,{pi:1,l:.9,wv:1});"),
(" else if(t=='sc')shoot(w,f,2,100,{pi:1,l:1});"," else if(t=='sc')shoot(w,f,2,100,{pi:1,l:1,sk:1});"),
(" else if(t=='st'){for(k=0;k<10;k++)shoot(w,k/10*6.283,.7,100)}"," else if(t=='st'){for(k=0;k<10;k++)shoot(w,k/10*6.283,.7,100);rings.push({x:P.x,y:P.y,l:.3,big:1})}"),
(" else if(t=='gs'){rings.push({x:P.x,y:P.y,l:.3});"," else if(t=='gs'){rings.push({x:P.x,y:P.y,l:.3});sl.push({x:P.x,y:P.y-2,a:f,w:3.1,r0:14,r1:46,c:cc,l:.34,l0:.34,d:1});sl.push({x:P.x,y:P.y-2,a:f+3.1,w:3.1,r0:20,r1:40,c:'#fff',l:.24,l0:.24,d:-1});"),
(" else if(t=='hm'){rings.push({x:P.x,y:P.y,l:.3,big:1});shake=5;"," else if(t=='hm'){rings.push({x:P.x,y:P.y,l:.3,big:1});shake=5;crack(P.x,P.y,8,30,1);"),
(" else if(t=='sp'){P.x=cl(P.x+Math.cos(f)*44,8,W-8);P.y=cl(P.y+Math.sin(f)*44,20,H-8);",
 " else if(t=='sp'){for(k=0;k<5;k++)gh.push({k:'p',x:P.x+Math.cos(f)*k*9,y:P.y+Math.sin(f)*k*9,c:cc,l:.18+k*.04,l0:.4});P.x=cl(P.x+Math.cos(f)*44,8,XW-8);P.y=cl(P.y+Math.sin(f)*44,Y0,YH-8);sl.push({k:'t',x:P.x-Math.cos(f)*30,y:P.y-Math.sin(f)*30-2,a:f,r:40,c:cc,l:.2,l0:.2});"),
(" else if(t=='dg'){if(bd<90){P.x=cl(T0.x-Math.cos(f)*(T0.r+4),8,W-8);P.y=cl(T0.y-Math.sin(f)*(T0.r+4),20,H-8);",
 " else if(t=='dg'){if(bd<90){gh.push({k:'p',x:P.x,y:P.y,c:'#6a4aaa',l:.4,l0:.4});P.x=cl(T0.x-Math.cos(f)*(T0.r+4),8,XW-8);P.y=cl(T0.y-Math.sin(f)*(T0.r+4),Y0,YH-8);for(k=0;k<4;k++)sl.push({x:T0.x,y:T0.y,a:k*1.6+f,w:.9,r0:4,r1:T0.r+10,c:cc,l:.16+k*.06,l0:.4,d:k%2?1:-1});"),
(" else if(t=='ax'){P.bf=6;rings.push({x:P.x,y:P.y,l:.3})}}"," else if(t=='ax'){P.bf=6;rings.push({x:P.x,y:P.y,l:.3});rings.push({x:P.x,y:P.y,l:.2,big:1});burst(P.x,P.y,20,'#ff3b2f',90)}}"),
# --- Boss zeichnen
("if(tel&&b.kind==0)z=12*Math.sin(Math.min(1,pr)*Math.PI);","if(tel&&b.kind==0)z=12*Math.sin(Math.min(1,pr)*Math.PI);if(b.st=='leap')z=b.z||0;"),
("if(b.st=='swing')sa=fa-1.5+3*(1-b.t/.25);else if(b.st=='spin')sa=T*25;else if(b.st=='beam')sa=fa;",
 "if(b.st=='swing')sa=fa-1.5+3*(1-b.t/.25);else if(b.st=='spin'||b.st=='sdash')sa=T*25;else if(b.st=='beam')sa=fa;else if(b.st=='leap')sa=-1.57;"),
("else if(tel&&b.kind==3)sa=fa-1.7;","else if(tel&&(b.kind==3||b.kind==26))sa=fa-1.7;"),
("||b.kind==9||b.kind==10||b.kind==12))sa=-1.57;","||b.kind==9||b.kind==10||b.kind==12||b.kind==25||b.kind==28||b.kind==29))sa=-1.57;"),
("else if(b.st=='dash'||(tel&&b.kind==2))sa=fa;","else if(b.st=='dash'||(tel&&(b.kind==2||b.kind==27)))sa=fa;"),
("R(qx2-3,qy2-3,6,6,Math.floor(T*10)%2?'#9fd8ff':'#e8f6ff')}}",
 "R(qx2-3,qy2-3,6,6,Math.floor(T*10)%2?'#9fd8ff':'#e8f6ff')}if(tel&&b.t<.17&&b.t>.02&&(b.kind==3||b.kind==26||b.kind==7||b.kind==2)){var tx2=hx+Math.cos(sa)*D.wl,ty2=hy+Math.sin(sa)*D.wl,gs=2+Math.round((.17-b.t)*20);R(tx2-gs,ty2,gs*2+1,1,'#fff');R(tx2,ty2-gs,1,gs*2+1,'#fff');R(tx2-1,ty2-1,3,3,'#fff')}}"),
(" bodyDraw(b,D,sc,mw,mh2,ox,oy,pal,fl,tel,p2);"," bodyDraw(b,D,sc,mw,mh2,ox,oy,pal,fl,tel,p2);if(b.st=='sdash'){for(var k9=0;k9<2;k9++)arcD(b.x,b.y,T*20+k9*3.14,1,b.r*.5,b.r+9,p2?'#ff7a3a':(D.b2||'#fff'),.55,1,1)}"),
("else if(b.st=='swing'||b.st=='dash'||b.st=='spin'||b.st=='breath')pose=2.4;","else if(b.st=='swing'||b.st=='dash'||b.st=='spin'||b.st=='breath'||b.st=='sdash'||b.st=='leap')pose=2.4;"),
("(B.st=='wind'&&(B.kind==7||B.kind==20))}","(B.st=='wind'&&(B.kind==7||B.kind==20))||(B.st=='leap'&&(B.z||0)>10)}"),
# --- draw(): Welt, Effekte, Telegrafie
("function draw(){if(state=='cut'){drawCut();cutPortrait();return}",
 "function draw(){var mvv=OW&&state=='play';if(mp._v!==mvv){mp._v=mvv;mp.style.display=mvv?'block':'none'}if(state!='play'&&act._t)setAct(null);if(state=='cut'){drawCut();cutPortrait();return}"),
("drawCut();CUT=c0;return}","drawCut();CUT=c0;return}\n if(OW&&TM){drawWorld();return}"),
("  if(B.kind==3){for(var a=fa-1.2;","  if(B.kind==3||B.kind==26){for(var a=fa-1.2;"),
(" for(var li=0;li<ln.length;li++){",
 " if(B.st=='leap'){var lpp=1-B.t/.8,rl=B.r+12;for(var yy=-rl;yy<rl;yy+=2){var hw=Math.sqrt(rl*rl-yy*yy);R(B.tx-hw,B.ty+yy,hw*2,2,'rgba(255,60,40,'+(.08+.3*lpp)+')')}}\n"
 " if(B.st=='wind'&&B.kind==27){for(var q=0;q<18;q++){var qa=q/18*6.283+T*6;R(B.x+Math.cos(qa)*(B.r+7),B.y+Math.sin(qa)*(B.r+7),2,2,'rgba(255,60,40,'+(.3+.5*(1-B.t/B.T0))+')')}}\n"
 " if(B.st=='wind'&&B.kind==28){var nr=B.p2?10:8,pq=1-B.t/B.T0;for(var q=0;q<nr;q++){var qa=(B.ro||0)+q/nr*6.283;for(var d=22;d<110;d+=5)R(B.x+Math.cos(qa)*d-1,B.y+Math.sin(qa)*d-1,2,2,'rgba(255,70,40,'+(.25+.55*pq)+')')}}\n"
 " if(B.st=='wind'&&B.kind==25){var pq2=1-B.t/B.T0;for(var q=0;q<20;q++){var qa=q/20*6.283;R(B.x+Math.cos(qa)*(B.r+4+pq2*6),B.y+B.r*.5+Math.sin(qa)*(B.r*.3+3),2,1,'rgba(220,200,160,'+(.3+.4*pq2)+')')}}\n"
 " for(var li=0;li<ln.length;li++){"),
(" for(var r=0;r<rings.length;r++){var g=rings[r]"," fxUnder();\n for(var r=0;r<rings.length;r++){var g=rings[r]"),
("if(!B.off)R(64+(W-69)/2,3,1,4,'#000');","if(!B.off)R(64+(W-69)/2,3,1,4,'#000');if(!B.off&&B.pm)R(64,7,Math.round((W-69)*Math.min(1,(B.po||0)/B.pm)),1,B.rp>0?'#fff':'#ffd24a');"),
("var mm=mt[q2];mm.t-=dt;","var mm=mt[q2];if(mm.w>0){mm.w-=dt;continue}mm.t-=dt;"),
("var m=mt[i2],pg=1-m.t/m.t0,rr2=m.r||22;","var m=mt[i2];if(m.w>0)continue;var pg=1-m.t/m.t0,rr2=m.r||22;"),
]
