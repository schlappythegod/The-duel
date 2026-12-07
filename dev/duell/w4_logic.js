/* ---------- Welt-Logik ---------- */
function newOW(){return{sh:'s0',sd:{s0:1},bd:{},fb:{},it:{},fg:[],seen:{},nt:{},nq:{},sp:{},pf:0,lost:null,f:null,ps:null,cd:0}}
function fixOW(o){var n=newOW();o=o||{};for(var k in n)if(o[k]==null)o[k]=n[k];return o}
function glut(){var n=0,b=RN.ow&&RN.ow.bd||{};for(var k in b)if(+k!=3)n++;return n}
function fbN(){return Object.keys(RN.ow&&RN.ow.fb||{}).length}
function qOK(Q){return !(Q.dg&&MODE!='dungeon')&&!(Q.wo&&MODE!='world')}
function gateNeed(a){var t=0,d=0;WFB.forEach(function(f){if(f.r==a.r){t++;if(RN.ow.fb[f.id])d++}});return[d,t]}
function fogOn(i){var b=FOGB[i];return b>=0&&!RN.ow.bd[b]}
function sol(x,y){if(x<0||y<0||x>=WW||y>=WH)return 1;if(ADM.nc)return 0;var i=(y>>3)*WN+(x>>3),v=SOL[i];return v==1||(v==2&&fogOn(i))||(v==3&&GLC<NGL)}
function sol2(x,y,r){return sol(x-r,y-r)||sol(x+r,y-r)||sol(x-r,y+r)||sol(x+r,y+r)}
function fixPos(o,ox,oy,r,yo){yo=yo||0;if(sol2(ox,oy+yo,r))return;var dx=o.x-ox,dy=o.y-oy,n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/3)),x=ox,y=oy,sx=dx/n,sy=dy/n;
 for(var k=0;k<n;k++){if(!sol2(x+sx,y+yo,r))x+=sx;if(!sol2(x,y+sy+yo,r))y+=sy}o.x=x;o.y=y}
function vis(x,y,m){m=m||16;return x>camX-m&&x<camX+W+m&&y>camY-m&&y<camY+H+m+8}
function shOn(s){return s.ab==null||!!RN.ow.bd[s.ab]}
function shById(id){for(var i=0;i<WS.length;i++)if(WS[i].id==id)return WS[i];return WS[0]}
function msg(h,t){ov.className='msg';ov.innerHTML=h;WB.mt=t||2}
function setAct(ia){IA=ia;var s=ia&&state=='play'&&!MAPO?ia.t:'';if(act&&act._t!==s){act._t=s;act.textContent=s;act.style.display=s?'block':'none'}}
function respawnE(){var tf=[1,1.3,1.7][DIF]*(1+.6*(RN.ng||0));WENL=WEN.map(function(d){var T0=ET[d.t],m=[1.4,2.4,3.6,5,6.5][d.tr]*tf*(d.el?2.4:1);
  return{t:d.t,x:d.x,y:d.y,hx:d.x,hy:d.y,hp:T0.hp*m,max:T0.hp*m,r:T0.r+(d.el?2:0),dm:T0.dmg*(1.1+.45*d.tr)*(d.el?1.3:1),xp:T0.xp*(1+1.1*d.tr)*(d.el?3:1)*[1,1.2,1.5][DIF],st:'walk',tm:1,dx:0,dy:1,fl:0,wk:Math.random()*6,sp:0,el:d.el,ag:0,wt:Math.random()*2,tx:d.x,ty:d.y}});
 WENL.ok=1;if(OW)EN=WENL}
function enterWorld(x,y,full){genWorld();OW=1;MODE='world';OBS=[];RN.ow=fixOW(RN.ow);GLC=glut();P=mkP();P.flm=P.fl;P.w=P.ws[P.ci];P.x=x;P.y=y;P.fx=0;P.fy=1;
 var ps=RN.ow.ps;if(!full&&ps){P.hp=Math.max(1,Math.min(P.max,ps.hp));P.fp=Math.min(P.fpm,ps.fp);P.fl=Math.min(P.flm,ps.fl)}
 B={D:WDB,r:1,x:-300,y:-300,hp:1e9,max:1e9,ix:-1,f:1,st:'rec',t:1e9,T0:1,fl:0,tx:0,ty:0,dx:0,dy:1,kind:0,lk:-1,n:0,p2:0,dm:0,wk:0,ban:0,off:1,po:0,pm:0};
 mt=[];ln=[];alz=[];bul=[];pb=[];rings=[];pk=[];sl=[];wv=[];ck=[];gh=[];pl=[];joy=null;hg=-1;hh=-1;MAPO=0;
 if(!WENL.ok||full)respawnE();EN=WENL;
 camX=cl(P.x-W/2,0,WW-W);camY=cl(P.y-H*.54,0,WH-H);WB.r=-1;WB.mt=0;go('play');ov.innerHTML=''}
