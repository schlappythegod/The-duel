/* ===================== ENDSPIEL: GEHEIMER BOSS · ECHTES NG+ · ERINNERUNGSARENA · SAMMLUNG · HERAUSFORDERUNGEN ===================== */
/* ---------- Geheimer Boss: Die Urglut ---------- */
BS[23]={n:'Die Urglut',sub:'Herz unter der Welt',fa:'#120c16',fb:'#181020',hp:44,sp:1.1,dm:1.55,cs:24,mv:[7,2,11,6],m2:[7,2,11,6,10,4],map:BS[3].map,sc:4,r:22,e1:4,e2:7,er:3,ec:'#ffd24a',wl:34,b1:'#3e2a44',b2:'#ff8a2a',b3:'#ffd890',pal:BS[3].pal,pal2:BS[3].pal2,wp:'urf'};
BA[23]={w:48,h:54,st:'lava',sn:'Obsidian & Glut',ey:[[21.6,11.5],[26.4,11.5]],es:1.2,ec:'#ffd24a',ec2:'#ffffff',hd:[40,36],fc:[24,12],cw:26,ch:22,wp:{t:'none'},
 d:function(o){var p2=o.p2,ob=aRP('#060408','#100a12','#1c1220','#2a1c30','#3e2a44'),cr=p2?aRP('#3a0a02','#8a1a04','#e04a10','#ff9a3a','#ffe0a0'):aRP('#2a0e04','#6a2406','#c05010','#ff8a2a','#ffd890'),
  cy=p2?aRP('#2a0a3a','#6a2a9a','#b070ff','#f0d0ff'):aRP('#0a2a3a','#1a6a8a','#5ad0ff','#d0f8ff'),sm=aRP('#05030a','#0c0812','#16101e','#221a2c'),ms=aRP('#1a1218','#3a2a34','#5a4a52'),gl=p2?'#ffffff':'#ffd24a';
  aPg([[16,20],[32,20],[38,34],[42,50],[37,47],[33,52],[28,48],[24,53],[20,48],[15,52],[11,47],[6,50],[10,34]],sm,{a:215,cyl:.7});
  aPg([[15,19],[33,19],[35,30],[30,40],[18,40],[13,30]],ob,{cyl:.8});
  aE(24,28,4.4,4.8,cr,{t:9});
  [[24,28,19,22],[24,28,30,23],[24,28,20,37],[24,28,29,38],[19,22,15,25],[30,23,34,26],[20,37,18,42],[29,38,31,43]].forEach(function(q){aLn(q[0],q[1],q[2],q[3],.7,p2?'#ffb060':'#ff8a2a',{t:3})});
  aPg([[9,17],[16,13],[18,21],[12,24]],cy,{t:5});aPg([[39,17],[32,13],[30,21],[36,24]],cy,{t:5});
  aCp(12,22,8,34,2.6,2,ob);aCp(36,22,40,34,2.6,2,ob);aPg([[5.5,33],[10.5,33],[8,41]],cy,{t:5});aPg([[37.5,33],[42.5,33],[40,41]],cy,{t:5});
  aE(24,11,5.6,6.2,ob);aPg([[19.4,8.6],[28.6,8.6],[27.6,15],[24,18.4],[20.4,15]],ms);
  aCp(20,6,17.5,1.2,1,.3,cy,{t:5});aCp(24,5,24,.4,1.2,.3,cy,{t:5});aCp(28,6,30.5,1.2,1,.3,cy,{t:5});
  if(p2){aCp(16,8,12.5,3,.8,.25,cy,{t:5});aCp(32,8,35.5,3,.8,.25,cy,{t:5})}
  aRc(20.6,11,2,1,gl,{t:9});aRc(25.4,11,2,1,gl,{t:9});if(o.m)aRc(22.6,15,2.8,.9,'#ff8a2a',{t:9});
  [[4,20],[44,20],[3,43],[45,43]].forEach(function(p){aPg([[p[0],p[1]-2.4],[p[0]+1.4,p[1]],[p[0],p[1]+2.4],[p[0]-1.4,p[1]]],cy,{t:5})});
 }};
