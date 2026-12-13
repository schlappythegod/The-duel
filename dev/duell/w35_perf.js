/* ===================== LEISTUNG: Licht in halber Auflösung, Figuren vorab bauen, Bildraten-Schutz ===================== */
var LHC=null,LHG=null,LAC=null,LAG=null,LGS={};
function lgSpr(c,a){a=Math.round(a*50)/50;var k=c+'|'+a;if(!LGS[k]&&Object.keys(LGS).length>300)LGS={};var s=LGS[k];if(s)return s;s=document.createElement('canvas');s.width=s.height=64;var g=s.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);
 if(c=='cut'){gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.55,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)')}else{gr.addColorStop(0,'rgba('+c+','+a+')');gr.addColorStop(1,'rgba('+c+',0)')}
 g.fillStyle=gr;g.fillRect(0,0,64,64);LGS[k]=s;return s}
lightPass=function(amb){var w=Math.ceil(W/2),h=Math.ceil(H/2),i,l;if(!LHC){LHC=document.createElement('canvas');LHG=LHC.getContext('2d');LAC=document.createElement('canvas');LAG=LAC.getContext('2d')}
 if(LHC.width!=w||LHC.height!=h){LHC.width=LAC.width=w;LHC.height=LAC.height=h}
 if(amb[3]>.01){var g=LHG;g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,w,h);g.fillStyle='rgba('+(amb[0]|0)+','+(amb[1]|0)+','+(amb[2]|0)+','+amb[3].toFixed(3)+')';g.fillRect(0,0,w,h);
  g.globalCompositeOperation='destination-out';var cs=lgSpr('cut',1);for(i=0;i<LT.length;i++){l=LT[i];g.globalAlpha=Math.min(1,l[3]);g.drawImage(cs,(l[0]-l[2])/2,(l[1]-l[2])/2,l[2],l[2])}
  g.globalAlpha=1;g.globalCompositeOperation='source-over';cx.drawImage(LHC,0,0,w,h,0,0,w*2,h*2)}
 var any=0,a2=LAG;a2.clearRect(0,0,w,h);a2.globalCompositeOperation='lighter';for(i=0;i<LT.length;i++){l=LT[i];if(!l[4]||GFXF)continue;any=1;var r=l[2]*.8;a2.drawImage(lgSpr(l[4],l[5]||.18),(l[0]-r)/2,(l[1]-r)/2,r,r)}
 a2.globalCompositeOperation='source-over';if(any){cx.globalCompositeOperation='lighter';cx.drawImage(LAC,0,0,w,h,0,0,w*2,h*2);cx.globalCompositeOperation='source-over'}LT=[]};
/* Figuren-Grafiken nach dem Betreten der Welt in kleinen Häppchen bauen (nie mehr als ~2,5 ms pro Bild) */
var PFPW=0,PFQ=[],GFXF=0;function prewarm(){if(PFPW||typeof hrBuild!='function'||!HRC)return;PFPW=1;
 for(var k in ET){var T0=ET[k];if(!T0.map)continue;[2,3].forEach(function(sc){[0,1].forEach(function(fl){['#0a0a0e',sc==3?'#ffd24a':'#ff3b2f'].forEach(function(ol){PFQ.push([T0.map,T0.pal,sc,fl,ol])})})})}}
function pfStep(){if(!PFQ.length)return;var t0=performance.now(),a=cx.globalAlpha;while(PFQ.length&&performance.now()-t0<2.5){var q=PFQ.shift();try{sprite(q[0],q[1],-999,-999,q[2],q[3],null,null,0,q[4])}catch(e){}}cx.globalAlpha=a}
var _pfEW=enterWorld;enterWorld=function(x,y,full){_pfEW(x,y,full);try{prewarm()}catch(e){}};
/* Sparmodus: wenn das Handy länger unter ~40 Bilder/s fällt, weniger Partikel und Lichter */
var LOWQ=0,FQA=16,FQL=performance.now();
var _pfAT=admTick;admTick=function(dt){_pfAT(dt);var n=performance.now(),f=n-FQL;FQL=n;if(f<200)FQA=FQA*.97+f*.03;if(!LOWQ&&FQA>25&&state=='play')LOWQ=1;else if(LOWQ&&FQA<18)LOWQ=0;if(LOWQ&&pt.length>60)pt.splice(0,pt.length-60);if(state=='play')pfStep()};
var _pfAL=addL;addL=function(x,y,r,i,c,ca){if(LOWQ&&LT.length>=28)return;_pfAL(x,y,r,i,c,ca)};
