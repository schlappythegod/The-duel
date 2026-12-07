/* ===================== ADMIN-PANEL (erweitert, mit Reitern) ===================== */
var ADM={god:0,inf:0,dmg:0,spd:0,nc:0,frz:0,fps:0,hb:0,ts:1,tab:'held',sel:-1,ph:0,del:0},FPSN={n:0,t:0,v:0},AIMG={},GAL=[0,1,2,3,10,11,12,13,14,15,4,5,6,7,8,9,16,17,18,19,20,21,22];
function admImg(i,p2){var k=i+'_'+(p2?1:0);if(!AIMG[k]){var D=BS[i];AIMG[k]=D.A?artImg(D,p2?1:0,2,0).im.toDataURL():''}return AIMG[k]}
function admT(k,on,l){return '<button data-k="'+k+'" class="tg'+(on?' on':'')+'"><span>'+l+'</span><i>'+(on?'AN':'AUS')+'</i></button>'}
function admB(k,l,dis,cl){return '<button data-k="'+k+'"'+(cl?' class="'+cl+'"':'')+(dis?' disabled':'')+'>'+l+'</button>'}
function admRun(){return !!P&&!!RN&&state!='title'&&state!='pick'&&state!='help'&&state!='win'}
function admW(){return MODE=='world'&&RN&&RN.ow&&!!TM&&admRun()}
function admHtml(){var t=ADM.tab,run=admRun(),W1=admW(),h='<div class=at>'+[['held','Held'],['welt','Welt'],['boss','Bosse'],['kino','Kino'],['sys','System']].map(function(q){return '<button data-k="tab_'+q[0]+'"'+(t==q[0]?' class=on':'')+'>'+q[1]+'</button>'}).join('')+'<button data-k=x class=ax>✕</button></div><div class=ac>';
 if(t=='held'){h+=(run?'':'<p>Starte zuerst ein Spiel, dann wirken die Knöpfe sofort.</p>')+admT('god',ADM.god,'Gottmodus')+admT('inf',ADM.inf,'Unendlich Ausdauer & FP')+admT('dmg',ADM.dmg,'Schaden ×10')+admT('spd',ADM.spd,'Lauftempo ×1,5')+admB('heal','Volle Heilung',!run)+admB('stats','Alle Werte auf 99',!run)+admB('xp','+10.000 XP',!run)+admB('xp2','+100.000 XP',!run)+admB('fl','+5 Heilflaschen',!run)+admB('wmax','Waffen auf Stufe 10',!run)+admB('wpn','Alle Waffen ins Inventar',!W1)+admB('ash','Alle Geisterasche',!run)+admB('wk','Alle Wunder + GLB 40',!run)}
 else if(t=='welt'){if(!W1)h+='<p>Nur im Story-Modus (offene Welt) während eines Spiels.</p>';else h+=admB('fog','Karte ganz aufdecken')+admT('nc',ADM.nc,'Durch Wände gehen')+admB('fb','Alle Feldbosse besiegt')+admB('gl','Alle 9 Gluten (Siegel offen)')+admB('resp','Gegner neu beleben')+admB('clr','Gegner in der Nähe entfernen')+'<b>Teleport · Schreine</b>'+WS.map(function(s){return admB('tps'+s.id,'→ '+s.n,!OW)}).join('')+'<b>Teleport · Hüter-Arenen</b>'+WBA.map(function(a){return admB('tpa'+a.ix,'→ '+BS[a.ix].n,!OW)}).join('')}
 else if(t=='boss'){var fb=state=='play'&&B&&!B.off&&!OW;h+=admB('kill','Boss & Gegner besiegen',state!='play')+admB('p2','Phase 2 erzwingen',!(fb&&!B.p2&&!B.D.mini))+admT('frz',ADM.frz,'Boss einfrieren')+admB('ally','Zufälligen Geist rufen',!(state=='play'&&!OW))+admB('bhp','Boss auf 1 Leben',!fb)+'<b>Galerie · Tippe einen Boss an</b><div class=ag>'+GAL.map(function(i){return '<button data-k="g'+i+'" class="gi'+(ADM.sel==i?' on':'')+'"><img src="'+admImg(i,0)+'" alt=""><small>'+BS[i].n+'</small></button>'}).join('')+'</div>';
  if(ADM.sel>=0){var i=ADM.sel,D=BS[i];h+='<div class=gd><img src="'+admImg(i,ADM.ph&&!D.mini)+'" alt=""><div><b>'+D.n+'</b><small>'+(D.sub||(D.mini?'Feldboss':''))+'</small><small>Kunststil: '+(D.A?D.A.sn:'–')+'</small></div></div>'+(D.mini?'':admB('ph',ADM.ph?'Phase 1 zeigen':'Phase 2 zeigen'))+admB('ci'+i,'Intro-Szene ansehen')+(D.mini?'':admB('cp'+i,'Phase-2-Szene ansehen'))+admB('cd'+i,'Abschied ansehen')+admB('fi'+i,'Jetzt gegen ihn kämpfen',!(W1&&state=='play'&&OW))+admB('sp'+i,'Als Geist rufen',!(state=='play'&&!OW))}}
 else if(t=='kino'){h+=admB('k_wintro','Intro der offenen Welt')+admB('k_end','Ende mit Abspann')+'<b>Boss-Szenen (Intro mit Dialog)</b>'+GAL.map(function(i){return admB('ci'+i,BS[i].n)}).join('')+'<b>Zweite Phase</b>'+GAL.filter(function(i){return !BS[i].mini}).map(function(i){return admB('cp'+i,BS[i].n)}).join('')}
 else h+=admT('fps',ADM.fps,'FPS-Anzeige')+admT('hb',ADM.hb,'Trefferzonen zeigen')+admT('slow',ADM.ts==.5,'Zeitlupe ×0,5')+admT('fast',ADM.ts==2,'Turbo ×2')+admT('mute',mute,'Ton aus')+admB('sv','Spielstand speichern',!run)+admB('del',ADM.del?'Wirklich? Nochmal tippen zum Löschen':'Spielstand löschen',false,ADM.del?'warn':'');
 return h+'</div>'}
