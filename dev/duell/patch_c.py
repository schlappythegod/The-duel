# Patches Teil C: Aussehen (Licht, HUD, Schrift) + Schwierigkeit
PC=[
("bn.style.top=10.5*S+'px'","bn.style.top=20*S+'px'"),
("if(state=='npc')drawNPC();if(A.dark)darkFx();","arenaLight();if(state=='npc')drawNPC();"),
("function cost(){return 40+RN.lv*28}","function cost(){return MODE=='world'?Math.round(60+RN.lv*34+RN.lv*RN.lv*.9):40+RN.lv*28}"),
("function wc(L){return 60+L*50}","function wc(L){return MODE=='world'?120+L*90+L*L*12:60+L*50}"),
("*(B.p2&&B.hp<B.max*.25?1.15:1);B.t-=dt;","*(B.p2&&B.hp<B.max*.25?1.15:1)*(MODE=='world'&&RN.ow&&RN.ow.f?1+.05*RN.ow.f.tier:1);B.t-=dt;"),
("' · Glut '+GLC+'/5'","' · Glut '+GLC+'/'+NGL"),
("(a.ix==3&&GLC<5))return;","(a.ix==3&&GLC<NGL))return;"),
("(MODE=='world'?BS[ix].n+' wartet. ':'')","(MODE=='world'?wHint(ix):'')"),
("R(b[0],b[1],22,22,'rgba(255,255,255,.1)');R(b[0]+1,b[1]+1,20,20,'rgba(0,0,0,.3)');",
 "R(b[0]+1,b[1],20,22,'rgba(16,12,8,.58)');R(b[0],b[1]+1,22,20,'rgba(16,12,8,.58)');R(b[0]+1,b[1],20,1,'rgba(232,192,112,.5)');R(b[0],b[1]+1,1,20,'rgba(232,192,112,.25)');R(b[0]+1,b[1]+21,20,1,'rgba(0,0,0,.6)');"),
]
