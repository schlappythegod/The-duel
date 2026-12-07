/* ===================== NEU: GEISTERASCHE · besiegte Bosse kämpfen als Geister an deiner Seite ===================== */
var sumB=document.createElement('button');sumB.id='sum';sumB.innerHTML='<b>✦</b><span>Geist</span>';document.getElementById('ab').parentNode.appendChild(sumB);
sumB.onclick=function(e){e.stopPropagation();ac();sumAsh()};
sumB.addEventListener('pointerdown',function(e){e.stopPropagation()});sumB.addEventListener('touchstart',function(e){e.stopPropagation()},{passive:true});
function ashGain(ix){if(!BS[ix]||!BS[ix].A)return;RN.ash=RN.ash||[];RN.an=null;if(RN.ash.indexOf(ix)<0){RN.ash.push(ix);RN.an=ix;if(RN.ae==null)RN.ae=ix}}
function ashLbl(){var n=(RN.ash||[]).length;return n?' ('+n+')'+(RN.an!=null?' ✦':''):''}
function ashUI(){var L=RN.ash||[],h='<div class=h><b>GEISTERASCHE</b><br><small>Einmal pro Bosskampf rufst du den Geist eines besiegten Bosses. Er kämpft etwa 25 Sekunden an deiner Seite.</small></div>';
 if(!L.length)h+='<div class=h>Noch keine Asche. Besiege einen Boss, um seinen Geist zu binden.</div>';
 h+='<div class=asl>'+L.map(function(i){var D=BS[i];return '<button data-k="a_'+i+'" class="'+(RN.ae==i?'on':'')+'"><img src="'+admImg(i,0)+'" alt=""><b>'+D.n+'</b><small>'+(RN.ae==i?'Ausgerüstet':D.mini?'Feldboss-Geist':'Hüter-Geist · stärker')+'</small></button>'}).join('')+'</div>';
 h+=(L.length?'<button data-k=a_n'+(RN.ae==null||RN.ae<0?' class=on':'')+'>Keinen Geist</button>':'')+'<button class=w data-k=ab>Zurück</button>';RN.an=null;cls.className='sh asm';cls.innerHTML=h}
function ashHandle(v){if(state!='lvl'||!v)return 0;if(v=='ash'){ashUI();return 1}if(v=='a_n'){RN.ae=-1;save();ashUI();return 1}if(v.slice(0,2)=='a_'){RN.ae=+v.slice(2);save();snd(600,.25,'triangle',.06,1100);ashUI();return 1}if(v=='ab'){cls.className='sh';shrine();return 1}return 0}
function sumOK(){return state=='play'&&!OW&&B&&!B.sm&&RN&&RN.ae!=null&&RN.ae>=0&&!!BS[RN.ae]&&!adm&&!MAPO&&!pz}
function sumAsh(){if(!sumOK())return;B.sm=1;spawnSpirit(RN.ae)}
function spawnSpirit(ix){var D=BS[ix];if(!D||!P)return;var a={D:D,sp:1,x:cl(P.x-14,8,(OW?WW:W)-8),y:P.y+2,dx:0,dy:-1,st:'chase',t:0,cd:1,wk:0,r:D.r,p2:0,fl:0,kind:-1,life:25,l0:25,ix:ix,in:.6};alz.push(a);
 for(var i=0;i<26;i++){var g=i/26*6.283;pt.push({x:a.x+Math.cos(g)*10,y:a.y-8+Math.sin(g)*10,vx:-Math.cos(g)*30,vy:-Math.sin(g)*30,l:.5,c:i%2?'#9fe8ff':'#ffffff',s:1})}
 snd(330,.6,'sine',.07,880);snd(660,.5,'triangle',.04,1320);shake=Math.max(shake,3)}
