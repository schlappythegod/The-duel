/* ===================== ABWECHSLUNG: ZUFALLSWELT · WAFFEN-EIGENSCHAFTEN · UMSCHMIEDEN · PFADE · SCHWÜRE ===================== */
var WSALT=0,WGS=-1,FBD0=FBD.map(function(f){return f.slice()}),EVXM=1,WTG=null,WRIP=0,LDR=[],PKS={rs:0,rst:0,rch:0,tz:0,gr:0,grt:0},PRL=0,KD=0;
function hasK(L,k){return !!L&&L.indexOf(k)>=0}
function hasPk(k){return !!(RN&&RN.pk&&RN.pk.indexOf(k)>=0)}
function hasOath(k){return !!(RN&&RN.oath&&RN.oath.indexOf(k)>=0)}
function shuf(a,r){r=r||Math.random;for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
/* ---------- 1 · Zufallswelt: jede neue Welt (neues Spiel, NG+) bekommt eine eigene Saat ---------- */
var _vHS=hsh;hsh=function(x,y,s){return _vHS(x,y,(WSALT&&s!==11&&s!==12)?s+WSALT:s)};
var _vNO=newOW;newOW=function(){var o=_vNO();o.seed=1+Math.floor(Math.random()*2000000000);return o};
var _vFO=fixOW;fixOW=function(o){var had=!!o&&o.seed!=null;o=_vFO(o);if(!had)o.seed=0;return o};
function rgAt(x,y){var wx=x+(vn(x/(21*WK),y/(21*WK),11)-.5)*30*WK,wy=y+(vn(x/(21*WK),y/(21*WK),12)-.5)*30*WK,b=1e9,ri=0;for(var k=0;k<RG.length;k++){var g=RG[k],d=Math.hypot(wx-g.c[0],wy-g.c[1])*(g.w||1);if(d<b){b=d;ri=k}}return ri}
var FBR=null;
function fbShuffle(sd){var r=srng(sd^0x9e3779),N=WN,L=FBD.map(function(f,k){var ri=rgAt(f[1],f[2]);return{k:k,ri:ri,t:RG[ri].t}}),G={};
 L.forEach(function(o){var g=o.t<=1?'a':o.t==2?'b':'c';(G[g]=G[g]||[]).push(o)});
 for(var g in G){var A=G[g],ids=shuf(A.map(function(o){return FBD[o.k][0]}),r);A.forEach(function(o,i){FBD[o.k][0]=ids[i]})}
 L.forEach(function(o){var f=FBD[o.k];for(var q=0;q<14;q++){var x=Math.round(f[1]+(r()-.5)*20*WK),y=Math.round(f[2]+(r()-.5)*20*WK),bad=0;if(x<6||y<6||x>N-7||y>N-7||rgAt(x,y)!=o.ri)continue;
  SHR.forEach(function(s){if(Math.hypot(s[2]-x,s[3]-y)<9)bad=1});ARN.forEach(function(a){if(Math.hypot(a[1]-x,a[2]-y)<13)bad=1});if(Math.hypot(x-TX,y-TY)<24)bad=1;
  NPD.forEach(function(n){if(Math.hypot(n.x-x,n.y-y)<8)bad=1});FBD.forEach(function(h,k2){if(k2!=o.k&&Math.hypot(h[1]-x,h[2]-y)<10)bad=1});if(!bad){f[1]=x;f[2]=y;break}}});
 FBR=L.map(function(o){return o.ri})}
var _vGW=genWorld;genWorld=function(){var sd=(RN&&RN.ow&&RN.ow.seed)|0;if(TM&&sd===WGS)return;
 TM=null;FBD.length=0;FBD0.forEach(function(f){FBD.push(f.slice())});CAV.fb0=0;WENL=[];LDR=[];FBR=null;
 WGS=sd;WSALT=sd?((sd%9973)+1)*7919:0;var en0=null;
 if(sd){fbShuffle(sd);var r=srng(sd^0x2545f4),pool={};en0=RG.map(function(g){return g.en});
  RG.forEach(function(g){if(g.k=='thron'||g.cave)return;pool[g.t]=(pool[g.t]||[]).concat(g.en)});
  RG.forEach(function(g){if(g.k=='thron'||g.cave)return;var c=[].concat(pool[g.t]||[],pool[g.t-1]||[],pool[g.t+1]||[]).filter(function(t){return g.en.indexOf(t)<0&&ET[t]});if(c.length)g.en=g.en.concat([c[Math.floor(r()*c.length)]])})}
 try{_vGW()}finally{WSALT=0;if(en0)RG.forEach(function(g,i){g.en=en0[i]})}};
var _vWP=wgPost;wgPost=function(N,snap){_vWP(N,snap);var sd=WGS;if(!sd)return;WSALT=0;
 if(FBR)WFB.forEach(function(f,k){if(k<FBR.length&&RG[FBR[k]]){f.r=FBR[k];f.tier=RG[f.r].t}});
 var r=srng(sd^0x51ed27),pool=lootPool();
 WI.forEach(function(it){var c=it.c,n={};for(var k in c)n[k]=c[k];
  if(c.w){var P0=pool[rar(c.w)]||[];if(P0.length)n.w=P0[Math.floor(r()*P0.length)]}
  else if(c.xp){n.xp=Math.round(c.xp*(.7+r()*.7)/10)*10;if(r()<.25)n.rn=1}
  it.c=n})};
var NOLOOT=['ch1','ch2','urf','mar','cro'];
function lootPool(lg){var P0={g:[],s:[],e:[],l:[]};Object.keys(WP).forEach(function(id){if(NOLOOT.indexOf(id)>=0)return;var r=rar(id);if(r=='l'&&!lg)return;P0[r].push(id)});return P0}
/* XP-Funde können eine Wandelrune enthalten */
var _vGR=giveR;giveR=function(r){var s=_vGR(r);if(r&&r.rn){RN.rn=(RN.rn||0)+r.rn;s+=(s?'<br>':'')+'<span style=color:#9fe8ff>+'+r.rn+' Wandelrune</span>'}return s};
/* ---------- 2 · Waffen-Eigenschaften ---------- */
var TRT={wucht:{n:'Wucht',d:'+12 % Schaden'},tempo:{n:'Tempo',d:'schnellere Angriffe'},weite:{n:'Weite',d:'+15 % Reichweite'},krit:{n:'Schärfe',d:'+8 % Krit-Chance'},
 glut:{n:'Glutkern',d:'Feuer, falls kein Element'},frost:{n:'Frostkern',d:'Frost, falls kein Element'},leben:{n:'Lebensraub',d:'Treffer heilen'},seele:{n:'Seelenfang',d:'Kills geben FP'},
 gier:{n:'Gier',d:'+20 % XP von Kills'},echo:{n:'Echo',d:'12 % Chance auf +50 %'},konter:{n:'Konter',d:'+40 % bei Riposte'},hatz:{n:'Hatz',d:'+15 % gegen Bosse'},
 blut:{n:'Blutpreis',d:'+30 % Schaden · Treffer kosten HP',c:1},glas:{n:'Glasklinge',d:'+25 % Schaden · du erleidest +20 %',c:1},last:{n:'Bleilast',d:'+25 % Schaden · langsamer',c:1}};
function rollT(id,rng,mn){rng=rng||Math.random;var r=rar(id),n=Math.max(mn||0,{g:rng()<.5?0:1,s:rng()<.35?2:1,e:2,l:3}[r]),keys=Object.keys(TRT).filter(function(k){return !TRT[k].c}),L=[];
 if(hasPk('glueck')&&rng()<.5)n=Math.min(3,n+1);
 while(L.length<n&&keys.length){var k=keys.splice(Math.floor(rng()*keys.length),1)[0];if((k=='glut'&&L.indexOf('frost')>=0)||(k=='frost'&&L.indexOf('glut')>=0))continue;L.push(k)}
 if(r!='g'&&rng()<.14)L.push(['blut','glas','last'][Math.floor(rng()*3)]);return L}
function wtr(id){return (RN&&RN.wt&&RN.wt[id])||[]}
function trHas(id,k){return wtr(id).indexOf(k)>=0}
function trHtml(L,sm){if(!L||!L.length)return '<small style=color:#7a6a5a>keine Eigenschaften</small>';return '<small>'+L.map(function(k){var t=TRT[k];return t?'<span style="color:'+(t.c?'#ff6a5a':'#9fe8a0')+'">'+t.n+(sm?'':' <span style=opacity:.7>('+t.d+')</span>')+'</span>':''}).join(' · ')+'</small>'}
var _vWO=wo;wo=function(id){var w=_vWO(id),L=wtr(id);if(!L.length)return w;
 if(L.indexOf('tempo')>=0)w.cd*=.9;if(L.indexOf('last')>=0)w.cd*=1.12;if(L.indexOf('weite')>=0&&w.rng>0)w.rng=Math.round(w.rng*1.15);
 if(!w.el){if(L.indexOf('glut')>=0)w.el='fire';else if(L.indexOf('frost')>=0)w.el='frost'}return w};
var _vAW=addW;addW=function(id,tr){RN.inv=RN.inv||RN.ws.slice();RN.wt=RN.wt||{};
 if(RN.inv.indexOf(id)>=0&&MODE=='world'){var r=rar(id),xp=Math.round(cost()*{g:.08,s:.15,e:.3,l:.6}[r]);RN.xp+=xp;var s='Waffe schon im Besitz: +'+xp+' XP';if(r=='e'||r=='l'){RN.rn=(RN.rn||0)+1;s+=' · <span style=color:#9fe8ff>+1 Wandelrune</span>'}return colW(s)}
 var s=_vAW(id);if(!RN.wt[id]||tr)RN.wt[id]=tr||rollT(id);return s+'<br>'+trHtml(RN.wt[id],1)};
/* Schaden, Treffer, Kills */
var _vWD=wdm;wdm=function(w,m){var d=_vWD(w,m);if(MODE!='world'||!RN||!w||!P)return d;var f=1,L=w.mir?[]:wtr(w.id),K=RN.pk||[];
 if(L.length){if(hasK(L,'wucht'))f*=1.12;if(hasK(L,'blut'))f*=1.3;if(hasK(L,'glas'))f*=1.25;if(hasK(L,'last'))f*=1.25;if(hasK(L,'hatz')&&WTG&&WTG===B&&!B.off)f*=1.15;if(hasK(L,'konter')&&WRIP)f*=1.4;
  if(hasK(L,'echo')&&Math.random()<.12){f*=1.5;if(WTG)burst(WTG.x,WTG.y,6,'#9fe8ff',60)}if(hasK(L,'krit')&&Math.random()<.08){f*=1.8;CRT=CRT||1}}
 if(K.length){if(hasK(K,'zorn')&&P.hp<P.max*.3)f*=1.35;if(PKS.rs>0)f*=1+.06*PKS.rs;if(hasK(K,'jaeger')&&WTG&&((WTG===B&&!B.off)||WTG.el))f*=1.25;
  if(PKS.tz>0){f*=1.5;PKS.tz=0}if(PKS.rch>0){f*=1.6;PKS.rch=0}if(hasK(K,'fern')&&!w.mel)f*=1.2;if(hasK(K,'erst')&&WTG&&WTG.hp>=WTG.max*.999)f*=1.4;if(hasK(K,'praez')&&Math.random()<.1){f*=1.8;CRT=CRT||1}}
 if(RN.elx>0)f*=1.2;return d*f};
function afterHit(w){if(MODE!='world'||!RN||!P||!w||w.mir)return;var L=wtr(w.id);
 if(hasK(L,'leben'))P.hp=Math.min(P.max,P.hp+P.max*.005);if(hasPk('vampir'))P.hp=Math.min(P.max,P.hp+P.max*.006);if(hasK(L,'blut'))P.hp=Math.max(1,P.hp-P.max*.005)}
var _vHW=hitW;hitW=function(w,m){var o=WTG,r=WRIP;WTG=B;WRIP=B&&B.rp>0&&B.st!='trans';try{_vHW(w,m)}finally{WTG=o;WRIP=r}afterHit(w)};
var _vHE=hitEW;hitEW=function(e,w,m){var o=WTG,r=WRIP;WTG=e;WRIP=e&&e.rp>0;try{_vHE(e,w,m)}finally{WTG=o;WRIP=r}afterHit(w)};
function xpMulKill(e){var m=oathMul()*EVXM;if(hasPk('sammler'))m*=1.25;if(P&&P.w&&trHas(P.w.id,'gier'))m*=1.2;return m}
var _vKE=killE;killE=function(e){if(!e||MODE!='world'||!RN||EN.indexOf(e)<0)return _vKE(e);
 if(!e._xm){e._xm=1;e.xp*=xpMulKill(e)}_vKE(e);if(!P)return;var K=RN.pk||[];
 if(hasK(K,'seele')){P.fp=Math.min(P.fpm,P.fp+4);P.hp=Math.min(P.max,P.hp+P.max*.02)}if(P.w&&trHas(P.w.id,'seele'))P.fp=Math.min(P.fpm,P.fp+4);
 if(hasK(K,'rausch')){PKS.rs=Math.min(5,PKS.rs+1);PKS.rst=10}
 if(hasK(K,'ernte')&&Math.random()<.2)pk.push({x:e.x+3,y:e.y,t:12});
 if(hasK(K,'kette')&&KD<2&&state=='play'){KD++;try{rings.push({x:e.x,y:e.y,l:.3});burst(e.x,e.y,14,'#ff9a3a',90);aoeE(e.x,e.y,30,P.w,.6)}catch(er){}KD--}
 if(OW&&e.el&&!e.evg){var ch=.08*(hasPk('glueck')?2:1)*(typeof EV!='undefined'&&EV&&EV.k=='blut'?3:1);if(Math.random()<ch){var id=rndW(rollRar(0));if(id)dropW(e.x,e.y,id)}}};
var _vWF=winFight;winFight=function(){if(MODE=='world'&&RN&&B&&B.f)B.f*=oathMul();_vWF()};
/* Spieler-Werte */
var _vMP=mkP;mkP=function(){var p=_vMP();if(MODE=='world'&&RN&&p){var K=RN.pk||[];
 if(hasK(K,'flasche'))p.fl+=1;if(hasK(K,'ausd')){p.stm=Math.round(p.stm*1.25);p.sta=p.stm}if(hasK(K,'fokus')){p.fpm=Math.round(p.fpm*1.35);p.fp=p.fpm}
 if(hasOath('glas')){p.max=Math.max(1,Math.round(p.max*.6));p.hp=p.max}if(hasOath('durst'))p.fl=Math.min(p.fl,1)}return p};
var _vHU=hurt;hurt=function(d){if(!P||MODE!='world'||!RN)return _vHU(d);var m=1,K=RN.pk||[];
 if(hasK(K,'haut'))m*=.88;if(P.w&&trHas(P.w.id,'glas'))m*=1.2;if(RN.elx>0)m*=.8;
 if(OW){if(hasOath('nacht'))m*=1.25}else{if(hasOath('eisen')&&B&&!B.off)m*=1.2;if(B&&B.mut=='blut')m*=1.1}
 var h=P.hp,pr=QS().parries;_vHU(d*m);if(!P)return;
 if(QS().parries>pr){if(hasK(K,'parade')){P.hp=Math.min(P.max,P.hp+P.max*.1);P.fp=Math.min(P.fpm,P.fp+15);burst(P.x,P.y,12,'#9fe8a0',60)}}
 else if(P.hp<h){if(hasK(K,'rache'))PKS.rch=2;if(hasK(K,'dornen')&&state=='play'){try{hitAt(P.x,P.y,34,P.w,.45)}catch(er){}}
  if(hasOath('gier')&&RN.xp>0){var l=Math.ceil(RN.xp*.05);RN.xp-=l;dn.push({x:P.x,y:P.y-22,v:l,l:.9,c:'#8a6a20'})}
  if(!OW&&B&&B.mut=='blut'&&!B.off&&state=='play')B.hp=Math.min(B.max,B.hp+B.max*.012)}};
/* Zweite Chance */
var _vGO=go;go=function(s){if(s=='lose'&&MODE=='world'&&RN&&P&&state=='play'&&hasPk('chance')&&!RN.chU){RN.chU=1;P.hp=Math.max(1,Math.round(P.max*.2));P.inv=1.6;shake=7;burst(P.x,P.y,30,'#ffd24a',110);snd(220,.8,'triangle',.08,880);
  if(OW)msg('<b style=color:#ffd24a>ZWEITE CHANCE</b><br><small>Einmal pro Rast</small>',2);else{ov.className='';ov.innerHTML='<b style=color:#ffd24a>ZWEITE CHANCE</b>';B.ban=1.4}return}
 if(s=='title'&&typeof evClear=='function')evClear();_vGO(s)};
var _vRS=rest;rest=function(s){if(RN)RN.chU=0;_vRS(s)};
/* ---------- Bodenbeute (Elite-Gegner, Ereignisse) ---------- */
function rollRar(q){var T=[[55,33,10,2],[30,45,21,4],[10,40,40,10]][q||0].slice();if(hasPk('glueck')){T[1]+=T[0]*.3;T[2]+=T[0]*.15;T[0]*=.55}
 var lg=RN.lv>=24||(RN.ng||0)>0||(WB.r>=0&&RG[WB.r]&&RG[WB.r].t>=3);if(!lg){T[2]+=T[3];T[3]=0}var s=T[0]+T[1]+T[2]+T[3],x=Math.random()*s,K=['g','s','e','l'];for(var i=0;i<4;i++){x-=T[i];if(x<=0)return K[i]}return 'g'}
function rndW(r){var P0=lootPool(1)[r]||[],inv=RN.inv||[],nw=P0.filter(function(id){return inv.indexOf(id)<0});var L=nw.length&&Math.random()<.8?nw:P0;return L.length?L[Math.floor(Math.random()*L.length)]:null}
function dropW(x,y,id,tr){LDR.push({x:x,y:y,id:id,tr:tr||null,t:150});snd(1200,.2,'triangle',.05,1800)}
function ldrTick(dt){for(var i=LDR.length-1;i>=0;i--){var o=LDR[i];o.t-=dt;if(o.t<=0){LDR.splice(i,1);continue}
 if(Math.hypot(P.x-o.x,P.y-o.y)<11){LDR.splice(i,1);var s=o.rn?giveR({rn:o.rn}):addW(o.id,o.tr);msg('<b>BEUTE</b><br><small>'+s+'</small>',3.2);snd(900,.25,'triangle',.07,1500);burst(o.x,o.y,18,o.rn?'#9fe8ff':RARC[rar(o.id)],70);hud();save()}}}
function drawLdr(){for(var i=0;i<LDR.length;i++){var o=LDR[i];if(!vis(o.x,o.y,44))continue;var c=o.rn?'#9fe8ff':RARC[rar(o.id)],p=.5+.5*Math.sin(T*4+o.x),bl=o.t<20&&Math.floor(T*6)%2;if(bl)continue;
 cx.fillStyle=ra(c,.1+.08*p);cx.fillRect(o.x-2,o.y-40,5,40);cx.fillStyle=ra(c,.22+.1*p);cx.fillRect(o.x-1,o.y-30,3,30);disc(o.x,o.y,6,ra(c,.18));
 R(o.x-2,o.y-2,5,5,'#0a0a0e');R(o.x-1,o.y-3,3,7,c);R(o.x-3,o.y-1,7,3,c);R(o.x,o.y-1,1,3,'#fff');addL(o.x-camX,o.y-camY-8,24,.8,rgbOf(c),.2)}}
/* ---------- 3 · Pfade: alle 3 Level eine Gabe (1 aus 3) ---------- */
var PRK={haut:{n:'Steinhaut',d:'Du erleidest 12 % weniger Schaden.'},zorn:{n:'Letzter Zorn',d:'Unter 30 % HP: +35 % Schaden.'},rausch:{n:'Blutrausch',d:'Jeder Kill: +6 % Schaden für 10 s (bis 5-fach).'},
 seele:{n:'Seelenhunger',d:'Kills geben 4 FP und 2 % HP.'},kette:{n:'Kettenreaktion',d:'Besiegte Gegner explodieren und verletzen andere.'},jaeger:{n:'Jäger',d:'+25 % Schaden gegen Elite-Gegner und Bosse.'},
 sammler:{n:'Sammler',d:'+25 % XP von Gegnern.'},glueck:{n:'Glückspilz',d:'Doppelte Beutechance, seltenere Funde, mehr Eigenschaften.'},praez:{n:'Präzision',d:'+10 % Chance auf kritische Treffer.'},
 vampir:{n:'Vampir',d:'Jeder Treffer heilt dich ein wenig.'},dornen:{n:'Dornen',d:'Wer dich trifft, wird selbst verletzt.'},parade:{n:'Eiserne Parade',d:'Parrys heilen 10 % HP und geben 15 FP.'},
 chance:{n:'Zweite Chance',d:'Einmal pro Rast: tödlichen Treffer mit 20 % HP überleben.'},flasche:{n:'Flaschenträger',d:'+1 Heilflasche.'},ausd:{n:'Zähigkeit',d:'+25 % Ausdauer.'},
 fokus:{n:'Fokus',d:'+35 % FP.'},tanz:{n:'Klingentanz',d:'Nach einer Rolle: nächster Treffer +50 %.'},rache:{n:'Vergeltung',d:'Nach einem Treffer gegen dich: nächster Angriff +60 %.'},
 glutr:{n:'Glutrolle',d:'Deine Rolle hinterlässt eine Flammenspur.'},ernte:{n:'Ernte',d:'Gegner lassen doppelt so oft Heilfunken fallen.'},fern:{n:'Fernkämpfer',d:'+20 % Schaden mit Bögen und Stäben.'},
 erst:{n:'Erstschlag',d:'+40 % Schaden gegen unverletzte Gegner.'}};
function pkDue(){if(!RN||MODE!='world')return 0;return Math.floor((RN.lv-(RN.pkB||0))/3)-(RN.pkT||0)}
function pkUI(){RN.pk=RN.pk||[];if(!RN.pkO||!RN.pkO.length){RN.pkO=shuf(Object.keys(PRK).filter(function(k){return RN.pk.indexOf(k)<0})).slice(0,3)}
 var h='<div class=vh><b>NEUER PFAD</b><small>Level '+(RN.lv+1)+' · Wähle eine Gabe'+(pkDue()>1?' ('+pkDue()+' offen)':'')+'</small></div>';
 RN.pkO.forEach(function(k){h+='<button class=vc style="--c:#ffd24a" data-k=pk_'+k+'><b>'+PRK[k].n+'</b><small>'+PRK[k].d+'</small></button>'});cls.className='sh vx';cls.innerHTML=h}
function pkTake(k){if(!PRK[k]||!RN.pkO||RN.pkO.indexOf(k)<0)return;RN.pk=RN.pk||[];RN.pk.push(k);RN.pkO=null;RN.pkT=(RN.pkT||0)+1;snd(660,.35,'triangle',.07,1320);save();shrine()}
/* ---------- 4 · Umschmieden am Schrein ---------- */
function frgCost(id){var n=(RN.wrc&&RN.wrc[id])||0;return Math.round(cost()*{g:.3,s:.55,e:.9,l:1.4}[rar(id)]*(1+.35*n))}
function frgUI(note){var h='<div class=vh><b>UMSCHMIEDEN</b><small>Neue Eigenschaften würfeln · XP '+RN.xp+' · Wandelrunen '+(RN.rn||0)+'</small></div>';if(note)h+='<div class=h>'+note+'</div>';
 RN.ws.forEach(function(id,i){var c=frgCost(id);h+='<div class=h>'+colW(WP[id][0])+'<br>'+trHtml(wtr(id))+'</div><button data-k=frg_x'+i+(RN.xp<c?' disabled':'')+'><b>Würfeln</b><br><small>'+c+' XP</small></button><button data-k=frg_r'+i+((RN.rn||0)<1?' disabled':'')+'><b>Mit Rune</b><br><small>1 Wandelrune</small></button>'});
 cls.className='sh vx';cls.innerHTML=h+'<button class=w data-k=frgx>Zurück</button>'}
function frgDo(v){var i=+v[1],id=RN.ws[i];if(!WP[id])return;if(v[0]=='x'){var c=frgCost(id);if(RN.xp<c)return;RN.xp-=c}else{if((RN.rn||0)<1)return;RN.rn--}
 RN.wrc=RN.wrc||{};RN.wrc[id]=(RN.wrc[id]||0)+1;RN.wt=RN.wt||{};RN.wt[id]=rollT(id,null,1);if(P){P.ws=RN.ws.map(wo);P.w=P.ws[P.ci]}snd(180,.35,'sawtooth',.06,90);snd(900,.3,'triangle',.06,1600);save();frgUI(colW(WP[id][0])+' umgeschmiedet!')}
/* ---------- 5 · Schwüre ---------- */
var OATH={glas:{n:'Gläsernes Herz',d:'Max-HP −40 %',x:.6,c:'#9fe8ff'},durst:{n:'Durst',d:'Nur eine Heilflasche',x:.5,c:'#ffb020'},
 eisen:{n:'Eiserne Hüter',d:'Bosse: +50 % HP und +20 % Schaden',x:.4,c:'#c8c8d0'},nacht:{n:'Ewige Nacht',d:'Dunkle Welt · doppelt so viele Ereignisse · Gegner +25 % Schaden',x:.3,c:'#a08aff'},
 gier:{n:'Gier',d:'Jeder Treffer gegen dich kostet 5 % deiner XP',x:.8,c:'#ffd24a'}};
function oathMul(){var m=1;((RN&&RN.oath)||[]).forEach(function(k){if(OATH[k])m+=OATH[k].x});return m}
function oathTxt(){var L=(RN&&RN.oath)||[];return L.length?L.map(function(k){return '<span style="color:'+OATH[k].c+'">'+OATH[k].n+'</span>'}).join(' · ')+' · XP ×'+oathMul().toFixed(1).replace('.',','):''}
var OSEL=[],OCB=null,OBK='pick';
function oathUI(cb,bk){OCB=cb;OBK=bk;OSEL=[];go('oath');oathR()}
function oathR(){var m=1;OSEL.forEach(function(k){m+=OATH[k].x});
 var h='<div class=vh><b>SCHWÜRE</b><small>Freiwillig · Mach die Reise härter und verdiene mehr XP</small></div>';
 Object.keys(OATH).forEach(function(k){var o=OATH[k],on=OSEL.indexOf(k)>=0;h+='<button class="vc'+(on?' on':'')+'" style="--c:'+o.c+'" data-k=oa_'+k+'><b>'+(on?'✓ ':'')+o.n+'</b><small>'+o.d+' · <i>XP +'+Math.round(o.x*100)+' %</i></small></button>'});
 h+='<button class=w data-k=oa_go><b>'+(OSEL.length?'Schwören · XP ×'+m.toFixed(1).replace('.',','):'Ohne Schwur beginnen')+'</b></button><button class=w data-k=oa_bk>Zurück</button>';
 cls.className='vx';cls.style.display='flex';cls.innerHTML=h;ov.className='on';ov.innerHTML=''}
var _vDR=draw;draw=function(){if(state=='oath'){drawTitle();return}_vDR()};
/* ---------- Spielstände übernehmen, neue Läufe ---------- */
function vMig(){if(!RN||MODE!='world')return;RN.wt=RN.wt||{};RN.inv=RN.inv||RN.ws.slice();RN.inv.concat(RN.ws).forEach(function(id){if(WP[id]&&!RN.wt[id])RN.wt[id]=rollT(id)});
 if(RN.pkT==null){RN.pkT=0;RN.pk=RN.pk||[];if(RN.pkB==null)RN.pkB=Math.max(0,RN.lv-3)}if(!RN.oath)RN.oath=[];if(RN.rn==null)RN.rn=0;
 if((RN.ng||0)>0&&!RN.mut&&typeof mutAssign=='function')mutAssign()}
var _vNR=newRun;newRun=function(k){if(typeof evClear=='function')evClear();_vNR(k);if(MODE=='world'&&RN){RN.pkB=0;RN.pkT=0;RN.pk=[];RN.wt={};RN.rn=0;RN.oath=[];RN.mut={};vMig()}};
var _vCW=contWorld;contWorld=function(){if(typeof evClear=='function')evClear();_vCW();vMig()};
/* ---------- Schrein: Pfad-Wahl, Umschmieden, Schwur-Anzeige ---------- */
var _vSH=shrine;shrine=function(){_vSH();if(MODE!='world'||!RN)return;vMig();
 if(pkDue()>0){if(Object.keys(PRK).some(function(k){return RN.pk.indexOf(k)<0})){pkUI();return}RN.pkT++;RN.rn=(RN.rn||0)+1}
 var hs=cls.querySelectorAll('.h');if(hs[1]){var d=document.createElement('div');d.className='h';d.innerHTML='<small>'+[0,1].map(function(i){return trHtml(wtr(RN.ws[i]),1)}).join(' <span style=opacity:.5>|</span> ')+'</small>'+(RN.oath&&RN.oath.length?'<br><small>Schwüre: '+oathTxt()+'</small>':'');var sl=[].slice.call(hs).filter(function(x){return x.innerHTML.indexOf('Slot 1:')>=0})[0];if(sl&&sl.nextSibling)cls.insertBefore(d,sl.nextSibling)}
 if(RN.ow&&RN.ow.bd&&RN.ow.bd[3]){var n=document.createElement('button');n.dataset.k='ngp';n.innerHTML='<b>Neues Spiel+</b><br><small>Zyklus '+((RN.ng||0)+2)+' · neue Welt</small>';var g0=cls.querySelector('[data-k=go]');if(g0)cls.insertBefore(n,g0);else cls.appendChild(n)}
 var b=document.createElement('button');b.dataset.k='frg';b.innerHTML='Umschmieden'+(RN.rn?'<br><small style=color:#9fe8ff>'+RN.rn+' Rune'+(RN.rn>1?'n':'')+'</small>':'');var g=cls.querySelector('[data-k=go]');if(g)cls.insertBefore(b,g);else cls.appendChild(b)};
var _vEQ=eqUI;eqUI=function(){_vEQ();[].slice.call(cls.querySelectorAll('button[data-k^=ew],button[data-k^=es]')).forEach(function(b){var k=b.dataset.k,id=k.slice(0,2)=='ew'?k.slice(2):RN.ws[+k[2]];if(WP[id])b.innerHTML+='<br>'+trHtml(wtr(id),1)})};
var _vUH=uiHandle;uiHandle=function(v){
 if(state=='lvl'&&MODE=='world'&&RN){if(v.slice(0,3)=='pk_'){pkTake(v.slice(3));return 1}
  if(v=='ngp'){cls.className='sh vx';cls.innerHTML='<div class=vh><b>NEUES SPIEL+</b><small>Eine neue Welt entsteht: andere Wege, andere Schätze, stärkere und mutierte Bosse.<br>Level, Waffen, Eigenschaften und Gaben bleiben.</small></div><button class=w data-k=ngp_y><b>Neuen Zyklus beginnen</b></button><button class=w data-k=frgx>Zurück</button>';return 1}
  if(v=='ngp_y'){oathUI(function(){state='win';RN.oath=OSEL.slice();if(typeof evClear=='function')evClear();wHandle('ng');if(typeof mutAssign=='function')mutAssign();save()},'lvl');return 1}if(v=='frg'){frgUI();return 1}if(v.slice(0,4)=='frg_'){frgDo(v.slice(4));return 1}if(v=='frgx'){shrine();return 1}}
 if(state=='pick'&&v=='go_'&&MODE=='world'){oathUI(function(){newRun(PSEL);if(RN){RN.oath=OSEL.slice();save()}},'pick');return 1}
 if(state=='win'&&v=='ng'&&MODE=='world'&&RN){oathUI(function(){state='win';RN.oath=OSEL.slice();if(typeof evClear=='function')evClear();wHandle('ng');if(typeof mutAssign=='function'){mutAssign();var n=Object.keys(RN.mut||{}).length;if(n&&state=='play'&&ov.className=='msg')ov.innerHTML+='<br><small style=color:#c07aff>'+n+' Bosse sind mutiert</small>'}save()},'win');return 1}
 if(state=='oath'){if(v=='oa_go'){var cb=OCB;OCB=null;snd(300,.5,'sawtooth',.06,120);if(cb)cb();return 1}if(v=='oa_bk'){go(OBK);return 1}
  if(v.slice(0,3)=='oa_'){var k=v.slice(3),i=OSEL.indexOf(k);if(i>=0)OSEL.splice(i,1);else if(OATH[k])OSEL.push(k);snd(i>=0?300:520,.1,'square',.04,i>=0?200:800);oathR();return 1}return 1}
 return _vUH(v)};
/* ---------- Ticks ---------- */
function vTick(dt){if(!RN||MODE!='world'||!P||state!='play'||adm||pz)return;
 if(PKS.rst>0){PKS.rst-=dt;if(PKS.rst<=0)PKS.rs=0}if(PKS.rch>0)PKS.rch-=dt;if(PKS.tz>0)PKS.tz-=dt;if(RN.elx>0)RN.elx-=dt;
 var rl=P.roll>0;if(rl&&!PRL){if(hasPk('tanz'))PKS.tz=1.6;if(hasPk('glutr')){PKS.gr=3;PKS.grt=0}}PRL=rl;
 if(PKS.gr>0){PKS.grt-=dt;if(PKS.grt<=0){PKS.grt=.1;PKS.gr--;burst(P.x,P.y+2,7,'#ff7a1f',35);try{hitAt(P.x,P.y,13,P.w,.3)}catch(er){}}}
 if(OW&&!MAPO)ldrTick(dt)}
var _vAT=admTick;admTick=function(dt){_vAT(dt);try{vTick(dt)}catch(er){}};
var _vFU=fxUnder;fxUnder=function(){_vFU();if(OW&&TM)try{drawLdr()}catch(er){}};
/* ---------- Sammlung ---------- */
var _vSam=samHtml;samHtml=function(){var h=_vSam();if(!RN)return h;vMig();var i=h.indexOf('<b>Herausforderungen'),s='';
 s+='<b>Pfad ('+(RN.pk||[]).length+' / '+Object.keys(PRK).length+')</b><p>'+((RN.pk||[]).map(function(k){return '<b style="display:inline;color:#f2d57a">'+PRK[k].n+'</b> – '+PRK[k].d}).join('<br>')||'Noch keine Gaben. Alle 3 Level wählst du am Schrein eine.')+'</p>';
 s+='<b>Schwüre</b><p>'+(oathTxt()||'Keine – wählbar beim neuen Spiel und beim Neuen Spiel+')+'</p>';
 s+='<b>Ausrüstung</b><p>'+RN.ws.map(function(id){return colW(WP[id][0])+': '+trHtml(wtr(id))}).join('<br>')+'<br>Wandelrunen: '+(RN.rn||0)+'</p>';
 var ev=RN.evs||{},en=Object.keys(ev);s+='<b>Welt</b><p>Saat: '+((RN.ow&&RN.ow.seed)?'#'+RN.ow.seed.toString(36).toUpperCase():'Ursprungswelt')+(en.length&&typeof EVD!='undefined'?'<br>Ereignisse erlebt: '+en.map(function(k){return (EVD[k]?EVD[k].n:k)+' ×'+ev[k]}).join(', '):'')+'</p>';
 return i>=0?h.slice(0,i)+s+h.slice(i):h+s};
TIPS.pk='<b>Neuer Pfad!</b> Alle 3 Level wählst du am Schrein eine Gabe. Sie bleibt für immer.';
TIPS.frg='Waffen haben jetzt <b>Eigenschaften</b>. Am Schrein kannst du sie <b>umschmieden</b> – mit XP oder einer <b>Wandelrune</b>.';
var _vTT=tipTick;tipTick=function(dt){_vTT(dt);if(state=='play'&&OW&&RN&&MODE=='world'){if(pkDue()>0)tip('pk');if(RN.wt&&Object.keys(RN.wt).length&&RN.lv>=2)tip('frg')}};
(function(){var st=document.createElement('style');st.textContent=
'#cls.vx{top:7%;bottom:auto;left:4%;right:4%;align-content:flex-start;max-height:91%}'+
'#cls.vx .vh{flex:0 0 100%;text-align:center;color:#f1e7d0;padding:.1em 10% .3em;box-sizing:border-box}#cls.vx .vh b{display:block;font-size:1.45em;color:#ffd24a;letter-spacing:.08em}#cls.vx .vh small{opacity:.75}'+
'#cls.vx button.vc{flex:1 1 100%;text-align:left;padding:.65em .8em;border:1px solid rgba(212,167,58,.45);border-left:5px solid var(--c,#d4a73a);background:linear-gradient(90deg,rgba(40,30,18,.97),rgba(20,15,10,.9))}'+
'#cls.vx button.vc b{display:block;font-size:1.12em;color:var(--c,#ffd24a)}#cls.vx button.vc small{display:block;opacity:.88;margin-top:.15em}#cls.vx button.vc i{font-style:normal;color:#7fe08a}'+
'#cls.vx button.vc.on{border-color:#fff;background:linear-gradient(90deg,rgba(80,62,26,.97),rgba(40,30,14,.92));box-shadow:0 0 .8em rgba(255,210,90,.3)}'+
'body.land #cls.vx button.vc{flex:1 1 45%}body.land #cls.vx{top:2%}';document.head.appendChild(st)})();
