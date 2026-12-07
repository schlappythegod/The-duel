PE=[
("if(p2&&D.f2)p2f(b,D,sc,mw,mh2);","if(p2&&D.f2&&!D.A)p2f(b,D,sc,mw,mh2);"),
("function sword(){var hx=b.x+mw*sc*.39,hy=b.y+sc;","function sword(){var hq=D.A?artHand(b,D,ox,oy):null,hx=hq?hq[0]:b.x+mw*sc*.39,hy=hq?hq[1]:b.y+sc;"),
("bodyDraw(b,D,sc,mw,mh2,ox,oy,pal,fl,tel,p2);","_bec=fl?'#ffffff':(p2?(tel&&Math.floor(T*16)%2?'#ffe14a':(D.A&&D.A.ec2||'#ff3b2f')):(D.A&&D.A.ec||D.ec));_bsp=b.sp||0;bodyDraw(b,D,sc,mw,mh2,ox,oy,pal,fl,tel,p2);_bsp=0;"),
("var ec=fl?'#fff':(p2?(tel&&Math.floor(T*16)%2?'#ffe14a':'#ff3b2f'):D.ec);R(ox+D.e1*sc+(b._ox||0),oy+D.er*sc+1+(b._oy||0),sc,2,ec);R(ox+D.e2*sc+(b._ox||0),oy+D.er*sc+1+(b._oy||0),sc,2,ec);",
 "if(!D.A){var ec=fl?'#fff':(p2?(tel&&Math.floor(T*16)%2?'#ffe14a':'#ff3b2f'):D.ec);R(ox+D.e1*sc+(b._ox||0),oy+D.er*sc+1+(b._oy||0),sc,2,ec);R(ox+D.e2*sc+(b._ox||0),oy+D.er*sc+1+(b._oy||0),sc,2,ec)}"),
("if(VT<=0){if(MODE=='world')fightWon();else go('lvl')}","if(VT<=0){VT=99;deathCut(function(){if(MODE=='world')fightWon();else go('lvl')})}"),
]
PE+=[
("var dt=Math.min(.05,(t-last)/1000);last=t;","var dt=Math.min(.05,(t-last)/1000)*(state=='play'&&ADM.ts||1);last=t;"),
("fxu(dt);draw();requestAnimationFrame(loop)}","fxu(dt);admTick(dt);sumTick();draw();admDraw();requestAnimationFrame(loop)}"),
("function hurt(d){if(P.inv>0)return;","function hurt(d){if(P.inv>0||ADM.god)return;"),
("function hitBoss(d,q){if(B.off)return;","function hitBoss(d,q){if(B.off)return;if(ADM.dmg)d*=10;"),
("function hitE(e,d){if(e.hp<=0)return;","function hitE(e,d){if(e.hp<=0)return;if(ADM.dmg)d*=10;"),
("function winFight(){QS().boss[B.ix]=1;","function winFight(){QS().boss[B.ix]=1;ashGain(B.ix);"),
("alz.forEach(function(a){drawBoss(a);R(a.x-1,a.y-a.D.sc*6-8,3,3,'#58b04a')});","alz.forEach(function(a){if(a.sp){spiritDraw(a);return}drawBoss(a);R(a.x-1,a.y-a.D.sc*6-8,3,3,'#58b04a')});"),
("'<button data-k=eq>Ausrüstung</button><button data-k=tr>Reisen</button>","'<button data-k=eq>Ausrüstung</button><button data-k=ash>Geisterasche'+ashLbl()+'</button><button data-k=tr>Reisen</button>"),
("'<button class=w data-k=npc>Mara sprechen'","'<button data-k=ash>Geisterasche'+ashLbl()+'</button><button class=w data-k=npc>Mara sprechen'"),
("if(e.key=='f')rq.skill=1","if(e.key=='f')rq.skill=1;if(e.key=='v')sumAsh()"),
("Karte oben links: Reisen zu Schreinen<br>","Karte oben links: Reisen zu Schreinen<br>Geist-Knopf links: besiegten Boss als Geist rufen<br>"),
("PC: WASD, Leertaste, Shift, F, R, G, E, Q, X, K","PC: WASD, Leertaste, Shift, F, R, G, E, Q, X, K, V"),
("alz=[];state='vic';VT=1.8;","alz=[];state='vic';VT=1.8;B.fl=0;"),
]
PE+=[
("function wdm(w,m){var s=RN.st,","function wdm(w,m){if(w.mir)return w.dmg*(m||1)*fthF()*(1+.015*RN.lv)*(P.bf>0?1.5:1)*(P.gv>0?1.2:1);var s=RN.st,"),
("(C.k=='j'&&!w.mel?1.15:1)}","(C.k=='j'&&!w.mel?1.15:1)*(P.gv>0?1.2:1)}"),
("function hurt(d){if(P.inv>0||ADM.god)return;","function hurt(d){if(P.inv>0||ADM.god)return;if(P.gv>0)d*=.8;"),
("function drawBtns(){var bx=W-26,by=H-26;","function drawBtns(){drawWBtn();var bx=W-26,by=H-26;"),
("function btn(p,id){var bx=W-26,by=H-26,g=function(x,y){return p[0]>=x&&p[0]<=x+22&&p[1]>=y&&p[1]<=y+22};","function btn(p,id){var bx=W-26,by=H-26,g=function(x,y){return p[0]>=x&&p[0]<=x+22&&p[1]>=y&&p[1]<=y+22};if(RN.wu&&WUN[RN.wu]&&g(bx,by-78)){castW();return}"),
("if(e.key=='v')sumAsh()","if(e.key=='v')sumAsh();if(e.key=='c')castW()"),
("['f','FTH','Heilung']","['f','GLB','Wunder']"),
("<button data-k=ash>Geisterasche'+ashLbl()+'</button>","<button data-k=ash>Geisterasche'+ashLbl()+'</button><button data-k=wun>Wunder'+wunLbl()+'</button>"),
("Geist-Knopf links: besiegten Boss als Geist rufen<br>","Geist-Knopf links: besiegten Boss als Geist rufen<br>Goldener Knopf: Wunder wirken (skaliert mit Glaube)<br>"),
("PC: WASD, Leertaste, Shift, F, R, G, E, Q, X, K, V","PC: WASD, Leertaste, Shift, F, R, G, E, Q, X, K, V, C"),
]
PE+=[
("(1+.04*b)","sfac(b)"),
("(1+.12*((RN.wl||[0,0])[P.ci]||0))","(1+.07*((RN.wl||[0,0])[P.ci]||0))"),
("(1+.04*ml(w.id))","(1+.025*ml(w.id))"),
("B.bd=.5+RN.st.i*.03+d*.25","B.bd=Math.min(.5+RN.st.i*.03+d*.25,B.max*.018)"),
("function hitBoss(d,q){if(B.off)return;if(ADM.dmg)d*=10;","function hitBoss(d,q){if(B.off)return;if(ADM.dmg)d*=10;else if(!q)d=bossCap(d);"),
("function pickAtk(sp,fast){var D=B.D,","function pickAtk(sp,fast){if(sigPick(sp,fast))return;var D=B.D,"),
("if(B.kind==0){B.x=B.tx;B.y=B.ty;rings.push","if(B.kind==99){sigGo(sp)}else if(B.kind==0){B.x=B.tx;B.y=B.ty;rings.push"),
]
CSSE=r'''
#cls .npt{display:flex;align-items:center;gap:.6em;text-align:left}
#cls .npt img{width:4.4em;height:auto;image-rendering:pixelated;border:1px solid #d4a73a;background:radial-gradient(#3a3040,#120e16);flex:0 0 auto}
#cls .npt b{display:block;color:#ffd24a;font-size:1.1em}
#cls .npt small{opacity:.8}
#cls .nsp{min-height:3.3em}
#cls.asm .asl .wi{grid-row:1/span 2;width:1.6em;height:1.6em;border-radius:50%;box-shadow:0 0 .6em currentColor;border:2px solid #1a1208}
body.land #ov.hlp small{font-size:.7em;line-height:1.3;display:block}
#ov.cut2 .card2.tp{justify-content:flex-start;padding-top:16%}
body.land #ov.cut2 .card2.tp{padding-top:4%}
#ov.cut2 .sub.dlg{display:flex;gap:.6em;align-items:flex-start;width:94%;max-width:40em;text-align:left;background:linear-gradient(180deg,rgba(16,11,18,.86),rgba(8,6,10,.94));border:1px solid rgba(212,167,58,.35);border-top:2px solid var(--bc,#d4a73a);box-shadow:0 .3em 1.2em rgba(0,0,0,.6);padding:.55em .85em .7em;margin-bottom:.3em}
#ov.cut2 .sub.dlg img{width:2.7em;height:2.7em;image-rendering:pixelated;border:1px solid #d4a73a;flex:0 0 auto}
#ov.cut2 .sub.dlg b{font-size:.9em;letter-spacing:.08em;text-transform:uppercase;margin-bottom:.25em;text-shadow:0 0 .5em rgba(0,0,0,.9),1px 1px 0 #000}
#ap{left:1.5%;right:1.5%;top:6%;bottom:3%;max-width:34em;gap:0;padding:0;overflow:hidden}
#ap .at{display:flex;gap:2px;padding:3px;border-bottom:1px solid #d4a73a;background:#120d08;flex:0 0 auto}
#ap .at button{flex:1;padding:.55em .15em;text-align:center;font-size:.9em}
#ap .at button.on{background:#d4a73a;color:#1a1208}
#ap .at .ax{flex:0 0 2.4em;background:#3a1414}
#ap .ac{flex:1;overflow:auto;padding:4px;display:grid;grid-template-columns:1fr 1fr;gap:3px;align-content:start}
#ap .ac p,#ap .ac>b,#ap .ag,#ap .gd{grid-column:1/-1}
#ap .ac>b{color:#ffd24a;margin:.45em 0 .1em;font-size:.95em}
#ap .ac p{color:#c8b890;margin:.2em 0;font-size:.9em}
#ap button:disabled{opacity:.35}
#ap button.tg{display:flex;justify-content:space-between;align-items:center;gap:.4em}
#ap button.tg i{font-style:normal;font-size:.78em;padding:.1em .4em;background:#2a2018;border:1px solid #6a5a3a}
#ap button.tg.on{border-color:#7fe08a;background:#1e3a1e}
#ap button.tg.on i{background:#3aa84a;color:#081a08;border-color:#7fe08a}
#ap button.warn{background:#5a1414;border-color:#ff6a5a}
#ap .ag{display:grid;grid-template-columns:repeat(4,1fr);gap:3px}
#ap .gi{display:flex;flex-direction:column;align-items:center;padding:.3em .1em;text-align:center}
#ap .gi img{width:100%;height:3.4em;object-fit:contain;image-rendering:pixelated}
#ap .gi small{font-size:.6em;line-height:1.1;margin-top:.2em}
#ap .gi.on{border-color:#ffd24a;background:#3a2e1a;box-shadow:0 0 .6em rgba(255,200,80,.4)}
#ap .gd{display:flex;gap:.6em;align-items:center;background:#1a140c;border:1px solid #6a5a3a;padding:.4em}
#ap .gd img{width:7em;height:7em;object-fit:contain;image-rendering:pixelated;background:radial-gradient(#3a3040,#140f18)}
#ap .gd b{display:block;color:#ffd24a;font-size:1.1em}
#ap .gd small{display:block;opacity:.85;margin-top:.15em}
body.land #ap{max-width:none;left:16%;right:16%}
body.land #ap .ag{grid-template-columns:repeat(6,1fr)}
#sum{position:absolute;left:1.5%;top:21%;z-index:5;display:none;flex-direction:column;align-items:center;gap:.1em;padding:.25em .35em .3em;font-family:'Pixelify Sans','Courier New',monospace;color:#cff6ff;background:linear-gradient(rgba(20,40,60,.85),rgba(8,16,28,.9));border:1px solid #7fe7ff;box-shadow:0 0 .8em rgba(90,200,255,.45);cursor:pointer;animation:sg 1.6s ease-in-out infinite}
#sum img{width:2.6em;height:2.6em;object-fit:contain;image-rendering:pixelated;filter:drop-shadow(0 0 .3em #5ac8ff) saturate(.5) brightness(1.25)}
#sum span{font-size:.75em;letter-spacing:.06em}
@keyframes sg{50%{box-shadow:0 0 1.4em rgba(90,200,255,.75)}}
#cls.asm .asl{display:grid;grid-template-columns:1fr 1fr;gap:.35em;width:100%;flex:0 0 100%}
#cls.asm .asl button{display:grid;grid-template-columns:auto 1fr;column-gap:.5em;text-align:left;align-items:center;padding:.4em}
#cls.asm .asl img{grid-row:1/span 2;width:2.8em;height:2.8em;object-fit:contain;image-rendering:pixelated}
#cls.asm .asl button.on{border-color:#7fe7ff;background:#14303a}
body.land #cls.asm .asl{grid-template-columns:repeat(3,1fr)}

'''
PE+=[("bul=[];mt=[];ln=[];startCut('p2')","bul=[];mt=[];ln=[];sigReset();startCut('p2')")]
PE+=[("function loop(t){var dt=Math.min(.05,(t-last)/1000)","function loop(t){requestAnimationFrame(loop);try{loopB(t)}catch(er){ERRN=(ERRN||0)+1;try{console.error(er)}catch(e2){}}}var ERRN=0;function loopB(t){var dt=Math.min(.05,(t-last)/1000)"),
("admDraw();requestAnimationFrame(loop)}","admDraw()}")]