function admRender(){var sc=ap.querySelector('.ac'),y=sc?sc.scrollTop:0;ap.innerHTML=admHtml();var n=ap.querySelector('.ac');if(n)n.scrollTop=y}
function admClose(){adm=0;ap.style.display='none'}
function admDo(k){var i,run=admRun();
 if(k=='x'){admClose();return}
 if(k.slice(0,4)=='tab_'){ADM.tab=k.slice(4);ADM.del=0;return}
 if(['god','inf','dmg','spd','nc','frz','fps','hb'].indexOf(k)>=0){ADM[k]=ADM[k]?0:1;return}
 if(k=='slow'){ADM.ts=ADM.ts==.5?1:.5;return}if(k=='fast'){ADM.ts=ADM.ts==2?1:2;return}if(k=='mute'){mute=!mute;return}
 if(k=='heal'&&P){P.hp=P.max;P.fp=P.fpm;P.sta=P.stm;if(P.flm)P.fl=P.flm;else P.fl=Math.max(P.fl,C.fl+Math.floor(RN.st.f/20));hud();return}
 if(k=='stats'&&run){for(var s in RN.st)RN.st[s]=99;if(P){var r=P.hp/P.max;P.max=40+99*8;P.hp=P.max*r;P.fpm=30+99*3;P.fp=P.fpm;P.stm=70+Math.round(99*1.5);P.sta=P.stm;P.spd=C.spd*1.3;P.cm=1/(1+.012*99)}hud();return}
 if(k=='xp'||k=='xp2'){RN.xp+=k=='xp'?10000:100000;hud();return}
 if(k=='fl'){RN.fx=(RN.fx||0)+5;if(P){P.flm=(P.flm||P.fl)+5;P.fl+=5}hud();return}
 if(k=='wmax'){RN.wl=[10,10];hud();return}
 if(k=='wpn'){RN.inv=RN.inv||RN.ws.slice();for(var id in WP)if(RN.inv.indexOf(id)<0)RN.inv.push(id);save();return}
 if(k=='wk'){RN.wk=WORD.slice();RN.st.f=Math.max(RN.st.f,40);if(!RN.wu)RN.wu='spear';save();hud();return}
 if(k=='ash'){RN.ash=GAL.slice();if(RN.ae==null)RN.ae=0;save();return}
 if(k=='fog'){var fg=RN.ow.fg||(RN.ow.fg=[]);for(i=0;i<FGW*FGW;i++)fg[i]=1;return}
 if(k=='fb'){WFB.forEach(function(f){RN.ow.fb[f.id]=1});save();return}
 if(k=='gl'){[0,1,2,10,11,12,13,14,15].forEach(function(b){RN.ow.bd[b]=1;RN.ow.sd['a'+b]=1});GLC=glut();save();return}
 if(k=='resp'){respawnE();return}
 if(k=='clr'){for(i=EN.length-1;i>=0;i--)if(Math.hypot(EN[i].x-P.x,EN[i].y-P.y)<170)EN.splice(i,1);return}
 if(k.slice(0,3)=='tps'||k.slice(0,3)=='tpa'){var tx,ty;if(k[2]=='s'){var sh0=shById(k.slice(3));tx=sh0.x;ty=sh0.y+12}else{var a=WBA.filter(function(q){return q.ix==+k.slice(3)})[0];tx=a.gx;ty=a.gy+18}P.x=tx;P.y=ty;camX=cl(P.x-W/2,0,WW-W);camY=cl(P.y-H*.54,0,WH-H);bul=[];pb=[];burst(P.x,P.y,20,'#9fe8ff',60);admClose();return}
 if(k=='kill'&&state=='play'){EN.slice().forEach(function(e){if(!OW||Math.hypot(e.x-P.x,e.y-P.y)<140)killE(e)});if(!OW&&B&&!B.off)hitBoss(99999);admClose();return}
 if(k=='p2'&&B&&!B.p2){B.hp=Math.min(B.hp,B.max*.5)+.01;admClose();hitBoss(.02,1);return}
 if(k=='bhp'&&B){B.hp=Math.min(B.hp,1);return}
 if(k=='ally'&&state=='play'){admClose();spawnSpirit(GAL[Math.floor(Math.random()*GAL.length)]);return}
 if(k=='ph'){ADM.ph=ADM.ph?0:1;return}
 if(k[0]=='g'&&!isNaN(+k.slice(1))){var gi=+k.slice(1);ADM.sel=ADM.sel==gi?-1:gi;ADM.ph=0;return}
 if(k.slice(0,2)=='ci'){var bi=+k.slice(2);cinema(BS[bi].mini?'mini':'boss',bi);return}
 if(k.slice(0,2)=='cp'){cinema('p2',+k.slice(2));return}
 if(k.slice(0,2)=='cd'){cinema('death',+k.slice(2));return}
 if(k.slice(0,2)=='sp'){admClose();spawnSpirit(+k.slice(2));return}
 if(k.slice(0,2)=='fi'){var fi=+k.slice(2);admClose();if(BS[fi].mini){var f=WFB.filter(function(q){return q.ix==fi})[0];if(f)enterFight('fb',f)}else{var ar=WBA.filter(function(q){return q.ix==fi})[0];if(ar)enterFight('mb',ar)}return}
 if(k=='k_wintro'||k=='k_end'){var kk=k.slice(2),prev=state,had=admRun();admClose();startCut(kk,function(){if(!had){go('title');return}if(prev=='play'){state='play';bn.style.display='block'}else go(prev)},{demo:1});return}
 if(k=='sv'){save();return}
 if(k=='del'){if(!ADM.del){ADM.del=1;return}ADM.del=0;try{localStorage.removeItem('duell_save')}catch(e){}if(state=='title')titleUI();return}}
