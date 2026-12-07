/* ---------- Filmische Zwischensequenzen: Motor, Boss-Intro, zweite Phase ---------- */
var CUT=null;
function startCut(k,done){var sh=cutShots(k);if(!sh.length){if(done)done();return}CUT={k:k,t:0,i:0,done:done,S:sh,tt:0,h:''};state='cut';cls.style.display='none';bn.style.display='none';ov.className='cut2';ov.innerHTML='';if(skp)skp.style.display='block';if(act)setAct(null)}
function cutNeed(s){var L=s.txt||'';return L?Math.max(s.d||0,L.length/30+2.3):(s.d||2)}
function cutUp(dt){if(!CUT)return;var s=CUT.S[CUT.i];if(!s)return;if(!s._s){s._s=1;if(s.on)s.on()}CUT.t+=dt;CUT.tt+=dt;
 var L=s.txt||'',n=Math.floor(CUT.t*30),h='';
 if(s.card)h='<div class=card2>'+s.card+'</div>';else if(L)h='<div class=sub>'+(s.who?'<b style="color:'+(s.wc||'#ffd24a')+'">'+s.who+'</b>':'')+'<span>'+L.slice(0,n)+'</span>'+(n>=L.length?'<i>▼</i>':'')+'</div>';
 if(s.card&&CUT.t<.15)h=h.replace('card2','card2 fi');if(h!==CUT.h){CUT.h=h;ov.innerHTML=h}
 if(!s.hold&&CUT.t>=cutNeed(s))cutNext()}
function cutNext(){if(!CUT)return;CUT.i++;CUT.t=0;CUT.h='';if(CUT.i>=CUT.S.length)endCut()}
function cutTap(){if(!CUT)return;var s=CUT.S[CUT.i],L=s&&s.txt||'';if(L&&CUT.t*30<L.length){CUT.t=L.length/30;return}if(CUT.t<.35)return;cutNext()}
function endCut(){var c=CUT;CUT=null;if(skp)skp.style.display='none';ov.className='';ov.innerHTML='';if(!c)return;
 if(c.k=='p2'){state='play';bn.style.display='block';B.st='rec';B.t=.8;rings.push({x:B.x,y:B.y,l:.35,big:1});shake=9}else if(c.done)c.done();else{state='play';bn.style.display='block';if(B&&!B.off)B.ia=0}shake=0}
function cutPortrait(){}
function drawCut(){var s=CUT.S[CUT.i];if(!s)return;cx.save();s.f(CUT.t,s);cx.restore();cx.imageSmoothingEnabled=false;
 if(s.port){var lb0=Math.round(H*.14),px=6,py=H-lb0-38;R(px-1,py-1,36,36,'#d4a73a');R(px,py,34,34,'#120c16');cx.save();cx.beginPath();cx.rect(px,py,34,34);cx.clip();if(s.port=='mara')drawMara(px+17,py+20,4,CUT.t*30<(s.txt||'').length);else if(s.port.n)bossAt(s.port,0,px+17,py+30,1,0);cx.restore()}
 var lb=Math.round(Math.min(1,CUT.tt/.45)*H*.14);R(0,0,W,Math.round(lb*.75),'#000');R(0,H-lb,W,lb,'#000');
 if(CUT.t<.3)R(0,0,W,H,'rgba(0,0,0,'+((1-CUT.t/.3)*.85).toFixed(2)+')');if(s.fo&&CUT.t>cutNeed(s)-.4)R(0,0,W,H,'rgba(0,0,0,'+Math.min(1,(CUT.t-cutNeed(s)+.4)/.4).toFixed(2)+')')}
