/* ---------- Licht, Vignette, neues HUD ---------- */
var LCV=null,LG=null,VGC=null,NGL=9,LT=[];
function lightInit(){if(!LCV){LCV=document.createElement('canvas');LG=LCV.getContext('2d')}if(LCV.width!=W||LCV.height!=H){LCV.width=W;LCV.height=H}}
function addL(x,y,r,i,c,ca){if(LT.length<70&&x>-r&&x<W+r&&y>-r&&y<H+r)LT.push([x,y,r,i,c,ca])}
function lightPass(amb){lightInit();var g=LG,i,l,gr;g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);
 if(amb[3]>.01){g.fillStyle='rgba('+(amb[0]|0)+','+(amb[1]|0)+','+(amb[2]|0)+','+amb[3].toFixed(3)+')';g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-out';
  for(i=0;i<LT.length;i++){l=LT[i];gr=g.createRadialGradient(l[0],l[1],0,l[0],l[1],l[2]);gr.addColorStop(0,'rgba(0,0,0,'+Math.min(1,l[3])+')');gr.addColorStop(.55,'rgba(0,0,0,'+(Math.min(1,l[3])*.55)+')');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(l[0]-l[2],l[1]-l[2],l[2]*2,l[2]*2)}
  cx.drawImage(LCV,0,0)}
 cx.globalCompositeOperation='lighter';for(i=0;i<LT.length;i++){l=LT[i];if(!l[4])continue;gr=cx.createRadialGradient(l[0],l[1],0,l[0],l[1],l[2]*.8);gr.addColorStop(0,'rgba('+l[4]+','+(l[5]||.18)+')');gr.addColorStop(1,'rgba('+l[4]+',0)');cx.fillStyle=gr;cx.fillRect(l[0]-l[2],l[1]-l[2],l[2]*2,l[2]*2)}
 cx.globalCompositeOperation='source-over';LT=[]}
function vignette(){if(!VGC||VGC.width!=W||VGC.height!=H){VGC=document.createElement('canvas');VGC.width=W;VGC.height=H;var g=VGC.getContext('2d'),gr=g.createRadialGradient(W/2,H*.5,H*.28,W/2,H*.5,H*.78);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=gr;g.fillRect(0,0,W,H)}cx.drawImage(VGC,0,0)}
/* Lichtquellen für Projektile, Einschläge, Telegrafie (Bildschirmkoordinaten über ox/oy) */
function fxLights(ox,oy){var i,o;for(i=0;i<bul.length&&i<16;i++){o=bul[i];addL(o.x-ox,o.y-oy,12,.7,o.fm?'255,140,40':o.o?'150,210,255':'255,200,90',.22)}
 for(i=0;i<pb.length&&i<16;i++){o=pb[i];addL(o.x-ox,o.y-oy,12,.7,'255,230,180',.16)}
 for(i=0;i<mt.length&&i<24;i++){o=mt[i];if(o.w>0)continue;addL(o.x-ox,o.y-oy,(o.r||22)+8,.75,null)}
 for(i=0;i<pl.length;i++){o=pl[i];addL(o.x-ox,o.y-oy-10,36,1,o.c,.35)}
 for(i=0;i<rings.length;i++){o=rings[i];addL(o.x-ox,o.y-oy,o.big?50:36,.8*o.l/.35,'255,210,140',.18)}
 for(i=0;i<wv.length;i++){o=wv[i];addL(o.x-ox,o.y-oy,o.r+10,.5,null)}}
/* Arena: Dunkelheit + Lichter */
function arenaLight(){var am=A.dark?[4,2,12,.66]:A.amb=='ember'?[24,6,0,.42]:A.amb=='star'?[6,8,30,.46]:A.amb=='rain'?[6,6,22,.46]:A.amb=='snow'?[20,30,50,.14]:A.amb=='sand'?[30,20,4,.1]:A.amb=='petal'?[24,6,20,.3]:[8,8,16,.3];
 if(state=='play'||state=='vic'||state=='lose'){addL(P.x,P.y-4,A.dark?54:46,.95,'255,210,160',.08);if(!B.off&&B.hp>0)addL(B.x,B.y,B.r*2.2,.55,rgbS(B.p2?'#ff5a2a':B.D.ec),.16);EN.forEach(function(e){addL(e.x,e.y,16,.35,null)});fxLights(0,0)}
 lightPass(am);vignette()}
