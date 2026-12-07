/* ---------- Zwischensequenzen: Intro und Ende ---------- */
function scLand(t){skyG('#05041a','#1a1236','#3a1a34','#0c0810');stars(80,.6);var pan=t*3,kx=W*.7-pan;disc(W*.2,H*.17,6*CZ,'#e8e0c8');disc(W*.2-2*CZ,H*.17-CZ,2*CZ,'rgba(160,150,140,.5)');
 ridge(H*.58,H*.15,'#1a1430',1,pan*.4);castle(kx,Math.round(H*.6),H/230*(LAND?1.1:.9),0);ridge(H*.7,H*.1,'#100c1c',2,pan);for(var i=0;i<4;i++){cx.fillStyle='rgba(130,100,150,.06)';cx.fillRect(0,Math.round(H*(.62+i*.04)),W,2)}
 ridge(H*.86,H*.06,'#07050b',3,pan*2);embers(kx,H*.6,30,12)}
function scGrave(t){skyG('#06051a','#16102a','#22142a','#0a0710');stars(50,.45);var g=Math.round(H*.72),i,rise=Math.min(1,Math.max(0,(t-.8)/2));ridge(H*.62,H*.08,'#120e1c',2,5);R(0,g,W,H,'#0c0a10');
 for(i=0;i<7;i++){var z=CZ,gx=Math.round(W*(.08+i*.14)),gh=(10+(i*7)%6)*z;R(gx-3*z,g-gh,7*z,gh,'#2a2834');R(gx-3*z,g-gh,7*z,z,'#4a4858');R(gx-z,g-gh+2*z,3*z,z,'#16141c');R(gx,g-gh+z,z,4*z,'#16141c');R(gx+2*z,g-gh+z,z,gh-z,'rgba(0,0,0,.25)')}
 var hx=W/2,gl=Math.min(1,t/1.2);disc(hx,g,26*gl*CZ,'rgba(255,170,80,'+(.14*gl).toFixed(2)+')');disc(hx,g,12*gl*CZ,'rgba(255,210,140,'+(.18*gl).toFixed(2)+')');R(hx-12*CZ,g-CZ,24*CZ,2*CZ,'#3a2a1a');
 cx.save();cx.beginPath();cx.rect(0,0,W,g+1);cx.clip();heroAt('f',0,hx,g-(5-(1-rise)*30)*CZ,LAND?1.5:2,t<2.8&&Math.floor(T*12)%2==0&&rise>0&&rise<1);cx.restore();
 for(i=0;i<16;i++){var px=hx+(hsh(i,8,2)-.5)*40*CZ,py=g-((t*22+i*9)%46)*CZ;R(px,py,1,2,'rgba(255,200,120,'+(.7*gl).toFixed(2)+')')}embers(hx,g,0,0)}
function scMara(t){skyG('#06051a','#1a1230','#2a1a2a','#0c0810');stars(40,.4);var g=Math.round(H*.74),wk=Math.min(1,t/1.6),z=LAND?1.5:2;ridge(H*.64,H*.07,'#120e1c',2,9);R(0,g,W,H,'#0e0b12');
 for(var i=0;i<W;i+=6)R(i,g,3,1,'#1a1620');heroAt('s',0,W*.36,g-5*CZ,z);var mx=W*.66+(1-wk)*W*.3;var mz=LAND?3:4;maraAt(mx,g-4*mz*CZ,mz);disc(mx+6*z*CZ,g-10*CZ,30*CZ,'rgba(255,170,80,.08)')}
function scNine(t){skyG('#0a0614','#160c20','#1e0e1a','#08040a');var cxx=W/2,cyy=H*.47,rr=Math.min(W*.38,H*.3),ids=[0,1,2,12,10,15,11,14,13],i;disc(cxx,cyy,rr+8,'rgba(255,140,60,.05)');
 for(i=0;i<40;i++){var q=i/40*6.283;R(cxx+Math.cos(q)*rr,cyy+Math.sin(q)*rr,1,1,'rgba(212,167,58,.5)')}castle(cxx,Math.round(cyy+16*CZ),.45*CZ,0);
 for(i=0;i<9;i++){var a=-1.5708+i/9*6.283,bx=cxx+Math.cos(a)*rr,by=cyy+Math.sin(a)*rr,D=BS[ids[i]],on=t>.5+i*.32,o=bossImg(D,0),z=Math.min(1,18/o.w);disc(bx,by,(on?11:8)*CZ,on?ra(D.ec,.25):'rgba(0,0,0,.3)');
  if(on)bossAt(D,0,bx,by+o.h*z*CZ/2,z);else{var zc=z*CZ;cx.globalAlpha=.4;cx.drawImage(bossSil(o,'#000'),bx-o.w*zc/2,by-o.h*zc/2,o.w*zc,o.h*zc);cx.globalAlpha=1}}}