function contWorld(){genWorld();RN.ow=fixOW(RN.ow);RN.inv=RN.inv||RN.ws.slice();GLC=glut();RN.ow.f=null;RN.ow.ps=null;var s=shById(RN.ow.sh);respawnE();enterWorld(s.x,s.y+12,1)}
function enterFight(k,o){var rx,ry;if(k=='fb'){var a=Math.atan2(P.y-o.y,P.x-o.x);rx=o.x+Math.cos(a)*58;ry=o.y+Math.sin(a)*58;if(sol2(rx,ry+2,3)){rx=P.x;ry=P.y}}else{rx=o.gx;ry=o.gy+4}
 RN.ow.f={k:k,id:k=='fb'?o.id:o.ix,ix:o.ix,tier:o.tier,ar:k=='fb'?RG[o.r].ar:null,rx:rx,ry:ry};RN.ow.ps={hp:P.hp,fp:P.fp,fl:P.fl};setAct(null);joy=null;hg=-1;hh=-1;MAPO=0;reset()}
function addW(id){RN.inv=RN.inv||RN.ws.slice();if(RN.inv.indexOf(id)<0){RN.inv.push(id);return 'Neue Waffe: <b>'+WP[id][0]+'</b><br><small>Ausrüsten am Schrein</small>'}RN.xp+=150;return 'Waffe schon im Besitz: +150 XP'}
function giveR(r){var s='';if(r.xp){RN.xp+=r.xp;s='+'+r.xp+' XP'}
 if(r.fl){RN.fx=(RN.fx||0)+1;if(P&&OW){P.flm=(P.flm||P.fl)+1;P.fl++}s='+1 Heilflasche (Maximum)'}
 if(r.wl||r.up){var n=r.wl||1;if((RN.wl[RN.ci]||0)<10){RN.wl[RN.ci]=Math.min(10,(RN.wl[RN.ci]||0)+n);s=wo(RN.ws[RN.ci]).n+' +'+RN.wl[RN.ci]}else{RN.xp+=200;s='+200 XP'}}
 if(r.w)s=addW(r.w);hud();return s}
function fightWon(){var f=RN.ow.f||{k:'fb',id:'?',tier:0},D=B.D,L=[],ix=B.ix;RN.ow.ps={hp:P.hp,fp:P.fp,fl:P.fl};
 if(f.k=='fb')RN.ow.fb[f.id]=1;else{RN.ow.bd[ix]=1;GLC=glut();RN.ow.sd['a'+ix]=1}
 if(ix==3&&f.k=='mb'){RN.ow.f=null;save();startCut('end',function(){go('win')});return}
 L.push('<b>'+(f.k=='fb'?'FELDBOSS BESIEGT':'HÜTER BESIEGT')+'</b>');L.push(D.n);
 if(f.k=='mb')L.push('<span style=color:#ffb347>Glut erhalten · '+GLC+' / '+NGL+'</span>'+(GLC==NGL?'<br><small>Das Siegel des Flammenthrons ist gebrochen!</small>':''));
 L.push('<small>+'+RN.gx+' XP</small>');if(RN.an!=null&&BS[RN.an]){L.push('<span style=color:#9fe8ff>✦ Geisterasche gebunden: '+BS[RN.an].n+'</span><br><small>Am Schrein ausrüsten, im Bosskampf rufen</small>')}if(RN.drop){L.push(addW(RN.drop));RN.drop=null}
 save();go('loot');ov.innerHTML=L.join('<br>')}
