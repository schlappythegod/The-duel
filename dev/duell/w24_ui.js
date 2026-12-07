/* ===================== OBERFLÄCHE: NUR STORY · STEUERUNG & TIPPS IM ⚙-MENÜ · GRÖSSERE KNÖPFE · KLEINE TIPPS OBEN RECHTS ===================== */
/* Titel: nur Fortsetzen + Story */
var _uTT=titleUI;titleUI=function(){_uTT();[].slice.call(cls.querySelectorAll('button')).forEach(function(b){if(['dungeon','endless','help'].indexOf(b.dataset.k)>=0)b.remove()});var f=cls.querySelector('button');if(f&&!cls.querySelector('.hi'))f.className='hi'};
/* Tipps an/aus (bleibt gespeichert) */
var TOFF=0;try{TOFF=localStorage.getItem('duellTipsOff')=='1'?1:0}catch(e){}
function tipsSet(off){TOFF=off?1:0;try{localStorage.setItem('duellTipsOff',TOFF?'1':'0')}catch(e){}if(TOFF){TQ=[];TT=0;if(TEL)TEL.style.opacity=0}}
var _uTS=tipShow;tipShow=function(k){if(TOFF)return;_uTS(k);uiFit()};
var _uTK=tipTick;tipTick=function(dt){if(TOFF){if(TEL&&TT>0){TT=0;TEL.style.opacity=0}return}_uTK(dt)};
TIPS={w:'An <b>Schreinen</b> rastest du und wirst stärker.',
 b:'<b style="color:#ff5040">!</b> = Angriff kommt. <b>Goldener Ring</b> = Boss ist offen, zuschlagen.',
 hp:'<b>Wenig Leben</b> – trink eine Heilflasche.',
 mi:'<b>Wunder</b> kosten FP und werden mit Glaube stärker.',
 as:'<b>Geisterasche</b>: im Bosskampf einen Geist rufen.',
 ma:'<b>Waffenbeherrschung</b> steigt mit Benutzung. Ab Stufe 6: kritische Treffer.',
 gl:'<b>Glut</b> gesammelt. Neun Hüter tragen je eine.'};
/* ⚙-Menü: neuer Reiter „Steuerung“, Tipps-Schalter */
var HELPH='<b>Bewegen & Kampf</b><p>Links ziehen: laufen<br>Rechts tippen: Angriff (3er-Kombo)<br>Rolle, dann tippen: Rollangriff<br>Heavy: halten und loslassen<br>Skill: Waffenkunst (20 FP)<br>Guard: halten – kurz vor dem Treffer = Parry<br>Parry betäubt, dann Konter = kritisch<br>Schwere Treffer brechen die Haltung</p>'+
 '<b>Zeichen im Kampf</b><p>Rotes <span style="color:#ff5040">!</span> über dem Boss: gleich kommt ein Angriff<br>Rote Flächen: dort schlägt es ein<br>Goldener Ring unter dem Boss: er ist offen</p>'+
 '<b>Welt</b><p>Knopf über dem Helden: Rasten, Reden<br>Nebelwände öffnen sich nach den Feldbossen<br>Karte: Reisen zu Schreinen<br>Geist-Knopf: besiegten Boss als Geist rufen<br>Goldener Knopf: Wunder (skaliert mit Glaube)<br>Flasche: heilt, aber du bist kurz verwundbar</p>'+
 '<b>PC-Tastatur</b><p>WASD, Leertaste, Shift, F, R, G, E, Q, X, K, V, C</p>';
var _uAH=admHtml;admHtml=function(){var t=ADM.tab,h=_uAH(),i=h.indexOf('<button data-k=x');if(i>0)h=h.slice(0,i)+'<button data-k="tab_hilfe"'+(t=='hilfe'?' class=on':'')+'>Steuerung</button>'+h.slice(i);
 var j=h.indexOf('<div class=ac>');if(j<0)return h;var head=h.slice(0,j+14),body=h.slice(j+14);
 if(t=='hilfe')return head+'<div class=hl>'+HELPH+'</div>'+admT('tips',!TOFF,'Tipps anzeigen')+'</div>';
 if(t=='sys')return head+admT('tips',!TOFF,'Tipps anzeigen')+admB('tipr','Alle Tipps neu zeigen',TOFF)+body;
 return h};
var _uAD=admDo;admDo=function(k){if(k=='tips'){tipsSet(!TOFF);return}if(k=='tipr'){TSEEN={};try{localStorage.removeItem('duellTips')}catch(e){}return}return _uAD(k)};
/* Größen & Abstände */
var USZ=0;function uiFit(){if(typeof S=='undefined'||!S)return;USZ=S;var g=14*S,top=13*S;
 ab.style.width=ab.style.height=g+'px';ab.style.fontSize=8.5*S+'px';ab.style.top=top+'px';ab.style.left=(2*S)+'px';
 if(mp){mp.style.fontSize=4.4*S+'px';mp.style.top=(top+g+6*S)+'px';mp.style.left=(2*S)+'px';mp.style.padding='.45em .8em'}
 ap.style.fontSize=(LAND?3.9:4.3)*S+'px';
 if(TEL){TEL.style.fontSize=Math.max(10,(LAND?3.6:3.0)*S)+'px';var bt=bn&&bn.offsetHeight?bn.offsetTop+bn.offsetHeight+3*S:26*S;TEL.style.top=Math.max(bt,13*S)+'px'}}
addEventListener('resize',function(){setTimeout(uiFit,0)});uiFit();
var _uAT=admTick;admTick=function(dt){_uAT(dt);if(S!==USZ)uiFit()};
(function(){var st=document.createElement('style');st.textContent=
'#tipb{z-index:5!important;left:auto!important;right:1.5%!important;bottom:auto!important;transform:none!important;width:auto!important;max-width:44%;padding:.45em .6em!important;line-height:1.3!important;border-color:#6a5222!important;background:rgba(14,10,16,.86)!important}'+
'body.land #tipb{max-width:30%}#tipb i{font-size:.75em!important;margin-bottom:.1em!important}'+
'#ap{z-index:9!important}#ab{display:flex;align-items:center;justify-content:center;border-width:2px!important}#mp{border-width:2px!important}'+
'#ap .at button{padding:.75em .2em!important;font-size:.85em!important}#ap .at .ax{flex:0 0 2.8em!important}'+
'#ap .ac{gap:6px!important;padding:8px!important}#ap button{padding:.85em 1em!important;min-height:2.9em}#ap button.gi{padding:.4em .1em!important}'+
'#ap .hl{grid-column:1/-1;color:#e8dcc0;line-height:1.45}#ap .hl b{display:block;color:#ffd24a;margin:.5em 0 .15em}#ap .hl p{margin:0;color:#d8c9a0}';
document.head.appendChild(st)})();
