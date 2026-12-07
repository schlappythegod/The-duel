# Patches Teil A: HTML/CSS, Menüs, Zustände, Speichern
PA=[
("#ap button{font:inherit;color:#f1e7d0;background:#3a2e1a;border:1px solid #d4a73a;padding:.5em .8em;text-align:left;cursor:pointer}\n</style>",
 "#ap button{font:inherit;color:#f1e7d0;background:#3a2e1a;border:1px solid #d4a73a;padding:.5em .8em;text-align:left;cursor:pointer}\n"
 "#act{position:absolute;left:50%;transform:translate(-50%,-100%);z-index:5;display:none;font-family:'Courier New',monospace;font-weight:bold;color:#ffe9b0;background:rgba(18,14,9,.9);border:2px solid #d4a73a;padding:.55em 1.1em;cursor:pointer;white-space:nowrap;text-shadow:1px 1px 0 #000}\n"
 "#act:active{background:#3a2e1a}\n"
 "#mp{position:absolute;left:0;z-index:6;display:none;padding:.25em .45em;background:#221c14;color:#ffd24a;border:1px solid #d4a73a;font-family:'Courier New',monospace;font-weight:bold;cursor:pointer}\n"
 "#cls.mp{top:auto;bottom:1%;max-height:39%;align-content:flex-start}\n#cls.mp button{flex:1 1 40%;padding:.55em .3em}\n#cls button:disabled{opacity:.4}\n"
 "#ov.msg{justify-content:flex-start;padding-top:24%}\n.rt{font-size:1.5em;letter-spacing:.08em;color:#f6ecd2;padding:0 .4em}\n"
 ".rt:after{content:'';display:block;height:2px;margin-top:.25em;background:linear-gradient(90deg,transparent,#d4a73a,transparent)}\n</style>"),
('<div id="ap"></div><div id="bn"></div></div>','<div id="ap"></div><div id="bn"></div><button id="act"></button><button id="mp">Karte</button></div>'),
# Sprites: Geisterbilder in Einzelfarbe
("for(k=0;k<4;k++){var dx=[-1,1,0,0][k]","for(k=0;k<(SPC?0:4);k++){var dx=[-1,1,0,0][k]"),
("col=fl?'#fff':(pal[c]||'#888')","col=fl?(SPC||'#fff'):(pal[c]||'#888')"),
# Ziffern skalierbar (kritische Treffer)
("function num(x,y,n,c){var s=String(Math.max(0,Math.round(n)||0));for(var i=0;i<s.length;i++){var g=DG[+s[i]];for(var k=0;k<15;k++)if(g[k]=='1')R(x+i*4+k%3,y+Math.floor(k/3),1,1,c)}}",
 "function num(x,y,n,c,z){z=z||1;var s=String(Math.max(0,Math.round(n)||0));for(var i=0;i<s.length;i++){var g=DG[+s[i]];for(var k=0;k<15;k++)if(g[k]=='1')R(x+(i*4+k%3)*z,y+Math.floor(k/3)*z,z,z,c)}}"),
# HUD-Banner
("(B.off?'<b>'+DGN[RN.dg.n].n+' · Raum '+(RN.dg.r+1)+'/4</b>':'<b>'+B.D.n+'</b>')",
 "(OW?'<b>'+(WB.r>=0?RG[WB.r].n:'')+'</b>':B.off?'<b>'+DGN[RN.dg.n].n+' · Raum '+(RN.dg.r+1)+'/4</b>':'<b>'+B.D.n+'</b>')"),
("'<br><small>Lv '+(RN.lv+1)+' · XP '+RN.xp+'</small>':''}","'<br><small>Lv '+(RN.lv+1)+' · XP '+RN.xp+(MODE=='world'?' · Glut '+GLC+'/5':'')+'</small>':''}"),
# reset(): Arena-Kampf (auch aus der Welt)
("function reset(k,kp){if(k){C=CL[k];RN={bi:0,vit:0,pw:0,ag:0}}P=mkP();","function reset(k,kp){if(k){C=CL[k];RN={bi:0,vit:0,pw:0,ag:0}}OW=0;MAPO=0;P=mkP();"),
("*(MODE=='dungeon'?1+.15*RN.dg.n:1);B={","*(MODE=='dungeon'?1+.15*RN.dg.n:1)*(MODE=='world'&&RN.ow&&RN.ow.f?TF[RN.ow.f.tier]:1);B={"),
("p2:0,dm:0,wk:0,ban:0};mt=[];ln=[];alz=[];EN=[];pk=[];bul=[];pb=[];rings=[];go('play');ov.innerHTML=(D0.mini?'MINI-BOSS ':'HAUPTBOSS ')+(RN.bi+1)+(MODE=='story'?' / '+ENC.length:MODE=='dungeon'?' · Kerker':' · Endlos')+((RN.ng||0)?' · NG+'+RN.ng:'')",
 "p2:0,dm:0,wk:0,ban:0};B.pm=B.max*(D0.mini?.6:.5);B.po=0;B.pt=0;B.rp=0;mt=[];ln=[];alz=[];EN=[];pk=[];bul=[];pb=[];rings=[];sl=[];wv=[];ck=[];gh=[];pl=[];go('play');ov.innerHTML=(MODE=='world'?(D0.mini?'FELDBOSS':ix==3?'LETZTER HÜTER':'HÜTER'):(D0.mini?'MINI-BOSS ':'HAUPTBOSS ')+(RN.bi+1)+(MODE=='story'?' / '+ENC.length:MODE=='dungeon'?' · Kerker':' · Endlos'))+((RN.ng||0)?' · NG+'+RN.ng:'')"),
("if(MODE=='dungeon')dgSetup();hud();if(MODE=='story'&&!D0.mini&&RN.cs!=RN.bi){RN.cs=RN.bi;startCut('boss')}}",
 "if(MODE=='dungeon')dgSetup();if(MODE=='world'&&RN.ow&&RN.ow.ps){var ps=RN.ow.ps;P.hp=Math.max(1,Math.min(P.max,ps.hp));P.fp=Math.min(P.fpm,ps.fp);P.fl=Math.min(P.fl,ps.fl)}hud();if(MODE=='story'&&!D0.mini&&RN.cs!=RN.bi){RN.cs=RN.bi;startCut('boss')}if(MODE=='world'&&!D0.mini&&RN.ow&&!RN.ow.seen[ix]){RN.ow.seen[ix]=1;startCut('boss')}}"),
("function setArena(ix){var a=AR[ARM[ix]!==undefined?ARM[ix]:ix]||AR[0];",
 "function setArena(ix){var a=(MODE=='world'&&RN.ow&&RN.ow.f&&RN.ow.f.ar!=null?AR[RN.ow.f.ar]:null)||AR[ARM[ix]!==undefined?ARM[ix]:ix]||AR[0];"),
("function encIdx(i){if(MODE=='story')return ENC[i];","function encIdx(i){if(MODE=='world')return RN.ow&&RN.ow.f?RN.ow.f.ix:0;if(MODE=='story')return ENC[i];"),
("RN.drop=D.wp&&(!D.mini||Math.random()<.4)?D.wp:null;","RN.drop=D.wp&&(!D.mini||MODE=='world'||Math.random()<.4)?D.wp:null;"),
# Hauptschleife
("if(state=='play'){if(!adm&&!pz){if(hs>0)hs-=dt;else update(dt)}}","if(state=='play'){if(!adm&&!pz&&!MAPO){if(hs>0)hs-=dt;else update(dt)}}"),
("if(VT<=0)go('lvl')}else if(state=='npc')npcUp(dt);","if(VT<=0){if(MODE=='world')fightWon();else go('lvl')}}else if(state=='npc'||state=='talk')npcUp(dt);"),
# Menü-Knöpfe
(" ac();if(state=='title'){if(v=='cont'){if(load())reset()}",
 " ac();if(MAPO){if(v=='mx')closeMap();else if(v.slice(0,2)=='tr')travel(v.slice(2));return}if(wHandle(v))return;\n if(state=='title'){if(v=='cont'){if(load()){if(MODE=='world')contWorld();else reset()}}"),
# go(): neue Zustände, Welt-Tod, Texte
("function go(s){if(s=='lose')RN.dth=(RN.dth||0)+1;",
 "function go(s){if(s=='lose'){RN.dth=(RN.dth||0)+1;if(MODE=='world'&&OW&&RN.ow){if(RN.xp>0){RN.ow.lost={x:P.x,y:P.y,xp:RN.xp};RN.xp=0}else RN.ow.lost=null;RN.ow.f=null;save()}}if(s=='title'){OW=0;MAPO=0}WB.mt=0;if(act)setAct(null);"),
("cls.className=s=='lvl'?'sh':s=='npc'?'np':'';","cls.className=s=='lvl'||s=='shop'||s=='inf'||s=='eq'?'sh':s=='npc'||s=='talk'?'np':'';"),
("title:'DAS DUELL<br>BOSSRUSH<br><br>Wähle den Modus<br><br><small>Guard kurz vor dem Treffer = Parry<br>Heavy halten = aufladen</small>',pick:(MODE=='story'?'STORY-MODUS'",
 "title:'DAS DUELL<br><small>Offene Welt · Bossrush</small><br><br>Wähle den Modus<br><br><small>Parry: Guard kurz vor dem Treffer<br>Haltung brechen = kritischer Treffer</small>',pick:(MODE=='world'?'STORY · OFFENE WELT':MODE=='story'?'STORY-MODUS'"),
("Parry betäubt den Boss<br>","Parry betäubt, dann Konter = kritisch<br>Schwere Treffer brechen die Haltung<br>Welt: Knopf über dem Helden = Rasten, Reden<br>Nebelwände öffnen sich nach den Feldbossen<br>Karte oben links: Reisen zu Schreinen<br>"),
("PC: WASD, Leertaste, Shift, F, R, G, E, Q</small>'};","PC: WASD, Leertaste, Shift, F, R, G, E, Q, X, K</small>'};"),
("ov.innerHTML=(t[s]||'')+(s=='lose'&&MODE=='endless'?",
 "ov.innerHTML=(t[s]||'')+(s=='lose'&&MODE=='world'&&RN.ow?'<br><br><small>'+(RN.ow.f?'Du erwachst vor der Nebelwand.':RN.ow.lost?'Deine '+RN.ow.lost.xp+' XP liegen am Ort deines Todes.':'Du erwachst am letzten Schrein.')+'</small>':'')+(s=='lose'&&MODE=='endless'?"),
("concat([['dungeon','Dungeon','Monster, Drachen, Bosse'],['story','Story','Kapitel &amp; Zwischensequenzen'],['endless','Endlos','Immer stärkere Gegner'],['help','Steuerung','Alle Knöpfe']])",
 "concat([['world','Story','Offene Welt · Hüter &amp; Feldbosse'],['dungeon','Dungeon','Monster, Drachen, Bosse'],['endless','Endlos','Immer stärkere Gegner'],['help','Steuerung','Alle Knöpfe']])"),
("s=='lose'?mk([['retry','Nochmal','Gleicher Gegner'],['new','Neuer Lauf','Zum Titel']])",
 "s=='lose'?(MODE=='world'?mk([['wake','Erwachen',RN.ow&&RN.ow.f?'Vor der Nebelwand':'Am letzten Schrein'],['new','Zum Titel','Spielstand bleibt']]):mk([['retry','Nochmal','Gleicher Gegner'],['new','Neuer Lauf','Zum Titel']]))"),
(" if(s=='lvl')shrine();if(s=='npc'){NM='talk';npc()}}",
 " if(s=='lvl')shrine();if(s=='npc'){NM='talk';npc()}if(s=='talk')talkUI();if(s=='shop')shopUI();if(s=='inf')infUI();if(s=='eq')eqUI();if(s=='loot')lootUI();if(s=='play'&&P)hud()}"),
# Tastatur & Touch
("if(e.key=='g')guardOn()}else if(state=='cut'","if(e.key=='g')guardOn();if((e.key=='x'||e.key=='Enter')&&OW)doAct(IA);if(e.key=='k'&&OW){if(MAPO)closeMap();else openMap()}}else if(state=='cut'"),
(" if(state=='cut'){cutTap();return}if(state!='play')return;"," if(state=='cut'){cutTap();return}if(state!='play'||MAPO)return;"),
("bn.style.top=10.5*S+'px';bn.style.fontSize=3.2*S+'px';cx.imageSmoothingEnabled=false}",
 "bn.style.top=10.5*S+'px';bn.style.fontSize=3.2*S+'px';cx.imageSmoothingEnabled=false;if(act){act.style.fontSize=3.4*S+'px';mp.style.fontSize=3*S+'px';mp.style.top=11*S+'px'}}"),
("else if(k=='kill'&&state=='play'){EN.slice().forEach(function(e){killE(e)});hitBoss(9999)}",
 "else if(k=='kill'&&state=='play'){EN.slice().forEach(function(e){if(!OW||Math.hypot(e.x-P.x,e.y-P.y)<120)killE(e)});hitBoss(9999)}"),
# Mara-Porträt mit beliebiger Palette
("function drawMara(x,y,sc,talk){","function drawMara(x,y,sc,talk,pl2){"),
("sprite(NPCM,NPCP,x-4*sc,y-4*sc,sc,false,null,oy,0,'#0a0a0e');var ey","sprite(NPCM,pl2||NPCP,x-4*sc,y-4*sc,sc,false,null,oy,0,'#0a0a0e');var ey"),
("R(x+5*sc,y+sc-Math.floor(t*10)%3,3,4,'#ff7a1f')}","if(!pl2)R(x+5*sc,y+sc-Math.floor(t*10)%3,3,4,'#ff7a1f')}"),
# Umgebungspartikel folgen der Kamera
("function amb(){var t=A.amb,x=Math.random()*W,y=Math.random()*H;","function amb(){var t=A.amb,ox=OW?camX:0,oy=OW?camY:0,x=ox+Math.random()*W,y=oy+Math.random()*H;"),
("if(t=='snow')pt.push({x:x,y:10,","if(t=='snow')pt.push({x:x,y:oy+10,"),
("else if(t=='ember')pt.push({x:x,y:H-4,","else if(t=='ember')pt.push({x:x,y:oy+H-4,"),
("else if(t=='petal')pt.push({x:10,y:Math.random()*H*.6,","else if(t=='petal')pt.push({x:ox+10,y:oy+Math.random()*H*.6,"),
("else if(t=='rain')pt.push({x:x,y:10,","else if(t=='rain')pt.push({x:x,y:oy+10,"),
("else if(t=='sand')pt.push({x:0,y:y,","else if(t=='sand')pt.push({x:ox,y:y,"),
("else if(t=='ash')pt.push({x:x,y:10,","else if(t=='ash')pt.push({x:x,y:oy+10,"),
("function fxu(dt){var i;if(A&&state=='play')amb();","function fxu(dt){var i;fxUp(dt);if(A&&state=='play'&&!MAPO)amb();"),
# Schrein in der Welt
("var s=RN.st,c=cost(),h='<div class=h><b>SCHREIN</b> · Level '","var s=RN.st,c=cost(),h='<div class=h><b>'+(MODE=='world'&&CSH?CSH.n.toUpperCase():'SCHREIN')+'</b> · Level '"),
("h+='<button class=w data-k=npc>Mara sprechen'+(hasQ()?' (!)':'')+'</button><button class=w data-k=go>'+(RN.last?'Zum Ende':'Weiter')+'</button>';cls.innerHTML=h}",
 "h+=MODE=='world'?'<button data-k=eq>Ausrüstung</button><button data-k=tr>Reisen</button><button data-k=npc>Mara'+(hasQ()?' (!)':'')+'</button><button class=w data-k=go>Aufbrechen</button>':'<button class=w data-k=npc>Mara sprechen'+(hasQ()?' (!)':'')+'</button><button class=w data-k=go>'+(RN.last?'Zum Ende':'Weiter')+'</button>';cls.innerHTML=h}"),
# Veredelung durch Brann
("return{id:id,n:a[0],t:a[1],dmg:a[2],cd:a[3],rng:a[4],el:a[5],","return{id:id,n:a[0],t:a[1],dmg:a[2],cd:a[3],rng:a[4],el:(RN.ie&&RN.ie[id]!=null)?RN.ie[id]:a[5],"),
# Mara: Aufgaben je Modus, Belohnungen in der Welt
("if(r.fl)RN.fx=(RN.fx||0)+1;if(r.wl)RN.wl[RN.ci]=Math.min(10,(RN.wl[RN.ci]||0)+r.wl);if(r.w)RN.drop=r.w;",
 "if(r.fl){RN.fx=(RN.fx||0)+1;if(OW&&P){P.flm=(P.flm||P.fl)+1;P.fl++}}if(r.wl)RN.wl[RN.ci]=Math.min(10,(RN.wl[RN.ci]||0)+r.wl);if(r.w){if(MODE=='world')addW(r.w);else RN.drop=r.w}"),
("return QL.some(function(Q){return !RN.qd[Q.id]&&Q.p()>=Q.g})","return QL.some(function(Q){return qOK(Q)&&!RN.qd[Q.id]&&Q.p()>=Q.g})"),
(" QL.forEach(function(Q){if(n>=3||RN.qd[Q.id])return;n++;var p=Math.min(Q.g,Q.p());h+='<div class=h>'+Q.t+' ('+p+'/'+Q.g+')<br><small>Belohnung: '+rwT(Q.r)+'</small></div>';if(p>=Q.g)h+='<button data-k=q'+Q.id+'><b>Belohnung holen</b></button>'});\n if(!n)h+='<div class=h>Keine weiteren Aufgaben. Du bist eine Legende.</div>';\n h+='<button data-k=talk>",
 " QL.filter(function(Q){return qOK(Q)&&!RN.qd[Q.id]}).sort(function(a,b){return (b.p()>=b.g)-(a.p()>=a.g)}).forEach(function(Q){if(n>=3)return;n++;var p=Math.min(Q.g,Q.p());h+='<div class=h>'+Q.t+' ('+p+'/'+Q.g+')<br><small>Belohnung: '+rwT(Q.r)+'</small></div>';if(p>=Q.g)h+='<button data-k=q'+Q.id+'><b>Belohnung holen</b></button>'});\n if(!n)h+='<div class=h>Keine weiteren Aufgaben. Du bist eine Legende.</div>';\n h+='<button data-k=talk>"),
("return (ix>=0&&HINT[ix])?HINT[ix]:","return (ix>=0&&HINT[ix])?(MODE=='world'?BS[ix].n+' wartet. ':'')+HINT[ix]:"),
("function nextIx(){if(MODE=='story')","function nextIx(){if(MODE=='world'&&WBA.length&&P){var bb=null,bd=1e9;WBA.forEach(function(a){if(RN.ow.bd[a.ix]||(a.ix==3&&GLC<5))return;var d=Math.hypot(P.x-a.gx,P.y-a.gy);if(d<bd){bd=d;bb=a}});return bb?bb.ix:-1}if(MODE=='story')"),
# Neuer Lauf in der offenen Welt
("if(MODE=='dungeon')RN.dg={n:0,r:0,keep:null};if(MODE=='story')startCut('intro',reset);else reset()}",
 "if(MODE=='dungeon')RN.dg={n:0,r:0,keep:null};if(MODE=='world'){RN.ow=newOW();RN.inv=C.ws.slice();GLC=0;startCut('wintro',function(){genWorld();var s0=shById('s0');respawnE();enterWorld(s0.x,s0.y+12,1);save()})}else if(MODE=='story')startCut('intro',reset);else reset()}"),
# Gegner: Ausrufezeichen beim Bemerken
("if(e.stun>0)R(e.x+(Math.random()-.5)*10,e.y-e.r,2,2,'#ffe14a')}","if(e.stun>0)R(e.x+(Math.random()-.5)*10,e.y-e.r,2,2,'#ffe14a');if(e.al>0){R(e.x-1,e.y-e.r-14,2,5,'#ffd24a');R(e.x-1,e.y-e.r-8,2,2,'#ffd24a')}}"),
]