function leaveFight(){var f=RN.ow.f||{rx:WS[0].x,ry:WS[0].y+12};RN.ow.f=null;enterWorld(f.rx,f.ry);RN.ow.cd=1.6}
function wake(){var f=RN.ow.f,x,y;RN.ow.f=null;RN.ow.ps=null;if(f){x=f.rx;y=f.ry}else{var s=shById(RN.ow.sh);x=s.x;y=s.y+12}respawnE();enterWorld(x,y,1);RN.ow.cd=2.2;save()}
function rest(s){RN.ow.sh=s.id;RN.ow.ps=null;P.hp=P.max;P.fp=P.fpm;P.fl=P.flm;respawnE();bul=[];pb=[];CSH=s;snd(400,.4,'triangle',.06,800);burst(s.x,s.y-4,20,'#ffd24a',60);save();go('lvl')}
function leaveShrine(){var x=P.x,y=P.y;RN.ci=P.ci;P=mkP();P.flm=P.fl;P.w=P.ws[P.ci];P.x=x;P.y=y;P.fy=1;go('play')}
function travel(id){if(AGG){msg('<b>REISEN NICHT MÖGLICH</b><br><small>Gegner in der Nähe</small>',1.8);return}var s=shById(id);closeMap();P.x=s.x;P.y=s.y+12;camX=cl(P.x-W/2,0,WW-W);camY=cl(P.y-H*.54,0,WH-H);RN.ow.cd=1.2;bul=[];pb=[];snd(300,.5,'sine',.05,900);burst(P.x,P.y,20,'#ffd24a',60)}
function openMap(){if(!OW||state!='play')return;MAPO=1;joy=null;setAct(null);var h='<div class=h><small><span style=color:#ffd24a>■</span> Schrein · <span style=color:#e03020>■</span> Hüter · <span style=color:#ff8a5a>■</span> Feldboss · <span style=color:#6aff8a>■</span> Person</small></div>',n=0;
 WS.forEach(function(s){if(RN.ow.sd[s.id]&&shOn(s)){n++;h+='<button data-k=tr'+s.id+'>'+s.n+'</button>'}});cls.innerHTML=h+(n?'':'<div class=h>Noch keine Schreine entdeckt</div>')+'<button class=w data-k=mx>Karte schließen</button>';cls.className='mp';cls.style.display='flex';ov.className='';ov.innerHTML=''}
function closeMap(){MAPO=0;cls.style.display='none';cls.className=''}
function takeItem(it){RN.ow.it[it.id]=1;var s=giveR(it.c);msg('<b>GEFUNDEN</b><br><small>'+s+'</small>',2.4);snd(800,.2,'triangle',.06,1300);burst(it.x,it.y,14,'#ffd24a',60);save()}
function doAct(ia){if(!ia||state!='play'||MAPO)return;ac();if(ia.k=='sh')rest(ia.o);else if(ia.k=='np')talk(ia.o);else if(ia.k=='fg'){var gn=gateNeed(ia.o);if(gn[0]<gn[1]){msg('<b>VERSIEGELT</b><br><small>Besiege zuerst die Feldbosse dieses Landes ('+gn[0]+'/'+gn[1]+')</small>',2.6);snd(150,.4,'sawtooth',.05,90);return}if(ia.o.ix==3&&GLC<NGL)return;enterFight('mb',ia.o)}else if(ia.k=='se'){msg('<b>DAS SIEGEL HÄLT</b><br><small>Es verlangt alle '+NGL+' Gluten der Hüter. Du trägst '+GLC+'.</small>',2.6);snd(150,.4,'sawtooth',.05,90)}}
/* Gegner-Steuerung in der Welt: false = Kampf-KI überspringen */
function wE(e,d,dt){if(e.al>0)e.al-=dt;
 if(Math.abs(e.x-camX-W/2)>W*1.05||Math.abs(e.y-camY-H/2)>H*.95){if(e.ag||e.hp<e.max||e.x!=e.hx||e.y!=e.hy){e.ag=0;e.x=e.hx;e.y=e.hy;e.hp=e.max;e.st='walk';e.burn=0;e.slow=0;e.stun=0}return false}
 if(!e.ag){var rr=ET[e.t].ai=='r'?92:72;if((d<rr&&RN.ow.cd<=0)||e.hp<e.max){e.ag=1;e.al=.8;e.tm=.45;e.st='walk';return true}
  e.fl-=dt;e.wk+=dt*3;e.wt-=dt;if(e.wt<=0){e.wt=1.5+Math.random()*2.5;var a=Math.random()*6.283,rd=Math.random()*20;e.tx=e.hx+Math.cos(a)*rd;e.ty=e.hy+Math.sin(a)*rd}
  var tx=e.tx-e.x,ty=e.ty-e.y,tl=Math.hypot(tx,ty),ox=e.x,oy=e.y;if(tl>1.5){var s=ET[e.t].spd*.35*dt;e.x+=tx/tl*s;e.y+=ty/tl*s;e.dx=tx/tl;e.dy=ty/tl}if(ET[e.t].ai!='s')fixPos(e,ox,oy,3,1);e.st='walk';return false}
 if(Math.hypot(e.x-e.hx,e.y-e.hy)>150&&d>70){e.ag=0;e.hp=e.max;e.tx=e.hx;e.ty=e.hy;e.wt=5;return false}
 return true}
