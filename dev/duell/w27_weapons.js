/* ===================== WAFFEN-SELTENHEIT + EIGENE WAFFENKÜNSTE FÜR EPISCHE & LEGENDÄRE WAFFEN ===================== */
var RARN={g:'Gewöhnlich',s:'Selten',e:'Episch',l:'Legendär'},RARC={g:'#c8c8c8',s:'#5aa8ff',e:'#c07aff',l:'#ffb020'};
var RARM={};(function(){var L={l:'urf ng1 ng2 ng3 ng4 ng5 ng6 ch1 ch2',e:'rit mon ste sic blt dra axt fro don blu kri glh',s:'ros kno irr stn nab glu grb fgh wst blj bhx stk awy rsw sst pip kls grf gei obs cro mar'};for(var r in L)L[r].split(' ').forEach(function(id){RARM[id]=r})})();
function rar(id){return RARM[id]||'g'}
/* ---------- Hilfen ---------- */
var SKT=[];function skLater(t,f){SKT.push({t:t,f:f})}
function hitAt(x,y,r,w,m){if(B&&!B.off&&Math.hypot(B.x-x,B.y-y)<r+B.r)hitW(w,m);if(state=='play')aoeE(x,y,r,w,m)}
function pillar(x,y,c,w){pl.push({x:x,y:y,w:w||10,h:40,c:c,l:.35,l0:.35})}
function rgbOf(h){var n=parseInt(h.slice(1),16);return((n>>16)&255)+','+((n>>8)&255)+','+(n&255)}
function dashTo(x,y,c){gh.push({k:'p',x:P.x,y:P.y,c:c,l:.3,l0:.3});P.x=cl(x,8,XW-8);P.y=cl(y,Y0,YH-8);P.inv=Math.max(P.inv,.45)}
/* ---------- Eigene Waffenkünste ---------- */
var UNQ={
 rit:{n:'Heilige Säulen',f:function(w,f,T,bd,c){[0,.18,.36].forEach(function(d,i){skLater(d,function(){var x=T.x+(i-1)*14*Math.cos(f+1.57),y=T.y+(i-1)*14*Math.sin(f+1.57);pillar(x,y,'255,230,150',9);rings.push({x:x,y:y,l:.25});hitAt(x,y,16,w,.9)})});P.hp=Math.min(P.max,P.hp+P.max*.08);burst(P.x,P.y,10,'#fff0b0',50)}},
 mon:{n:'Mondsichelregen',f:function(w,f){for(var k=-3;k<=3;k++)shoot(w,f+k*.16,.75,120,{pi:1,l:1,wv:1})}},
 ste:{n:'Sternsturz',f:function(w,f,T){dashTo(T.x-Math.cos(f)*(T.r+8),T.y-Math.sin(f)*(T.r+8),'#ffd24a');shake=7;crack(P.x,P.y,10,40,1);rings.push({x:P.x,y:P.y,l:.35,big:1});hitAt(P.x,P.y,52,w,2.2);for(var k=0;k<8;k++)shoot(w,k*.785,.5,130,{l:.5})}},
 sic:{n:'Fadenschnitt',f:function(w,f,T,bd,c){if(bd>110)return;dashTo(T.x+Math.cos(f)*(T.r+8),T.y+Math.sin(f)*(T.r+8),'#8a8aa0');for(var k=0;k<3;k++)(function(k){skLater(k*.1,function(){sl.push({x:T.x,y:T.y,a:f+k*1.05,w:1.2,r0:2,r1:T.r+14,c:c,l:.2,l0:.2,d:k%2?1:-1});hitAt(T.x,T.y,10,w,.9)})})(k)}},
 blt:{n:'Blutlanzen',f:function(w,f){for(var k=-1;k<=1;k++)shoot(w,f+k*.22,1.1,170,{pi:1,l:.9});P.hp=Math.min(P.max,P.hp+P.max*.06)}},
 dra:{n:'Drachenatem',f:function(w,f){for(var k=0;k<11;k++)(function(k){skLater(k*.03,function(){shoot(w,f+(Math.random()-.5)*.7,.45,90+Math.random()*40,{l:.45})})})(k);burst(P.x+Math.cos(f)*10,P.y+Math.sin(f)*10,14,'#ff7a1f',80)}},
 axt:{n:'Wirbelaxt',f:function(w,f,T,bd,c){P.bf=Math.max(P.bf||0,4);for(var j=0;j<2;j++)(function(j){skLater(j*.22,function(){sl.push({x:P.x,y:P.y-2,a:f+j*3.14,w:6.28,r0:8,r1:44,c:c,l:.22,l0:.22,d:1});hitAt(P.x,P.y,44,w,1.1)})})(j)}},
 fro:{n:'Eisgrab',f:function(w,f){for(var k=0;k<10;k++){var a=k*.628,x=P.x+Math.cos(a)*34,y=P.y+Math.sin(a)*34;pillar(x,y,'190,240,255',5)}rings.push({x:P.x,y:P.y,l:.35,big:1});hitAt(P.x,P.y,50,w,1.6);if(B&&!B.off&&Math.hypot(B.x-P.x,B.y-P.y)<50+B.r){B.stun=Math.max(B.stun||0,.8);B.slow=3}}},
 don:{n:'Kettenblitz',f:function(w,f,T){for(var k=0;k<3;k++)(function(k){skLater(.05+k*.16,function(){var x=T.x+(Math.random()-.5)*10,y=T.y+(Math.random()-.5)*10;pillar(x,y,'255,240,120',4);gh.push({k:'p',x:x,y:y-20,c:'#ffe14a',l:.12,l0:.12});hitAt(x,y,18,w,.9);snd(900,.08,'square',.05,300)})})(k)}},
 blu:{n:'Blütensturm',f:function(w,f){for(var k=0;k<14;k++)(function(k){skLater(k*.025,function(){shoot(w,f+k*.45,.35,100,{l:.8,wv:1})})})(k);dashTo(P.x+Math.cos(f)*26,P.y+Math.sin(f)*26,'#ff7ab0')}},
 kri:{n:'Kristallsplitter',f:function(w,f){shoot(w,f,1.4,120,{pi:1,l:.8,wv:1});skLater(.25,function(){for(var k=-2;k<=2;k++)shoot(w,f+k*.3,.5,130,{l:.6})})}},
 glh:{n:'Glutkern',f:function(w,f,T){var x=T.x,y=T.y;gh.push({k:'p',x:x,y:y,c:'#ff5a1f',l:.5,l0:.5});rings.push({x:x,y:y,l:.5});skLater(.5,function(){shake=6;rings.push({x:x,y:y,l:.4,big:1});pillar(x,y,'255,120,40',14);burst(x,y,24,'#ff7a1f',110);hitAt(x,y,40,w,2.4)})}},
 urf:{n:'Urfeuer',f:function(w,f,T){for(var j=0;j<3;j++)(function(j){skLater(j*.15,function(){rings.push({x:P.x,y:P.y,l:.35,big:1});hitAt(P.x,P.y,30+j*16,w,.8)})})(j);skLater(.4,function(){pillar(T.x,T.y,'255,210,90',16);shake=8;hitAt(T.x,T.y,26,w,2)})}},
 ng1:{n:'Aschenwelle',f:function(w,f){for(var j=0;j<3;j++)(function(j){skLater(j*.14,function(){shoot(w,f,1.1,115,{pi:1,l:.9,wv:1})})})(j)}},
 ng2:{n:'Mondfinsternis',f:function(w,f){for(var k=0;k<16;k++){shoot(w,k*.393,.5,90,{l:.9});shoot(w,k*.393+.2,.4,60,{l:1.2})}rings.push({x:P.x,y:P.y,l:.3,big:1})}},
 ng3:{n:'Meteor',f:function(w,f,T){var x=T.x,y=T.y;gh.push({k:'p',x:x,y:y-40,c:'#ffe07a',l:.6,l0:.6});skLater(.6,function(){shake=10;crack(x,y,12,46,1);pillar(x,y,'255,224,122',18);rings.push({x:x,y:y,l:.4,big:1});hitAt(x,y,60,w,2.8);for(var k=0;k<8;k++)pb.push({x:x,y:y,vx:Math.cos(k*.785)*120,vy:Math.sin(k*.785)*120,l:.5,w:w,m:.4})})}},
 ng4:{n:'Blutmondsichel',f:function(w,f){shoot(w,f-.25,1.3,95,{pi:1,l:1.1,sk:1});shoot(w,f+.25,1.3,95,{pi:1,l:1.1,sk:1});P.hp=Math.min(P.max,P.hp+P.max*.07)}},
 ng5:{n:'Sturmsprung',f:function(w,f,T){for(var j=0;j<2;j++)(function(j){skLater(j*.2,function(){var a=Math.atan2(T.y-P.y,T.x-P.x);for(var k=0;k<4;k++)gh.push({k:'p',x:P.x+Math.cos(a)*k*10,y:P.y+Math.sin(a)*k*10,c:'#fff0a0',l:.2+k*.05,l0:.4});dashTo(T.x+Math.cos(a)*(T.r+14),T.y+Math.sin(a)*(T.r+14),'#fff0a0');hitAt(T.x,T.y,14,w,1.3)})})(j)}},
 ng6:{n:'Gletscher',f:function(w,f){for(var k=1;k<=5;k++)(function(k){skLater(k*.07,function(){var x=P.x+Math.cos(f)*k*16,y=P.y+Math.sin(f)*k*16;pillar(x,y,'223,246,255',7);hitAt(x,y,14,w,1);if(B&&!B.off&&Math.hypot(B.x-x,B.y-y)<14+B.r)B.stun=Math.max(B.stun||0,.6)})})(k)}},
 ch1:{n:'Siegeszug',f:function(w,f,T,bd,c){if(bd>70)return;for(var k=0;k<5;k++)(function(k){skLater(k*.07,function(){sl.push({x:T.x,y:T.y,a:f+k*1.26,w:1,r0:3,r1:T.r+12,c:k%2?'#fff':c,l:.16,l0:.16,d:k%2?1:-1});hitAt(T.x,T.y,8,w,.6)})})(k)}},
 ch2:{n:'Arenafeuer',f:function(w,f){for(var k=0;k<12;k++)shoot(w,k*.524,.6,110,{l:.7});P.bf=Math.max(P.bf||0,4);rings.push({x:P.x,y:P.y,l:.35,big:1})}}};