ab.onclick=function(e){e.stopPropagation();adm=!adm;ap.style.display=adm?'flex':'none';if(adm){ADM.del=0;admRender()}};
ap.onclick=function(e){var el=e.target.closest('button');if(!el||el.disabled)return;e.stopPropagation();ac();admDo(el.dataset.k);if(adm)admRender()};
function admTick(dt){wunTick(dt);npcTick(dt);FPSN.n++;FPSN.t+=dt/((state=='play'&&ADM.ts)||1);if(FPSN.t>=.5){FPSN.v=Math.round(FPSN.n/FPSN.t);FPSN.n=0;FPSN.t=0}
 if(!P)return;if(ADM.inf){P.sta=P.stm;P.fp=P.fpm}
 if(ADM.spd&&!P._sb){P._sb=P.spd;P.spd*=1.5}else if(!ADM.spd&&P._sb){P.spd=P._sb;P._sb=0}
 if(ADM.frz&&B&&!B.off&&state=='play'&&!OW){B.st='rec';B.t=Math.max(B.t||0,.5)}}
function admCirc(x,y,r,c){cx.strokeStyle=c;cx.beginPath();cx.arc(Math.round(x)+.5,Math.round(y)+.5,Math.max(1,r),0,6.283);cx.stroke()}
function admDraw(){wunDraw();if(ADM.hb&&state=='play'&&P){cx.save();cx.lineWidth=1;var ox=OW?-camX:0,oy=OW?-camY:0;admCirc(P.x+ox,P.y+oy,5,'rgba(90,255,130,.95)');if(B&&!B.off&&!OW)admCirc(B.x,B.y,B.r,'rgba(255,80,80,.95)');EN.forEach(function(e){if(Math.abs(e.x-P.x)<W&&Math.abs(e.y-P.y)<H)admCirc(e.x+ox,e.y+oy,e.r,'rgba(255,200,60,.9)')});bul.forEach(function(b){admCirc(b.x+ox,b.y+oy,b.r||3,'rgba(255,120,255,.8)')});cx.restore()}
 if(ADM.fps){var s=FPSN.v+' FPS';cx.font='6px monospace';R(W-25,H-9,24,8,'rgba(0,0,0,.6)');cx.fillStyle=FPSN.v>=50?'#7fff7f':FPSN.v>=30?'#ffe14a':'#ff6a5a';cx.fillText(s,W-23,H-3)}
 if(ADM.god||ADM.ts!=1||ADM.nc){var tg=(ADM.god?'GOTT ':'')+(ADM.nc?'GEIST ':'')+(ADM.ts!=1?('×'+ADM.ts):'');cx.font='5px monospace';cx.fillStyle='rgba(255,210,80,.8)';cx.fillText(tg,2,H-3)}}