function worldUp(dt){var i,d,s,ia=null,bd=1e9;
 camX+=(cl(P.x-W/2,0,WW-W)-camX)*Math.min(1,dt*7);camY+=(cl(P.y-H*.54,0,WH-H)-camY)*Math.min(1,dt*7);
 var r=RGN[(cl(P.y,0,WH-1)>>3)*WN+(cl(P.x,0,WW-1)>>3)];
 if(r!==WB.r){WB.r=r;A=Object.assign({pa:'#3a2a2a',pb:'#3f2d2d'},AR[RG[r].ar]);hud();if(T-(WB.lt[r]||-99)>45){WB.lt[r]=T;msg('<div class=rt>'+RG[r].n+'</div><small>Empfohlen ab Level '+RG[r].lv+'</small>',3)}}
 WB.fq-=dt;if(WB.fq<=0){WB.fq=.25;var gx=P.x/64|0,gy=P.y/64|0,fg=RN.ow.fg;for(var yy=gy-2;yy<=gy+2;yy++)for(var xx=gx-2;xx<=gx+2;xx++)if(xx>=0&&yy>=0&&xx<FGW&&yy<FGW)fg[yy*FGW+xx]=1}
 AGG=0;for(i=0;i<EN.length;i++){var e=EN[i];if(e.ag&&Math.abs(e.x-P.x)<170&&Math.abs(e.y-P.y)<210){AGG=1;break}}
 if(RN.ow.cd>0)RN.ow.cd-=dt;
 for(i=0;i<WS.length;i++){s=WS[i];if(!shOn(s))continue;d=Math.hypot(P.x-s.x,P.y-s.y);if(d<46&&!RN.ow.sd[s.id]){RN.ow.sd[s.id]=1;msg('<b>SCHREIN ENTDECKT</b><br><small>'+s.n+'</small>',2.4);snd(500,.5,'triangle',.06,1000);save()}if(d<17&&d<bd){bd=d;ia={k:'sh',o:s,t:'Rasten · '+s.n}}}
 for(i=0;i<WNP.length;i++){s=WNP[i];d=Math.hypot(P.x-s.x,P.y-s.y);if(d<17&&d<bd){bd=d;ia={k:'np',o:s,t:'Sprechen · '+s.n}}}
 for(i=0;i<WBA.length;i++){s=WBA[i];if(RN.ow.bd[s.ix])continue;d=Math.hypot(P.x-s.gx,P.y-s.gy);if(d<15&&d<bd){bd=d;var gn=gateNeed(s);ia={k:'fg',o:s,t:gn[0]<gn[1]?'Versiegelt · '+gn[0]+'/'+gn[1]+' Feldbosse':'Nebelwand betreten'}}}
 if(GLC<NGL){d=Math.hypot(P.x-SEAL.x,P.y-SEAL.y);if(d<27&&d<bd){bd=d;ia={k:'se',t:'Siegel · '+GLC+' / '+NGL+' Gluten'}}}
 for(i=0;i<WI.length;i++){s=WI[i];if(!RN.ow.it[s.id]&&Math.hypot(P.x-s.x,P.y-s.y)<9)takeItem(s)}
 if(RN.ow.lost&&Math.hypot(P.x-RN.ow.lost.x,P.y-RN.ow.lost.y)<11){RN.xp+=RN.ow.lost.xp;msg('<b>XP ZURÜCKGEWONNEN</b><br><small>+'+RN.ow.lost.xp+'</small>',2);RN.ow.lost=null;snd(700,.3,'triangle',.06,1200);hud();save()}
 WBA.forEach(function(a){var g2=gateNeed(a);FGS[a.ix]=g2[0]<g2[1]||(a.ix==3&&GLC<NGL)});setAct(ia);if(WB.mt>0){WB.mt-=dt;if(WB.mt<=0){ov.innerHTML='';ov.className=''}}
 if(RN.ow.cd<=0)for(i=0;i<WFB.length;i++){s=WFB[i];if(!RN.ow.fb[s.id]&&Math.hypot(P.x-s.x,P.y-s.y)<34){enterFight('fb',s);return}}}