BS[23].A=BA[23];
BTALK[23]={i:['Du hast das Erste Feuer entzündet. Wie niedlich.','Ich war die Glut, bevor es Feuer gab. Ich war hier, bevor es ein Oben gab.'],p2:'Dann lass uns sehen, wer zuerst erlischt.',d:'Endlich ... warm ...'};
HREP[23]={r:'Dann bist du der Grund, warum alles erlischt.',d:'Jetzt brennt nur noch eine Glut. Meine.'};
BENV[23]='vulkan';STORY[23]=['Unter der Welt schlägt ein zweites Herz. Es war schon vor dem Ersten Feuer da.'];
HINT[23]='Sie wird schneller, je weniger Leben sie hat. Bei der Glutnova Abstand halten und durch die Lücke rollen.';
SIG[23]=[
 {n:'Kristallsturz',w:.8,g:function(p2){var a0=Math.random()*6.283;for(var i=0;i<(p2?18:13);i++)(function(i){later(i*.06,function(){var a=a0+i*.55,r=16+i*7;Zn({x:cX(B.x+Math.cos(a)*r),y:cY(B.y+Math.sin(a)*r),r:9,t:.45,dm:24,col:'120,220,255'})})})(i);
  later(.9,function(){for(var k=0;k<8;k++){var q=k/8*6.283;Pj({x:B.x,y:B.y,vx:Math.cos(q)*80,vy:Math.sin(q)*80,r:3,dm:16,sk:'ice',col:'170,240,255',l:2.2})}});return 1.6}},
 {n:'Glutnova',w:1.1,g:function(p2){Wv(B.x,B.y,70,26,'255,150,60');later(.55,function(){Wv(B.x,B.y,95,26,'255,200,90')});if(p2)later(1.1,function(){Wv(B.x,B.y,120,26,'255,90,40')});
  for(var i=0;i<(p2?8:5);i++){var a=Math.random()*6.283;Pj({x:B.x,y:B.y,vx:Math.cos(a)*50,vy:Math.sin(a)*50,hm:1.3,r:3,dm:14,sk:'wisp',col:'255,170,80',l:3.4})}shake=6;return 1.9}},
 {n:'Schattenspiegel',w:.7,g:function(p2){var n=p2?4:3,a0=Math.random()*6.283;for(var i=0;i<n;i++){var a=a0+i*6.283/n,sx=cX(P.x+Math.cos(a)*70),sy=cY(P.y+Math.sin(a)*70);
   Zn({x:sx,y:sy,sh:'l',a:Math.atan2(P.y-sy,P.x-sx),len:140,w:5,t:.7+i*.12,dm:24,col:'200,140,255'})}snd(700,.4,'sine',.05,200);return 1.5}}];
(function(){var o=document.createElement('style');o.textContent='';document.head.appendChild(o)})();
/* ---------- Status, der NG+ überdauert ---------- */
function egInit(){if(!RN)return;RN.ar=RN.ar||{};RN.ch=RN.ch||{};RN.c4=RN.c4||0}
/* ---------- Kampf-Statistik ---------- */
var FST={t:0,h:0,fl:0,w0:1},FSB=null,ARX=null;
var _eHu=hurt;hurt=function(d){var h=P&&P.hp;var r=_eHu(d);if(P&&h!=null&&P.hp<h&&!OW)FST.h++;return r};
var _eDr=drink;drink=function(){var f=P&&P.fl;_eDr();if(P&&f!=null&&P.fl<f&&!OW)FST.fl++};
/* ---------- Dritte Phase (geheimer Boss immer, Hüter im NG+) ---------- */
function p3Tick(dt){if(OW||!B||B.off||state!='play'||!B.D)return;
 if(B!==FSB){FSB=B;var st=(CL[C.k]||{}).ws||[];FST={t:0,h:0,fl:0,w0:P&&P.ws?P.ws.every(function(w){return st.indexOf(w.id)>=0}):1}}
 FST.t+=dt;
 var can=!B.D.mini&&(B.ix==23||((RN.ng||0)>0&&MAINS.indexOf(B.ix)>=0));
 if(can&&B.p2&&!B.p3&&B.hp<B.max*.3){B.p3=1;shake=10;hs=.25;snd(50,1.2,'sawtooth',.12,30);snd(800,.5,'square',.05,200);burst(B.x,B.y,40,'#ffd24a',110);ov.className='';ov.innerHTML='<b style="color:#ffb347">DRITTE PHASE</b>';B.ban=1.6;setTimeout(function(){if(state=='play'&&ov.innerHTML.indexOf('DRITTE')>=0)ov.innerHTML=''},1600)}
 if(B.p3&&(B.st=='wind'||B.st=='rec'))B.t-=dt*.35}
