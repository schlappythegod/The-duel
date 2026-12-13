/* ===================== LEISTUNG II: 60-Bilder-Deckel (120-Hz-Handys), Ladeschirm, Leistungsanzeige, Schnell-Modus ===================== */
/* Präfix _pq / PQ */
/* Farbwerte nur einmal umrechnen (weniger Speichermüll beim Weltbau) */
var _pqCI=ci,_pqCC={};ci=function(h){var v=_pqCC[h];if(v===undefined){v=_pqCI(h);_pqCC[h]=v}return v};
/* Einstellungen (bleiben gespeichert) */
var PQG=0,PQS=0;try{PQG=localStorage.getItem('duell_gfx')=='fast'?1:0;PQS=localStorage.getItem('duell_fps')=='1'?1:0}catch(e){}
GFXF=PQG;
/* Bildrate deckeln: 120-Hz-Bildschirme bekommen gleichmäßige 60 Bilder statt halb geschaffter 120 (90 Hz bleibt 90) */
var PQLR=-1e9;var _pqLP=loop;loop=function(t){if(t-PQLR<10.5){requestAnimationFrame(loop);return}PQLR=t;_pqLP(t)};
/* Ladeschirm: erscheint, bevor die Welt gebaut wird, statt dass das Bild einfriert */
var PQP=0,PQL=null;
function pqNeed(){return !TM||(((RN&&RN.ow&&RN.ow.seed)|0)!==WGS)}
function pqShow(on){if(!PQL){PQL=document.createElement('div');PQL.id='pqld';PQL.innerHTML='<i></i><b>Die Welt erwacht …</b><small>einen Moment</small>';document.body.appendChild(PQL)}PQL.style.display=on?'flex':'none'}
function pqDefer(fn){if(PQP)return;PQP=1;pqShow(1);requestAnimationFrame(function(){requestAnimationFrame(function(){setTimeout(function(){try{fn()}catch(e){try{console.error(e)}catch(e2){}}PQP=0;pqShow(0)},0)})})}
var _pqUH=uiHandle;uiHandle=function(v){if(PQP)return 1;
 if(state=='title'&&v=='cont'){pqDefer(function(){if(_pqUH('cont')||wHandle('cont'))return;if(load()){if(MODE=='world')contWorld();else reset()}});return 1}
 return _pqUH(v)};
var _pqEC=endCut;endCut=function(){if(PQP)return;if(MODE=='world'&&CUT&&pqNeed()){pqDefer(function(){_pqEC()});return}_pqEC()};
var _pqCU=cutUp;cutUp=function(dt){if(PQP)return;_pqCU(dt)};
/* Schnell-Modus: immer sparsam (weniger Partikel und Lichter, keine farbigen Lichthöfe) */
var _pqAT=admTick;admTick=function(dt){_pqAT(dt);if(GFXF){LOWQ=1;if(pt.length>40)pt.splice(0,pt.length-40)}};
var _pqAL=addL;addL=function(x,y,r,i,c,ca){if(GFXF&&LT.length>=16)return;_pqAL(x,y,r,i,c,ca)};
/* Leistungsanzeige (⚙ → System → Leistung anzeigen): zeigt, wo die Zeit hingeht */
var PQM=null,PQA={n:0,t:0,js:0,up:0,dr:0,li:0,mx:0,lt:0};
function pqMeter(t){var q=PQA,n=q.n||1,el=Math.max(1,t-q.t);if(!PQM){PQM=document.createElement('div');PQM.id='pqfps';document.body.appendChild(PQM)}PQM.style.display='block';
 PQM.innerHTML='<b>'+Math.round(n*1000/el)+' FPS</b> · längstes Bild '+Math.round(q.mx)+' ms'+(GFXF?' · Schnell':LOWQ?' · Sparen':'')+'<br>Logik '+(q.up/n).toFixed(1)+' · Bild '+(q.dr/n).toFixed(1)+' · Licht '+(q.li/n).toFixed(1)+' ms';
 q.n=0;q.t=t;q.js=q.up=q.dr=q.li=q.mx=0}
var _pqLB=loopB;loopB=function(t){if(!PQS){_pqLB(t);return}var a=performance.now();_pqLB(t);var q=PQA;q.n++;q.js+=performance.now()-a;if(q.lt&&t-q.lt>q.mx)q.mx=t-q.lt;q.lt=t;if(!q.t)q.t=t;if(t-q.t>=1000)pqMeter(t)};
var _pqUP=update;update=function(dt){if(!PQS){_pqUP(dt);return}var a=performance.now();_pqUP(dt);PQA.up+=performance.now()-a};
var _pqDR=draw;draw=function(){if(!PQS){_pqDR();return}var a=performance.now();_pqDR();PQA.dr+=performance.now()-a};
var _pqLI=lightPass;lightPass=function(amb){if(!PQS){_pqLI(amb);return}var a=performance.now();_pqLI(amb);PQA.li+=performance.now()-a};
/* ⚙ → System: Grafik-Schalter und Versionsnummer */
var _pqAH=admHtml;admHtml=function(){var h=_pqAH();if(ADM.tab=='sys'){h=h.replace(admT('fps',ADM.fps,'FPS-Anzeige'),'');var j=h.indexOf('<div class=ac>');if(j>=0)h=h.slice(0,j+14)+'<div class=hl style="grid-column:1/-1"><b>Grafik</b></div>'+admT('gx_fast',PQG,'Schnell-Modus (weniger Effekte)')+admT('gx_fps',PQS,'Leistung anzeigen')+'<div class=hl style="grid-column:1/-1"><small>Version '+(typeof APPV!='undefined'?APPV:'?')+'</small></div>'+h.slice(j+14)}return h};
var _pqAD=admDo;admDo=function(k){
 if(k=='gx_fast'){PQG=PQG?0:1;GFXF=PQG;try{localStorage.setItem('duell_gfx',PQG?'fast':'auto')}catch(e){}return}
 if(k=='gx_fps'){PQS=PQS?0:1;try{localStorage.setItem('duell_fps',PQS?'1':'0')}catch(e){}PQA.n=0;PQA.t=0;PQA.lt=0;if(!PQS&&PQM)PQM.style.display='none';return}
 return _pqAD(k)};
(function(){var st=document.createElement('style');st.textContent=
'#pqld{position:fixed;left:0;top:0;right:0;bottom:0;z-index:60;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#07060a;color:#e8d8b0;font-family:"Pixelify Sans",monospace;text-align:center}'+
'#pqld b{font-size:20px;letter-spacing:1px;font-weight:400}#pqld small{font-size:13px;color:#8a7a68}'+
'#pqld i{display:block;width:12px;height:12px;background:#ff7a1f;box-shadow:0 0 14px 4px rgba(255,122,31,.5);animation:pqfl 1s ease-in-out infinite;will-change:transform}'+
'@keyframes pqfl{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-9px) scale(.65)}}'+
'#pqfps{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 34px);transform:translateX(-50%);z-index:40;display:none;font:11px/1.35 monospace;color:#b8ffb0;background:rgba(0,0,0,.65);padding:2px 7px;border-radius:3px;pointer-events:none;white-space:nowrap;text-align:center}'+
'#pqfps b{color:#fff}';
document.head.appendChild(st)})();