/* ---------- Personen, Händler, Schmied, Ausrüstung ---------- */
function npcBadge(n){return n.fn=='mara'?hasQ():n.fn=='q'?(!RN.ow.nq[n.id]&&n.q.p()>=n.q.g):n.fn=='gift'?!RN.ow.nq[n.id]:false}
function talk(n){TN=n;if(n.fn=='mara'){MBK='play';go('npc');return}go('talk')}
function talkUI(){var n=TN,L=n.L,h='<div class=h><b>'+n.n+'</b> · '+n.s+'</div><div class=h id=nt></div>';NT.full=L[(RN.ow.nt[n.id]||0)%L.length];NT.t=0;
 if(n.fn=='shop')h+='<button data-k=shop><b>Handeln</b></button>';
 if(n.fn=='inf')h+='<button data-k=inf><b>Waffe veredeln</b></button>';
 if(n.fn=='gam')h+='<button data-k=gam><b>Glücksspiel</b><br><small>250 XP</small></button>';
 if(n.fn=='gift'&&!RN.ow.nq[n.id])h+='<button data-k=gf><b>Geschenk annehmen</b></button>';
 if(n.fn=='q'&&!RN.ow.nq[n.id]){var q=n.q,p=Math.min(q.g,q.p());h+='<div class=h>Aufgabe: '+q.t+' ('+p+'/'+q.g+')<br><small>Belohnung: '+rwT(q.r)+'</small></div>';if(p>=q.g)h+='<button data-k=qr><b>Belohnung holen</b></button>'}
 h+='<button data-k=tk>Reden</button><button class=w data-k=bye>Zurück</button>';cls.innerHTML=h}
function shopUI(){var h='<div class=h><b>GEROLD</b> · Händler · Deine XP: '+RN.xp+'</div>';SHOP.forEach(function(it,i){var b=RN.ow.sp[i]||0,own=it.k=='w'&&(RN.inv||[]).indexOf(it.w)>=0,so=(it.mx&&b>=it.mx)||own,w=it.k=='w'?WP[it.w]:null;
  h+='<button data-k=b'+i+(so||RN.xp<it.c?' disabled':'')+'><b>'+(w?w[0]:it.n)+'</b><br><small>'+(w?WT[w[1]]+(w[5]?' · '+EL[w[5]]:''):it.d)+'</small><br>'+(so?'verkauft':it.c+' XP')+'</button>'});cls.innerHTML=h+'<button class=w data-k=sb>Zurück</button>'}
function buy(i){var it=SHOP[i];if(!it||RN.xp<it.c)return;var b=RN.ow.sp[i]||0;if(it.mx&&b>=it.mx)return;if(it.k=='w'&&(RN.inv||[]).indexOf(it.w)>=0)return;RN.xp-=it.c;RN.ow.sp[i]=b+1;var s=giveR(it.k=='fl'?{fl:1}:it.k=='up'?{up:1}:{w:it.w});snd(600,.2,'triangle',.06,1000);save();shopUI();msg('<small>'+s+'</small>',1.6)}
function infUI(){var w=P.ws[P.ci],h='<div class=h><b>BRANN</b> · Veredeln · XP: '+RN.xp+'</div><div class=h>Aktive Waffe: <b>'+w.n+'</b>'+(w.el?' ['+EL[w.el]+']':'')+'</div>';
 ['fire','frost','light','blood',''].forEach(function(e){h+='<button data-k=x'+(e||'n')+(e&&RN.xp<500?' disabled':'')+'><b>'+(e?EL[e]:'Ohne Element')+'</b><br><small>'+(e?'500 XP':'kostenlos')+'</small></button>'});cls.innerHTML=h+'<button class=w data-k=xb>Zurück</button>'}
function infuse(e){var id=RN.ws[P.ci];if(e&&RN.xp<500)return;if(e)RN.xp-=500;RN.ie=RN.ie||{};RN.ie[id]=e;P.ws=RN.ws.map(wo);P.w=P.ws[P.ci];snd(300,.4,'sawtooth',.05,900);burst(P.x,P.y,16,e?EC[e]:'#fff',60);save();hud();infUI()}
function gamble(){if(RN.xp<250){NT.full='Pip: Ohne 250 XP kein Spiel, Freundchen!';NT.t=0;return}RN.xp-=250;var r=Math.random(),pool=['pip','ros','kno','irr','stn','nab','glu','ax0','gs0','sp0'].filter(function(w){return (RN.inv||[]).indexOf(w)<0}),s;
 if(r<.3&&pool.length)s=addW(pool[Math.floor(Math.random()*pool.length)]);else if(r<.5)s=giveR({xp:600});else if(r<.6&&!RN.ow.pf){RN.ow.pf=1;s=giveR({fl:1})}else if(r<.72)s=giveR({up:1});else s='Nichts! Pip lacht.';
 NT.full='Pip: '+s.replace(/<[^>]+>/g,' ');NT.t=0;snd(r<.72?800:120,.3,'triangle',.06,r<.72?1300:60);save();hud();var el=cls.querySelector('[data-k=gam]');if(el)el.disabled=RN.xp<250}