/* Zeichen-Helfer */
function heroAt(v,fr,x,y,z,white){var k=(C&&C.k)||PSEL||'p',Hh=HERO[k]||(HERO[k]=mkHero(k)),im=Hh[v][fr];if(white)im=im.wh;cx.drawImage(im,Math.round(x-9*z),Math.round(y-17*z),18*z,26*z)}
function maraAt(x,y,z){sprite(NPCM,NPCP,Math.round(x-4*z),Math.round(y-4*z),z,false,null,null,0,'#0a0a0e');var f=Math.floor(T*10)%2;R(x+5*z,y+z-f,2*z,3*z,'#ff9a3a');R(x+5*z+1,y+z+1,Math.max(1,z-1),Math.max(1,z),'#fff0b0');disc(x+6*z,y+2*z,10*z,'rgba(255,170,80,.08)')}
function bossAt(D,p2,x,y,z,white,ol){var o=bossImg(D,p2),w=o.w*z,h=o.h*z,x0=Math.round(x-w/2),y0=Math.round(y-h),sil=bossSil(o,ol||'#0a0a0e'),k;
 for(k=0;k<4;k++)cx.drawImage(sil,x0+[-1,1,0,0][k]*Math.max(1,z|0),y0+[0,0,-1,1][k]*Math.max(1,z|0),w,h);cx.drawImage(white?bossSil(o,'#ffffff'):o.im,x0,y0,w,h);
 var ec=p2?'#ff3b2f':D.ec,es=D.sc*z;if(!white){R(x0+D.e1*es,y0+(D.er*D.sc+1)*z,es,2*z,ec);R(x0+D.e2*es,y0+(D.er*D.sc+1)*z,es,2*z,ec);disc(x0+D.e1*es+es/2,y0+(D.er*D.sc+1)*z,4*z,ra(ec,.18));disc(x0+D.e2*es+es/2,y0+(D.er*D.sc+1)*z,4*z,ra(ec,.18))}return[x0,y0,w,h]}
function arenaBg(t,dark){var a=A||AR[0],fa=a.fa||'#2b3a2f',fb=a.fb||'#2f4034',wl=a.wl||'#14100c',hz=Math.round(H*.34),i,j;R(0,0,W,H,wl);
 for(j=hz;j<H;j+=8)for(i=0;i<W;i+=8)R(i,j,8,8,((i+j)/8)%2?fa:fb);for(i=0;i<W;i+=10){R(i,hz-26,8,26,shd(wl,1.6));R(i,hz-26,8,2,shd(wl,2.2))}R(0,hz-2,W,4,'rgba(0,0,0,.5)');
 for(i=0;i<2;i++){var tx=i?W-16:12,f=Math.floor(T*12+i)%3;R(tx,hz-20,4,10,'#3a2a1a');R(tx-1,hz-24-f,6,5+f,'#ff7a1f');R(tx,hz-26-f,4,3,'#ffd24a');disc(tx+2,hz-22,18,'rgba(255,150,60,.08)')}
 var g=cx.createRadialGradient(W/2,H*.42,H*.08,W/2,H*.42,H*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+(dark||.65)+')');cx.fillStyle=g;cx.fillRect(0,0,W,H);
 for(i=0;i<14;i++){var px=(hsh(i,4,3)*W+T*6*(i%3+1))%W,py=H*.25+(hsh(i,6,3)*H*.6+Math.sin(T+i)*4);R(px,py,1,1,'rgba(220,200,170,.35)')}}