var _eDB=drawBul;drawBul=function(){_eDB();if(OW||!B||B.off||!B.p3||state!='play')return;var rr=(B.r||10)+6;for(var i=0;i<10;i++){var q=T*3+i*.628,r2=rr+Math.sin(T*6+i)*2;R(B.x+Math.cos(q)*r2,B.y-rr*.3+Math.sin(q)*r2*.6-((T*20+i*7)%12),1,2,i%2?'#ffd24a':'#ff5a1f')}};
/* ---------- Geheimer Boss in der Grotte auslösen ---------- */
function sbTick(){if(!OW||state!='play'||!CAV.alt||RN.sbd||!egWon()||RN.ow.cd>0)return;if(Math.hypot(P.x-CAV.alt.x,P.y-CAV.alt.y)<30){var a=Math.atan2(P.y-CAV.alt.y,P.x-CAV.alt.x);enterFight('fb',{id:'sb',ix:23,x:CAV.alt.x,y:CAV.alt.y,r:CAVE_RI,tier:4})}}
/* ---------- Herausforderungen ---------- */
var CHL=[{id:'nf',n:'Ohne Flasche',d:'Besiege einen Hüter, ohne eine Heilflasche zu trinken.',r:{fl:1},rt:'+1 Heilflasche'},
 {id:'nh',n:'Unberührt',d:'Besiege einen Hüter, ohne getroffen zu werden.',r:{w:'ch1'},rt:'Waffe: Siegerklinge'},
 {id:'bz',n:'Blitzsieg',d:'Besiege einen Hüter in unter 60 Sekunden.',r:{up:1},rt:'Waffe +1'},
 {id:'tk',n:'Treu der Klinge',d:'Besiege 3 Hüter nur mit deinen Startwaffen.',r:{xp:5000},rt:'+5000 XP'},
 {id:'hf',n:'Höhlenforscher',d:'Finde alle Schätze der Kristallgrotten.',r:{fl:1},rt:'+1 Heilflasche'},
 {id:'ug',n:'Urglut',d:'Besiege den geheimen Boss unter der Welt.',r:{xp:20000},rt:'+20000 XP'},
 {id:'z2',n:'Zweiter Zyklus',d:'Besiege den Letzten Hüter im Neuen Spiel+.',r:{w:'ng6'},rt:'Waffe: Frostkrone'},
 {id:'am',n:'Arenameister',d:'Hole 5 Goldmedaillen in der Erinnerungsarena.',r:{w:'ch2'},rt:'Waffe: Arenakrone'}];
function chDone(id,L){egInit();if(RN.ch[id])return;RN.ch[id]=1;var c=CHL.filter(function(q){return q.id==id})[0];if(!c)return;var s=giveR(c.r);if(L)L.push('<span style=color:#7fe08a>★ Herausforderung: '+c.n+'</span><br><small>'+s+'</small>')}
function caveItems(){var t=0,d=0;WI.forEach(function(it){if(it.r==CAVE_RI){t++;if(RN.ow.it[it.id])d++}});return[d,t]}
/* ---------- Erinnerungsarena ---------- */
function medal(r){return !r?'–':r.nh?'<span style=color:#ffd24a>Gold</span>':r.nf?'<span style=color:#d8d8e0>Silber</span>':'<span style=color:#c8864a>Bronze</span>'}
function fmtT(t){t=Math.round(t);return Math.floor(t/60)+':'+('0'+t%60).slice(-2)}
function arenaUI(){egInit();var L=GAL.concat([23]).filter(function(ix){return BS[ix]&&((RN.ow&&RN.ow.bd&&RN.ow.bd[ix])||(QS().boss||{})[ix])});
 var h='<div class=h><b>ERINNERUNGSARENA</b><br><small>Kämpfe erneut gegen besiegte Bosse. Gold = ohne Treffer · Silber = ohne Flasche · Bronze = Sieg</small></div>';
 h+=L.map(function(ix){var r=RN.ar[ix];return '<button data-k=arn_'+ix+'><b>'+BS[ix].n+'</b><small>'+medal(r)+(r?' · Bestzeit '+fmtT(r.t):'')+'</small></button>'}).join('')||'<div class=h>Noch keine Bosse besiegt</div>';
 cls.innerHTML=h+'<button class=w data-k=arn_x>Zurück</button>'}