function eqUI(){RN.inv=RN.inv||RN.ws.slice();var h='<div class=h><b>AUSRÜSTUNG</b> · Slot wählen, dann Waffe</div>';
 [0,1].forEach(function(i){var w=wo(RN.ws[i]);h+='<button data-k=es'+i+(ES==i?' class=on':'')+'><small>Slot '+(i+1)+'</small><br><b>'+w.n+'</b> +'+(RN.wl[i]||0)+'</button>'});
 var L=RN.inv.filter(function(id){return RN.ws.indexOf(id)<0});if(!L.length)h+='<div class=h><small>Keine weiteren Waffen. Finde mehr in der Welt.</small></div>';
 L.forEach(function(id){var w=wo(id);h+='<button data-k=ew'+id+'><b>'+w.n+'</b> +'+((RN.wlv||{})[id]||0)+'<br><small>'+WT[w.t]+(w.el?' · '+EL[w.el]:'')+' · '+w.dmg+'</small></button>'});cls.innerHTML=h+'<button class=w data-k=eb>Zurück zum Schrein</button>'}
function equip(id){RN.wlv=RN.wlv||{};var s=ES;RN.wlv[RN.ws[s]]=RN.wl[s]||0;RN.ws[s]=id;RN.wl[s]=RN.wlv[id]||0;if(P){P.ws=RN.ws.map(wo);P.w=P.ws[P.ci]}snd(500,.12,'square',.05,900);save();eqUI()}
function lootUI(){cls.innerHTML=mk([['lw','Weiter','Zurück in die Welt']])}
/* Knöpfe der Welt-Menüs; true = erledigt */
function wHandle(v){var n=TN,s;
 if(state=='talk'){if(v=='tk'){RN.ow.nt[n.id]=(RN.ow.nt[n.id]||0)+1;talkUI()}else if(v=='shop')go('shop');else if(v=='inf')go('inf');else if(v=='gam')gamble();
  else if(v=='gf'){RN.ow.nq[n.id]=1;s=giveR(n.r);save();talkUI();NT.full=n.n+': '+n.gl+'  ('+s.replace(/<[^>]+>/g,' ')+')';NT.t=0}
  else if(v=='qr'){RN.ow.nq[n.id]=1;s=giveR(n.q.r);save();talkUI();NT.full=n.n+': Gut gemacht. '+s.replace(/<[^>]+>/g,' ');NT.t=0}else go('play');return 1}
 if(state=='shop'){if(v=='sb')go('talk');else buy(+v.slice(1));return 1}
 if(state=='inf'){if(v=='xb')go('talk');else infuse(v=='xn'?'':v.slice(1));return 1}
 if(state=='eq'){if(v=='eb')go('lvl');else if(v=='es0'||v=='es1'){ES=+v[2];eqUI()}else if(v.slice(0,2)=='ew')equip(v.slice(2));return 1}
 if(state=='loot'){leaveFight();return 1}
 if(state=='lose'&&v=='wake'){wake();return 1}
 if(state=='lvl'&&MODE=='world'){if(v=='go'){leaveShrine();return 1}if(v=='eq'){ES=RN.ci||0;go('eq');return 1}if(v=='tr'){leaveShrine();openMap();return 1}if(v=='npc'){MBK='lvl';go('npc');return 1}}
 if(state=='npc'&&v=='back2'){go(MBK=='play'&&MODE=='world'?'play':'lvl');return 1}
 if(state=='win'&&v=='ng'&&MODE=='world'){RN.ng=(RN.ng||0)+1;RN.ow=newOW();GLC=0;var s0=shById('s0');respawnE();enterWorld(s0.x,s0.y+12,1);save();return 1}
 return 0}
act.onclick=function(e){e.stopPropagation();doAct(IA)};
mp.onclick=function(e){e.stopPropagation();ac();if(MAPO)closeMap();else openMap()};