function rgbS(h){var n=parseInt((h||'#ffffff').slice(1),16);return (n>>16)+','+(n>>8&255)+','+(n&255)}
/* HUD mit verzögerten Schadensbalken */
function chip(o,k,v){var c='_c'+k,t='_t'+k;if(o[c]==null||v>o[c])o[c]=v;if(v<o['_l'+k])o[t]=.55;o['_l'+k]=v;if(o[t]>0)o[t]-=1/60;else o[c]+=(v-o[c])*.08;return o[c]}
function bar(x,y,w,h,f,cf,col,lit,bg){R(x-1,y-1,w+2,h+2,'#0c0a10');R(x,y,w,h,bg||'#241818');var cw=Math.round(w*Math.max(0,Math.min(1,cf))),fw=Math.round(w*Math.max(0,Math.min(1,f)));if(cw>fw)R(x+fw,y,cw-fw,h,'#e8c070');R(x,y,fw,h,col);if(h>2)R(x,y,fw,1,lit)}
function hudNew(){R(0,0,W,11,'rgba(10,8,6,.86)');R(0,11,W,1,'rgba(212,167,58,.28)');
 var hp=P.hp/P.max;bar(13,1,46,4,hp,chip(P,'h',hp),hp<.3?'#e0702a':'#b8292a',hp<.3?'#ffb070':'#e8604a');bar(13,7,46,1,P.fp/P.fpm,P.fp/P.fpm,'#3a7bd5','#7ab0ff','#141a2a');bar(13,9,46,1,P.sta/P.stm,P.sta/P.stm,P.sta<10?'#c04030':'#4caf50','#8ae08a','#142014');
 var fx=62;R(fx,2,3,1,'#c8c8d0');R(fx-1,3,5,6,'#0c0a10');R(fx,4,3,4,P.fl>0?'#ffb020':'#444');R(fx,4,1,2,P.fl>0?'#fff0b0':'#666');num(fx+6,3,P.fl,P.fl>0?'#ffe0a0':'#777');
 if(OW&&MODE=='world'){for(var i=0;i<NGL;i++){var x=W-6-(NGL-1-i)*6,on=i<GLC;R(x-1,1,5,9,'#0c0a10');R(x,4,3,5,on?'#ff7a1f':'#2a1a14');R(x+1,2+(on&&Math.floor(T*8+i)%2?0:1),1,2,on?'#ffd24a':'#3a2418')}}
 else if(!OW&&B&&B.D!==WDB){var bw=W-10,f=B.off?RM.al/Math.max(1,RM.tot):B.hp/B.max,ia=B.ia==null?1:B.ia;if(ia<1){B.ia=Math.min(1,ia+.022);f*=ia;B['_cb']=f}bar(5,14,bw,3,f,B.off?f:chip(B,'b',f),B.off?'#8a8a9a':(B.p2?'#ff7a1f':'#b8292a'),B.off?'#c8c8d0':(B.p2?'#ffc070':'#e8604a'),'#1c1010');
  if(!B.off){R(5+Math.round(bw/2),14,1,3,'rgba(0,0,0,.6)');if(B.pm)R(5,18,Math.round(bw*Math.min(1,(B.po||0)/B.pm)),1,B.rp>0?'#ffffff':'#ffd24a')}}}
RG.forEach(function(g,i){g.dk=[[10,12,24,.2],[6,8,32,.56],[40,24,0,.06],[24,12,0,.22],[30,0,6,.42],[24,6,22,.28],[20,6,0,.46],[6,6,22,.5],[14,24,44,.12],[8,0,18,.58]][i];g.lv=[1,8,8,16,16,16,26,26,26,34][i];g.tg=[.05,.035,0,.03,0,.05,0,0,0,0][i]});
function wHint(ix){var a=null;WBA.forEach(function(b){if(b.ix==ix)a=b});if(!a)return '';var g=gateNeed(a),s=BS[ix].n+' wartet im Land '+RG[a.r].n+'. ';if(g[0]<g[1])s+='Die Nebelwand öffnet sich erst, wenn die Feldbosse des Landes besiegt sind ('+g[0]+'/'+g[1]+'). ';if(RN.lv+1<RG[a.r].lv)s+='Werde stärker, empfohlen ist Level '+RG[a.r].lv+'. ';return s}