function arenaGo(ix){var tier=4;WBA.forEach(function(a){if(a.ix==ix)tier=a.tier});WFB.forEach(function(f){if(f.ix==ix)tier=f.tier});var r=0;RG.forEach(function(g,i){if(g.ar==ix&&i<10)r=i});
 ARX={ix:ix,xp:RN.xp};leaveShrine();RN.ow.seen['farena']=1;RN.ow.seen[ix]=1;enterFight('fb',{id:'arena',ix:ix,x:P.x,y:P.y-60,r:BS[ix].mini?(WB.r>=0?WB.r:0):r,tier:tier});RN.ow.ps=null;if(P){P.hp=P.max;P.fp=P.fpm;P.fl=P.flm||P.fl}}
/* ---------- Sieg-Auswertung ---------- */
var _eFW=fightWon;fightWon=function(){egInit();var ix=B.ix,D=B.D,f=RN.ow.f||{};
 if(ARX&&f.id=='arena'){var r=RN.ar[ix]||{t:1e9},nh=FST.h==0,nf=FST.fl==0,L=['<b>ARENA · SIEG</b>',D.n,'Zeit '+fmtT(FST.t)+(FST.t<r.t?' <span style=color:#7fe08a>Neue Bestzeit!</span>':'')],old=medal(RN.ar[ix]);
  RN.ar[ix]={t:Math.min(r.t,FST.t),nh:r.nh||nh,nf:r.nf||nf||nh};var nm=medal(RN.ar[ix]);L.push('Medaille: '+nm);if(nm!=old){RN.xp+=1500;L.push('<small>+1500 XP für die neue Medaille</small>')}
  var g=0;for(var k in RN.ar)if(RN.ar[k].nh)g++;if(g>=5)chDone('am',L);
  ARX=null;RN.drop=null;RN.ow.ps={hp:P.hp,fp:P.fp,fl:P.fl};save();go('loot');ov.innerHTML=L.join('<br>');return}
 var X=[];
 if(MODE=='world'&&!D.mini&&MAINS.indexOf(ix)>=0){if(FST.fl==0)chDone('nf',X);if(FST.h==0)chDone('nh',X);if(FST.t<60)chDone('bz',X);if(FST.w0){RN.c4=(RN.c4||0)+1;if(RN.c4>=3)chDone('tk',X)}
  if((RN.ng||0)>0&&!RN.drop){var NG=['ng1','ng2','ng3','ng4','ng5'],inv=RN.inv||[];for(var q=0;q<NG.length;q++)if(inv.indexOf(NG[q])<0){RN.drop=NG[q];break}}}
 if(ix==3&&f.k=='mb'){RN.won=1;if((RN.ng||0)>=1)chDone('z2',X)}
 if(ix==23){RN.sbd=1;chDone('ug',X)}
 _eFW();
 if(ix==23&&state=='loot')ov.innerHTML=ov.innerHTML.replace('FELDBOSS BESIEGT','URGLUT BEZWUNGEN')+'<br><small>Die Grotten verstummen.</small>';
 if(X.length&&state=='loot')ov.innerHTML+='<br>'+X.join('<br>')};