function allyUp(a,dt){if(!a.sp){var T1=TG(),dx=T1.x-a.x,dy=T1.y-a.y,d=Math.hypot(dx,dy)||1;a.dx=dx/d;a.dy=dy/d;a.wk+=dt*6;a.cd-=dt;a.t-=dt;if(a.st=='swing'&&a.t<=0)a.st='chase';if(d>36){a.x+=a.dx*45*dt;a.y+=a.dy*45*dt}else if(a.cd<=0){a.st='swing';a.t=.28;a.cd=1.1;if(T1===B){if(!ivn())hitBoss(2.5,0)}else if(T1.hp>0)hitE(T1,2.5)}return}
 a.life-=dt;a.in=Math.max(0,a.in-dt);if(a.life<=0){a.dead=1;burst(a.x,a.y-10,24,'#9fe8ff',70);snd(500,.4,'sine',.05,200);return}
 var T1=TG(),dx=T1.x-a.x,dy=T1.y-a.y,d=Math.hypot(dx,dy)||1,rg=(T1===B?B.r:(T1.r||6))+9;a.dx=dx/d;a.dy=dy/d;a.wk+=dt*6;a.cd-=dt;if(a.st=='swing'){a.t-=dt;if(a.t<=0)a.st='chase'}
 if(a.in>0)return;
 if(d>rg){a.x+=a.dx*58*dt;a.y+=a.dy*58*dt}else if(d<rg-8){a.x-=a.dx*26*dt;a.y-=a.dy*26*dt}else{a.x+=-a.dy*14*dt*(a.ix%2?1:-1);a.y+=a.dx*14*dt*(a.ix%2?1:-1)}
 a.x=cl(a.x,6,(OW?WW:W)-6);a.y=cl(a.y,(OW?8:Y0)+6,(OW?WH:H)-6);
 if(a.cd<=0&&d<=rg+5&&state=='play'){a.st='swing';a.t=.3;a.cd=a.D.mini?1.35:1.15;var dm;if(T1===B){dm=Math.max(.35,B.max*(a.D.mini?.009:.013));if(!ivn()){hitBoss(dm,0);burst(B.x-a.dx*B.r*.5,B.y-a.dy*B.r*.5,6,'#9fe8ff',60)}}else if(T1.hp>0){dm=Math.max(1,(T1.max||8)*.22);hitE(T1,dm)}snd(420,.1,'triangle',.04,700)}}
function spiritDraw(a){var D=a.D,o=artImg(D,0,.7,0),bob=Math.sin(T*3+a.ix)*1.5,x=Math.round(a.x),y=Math.round(a.y),x0=Math.round(x-o.w/2),y0=Math.round(y-o.h+4+bob),al=Math.min(1,a.life/1.5)*(1-a.in/.6*.7)*(.82+.1*Math.sin(T*5));
 R(x-o.w*.3,y+2,o.w*.6,2,'rgba(60,160,255,.18)');
 cx.save();cx.globalCompositeOperation='lighter';var g=cx.createRadialGradient(x,y-o.h*.45,0,x,y-o.h*.45,o.h*.7);g.addColorStop(0,'rgba(90,190,255,'+(.22*al).toFixed(3)+')');g.addColorStop(1,'rgba(90,190,255,0)');cx.fillStyle=g;cx.fillRect(x-o.h,y-o.h*1.2,o.h*2,o.h*1.4);cx.restore();
 cx.globalAlpha=.8*al;cx.drawImage(o.im,x0,y0);cx.globalCompositeOperation='lighter';cx.globalAlpha=.42*al;cx.drawImage(bossSil(o,'#5ac8ff'),x0,y0);cx.globalCompositeOperation='source-over';cx.globalAlpha=1;
 if(Math.random()<.25)pt.push({x:x0+Math.random()*o.w,y:y0+Math.random()*o.h,vx:(Math.random()-.5)*6,vy:-14-Math.random()*10,l:.6,c:Math.random()<.5?'#9fe8ff':'#e8fbff',s:1});
 if(a.st=='swing'){var p=1-Math.max(0,a.t)/.3,an=Math.atan2(a.dy,a.dx);arcD(x+a.dx*4,y-o.h*.4+a.dy*4,an,1.1,o.w*.25,o.w*.55,'#9fe8ff',.75*(1-p*.6)*al,p*2,1)}
 var bw=Math.max(12,Math.round(o.w*.6)),f=Math.max(0,a.life/a.l0);R(x-bw/2-1,y0-5,bw+2,4,'rgba(0,0,0,.55)');R(x-bw/2,y0-4,Math.round(bw*f),2,'#7fe7ff')}
var sumV=-1;
function sumTick(){if(state!='cut')hcOff();var ok=sumOK(),v=ok?1:0;if(v!==sumV){sumV=v;sumB.style.display=v?'flex':'none'}if(ok){var D=BS[RN.ae];if(sumB._ix!==RN.ae){sumB._ix=RN.ae;sumB.innerHTML='<img src="'+admImg(RN.ae,0)+'" alt=""><span>Geist</span>'}}
 if(alz.length&&alz.some(function(a){return a.dead}))alz=alz.filter(function(a){return !a.dead})}