function scSeal(t){skyG('#06041a','#160c26','#2a1230','#0a060e');stars(40,.4);var b=Math.round(H*.66),kx=W/2;ridge(H*.6,H*.08,'#140e22',2,3);castle(kx,b,H/230*1.4,0);R(0,b,W,H,'#0c0a12');
 var p=.3+.15*Math.sin(T*3);R(kx-22*CZ,b-26*CZ,44*CZ,26*CZ,'rgba(150,90,220,'+p.toFixed(2)+')');for(var i=0;i<9;i++){var on=i<Math.floor(t*2.2),sx=kx+(-20+i*5)*CZ;R(sx,b+6*CZ,3*CZ,4*CZ,on?'#ff7a1f':'#2a1a24');if(on)R(sx+CZ,b+4*CZ,CZ,2*CZ,'#ffd24a')}
 for(i=0;i<12;i++)R(kx+(-20+((T*20+i*9)%40))*CZ,b+(-24+((i*13)%22))*CZ,CZ,CZ,'#ffd24a')}
function scFog(t){arenaBg(t,.5);var fx=W/2,fy=H*.6;for(var k=0;k<30;k++)R(fx+(-30+k*2)*CZ,fy+(-34+((T*14+k*5)%3))*CZ,CZ,40*CZ,'rgba(255,240,210,'+(.12+.1*Math.sin(T*3+k)).toFixed(2)+')');R(fx-30*CZ,fy-34*CZ,60*CZ,40*CZ,'rgba(255,230,190,.1)');
 cx.globalAlpha=.55;bossAt(BS[4],0,fx,fy-14*CZ,LAND?1.2:1.5,0,'#000');cx.globalAlpha=1;heroAt('b',0,fx,H*.86,LAND?1:2)}
function scShrine(t){skyG('#06051a','#14102a','#1c1424','#0a0710');stars(30,.4);var g=Math.round(H*.72),sx=W*.55;R(0,g,W,H,'#0e0c10');var z=CZ;disc(sx,g-10*z,40*z,'rgba(255,200,90,.1)');disc(sx,g-10*z,18*z,'rgba(255,220,130,.14)');R(sx-8*z,g-3*z,17*z,4*z,'#3a3a44');R(sx-6*z,g-4*z,13*z,z,'#6a6a76');
 var f=Math.floor(T*10)%3;R(sx-2*z,g-(16+f)*z,5*z,(13+f)*z,'#ffb347');R(sx-z,g-(20+f)*z,3*z,6*z,'#fff0b0');R(sx,g-48*z,z,30*z,'rgba(255,225,150,.25)');heroAt('s',0,W*.3,g-4*z,LAND?1.5:2);for(var i=0;i<10;i++)R(sx+(hsh(i,3,5)-.5)*14*z,g-(8+((T*16+i*7)%34))*z,1,1,'#ffd24a')}
function scTitle(t){skyG('#050308','#0c0610','#140810','#050305');embers(W/2,H*.75,40,16)}
function scDissolve(t){arenaBg(t,.7);var D=BS[3],p=Math.min(1,t/2.4);cx.globalAlpha=1-p;bossAt(D,1,W/2,H*.5,LAND?1.4:1.7,t<.4&&Math.floor(T*14)%2==0);cx.globalAlpha=1;
 for(var i=0;i<60;i++){var a=hsh(i,2,8)*6.283,r=p*60*CZ*hsh(i,3,8),y0=H*.42-p*40*CZ*hsh(i,4,8);R(W/2+Math.cos(a)*r,y0+Math.sin(a)*r*.5,1,1+(i%2),i%3?'#ffd24a':'#fff0c0')}if(t>2)R(0,0,W,H,'rgba(255,240,210,'+Math.min(.6,(t-2)*.8).toFixed(2)+')')}
function scRekindle(t){var d=Math.min(1,t/4);skyG(mixH('#05041a','#2a3a6a',d),mixH('#1a1236','#e0806a',d),mixH('#3a1a34','#ffcf8a',d),'#0c0810');if(d<.6)stars(60,.5);var kx=W/2,b=Math.round(H*.66);ridge(H*.6,H*.12,mixH('#1a1430','#5a3a50',d),1,0);castle(kx,b,H/230*1.3,t>2.2);ridge(H*.72,H*.08,mixH('#100c1c','#3a2434',d),2,0);
 var ids=[0,1,2,12,10,15,11,14,13];for(var i=0;i<9;i++){var q=i/9*6.283+t*2,r=Math.max(0,60*CZ*(1-t/2.2)),fy=b-H/230*1.3*98,ex=kx+Math.cos(q)*r,ey=fy+Math.sin(q)*r*.6;if(r>0){disc(ex,ey,4*CZ,ra(BS[ids[i]].ec,.35));R(ex-CZ,ey-CZ,3*CZ,3*CZ,BS[ids[i]].ec)}}
 if(t>2.2){var g=Math.min(1,(t-2.2)/1);var gr=cx.createRadialGradient(kx,b-H*.4,0,kx,b-H*.4,H*.7*g);gr.addColorStop(0,'rgba(255,200,110,.45)');gr.addColorStop(1,'rgba(255,200,110,0)');cx.fillStyle=gr;cx.fillRect(0,0,W,H)}embers(kx,b,30,18)}
