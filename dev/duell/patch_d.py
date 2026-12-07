PD=[
("sprite(D.map,pal,ox,oy,sc,fl||(vic&&pg<.12),offx,offy,pg,tel?'#ff3b2f':(p2?'#2a0408':'#0a0a0e'));","bossDraw(D,p2,ox,oy,offx,offy,fl||(vic&&pg<.12),pg,tel?'#ff3b2f':(p2?'#2a0408':'#0a0a0e'));"),
("<button id=\"act\"></button><button id=\"mp\">Karte</button></div>","<button id=\"act\"></button><button id=\"mp\">Karte</button><button id=\"skp\">Überspringen ▸</button></div>"),
(" if(s=='lvl')shrine();if(s=='npc'){NM='talk';npc()}"," if(s=='title')titleUI();if(s=='pick')pickUI();if(s=='help')ov.className='hlp';if(s=='lvl')shrine();if(s=='npc'){NM='talk';npc()}"),
("if(state=='title'||state=='pick'||state=='win'){var c0=CUT;CUT={k:'intro',t:0};drawCut();CUT=c0;return}","if(state=='title'||state=='pick'||state=='win'||state=='help'){drawTitle();return}"),
("if(wHandle(v))return;","if(uiHandle(v)||wHandle(v))return;"),
("if(MODE=='world'&&!D0.mini&&RN.ow&&!RN.ow.seen[ix]){RN.ow.seen[ix]=1;startCut('boss')}}","if(MODE=='world'&&!D0.mini&&RN.ow&&!RN.ow.seen[ix]){RN.ow.seen[ix]=1;startCut('boss')}else if(MODE=='world'&&D0.mini&&RN.ow&&RN.ow.f&&!RN.ow.seen['f'+RN.ow.f.id]){RN.ow.seen['f'+RN.ow.f.id]=1;startCut('mini')}}"),
]
CSSD=r'''
#skp{position:absolute;right:2%;top:2%;z-index:7;display:none;font-family:'Pixelify Sans','Courier New',monospace;color:#f1e7d0;background:rgba(0,0,0,.55);border:1px solid rgba(212,167,58,.6);padding:.35em .8em;cursor:pointer}
#ov.cut2{justify-content:flex-end;padding:0 5% 2.6%;background:none;text-shadow:1px 1px 0 #000}
#ov.cut2 .sub{max-width:34em;font-size:.72em;line-height:1.45;font-weight:400}
#ov.cut2 .sub b{display:block;font-weight:700;margin-bottom:.1em}
#ov.cut2 .sub i{font-style:normal;opacity:.6;margin-left:.4em;animation:bl 1s infinite}
#ov.cut2 .card2{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;animation:fi .7s ease-out}
#ov .bn{font-size:1.35em;font-weight:700;letter-spacing:.06em;color:#f6e6c0;text-shadow:0 0 .4em rgba(255,150,60,.6),2px 2px 0 #000;text-transform:uppercase;text-align:center;padding:0 .4em}
#ov .bl{width:62%;height:2px;margin:.35em auto;background:linear-gradient(90deg,transparent,#d4a73a,transparent)}
#ov .bs{font-size:.62em;letter-spacing:.25em;color:#e8d8b0;text-transform:uppercase;font-weight:400}
@keyframes fi{from{opacity:0;transform:scale(1.08)}to{opacity:1;transform:none}}
@keyframes bl{50%{opacity:.15}}
#ov.ttl{justify-content:flex-start;background:none}
#ov .logo{margin-top:10%;width:100%}
#ov .l1{font-size:2.3em;font-weight:700;letter-spacing:.05em;line-height:1;color:#ffcf6a;text-shadow:0 .07em 0 #6a3208,0 .14em 0 #1a0a04,0 0 .5em rgba(255,140,40,.6)}
#ov .l2{font-size:.6em;letter-spacing:.35em;color:#e8d8b0;margin-top:.55em;text-transform:uppercase;font-weight:400}
#cls.menu{top:auto;bottom:4%;left:9%;right:9%;flex-direction:column;flex-wrap:nowrap;align-items:stretch;align-content:stretch;gap:.45em}
#cls.menu button{flex:0 0 auto;text-align:left;padding:.7em 1em;background:linear-gradient(90deg,rgba(34,26,16,.94),rgba(18,14,10,.78));border:1px solid rgba(212,167,58,.55);border-left:4px solid #d4a73a}
#cls.menu button b{display:block;font-size:1.2em}
#cls.menu button small{display:block;opacity:.75;margin-top:.15em}
#cls.menu button.hi{border-color:#ffd24a;box-shadow:0 0 .9em rgba(255,180,60,.35)}
body.land #ov .logo{position:absolute;left:2%;width:54%;top:5%;margin:0}
body.land #cls.menu{left:auto;right:3%;width:40%;bottom:auto;top:7%}
#cls.pick{top:2%;bottom:2%;left:3%;right:3%;flex-direction:column;flex-wrap:nowrap;align-items:stretch;align-content:stretch;justify-content:flex-start;gap:.45em;max-height:96%;overflow:auto}
#cls.pick .ph{text-align:center;color:#f1e7d0}
#cls.pick .ph b{display:block;font-size:1.5em}
#cls.pick .ph span{opacity:.8}
#cls.pick .dif{display:flex;gap:.3em}
#cls.pick .dif button{flex:1;padding:.5em}
#cls.pick .dif button.on{background:#d4a73a;color:#1a1208}
#cls.pick .cards{display:grid;grid-template-columns:1fr 1fr;gap:.4em}
body.land #cls.pick .cards{grid-template-columns:repeat(4,1fr)}
#cls.pick .card{display:grid;grid-template-columns:auto 1fr;column-gap:.55em;row-gap:.08em;text-align:left;padding:.45em .5em;align-items:center}
#cls.pick .card img{grid-row:1/span 7;width:3.2em;image-rendering:pixelated;filter:drop-shadow(0 .15em 0 rgba(0,0,0,.6))}
#cls.pick .card b{font-size:1.05em}
#cls.pick .card small{opacity:.75}
#cls.pick .card.on{border-color:#ffd24a;background:#3a2e1a;box-shadow:0 0 .8em rgba(255,200,80,.35)}
#cls.pick .card i{display:flex;align-items:center;gap:.3em;font-style:normal;font-size:.75em}
#cls.pick .card i u{text-decoration:none;width:2.4em;opacity:.7}
#cls.pick .card i s{display:block;height:.42em;background:linear-gradient(90deg,#b8862a,#ffd24a);box-shadow:inset 0 -1px 0 rgba(0,0,0,.3)}
#cls.pick .pd{text-align:center;color:#e8d8b0}
#cls.pick .go{flex:0 0 auto;background:linear-gradient(#5a4320,#3a2a14);border-color:#ffd24a;padding:.85em}
#cls.pick .bk{flex:0 0 auto;padding:.5em;opacity:.85}
#ov.hlp{background:rgba(6,5,10,.84)}
body.land #cls.mp{left:auto;right:1.5%;width:44%;top:8%;bottom:auto;max-height:86%}
body.land #cls.sh{left:3%;right:3%}
'''