var _eGo=go;go=function(s){if(s=='lose'&&ARX){var xp=ARX.xp;_eGo(s);RN.xp=xp;if(RN.ow)RN.ow.lost=null;ARX=null;save();return}_eGo(s)};
/* Gegenstände: Höhlenforscher prüfen */
var _eTI=takeItem;takeItem=function(it){_eTI(it);var c=caveItems();if(c[1]&&c[0]>=c[1])chDone('hf')};
/* ---------- Schrein: Arena-Knopf ---------- */
var _eSh=shrine;shrine=function(){_eSh();if(MODE=='world'&&egWon()){var b=document.createElement('button');b.dataset.k='arn';b.innerHTML='Erinnerungs&shy;arena';var go2=cls.querySelector('[data-k=go]');cls.insertBefore(b,go2)}};
var _eUH=uiHandle;uiHandle=function(v){if(state=='lvl'&&MODE=='world'){if(v=='arn'){arenaUI();return 1}if(v=='arn_x'){shrine();return 1}if(v.slice(0,4)=='arn_'){arenaGo(+v.slice(4));return 1}}return _eUH(v)};
/* ---------- NG+: Hinweis beim Start ---------- */
var _eEW=enterWorld;enterWorld=function(x,y,full){_eEW(x,y,full);egInit();if(full&&(RN.ng||0)>0&&!RN.ow.ngm){RN.ow.ngm=1;msg('<b>ZYKLUS '+(RN.ng+1)+'</b><br><small>Die Hüter sind stärker und kennen eine dritte Phase.<br>Neue Glutwaffen warten auf dich.</small>',3.6)}};
/* ---------- Sammlung im ⚙-Menü ---------- */
function samHtml(){egInit();var all=Object.keys(WP),inv=RN.inv||RN.ws||[],h='';
 var bd=Object.keys(RN.ow&&RN.ow.bd||{}).length,fb=Object.keys(RN.ow&&RN.ow.fb||{}).filter(function(k){return k[0]=='f'}).length,ci=caveItems();
 h+='<b>Fortschritt</b><p>Hüter besiegt: '+bd+' / 10<br>Feldbosse besiegt: '+fb+' / '+WFB.length+'<br>Grottenschätze: '+ci[0]+' / '+ci[1]+'<br>Urglut: '+(RN.sbd?'bezwungen':egWon()?'wartet in den Kristallgrotten':'???')+'<br>Zyklus: '+((RN.ng||0)+1)+'</p>';
 h+='<b>Herausforderungen ('+Object.keys(RN.ch).length+' / '+CHL.length+')</b><p>'+CHL.map(function(c){return (RN.ch[c.id]?'<span style=color:#7fe08a>✓</span> ':'<span style=color:#6a5a4a>○</span> ')+'<b style="display:inline;color:#f2d57a">'+c.n+'</b> – '+c.d+' <small style="color:#9a8a6a">('+c.rt+')</small>'}).join('<br>')+'</p>';
 var ar=GAL.concat([23]).filter(function(ix){return RN.ar[ix]});if(ar.length)h+='<b>Arena-Medaillen</b><p>'+ar.map(function(ix){return BS[ix].n+': '+medal(RN.ar[ix])+' · '+fmtT(RN.ar[ix].t)}).join('<br>')+'</p>';
 h+='<b>Waffen ('+all.filter(function(k){return inv.indexOf(k)>=0}).length+' / '+all.length+')</b><p>'+all.map(function(k){return inv.indexOf(k)>=0?'<span style="color:'+WP[k][6]+'">■</span> '+WP[k][0]:'<span style=color:#4a4038>■ ???</span>'}).join('<br>')+'</p>';
 return '<div class=hl>'+h+'</div>'}
var _eAH=admHtml;admHtml=function(){var t=ADM.tab,h=_eAH(),i=h.indexOf('<button data-k=x');if(i>0)h=h.slice(0,i)+'<button data-k="tab_sam"'+(t=='sam'?' class=on':'')+'>Sammlung</button>'+h.slice(i);
 if(t=='sam'){var j=h.indexOf('<div class=ac>');if(j>=0)return h.slice(0,j+14)+(RN&&RN.ow?samHtml():'<p>Starte zuerst ein Spiel.</p>')+'</div>'}return h};
/* ---------- Ticks ---------- */
var _eAT=admTick;admTick=function(dt){_eAT(dt);try{p3Tick(dt);sbTick()}catch(e){}};
(function(){var st=document.createElement('style');st.textContent='#ap .at{flex-wrap:wrap}#ap .at button{flex:1 1 22%!important;min-width:0}';document.head.appendChild(st)})();