function scDawn(t){skyG('#3a5a8a','#e8a07a','#ffd9a0','#2a1a14');var sy=H*.6-Math.min(1,t/5)*H*.08;disc(W*.25,sy,16*CZ,'rgba(255,230,160,.25)');disc(W*.25,sy,9*CZ,'#fff0c0');ridge(H*.6,H*.12,'#6a4a5a',1,t*2);castle(W*.72,Math.round(H*.62),H/230,1);ridge(H*.72,H*.08,'#4a2e3a',2,t*4);
 ridge(H*.86,H*.05,'#1e1218',3,0);heroAt('b',(Math.floor(T*1.5)%2)*2,W*.3,H*.84,LAND?1.5:2);for(var i=0;i<6;i++)R((T*20+i*47)%(W+20)-10,H*.3+i*7,4,1,'rgba(255,255,255,.25)')}
function scCamp(t){skyG('#2a3a6a','#c88a7a','#f0b88a','#1a1014');ridge(H*.62,H*.1,'#5a3a4a',1,3);var g=Math.round(H*.76),cx2=W/2;R(0,g,W,H,'#2a1c18');for(var i=0;i<W;i+=5)R(i,g,2,1,'#3a2a20');fireAt(cx2,g-2*CZ);disc(cx2,g-4*CZ,30*CZ,'rgba(255,170,80,.1)');
 heroAt('s',0,cx2-22*CZ,g-5*CZ,LAND?1.5:2);var z=LAND?3:4,mx2=cx2+24*CZ;cx.save();cx.translate(mx2,0);cx.scale(-1,1);cx.translate(-mx2,0);maraAt(mx2,g-4*z*CZ,z);cx.restore()}
function scCredits(t){skyG('#050308','#0c0814','#120a14','#050305');embers(W/2,H*.9,50,12)}
function mixH(a,b,t){var x=hex3(a),y=hex3(b);return 'rgb('+Math.round(x[0]+(y[0]-x[0])*t)+','+Math.round(x[1]+(y[1]-x[1])*t)+','+Math.round(x[2]+(y[2]-x[2])*t)+')'}
function cutStory(k){var L=[];
 if(k=='wintro'||k=='intro'){var W9=k=='wintro';
  L.push({d:4,txt:'Das Reich ist erloschen. Asche bedeckt das Land.',f:scLand});
  L.push({d:4.2,txt:'Du bist der Letzte, der sich noch an das Feuer erinnert.',f:scGrave});
  L.push({txt:'Endlich wach! Ich bin Mara, die Chronistin.',who:'Mara',wc:'#e8b0ff',port:'mara',f:scMara});
  L.push({d:4.4,txt:W9?'Neun Hüter bewachen die Gluten des Ersten Feuers. Jeder herrscht über sein eigenes Land.':'Zehn Hüter versperren den Weg zum Ersten Flammenthron.',who:'Mara',wc:'#e8b0ff',port:'mara',f:scNine});
  if(W9){L.push({txt:'Bring alle neun Gluten zum Siegel in der Mitte der Welt. Erst dann öffnet sich der Flammenthron.',who:'Mara',wc:'#e8b0ff',port:'mara',f:scSeal});
   L.push({txt:'Doch hüte dich. Jede Nebelwand bleibt verschlossen, bis die Feldbosse ihres Landes gefallen sind.',who:'Mara',wc:'#e8b0ff',port:'mara',f:scFog})}
  L.push({txt:'An den Schreinen kannst du rasten. Dort findest du auch mich.',who:'Mara',wc:'#e8b0ff',port:'mara',f:scShrine});
  L.push({d:3,card:'<div class=bn style="font-size:2em">DAS DUELL</div><div class=bl></div><div class=bs>Die neun Gluten</div>',f:scTitle,fo:1})}
 else if(k=='end'){L.push({d:3,txt:'Die Schwarze Klinge zerfällt zu Asche.',f:scDissolve});
  L.push({d:4.5,txt:'Neun Gluten kehren heim. Der Erste Flammenthron erwacht.',f:scRekindle});
  L.push({d:4,txt:'Zum ersten Mal seit Jahrhunderten geht über dem Reich die Sonne auf.',f:scDawn});
  L.push({txt:'Du hast es geschafft, Wanderer. Ich schreibe deine Geschichte zu Ende …',who:'Mara',wc:'#e8b0ff',port:'mara',f:scCamp});
  L.push({txt:'… und beginne eine neue. Mögen die Feuer dich immer erkennen.',who:'Mara',wc:'#e8b0ff',port:'mara',f:scCamp});
  var t0=Math.floor(RN.t||0);L.push({hold:1,card:'<div class=bn style="font-size:1.6em">DAS DUELL</div><div class=bl></div><div class=bs>'+CN[C.k]+' · Level '+(RN.lv+1)+'</div><div class=bs>Spielzeit '+Math.floor(t0/3600)+':'+('0'+Math.floor(t0%3600/60)).slice(-2)+' h · Tode '+(RN.dth||0)+'</div><div class=bs style="margin-top:1em;color:#ffd24a">Danke fürs Spielen!</div><div class=bs style="opacity:.6">tippen</div>',f:scCredits})}
 return L}