/* Boss-Intro, Feldboss-Karte, zweite Phase */
function cutShots(k){var D=B&&B.D,L=[],t;
 if(k=='boss'&&D){var lore=(STORY[B.ix]||[])[0]||'';
  L.push({d:2.6,txt:lore,f:function(t){arenaBg(t,.75);var z=LAND?1.4:1.7,up=Math.min(1,t/2.2),y=H*.5+(1-up)*6,b2=Math.sin(T*2.4)*1.5;disc(W/2,y-10,40,ra(D.ec,.06+.04*up));bossAt(D,0,W/2,y+b2,z);heroAt('b',0,W/2,H*.84,LAND?1:2);if(t<1.5&&Math.random()<.3)shake=2}});
  L.push({d:2.7,card:'<div class=bn>'+D.n+'</div><div class=bl></div><div class=bs>'+(D.sub||'')+'</div>',on:function(){snd(70,.9,'sawtooth',.12,35);snd(180,.6,'square',.05,60)},f:function(t){arenaBg(t,.6);var z=(LAND?1.4:1.7)*(1+.06*Math.max(0,1-t*2)),sk=t<.6?(Math.random()-.5)*4:0;cx.translate(sk,sk);bossAt(D,0,W/2,H*.5,z);if(t<.15)R(0,0,W,H,'rgba(255,60,40,'+(.4-t*2).toFixed(2)+')');for(var i=0;i<3;i++){var r=(t*120+i*30)%110;for(var q=0;q<36;q++){var a=q/36*6.283;R(W/2+Math.cos(a)*r,H*.38+Math.sin(a)*r*.6,2,2,'rgba(255,200,140,'+Math.max(0,.5-r/220).toFixed(2)+')')}}heroAt('b',0,W/2,H*.84,LAND?1:2)}});
  if(HINT[B.ix])L.push({txt:HINT[B.ix],who:'Mara',wc:'#e8b0ff',port:'mara',f:function(t){arenaBg(t,.7);bossAt(D,0,W/2,H*.5+Math.sin(T*2.4)*1.5,LAND?1.4:1.7);heroAt('b',0,W/2,H*.84,LAND?1:2)}});return L}
 if(k=='mini'&&D){L.push({d:2.2,card:'<div class=bn>'+D.n+'</div><div class=bl></div><div class=bs>Feldboss</div>',on:function(){snd(90,.6,'sawtooth',.08,45)},f:function(t){arenaBg(t,.6);bossAt(D,0,W/2,H*.5+Math.sin(T*2.4),LAND?1.5:2);heroAt('b',0,W/2,H*.84,LAND?1:2)}});return L}
 if(k=='p2'&&D){L.push({d:1.7,f:function(t){arenaBg(t,.8);var kn=Math.min(1,t/.5),sk=(Math.random()-.5)*2*kn;R(0,0,W,H,'rgba(0,0,0,'+(.3*kn).toFixed(2)+')');bossAt(D,0,W/2+sk,H*.5+kn*7,LAND?1.4:1.7,Math.floor(T*14)%5==0);
   for(var i=0;i<26;i++){var a=i*.97+T,r=(1-((t*1.4+i*.13)%1))*70;R(W/2+Math.cos(a)*r,H*.42+Math.sin(a)*r*.7,2,2,i%2?'#ff3b2f':'#ffb347')}if(Math.floor(t*4)!=Math.floor((t-.017)*4))snd(60,.25,'sine',.12,40)}});
  L.push({d:2.8,card:'<div class=bs>ZWEITE PHASE</div><div class=bl></div><div class=bn>'+(D.sub2||D.n)+'</div>',on:function(){snd(50,1,'sawtooth',.13,25);snd(400,.4,'square',.06,90)},f:function(t){arenaBg(t,.55);var r=Math.min(1,t/.3);if(t<.25)R(0,0,W,H,'rgba(255,255,255,'+(1-t*4).toFixed(2)+')');
   for(var i=0;i<14;i++){var a=T*3+i*.45,rr=30+6*Math.sin(T*5+i);R(W/2+Math.cos(a)*rr,H*.42+Math.sin(a)*rr*.75,3,3,i%2?'#ff3b2f':'#ffb347')}for(i=0;i<10;i++)R(W/2-20+i*4+Math.sin(T*9+i)*2,H*.5-46-((T*30+i*7)%14),2,5,i%2?'#ff7a1f':'#ffd24a');
   bossAt(D,1,W/2,H*.5+(1-r)*7,(LAND?1.4:1.7)*(1+.05*Math.sin(T*8)),0,'#2a0408');heroAt('b',0,W/2,H*.84,LAND?1:2)}});return L}
 return cutStory(k)}