var _wpDS=doSkill;doSkill=function(){var w=P.w,U=w&&UNQ[w.id];if(!U)return _wpDS();
 var f=Math.atan2(P.fy,P.fx),T0=TG(),bd=Math.hypot(T0.x-P.x,T0.y-P.y),fc=ml(w.id)>=3?15:20;if(P.fp<fc||P.dr>0||P.roll>0||P.cd>.15||P.sta<10||P.gd>0||P.hv)return;
 P.fp-=fc;P.sta=Math.max(0,P.sta-14);P.sr=.6;P.cd=.55;P.sw=0;P.sd=.3;P.hit=true;P.me=false;var cc=w.el?EC[w.el]:w.col,rc=RARC[rar(w.id)];
 snd(rar(w.id)=='l'?180:260,.35,'triangle',.08,1100);burst(P.x,P.y,16,rc,90);rings.push({x:P.x,y:P.y,l:.2});SKN={n:U.n,t:1.1,c:rc};
 try{U.f(w,f,T0,bd,cc)}catch(e){}};
var SKN=null;
function skTick(dt){if(state!='play'||adm||pz){return}for(var i=SKT.length-1;i>=0;i--){SKT[i].t-=dt;if(SKT[i].t<=0){var f=SKT[i].f;SKT.splice(i,1);try{f()}catch(e){}}}if(SKN){SKN.t-=dt;if(SKN.t<=0)SKN=null}}
/* Waffenkunst-Name über dem Helden + Glanz seltener Waffen */
function wpDraw(){if(!P||state!='play')return;var r=P.w?rar(P.w.id):'g';
 if(r=='e'||r=='l'){if(Math.floor(T*8+P.x)%3==0){var a=T*4,c=RARC[r];R(P.x+Math.cos(a)*7,P.y-6+Math.sin(a*1.3)*5,1,1,c);if(r=='l')R(P.x-Math.cos(a)*7,P.y-8-Math.sin(a)*4,1,1,'#fff0b0')}}
 if(SKN){cx.font='bold 6px "Pixelify Sans",monospace';cx.textAlign='center';var y=P.y-22-(1.1-SKN.t)*6;cx.fillStyle='rgba(0,0,0,.8)';cx.fillText(SKN.n,P.x+1,y+1);cx.fillStyle=SKN.c;cx.fillText(SKN.n,P.x,y);cx.textAlign='left'}}
var _wpDB=drawBul;drawBul=function(){_wpDB();try{wpDraw()}catch(e){}};
var _wpAT=admTick;admTick=function(dt){_wpAT(dt);skTick(dt)};
/* ---------- Seltenheit in der Oberfläche ---------- */
var WNM=null;function wnames(){if(WNM)return WNM;var L=Object.keys(WP).map(function(id){return{id:id,n:WP[id][0]}}).sort(function(a,b){return b.n.length-a.n.length});
 WNM={re:new RegExp('(^|[^\\wäöüÄÖÜß])('+L.map(function(o){return o.n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('|')+')(?![\\wäöüß])','g'),m:{}};L.forEach(function(o){WNM.m[o.n]=o.id});return WNM}
function colW(h){var N=wnames();return h.replace(N.re,function(a,p,n,off,str){if(str.slice(Math.max(0,off-8),off+p.length).indexOf('data-r>')>=0)return a;var id=N.m[n];return p+'<span style="color:'+RARC[rar(id)]+'" data-r>'+n+'</span>'})}
function rarTag(id){var r=rar(id),u=UNQ[id];return '<small style="color:'+RARC[r]+'">'+RARN[r]+(u?' · Waffenkunst: '+u.n:'')+'</small>'}
var _wpEQ=eqUI;eqUI=function(){_wpEQ();[].slice.call(cls.querySelectorAll('button[data-k^=ew],button[data-k^=es]')).forEach(function(b){var k=b.dataset.k,id=k.slice(0,2)=='ew'?k.slice(2):RN.ws[+k[2]];if(!WP[id])return;b.innerHTML=colW(b.innerHTML)+'<br>'+rarTag(id)})};
var _wpSH=shrine;shrine=function(){_wpSH();if(RN.drop){var hs=cls.querySelectorAll('.h');[].slice.call(hs).forEach(function(d){if(d.innerHTML.indexOf('Beute')>=0)d.innerHTML=colW(d.innerHTML)+'<br>'+rarTag(RN.drop)})}};
var _wpAW=addW;addW=function(id){var s=_wpAW(id);return colW(s)+(s.indexOf('Neue Waffe')>=0?'<br>'+rarTag(id):'')};
var _wpHU=hud;hud=function(){_wpHU();if(bn&&bn.innerHTML&&!bn._rw){var h=bn.innerHTML,c=colW(h);if(c!==h)bn.innerHTML=c}};
/* Sammlung: Waffen nach Seltenheit */
var _wpSam=samHtml;samHtml=function(){var h=_wpSam(),i=h.indexOf('<b>Waffen (');if(i<0)return h;var inv=RN.inv||RN.ws||[],all=Object.keys(WP);
 var order=['l','e','s','g'],L='<b>Waffen ('+all.filter(function(k){return inv.indexOf(k)>=0}).length+' / '+all.length+')</b><p>';
 order.forEach(function(r){var ids=all.filter(function(k){return rar(k)==r});L+='<span style="color:'+RARC[r]+'">'+RARN[r]+'</span><br>'+ids.map(function(k){return inv.indexOf(k)>=0?'<span style="color:'+RARC[r]+'">■</span> '+WP[k][0]+(UNQ[k]?' <small style="color:#9a8a6a">('+UNQ[k].n+')</small>':''):'<span style=color:#4a4038>■ ???</span>'}).join('<br>')+'<br>'});
 return h.slice(0,i)+L+'</p></div>'};
