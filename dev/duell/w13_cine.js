/* ===================== KINO: Bosse sprechen · Umgebungen · Nahaufnahmen · Abschiedsworte ===================== */
var BTALK={
 0:{i:['Halt. Dieses Tor bleibt verschlossen.','Ich schwor einem König, dessen Namen ich vergessen habe. Mein Schwur ist alles, was mir blieb.'],p2:'Mein Schwur ... brennt noch! Dann brenne mit mir!',d:'Endlich ... darf ich ruhen. Sag dem König ... ich habe gewartet.'},
 1:{i:['Wie hübsch. Ein kleines Licht, das sich in meine Nacht verirrt hat.','Ich habe tausend Sterne gepflückt. Du wirst mein tausendunderster.'],p2:'Genug geblinzelt. Sieh zu, wie der Mond erlischt!',d:'Die Sterne ... fallen weiter ... auch ohne mich ...'},
 2:{i:['KLEINES ... DING.','ICH TRUG DEN HIMMEL, ALS DEIN VOLK NOCH IM STAUB KROCH.'],p2:'DANN FALLE DER HIMMEL ... AUF DICH!',d:'DER HIMMEL ... WIRD ... SO ... LEICHT ...'},
 3:{i:['Ich habe dich erwartet. In jedem Faden deines Lebens stand dieser Augenblick.','Zeig mir, ob dein Schicksal schärfer ist als meine Klinge.'],p2:'Dein Faden reißt nicht? Dann schneide ich tiefer.',d:'So fühlt sich also ein Schicksal an ... das niemand schreiben kann ...'},
 10:{i:['Willkommen in meiner Halle, Gast. Der Wein ist rot, das Blut noch röter.','Bleib doch zum Essen. Du bist das Essen.'],p2:'Du vergießt MEIN Blut? Dann erhebe dich, Blutmond!',d:'Mein Blut ... so kalt ... wie seltsam ...'},
 11:{i:['Ich erinnere mich an das erste Feuer. Ich war dabei, als es geboren wurde.','Und ich werde dabei sein, wenn es mit dir stirbt.'],p2:'SPÜRE DEN ATEM DER ALTEN WELT!',d:'Der Letzte ... meiner Art ... nun wird es ... still ...'},
 12:{i:['Hah! Endlich jemand, der ein Schwert halten kann!','Hundert Kriege habe ich gewonnen. Zeig mir, ob du mein hundertster Sieg wirst!'],p2:'JA! DAS ist ein Kampf! Brüll mit mir, Krieger!',d:'Ein guter Tod ... im Kampf ... Nimm die Krone. Du hast sie verdient.'},
 13:{i:['Hier bewegt sich nichts. Kein Wind, kein Herz, keine Zeit.','Bleib stehen, Wanderer. Für immer.'],p2:'Du störst meinen Frieden? Dann erfriere im ewigen Winter!',d:'Es taut ... wie lange ... habe ich das nicht gespürt ...'},
 14:{i:['EINDRINGLING ERKANNT. DER LETZTE TURM IST VERSIEGELT.','URTEIL: VERNICHTUNG. DER DONNER SPRICHT.'],p2:'ÜBERLASTUNG. STURMZORN ENTFESSELT.',d:'TURM ... UNBEWACHT ... DER STURM ... SCHWEIGT ...'},
 15:{i:['Oh, ein Tanzpartner! Niemand tanzt mehr mit mir, seit die Asche fiel.','Komm, dreh dich mit mir. Aber Vorsicht ... meine Blüten schneiden.'],p2:'Du trittst mir auf die Füße! Dann blühe ... und welke!',d:'Der Tanz ... ist vorbei ... war ich ... schön?'},
 4:{i:['Für den König! ... Welchen König noch mal?'],d:'Ich wollte doch ... nur nach Hause ...'},
 5:{i:['Klapper ... klapper ... Lebendes Fleisch. Wie lange ist das her?'],d:'Zurück ... in den Staub ...'},
 6:{i:['Folge dem Licht, Wanderer ... folge ihm tief ins Moor ...'],d:'Mein Licht ... erlischt ...'},
 7:{i:['GRAAAH. EINDRINGLING. ZERMALMEN.'],d:'STEIN ... ZU ... STAUB.'},
 8:{i:['Die Nacht reitet mit mir. Den Morgen wirst du nicht sehen.'],d:'Der Morgen ... so hell ...'},
 9:{i:['Die Glut flüstert mir zu. Sie sagt, du bist unwürdig.'],d:'Die Glut ... schweigt ...'},
 16:{i:['Wer stört die Ruhe der Gefallenen?'],d:'Ich kehre heim ... ins Grab ...'},
 17:{i:['KNIRSCH. ALLES ... GEFRIERT.'],d:'SCHMELZE ...'},
 18:{i:['Der Sand begräbt Könige. Er wird auch dich begraben.'],d:'Sand ... zu ... Sand ...'},
 19:{i:['Ich rieche frisches Blut. Deine Spur war leicht zu finden.'],d:'Der Jäger ... wird zur Beute ...'},
 20:{i:['Hihi! Noch etwas Dünger für meinen Garten!'],d:'Meine Blumen ... welken ...'},
 21:{i:['Der Sturm hat mich gesandt. Knie nieder!'],d:'Der Wind ... legt sich ...'},
 22:{i:['Sssss ... Asche zu Asche ... und du ... zu Futter ...'],d:'Ssss ... zurück ... in die Glut ...'}};
var ENVS={
 tor:{sky:['#120e1a','#2e1e2c','#6a3e36'],cel:{t:'sun',x:.72,y:.36,r:.07,c:'#ffb070',g:'255,150,90'},far:'mtn',fc:'#24182a',mid:'gate',gr:['#2a2024','#100c0e'],wx:'rain',fog:'rgba(150,110,120,.22)',lc:'255,170,110',gd:'#ff9a5a'},
 mond:{sky:['#03050f','#0b1330','#22365e'],night:1,cel:{t:'moon',x:.62,y:.2,r:.13,c:'#eef0ff',g:'190,210,255'},far:'tower',fc:'#080c1c',mid:'cloud',gr:['#141a30','#070a14'],wx:'stars',fog:'rgba(120,150,255,.16)',lc:'170,200,255',gd:'#6a8aff'},
 wueste:{sky:['#06040e','#160e2c','#3e2440'],night:1,cel:{t:'galaxy'},far:'dune',fc:'#22141a',mid:'mesa',gr:['#3a2618','#140c08'],wx:'meteor',fog:'rgba(210,150,100,.14)',lc:'255,200,140',gd:'#ffb070'},
 thron:{sky:['#040203','#100506','#260809'],cel:{t:'eclipse',x:.5,y:.24,r:.11},far:'pillars',fc:'#0c0709',mid:'throne',gr:['#1a0e10','#050304'],wx:'ash',fog:'rgba(160,20,20,.18)',lc:'255,70,50',gd:'#ff3020'},
 halle:{sky:['#080306','#16060c','#2a0a14'],cel:{t:'none'},far:'windows',fc:'#12070c',mid:'candles',gr:['#22101a','#080306'],wx:'drip',fog:'rgba(170,20,40,.16)',lc:'255,90,90',gd:'#c8141c'},
 vulkan:{sky:['#140402','#3e1006','#9a340c'],cel:{t:'none'},far:'volcano',fc:'#160806',mid:'lava',gr:['#241210','#0a0403'],wx:'embers',fog:'rgba(255,90,30,.18)',lc:'255,140,60',gd:'#ff6a1a'},
 schlacht:{sky:['#220a06','#5a1e0e','#c85e26'],cel:{t:'sun',x:.28,y:.44,r:.1,c:'#ffc070',g:'255,170,90'},far:'hills',fc:'#30160c',mid:'banners',gr:['#34261a','#140e08'],wx:'embers',fog:'rgba(255,150,80,.18)',lc:'255,180,100',gd:'#ff9a3a'},
 eis:{sky:['#030812','#0a1830','#1a3456'],night:1,cel:{t:'aurora'},far:'ice',fc:'#14263e',mid:'crystals',gr:['#2e4a66','#121e30'],wx:'snow',fog:'rgba(200,230,255,.18)',lc:'190,230,255',gd:'#9fd8ff'},
 sturm:{sky:['#05070c','#11161f','#252c3a'],cel:{t:'none'},far:'clouds',fc:'#161b28',mid:'towertop',gr:['#20242c','#0a0c10'],wx:'storm',fog:'rgba(140,160,200,.14)',lc:'255,240,160',gd:'#ffe14a'},
 garten:{sky:['#160a1a','#40203c','#b8606e'],cel:{t:'sun',x:.68,y:.4,r:.09,c:'#ffd0b0',g:'255,190,170'},far:'trees',fc:'#26122a',mid:'blossom',gr:['#382230','#160c14'],wx:'petals',fog:'rgba(255,170,200,.18)',lc:'255,200,220',gd:'#ff8ab0'},
 grab:{sky:['#040808','#0c1616','#1a2a2a'],night:1,cel:{t:'moon',x:.74,y:.22,r:.07,c:'#d0eee0',g:'170,230,200'},far:'trees',fc:'#081212',mid:'graves',gr:['#18221e','#080e0c'],wx:'fireflies',fog:'rgba(140,220,180,.16)',lc:'170,255,210',gd:'#7affc0'},
 sumpf:{sky:['#030806','#091812','#162c24'],night:1,cel:{t:'moon',x:.3,y:.2,r:.06,c:'#dff0d6',g:'180,240,190'},far:'trees',fc:'#07120c',mid:'reeds',gr:['#12261c','#06100a'],wx:'fireflies',fog:'rgba(140,255,180,.2)',lc:'180,255,200',gd:'#8affb0'},
 wald:{sky:['#05090e','#0e1822','#1e2c36'],night:1,cel:{t:'moon',x:.6,y:.2,r:.07,c:'#eef2e4',g:'200,220,200'},far:'trees',fc:'#0a1410',mid:'trees2',gr:['#16241a','#08100a'],wx:'leaves',fog:'rgba(160,200,170,.14)',lc:'200,230,200',gd:'#a8e0a0'}};
var BENV={0:'tor',1:'mond',2:'wueste',3:'thron',10:'halle',11:'vulkan',12:'schlacht',13:'eis',14:'sturm',15:'garten',4:'tor',5:'grab',6:'sumpf',7:'wald',8:'grab',9:'vulkan',16:'grab',17:'eis',18:'wueste',19:'wald',20:'garten',21:'sturm',22:'vulkan'};
var CUTO=null,ENVF={fl:0,b:null},GRN=null;
function cg(y0,y1,c){var g=cx.createLinearGradient(0,y0,0,y1);for(var i=0;i<c.length;i++)g.addColorStop(i/(c.length-1),c[i]);return g}
function rgl(x,y,r,col,a){if(r<=0)return;var g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(1,'rgba('+col+',0)');cx.fillStyle=g;cx.fillRect(x-r,y-r,2*r,2*r)}
function addG(f){cx.save();cx.globalCompositeOperation='lighter';f();cx.restore()}
function envHz(){return Math.round(H*(LAND?.6:.56))}
function eRidge(base,amp,col,seed,par,cam,ro){cx.fillStyle=col;for(var x=0;x<W;x+=2){var X=x+cam.x*par,h=amp*(.55*vn(X*.018,0,seed)+.3*vn(X*.05,1,seed)+(ro||.15)*vn(X*.17,2,seed));cx.fillRect(x,Math.round(base-h),2,Math.round(h)+3)}}
function ePoly(P,col){cx.fillStyle=col;cx.beginPath();cx.moveTo(P[0][0],P[0][1]);for(var i=1;i<P.length;i++)cx.lineTo(P[i][0],P[i][1]);cx.closePath();cx.fill()}
function wrapX(x,m){x=x%m;return x<0?x+m:x}
function envCel(e,cam){var c=e.cel;if(!c||c.t=='none')return;var x=W*(c.x||.5)-cam.x*.04,y=H*(c.y||.25),r=Math.max(5,H*(c.r||.1)),i;
 if(c.t=='sun'){addG(function(){rgl(x,y,r*5,c.g,.22);rgl(x,y,r*2,c.g,.45)});disc(x,y,r,c.c);disc(x-r*.2,y-r*.2,r*.6,'#fff4e0')}
 else if(c.t=='moon'){addG(function(){rgl(x,y,r*4,c.g,.16)});disc(x,y,r,c.c);[[-.3,-.2,.22],[.25,.15,.16],[-.05,.35,.12],[.35,-.3,.1]].forEach(function(q){disc(x+q[0]*r,y+q[1]*r,Math.max(1,r*q[2]),'rgba(120,130,170,.35)')})}
 else if(c.t=='eclipse'){addG(function(){rgl(x,y,r*4,'255,40,20',.3);rgl(x,y,r*1.6,'255,90,40',.55)});disc(x,y,r*1.1,'#ff4a20');disc(x,y,r,'#040102');for(i=0;i<16;i++){var a=i/16*6.283+T*.2,l=r*(1.25+.25*Math.sin(T*3+i*1.7));R(x+Math.cos(a)*l,y+Math.sin(a)*l,1,1,'#ff8a4a')}}
 else if(c.t=='galaxy'){addG(function(){for(i=0;i<5;i++){var t=i/4,gx=W*t,gy=H*(.08+.28*t);rgl(gx,gy,H*.14,i%2?'150,90,200':'90,120,220',.16)}});for(i=0;i<140;i++){var t2=hsh(i,1,21),gx2=W*t2+(hsh(i,2,21)-.5)*H*.1,gy2=H*(.08+.28*t2)+(hsh(i,3,21)-.5)*H*.12,tw=.4+.6*Math.abs(Math.sin(T*1.7+i));R(gx2,gy2,1,1,'rgba('+(i%3?'255,245,230':'200,170,255')+','+(tw*.9).toFixed(2)+')')}}
 else if(c.t=='aurora'){addG(function(){for(var ax=0;ax<W;ax+=2){var a=.5+.5*Math.sin(ax*.05+T*.6),h=H*.2*(.6+.4*Math.sin(ax*.021+T*.3)),y0=H*.04+Math.sin(ax*.03+T)*5;cx.fillStyle=cg(y0,y0+h,['rgba(90,255,190,0)','rgba(90,255,190,'+(.2*a).toFixed(3)+')','rgba(120,140,255,0)']);cx.fillRect(ax,y0,2,h)}})}}
function envFar(e,cam,hz){var k=e.far,c=e.fc,i,x;
 if(k=='mtn'){eRidge(hz-H*.02,H*.22,shd(c,1.25),3,.12,cam,.3);eRidge(hz+2,H*.1,c,4,.25,cam,.2)}
 else if(k=='tower'){eRidge(hz+1,H*.06,shd(c,1.3),5,.15,cam,.1);var tx=W*.24-cam.x*.2,tw=Math.max(6,H*.05),th=H*.42;R(tx-tw/2,hz-th,tw,th,c);ePoly([[tx-tw/2-2,hz-th],[tx+tw/2+2,hz-th],[tx,hz-th-H*.1]],c);R(tx-1,hz-th*.7,2,3,'#ffd890');R(tx-1,hz-th*.4,2,3,'#ffcf7a');addG(function(){rgl(tx,hz-th*.7,8,'255,210,140',.3)});for(i=0;i<3;i++){x=W*(.62+i*.14)-cam.x*.12;R(x,hz-H*(.1+i*.04),4,H*(.1+i*.04),shd(c,1.5))}}
 else if(k=='dune'){eRidge(hz-H*.01,H*.1,shd(c,1.4),6,.1,cam,.02);eRidge(hz+3,H*.06,c,7,.22,cam,.02)}
 else if(k=='pillars'){R(0,H*.12,W,hz-H*.12,'#080405');for(i=0;i<8;i++){x=wrapX(i*W*.2-cam.x*.3,W*1.6)-W*.3;var pw=Math.max(5,H*.045);R(x,H*.08,pw,hz-H*.08,c);R(x-2,H*.08,pw+4,3,shd(c,1.6));R(x-2,hz-4,pw+4,4,shd(c,1.6));R(x+1,H*.1,1,hz-H*.12,'rgba(255,80,60,.12)')}}
 else if(k=='windows'){R(0,0,W,hz,c);for(i=-1;i<4;i++){x=W*(.12+.3*i)-cam.x*.18;var ww=Math.max(8,H*.07),wt=H*.08,wb=hz-H*.1;cx.fillStyle=cg(wt,wb,['#ff5a5a','#a0141c','#40060c']);cx.fillRect(x-ww/2,wt+ww/2,ww,wb-wt-ww/2);ePoly([[x-ww/2,wt+ww/2],[x,wt-ww*.2],[x+ww/2,wt+ww/2]],'#ff6a6a');R(x-.5,wt,1,wb-wt,'#1a060a');R(x-ww/2,(wt+wb)/2,ww,1,'#1a060a');(function(x0){addG(function(){cx.fillStyle='rgba(255,60,60,.07)';ePoly([[x0-ww/2,wb],[x0+ww/2,wb],[x0+ww*2.2,H],[x0-ww*.4,H]],'rgba(255,60,60,.07)')})})(x)}}
 else if(k=='volcano'){var vx=W*.5-cam.x*.15,vb=hz+2,vt=hz-H*.34,vw=H*.5;ePoly([[vx-vw,vb],[vx-H*.08,vt],[vx+H*.08,vt],[vx+vw,vb]],c);addG(function(){rgl(vx,vt,H*.16,'255,110,40',.5)});for(i=0;i<6;i++){var ph=(T*.12+i/6)%1;disc(vx+Math.sin(ph*5+i)*H*.06*ph,vt-ph*H*.3,Math.max(2,H*.03*(1+ph)),'rgba(40,24,20,'+(.5*(1-ph)).toFixed(2)+')')}for(i=0;i<5;i++){var lx=vx-H*.05+i*H*.025,ly=vt+H*.02+i*H*.05;R(lx,ly,2,H*.06,'rgba(255,'+(90+i*20)+',30,.6)')}eRidge(hz+3,H*.05,shd(c,.8),8,.3,cam,.3)}
 else if(k=='hills'){eRidge(hz,H*.09,c,9,.15,cam,.1);for(i=0;i<5;i++){x=wrapX(i*W*.27-cam.x*.15,W*1.2)-W*.1;var fy=hz-H*.02+(i%2)*3;addG(function(){rgl(x,fy,6,'255,140,60',.5)});R(x,fy-2,1,2,'#ffd06a')}}
 else if(k=='ice'){eRidge(hz,H*.26,shd(c,1.3),10,.12,cam,.7);eRidge(hz+2,H*.12,c,11,.25,cam,.5)}
 else if(k=='clouds'){for(i=0;i<16;i++){x=wrapX(i*W*.11+T*4-cam.x*.1,W*1.4)-W*.2;var cy=H*(.08+.25*hsh(i,1,13));disc(x,cy,Math.max(6,H*(.06+.05*hsh(i,2,13))),i%2?c:shd(c,1.2))}if(ENVF.fl>.2)addG(function(){rgl(W*.5,H*.2,H*.4,'200,210,255',ENVF.fl*.3)})}
 else if(k=='trees'){for(i=0;i<22;i++){x=wrapX(i*W*.09+hsh(i,3,15)*12-cam.x*.22,W*1.5)-W*.2;var th2=H*(.1+.12*hsh(i,4,15)),tw2=th2*.45;ePoly([[x,hz-th2],[x+tw2,hz+2],[x-tw2,hz+2]],i%3?c:shd(c,1.25))}}}
function envMid(e,cam,hz){var k=e.mid,i,x,y;
 if(k=='gate'){var gx=W*.5-cam.x*.5,gw=H*.2,gh=H*.34,pw=Math.max(6,H*.06),gc='#100a10';R(gx-gw-pw/2,hz-gh,pw,gh+H*.05,gc);R(gx+gw-pw/2,hz-gh*.82,pw,gh*.82+H*.05,gc);for(i=0;i<10;i++){var a=Math.PI+i/9*Math.PI*.72,ax=gx+Math.cos(a)*gw,ay=hz-gh+Math.sin(a)*gh*.45;R(ax-3,ay-3,6,6,gc)}
  [gx-gw,gx+gw].forEach(function(tx,j){var ty=hz-gh*(j?.62:.7),f=Math.floor(T*12+j)%3;var z=CZ;R(tx-z,ty,2*z,5*z,'#3a2a1a');R(tx-2*z,ty-(4+f)*z,4*z,(4+f)*z,'#ff7a1f');R(tx-z,ty-(6+f)*z,2*z,3*z,'#ffd24a');R(tx-z/2,ty-(5+f)*z,z,z,'#fff4d0');addG(function(){rgl(tx,ty-3,H*.12,'255,150,70',.32)})});R(gx-gw+pw,hz-gh*.6,3,gh*.4,'#4a1414');R(gx-gw+pw+3,hz-gh*.6,1,gh*.3,'#2a0a0a')}
 else if(k=='cloud'){for(i=0;i<8;i++){x=wrapX(i*W*.2+T*6-cam.x*.4,W*1.5)-W*.25;disc(x,hz-H*(.02+.04*hsh(i,5,17)),Math.max(5,H*.05),'rgba(40,56,110,.45)')}}
 else if(k=='mesa'){[[.08,.2],[.86,.16]].forEach(function(q,j){var mx=W*q[0]-cam.x*.45,mh=H*q[1],mw=H*.14;ePoly([[mx-mw,hz+4],[mx-mw*.6,hz-mh],[mx+mw*.5,hz-mh-3],[mx+mw,hz+4]],'#160c0c');R(mx-mw*.6,hz-mh,mw*1.1,2,'#3a2420')})}
 else if(k=='throne'){var txc=W*.5-cam.x*.35,tb=hz+H*.02,tw=H*.16,th=H*.4;ePoly([[txc-tw,tb],[txc-tw,tb-th*.5],[txc-tw*.7,tb-th],[txc-tw*.35,tb-th*.82],[txc,tb-th*1.12],[txc+tw*.35,tb-th*.82],[txc+tw*.7,tb-th],[txc+tw,tb-th*.5],[txc+tw,tb]],'#0a0607');R(txc-tw*1.3,tb,tw*2.6,3,'#140a0c');R(txc-tw*1.6,tb+3,tw*3.2,3,'#1c0e10');addG(function(){rgl(txc,tb-th*.6,H*.25,'255,50,30',.12)})}
 else if(k=='candles'){[W*.1-cam.x*.5,W*.9-cam.x*.5].forEach(function(cxp){var cb=hz+H*.1,ch=H*.24;var z=CZ;R(cxp-z,cb-ch,2*z,ch,'#1a0c10');R(cxp-6*z,cb-ch*.7,12*z,2*z,'#1a0c10');[-6*z,0,6*z].forEach(function(dx,j){var fy=cb-ch*(j==1?1:.7)-5*z,f=Math.floor(T*11+j)%3;R(cxp+dx-z,fy,2*z,4*z,'#e8d8c0');R(cxp+dx-z,fy-(3+f*.5)*z,2*z,3*z,'#ffb347');R(cxp+dx-z/2,fy-2*z,z,z,'#fff4d0');addG(function(){rgl(cxp+dx,fy-2,H*.08,'255,160,90',.3)})})})}
 else if(k=='lava'){addG(function(){for(var lx=0;lx<W;lx+=2){var ly=hz+H*.08+Math.sin((lx+cam.x*.6)*.04)*H*.04+((lx+cam.x*.6)*.12)%1,pw=.5+.5*Math.sin(T*2+lx*.05);R(lx,ly,2,3,'rgba(255,'+(90+Math.round(60*pw))+',20,.75)');R(lx,ly+1,2,1,'rgba(255,230,120,'+(.4*pw).toFixed(2)+')')}rgl(W*.2-cam.x*.5,hz+H*.18,H*.18,'255,90,20',.25);rgl(W*.85-cam.x*.5,hz+H*.25,H*.15,'255,110,30',.22)});for(i=0;i<6;i++){x=wrapX(i*W*.21-cam.x*.6,W*1.3)-W*.1;var ry=hz+H*(.12+.2*hsh(i,6,19));ePoly([[x-6,ry],[x-2,ry-7],[x+5,ry-5],[x+7,ry]],'#120806')}}
 else if(k=='banners'){for(i=0;i<7;i++){x=wrapX(i*W*.19-cam.x*.6,W*1.4)-W*.2;var by2=hz+H*(.04+.1*hsh(i,7,23)),bh=H*(.16+.08*hsh(i,8,23)),lean=(hsh(i,9,23)-.5)*.4;for(var q=0;q<bh;q++)R(x+lean*q,by2-q,1,1,'#1a100a');var fx=x+lean*bh,fy=by2-bh,fl=Math.sin(T*3+i)*2;ePoly([[fx,fy],[fx+H*.06+fl,fy+2],[fx+H*.05+fl,fy+H*.04],[fx+H*.03,fy+H*.03],[fx,fy+H*.05]],i%2?'#7a1a14':'#3a1a10')}}
 else if(k=='crystals'){for(i=0;i<7;i++){x=wrapX(i*W*.17-cam.x*.55,W*1.3)-W*.15;var cy2=hz+H*(.04+.14*hsh(i,10,25)),chh=H*(.08+.1*hsh(i,11,25));ePoly([[x-4*CZ,cy2],[x-CZ,cy2-chh],[x+4*CZ,cy2]],'#5a8ab8');ePoly([[x-CZ,cy2-chh],[x+4*CZ,cy2],[x+CZ,cy2]],'#a8d8f4')}}
 else if(k=='towertop'){var bt=H-H*.16;R(0,bt,W,H*.16,'#0e1016');for(x=-8*CZ;x<W+8*CZ;x+=16*CZ)R(x-cam.x*.8%(16*CZ),bt-H*.05,10*CZ,H*.05,'#0e1016');R(0,bt,W,1,'#2a3040')}
 else if(k=='blossom'){[W*.06-cam.x*.5,W*.94-cam.x*.5].forEach(function(tx,j){R(tx-2,hz-H*.2,4,H*.3,'#2a1420');for(var b2=0;b2<9;b2++)disc(tx+(hsh(b2,j,27)-.5)*H*.22,hz-H*(.2+.1*hsh(b2,j+3,27)),Math.max(4,H*.05),b2%2?'#e07a9a':'#c8587a')})}
 else if(k=='graves'){for(i=0;i<8;i++){var d=hsh(i,12,29),gx2=wrapX(i*W*.17-cam.x*(.3+.4*d),W*1.4)-W*.2,gy2=hz+H*(.03+.22*d),s=(.5+d)*CZ;if(i%3==0){R(gx2-1,gy2-9*s,2,9*s,'#16201c');R(gx2-3*s,gy2-7*s,6*s,2,'#16201c')}else{R(gx2-3*s,gy2-6*s,6*s,6*s,'#1a2420');disc(gx2,gy2-6*s,3*s,'#1a2420')}}}
 else if(k=='reeds'){for(i=0;i<30;i++){var rx=wrapX(i*W*.05-cam.x*.6,W*1.5)-W*.25,rb=hz+H*(.05+.18*hsh(i,13,31)),rh=H*(.05+.05*hsh(i,14,31));R(rx,rb-rh,1,rh,'#0c1a12');if(i%4==0)R(rx-1,rb-rh,3,3,'#16261a')}R(0,hz+H*.06,W,2,'rgba(160,255,200,.08)')}
 else if(k=='trees2'){[W*.04-cam.x*.6,W*.96-cam.x*.6].forEach(function(tx){R(tx-5*CZ,0,10*CZ,H,'#060a08');R(tx-3*CZ,0,2*CZ,H,'#0e1610')})}}
function envWx(e,cam){var k=e.wx,i,x,y,n;
 if(k=='rain'||k=='storm'){for(i=0;i<46;i++){x=wrapX(hsh(i,1,5)*W*1.4-T*CZ*70*(1+i%3*.15)-cam.x*.8,W*1.2)-W*.1;y=wrapX(hsh(i,2,5)*H+T*CZ*300*(1+i%2*.25),H+10)-5;for(n=0;n<5*CZ;n++)R(x-n*.3,y-n,1,1,'rgba(170,190,225,'+(.28-n*.04/CZ).toFixed(2)+')')}}
 if(k=='storm'){ENVF.fl*=.9;if(Math.random()<.012){ENVF.fl=1;var bx=W*(.2+.6*Math.random()),P1=[[bx,0]];for(i=1;i<8;i++)P1.push([P1[i-1][0]+(Math.random()-.5)*14,i*H*.06]);ENVF.b=P1;snd(80,.5,'sawtooth',.06,30)}if(ENVF.fl>.3&&ENVF.b){var PB=ENVF.b;for(i=1;i<PB.length;i++)line2(PB[i-1][0],PB[i-1][1],PB[i][0],PB[i][1],'#e8f0ff','#ffffff')}if(ENVF.fl>.05)R(0,0,W,H,'rgba(210,220,255,'+(ENVF.fl*.35).toFixed(2)+')')}
 else if(k=='snow'){for(i=0;i<44;i++){x=wrapX(hsh(i,3,5)*W+Math.sin(T*.8+i)*6-cam.x*.6,W);y=wrapX(hsh(i,4,5)*H+T*CZ*(14+i%4*5),H);R(x,y,i%5?1:2,i%5?1:2,'rgba(240,248,255,.8)')}}
 else if(k=='ash'){for(i=0;i<34;i++){x=wrapX(hsh(i,5,5)*W+Math.sin(T*.6+i)*5-cam.x*.5,W);y=wrapX(hsh(i,6,5)*H+T*CZ*(8+i%3*4),H);R(x,y,i%4?1:2,1,'rgba(160,150,150,.55)')}}
 else if(k=='embers'){addG(function(){for(i=0;i<30;i++){x=wrapX(hsh(i,7,5)*W+Math.sin(T*1.4+i)*5-cam.x*.5,W);y=wrapX(hsh(i,8,5)*H-T*CZ*(16+i%4*6),H);var f=.5+.5*Math.sin(T*9+i);R(x,y,1,1,'rgba(255,'+(120+Math.round(f*100))+',40,'+(.5+.5*f).toFixed(2)+')')}})}
 else if(k=='petals'){for(i=0;i<26;i++){x=wrapX(hsh(i,9,5)*W+T*CZ*(10+i%3*4)-cam.x*.6,W);y=wrapX(hsh(i,10,5)*H+T*CZ*(9+i%2*5)+Math.sin(T+i)*4,H);R(x,y,2,1,i%3?'rgba(255,170,200,.85)':'rgba(255,230,240,.85)')}}
 else if(k=='stars'||k=='meteor'){for(i=0;i<(k=='meteor'?3:1);i++){var ph=(T*.25+i*.37)%1.6;if(ph<1){var sx=W*(.15+.7*hsh(i,Math.floor(T*.25+i*.37),7)),sy=H*.05+ph*H*.3;for(n=0;n<9;n++)R(sx-ph*W*.3+n*1.4,sy-n*.7,1,1,'rgba(255,'+(k=='meteor'?200:240)+','+(k=='meteor'?140:255)+','+(.9-n*.1).toFixed(2)+')')}}}
 else if(k=='drip'){for(i=0;i<10;i++){x=W*hsh(i,11,5);y=wrapX(hsh(i,12,5)*H+T*CZ*(50+i%3*20),H);R(x,y,1,2,'rgba(200,20,30,.7)')}}
 else if(k=='fireflies'){addG(function(){for(i=0;i<16;i++){x=wrapX(hsh(i,13,5)*W+Math.sin(T*.7+i*1.3)*10-cam.x*.4,W);y=H*(.35+.5*hsh(i,14,5))+Math.cos(T*.9+i)*6;var f=.5+.5*Math.sin(T*3+i*2);rgl(x,y,4,'200,255,140',.35*f);R(x,y,1,1,'rgba(230,255,180,'+f.toFixed(2)+')')}})}
 else if(k=='leaves'){for(i=0;i<16;i++){x=wrapX(hsh(i,15,5)*W+T*CZ*(8+i%3*3)-cam.x*.6,W);y=wrapX(hsh(i,16,5)*H+T*CZ*(7+i%2*4)+Math.sin(T*1.3+i)*5,H);R(x,y,2,1,i%2?'rgba(120,140,70,.8)':'rgba(150,110,60,.8)')}}}
function envDraw(e,cam,dk){var hz=envHz(),i;cam=cam||{x:0};cx.fillStyle=cg(0,hz,e.sky);cx.fillRect(0,0,W,hz+2);
 if(e.night)for(i=0;i<70;i++){var x=wrapX(hsh(i,7,3)*W*1.2-cam.x*.03,W),y=hsh(i,8,3)*hz*.85,tw=.3+.55*Math.abs(Math.sin(T*1.3+i*2.1));R(x,y,1,1,'rgba(255,250,235,'+tw.toFixed(2)+')')}
 envCel(e,cam);envFar(e,cam,hz);cx.fillStyle=cg(hz,H,e.gr);cx.fillRect(0,hz,W,H-hz);
 cx.globalAlpha=.07;for(i=-7;i<=7;i++){var bx=W/2+i*W*.16-cam.x*.6;line2(W/2+i*2-cam.x*.05,hz,bx*1.6-W*.3,H,'#ffffff')}cx.globalAlpha=1;
 envMid(e,cam,hz);var fg=cx.createLinearGradient(0,hz-H*.12,0,hz+H*.1);fg.addColorStop(0,'rgba(0,0,0,0)');fg.addColorStop(.5,e.fog);fg.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=fg;cx.fillRect(0,hz-H*.12,W,H*.22);
 if(dk)R(0,0,W,H,'rgba(0,0,0,'+dk+')')}
function cinePost(e){if(e){cx.save();cx.globalCompositeOperation='soft-light';cx.globalAlpha=.32;cx.fillStyle=e.gd;cx.fillRect(0,0,W,H);cx.restore()}
 var g=cx.createRadialGradient(W/2,H*.45,Math.min(W,H)*.28,W/2,H*.45,Math.max(W,H)*.78);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.62)');cx.fillStyle=g;cx.fillRect(0,0,W,H);
 if(!GRN){GRN=mkc(64,64);var gg=GRN.getContext('2d'),id=gg.createImageData(64,64),u=new Uint32Array(id.data.buffer);for(var i=0;i<u.length;i++){var v=Math.random()*255|0;u[i]=((Math.random()*70|0)<<24|v<<16|v<<8|v)>>>0}gg.putImageData(id,0,0);GRN.p=cx.createPattern(GRN,'repeat')}
 var ox=Math.random()*64|0,oy=Math.random()*64|0;cx.save();cx.globalAlpha=.18;cx.translate(-ox,-oy);cx.fillStyle=GRN.p;cx.fillRect(ox,oy,W,H);cx.restore()}
/* Figuren in Szenen */
function bcol(D){return(D.A&&D.A.ec)||D.ec||'#ffd24a'}
function bossLit(D,p2,x,y,k,o){o=o||{};k=k*CZ;var A=D.A,im=artImg(D,p2,k,o.m?1:0),F=artFrame(D,p2,im,o.white,o.ec||(p2?(A.ec2||'#ff3b2f'):(A.ec||D.ec)),o.pg||0),x0=Math.round(x-im.w/2),y0=Math.round(y-im.h+(A.dy||0)*k);
 if(!o.ns){cx.fillStyle='rgba(0,0,0,.42)';cx.beginPath();cx.ellipse(x,y-1,im.w*.34,Math.max(2,k*1.5),0,0,6.283);cx.fill()}
 if(o.sil){cx.drawImage(bossSil(im,o.sil),x0,y0);var ec=o.ec||A.ec||D.ec;if(o.eyes!==0)A.ey.forEach(function(q){var ex=x0+q[0]*k,ey=y0+q[1]*k;addG(function(){rgl(ex,ey,3*k,rgbS(ec),.6)});R(ex-k/2,ey-k/3,Math.max(1,k),Math.max(1,k*.7),ec)});return[x0,y0,im.w,im.h]}
 if(o.rim){var s=bossSil(im,o.rim);cx.globalAlpha=.75;cx.drawImage(s,x0-1,y0);cx.drawImage(s,x0,y0-1);cx.globalAlpha=1}
 cx.drawImage(F,x0,y0);return[x0,y0,im.w,im.h]}
function bustK(A){return Math.max(3,Math.min(12,Math.floor(Math.min(W*.84/A.cw,H*(LAND?.48:.34)/A.ch))))}
function bossBust(D,p2,cxp,cyp,K,m,pg,ec){var A=D.A,im=artImg(D,p2,K,m?1:0),F=artFrame(D,p2,im,false,ec||(p2?(A.ec2||'#ff3b2f'):(A.ec||D.ec)),pg||0),cw=Math.round(A.cw*K),ch=Math.round(A.ch*K),sx=Math.round((A.fc[0]-A.cw/2)*K),sy=Math.max(0,Math.round((A.fc[1]-A.ch/2)*K)),x0=Math.round(cxp-cw/2),y0=Math.round(cyp-ch/2);
 var C2=bossBust.c||(bossBust.c=mkc(8,8));if(C2.width!=cw||C2.height!=ch){C2.width=cw;C2.height=ch}var g=C2.getContext('2d');g.globalCompositeOperation='source-over';g.clearRect(0,0,cw,ch);g.drawImage(F,sx,sy,cw,ch,0,0,cw,ch);
 g.globalCompositeOperation='destination-in';var rg=g.createRadialGradient(cw/2,ch*.42,Math.min(cw,ch)*.3,cw/2,ch*.46,Math.max(cw,ch)*.62);rg.addColorStop(0,'rgba(0,0,0,1)');rg.addColorStop(.62,'rgba(0,0,0,1)');rg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg;g.fillRect(0,0,cw,ch);
 var lg=g.createLinearGradient(0,0,0,ch);lg.addColorStop(0,'rgba(0,0,0,1)');lg.addColorStop(.6,'rgba(0,0,0,1)');lg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=lg;g.fillRect(0,0,cw,ch);g.globalCompositeOperation='source-over';
 cx.drawImage(C2,x0,y0);return[x0,y0,cw,ch]}
function heroBack(x,y,z,walk){heroAt('b',walk?1+Math.floor(T*6)%2:0,x,y,z)}
/* Einstellungen */
function shotEst(e,D,t,mini){var cam={x:t*9-14},hz=envHz();envDraw(e,cam);var bx=W/2-cam.x*.5-7,by=hz+Math.round(H*.05);
 if(t>.5)addG(function(){rgl(bx,by-H*.08,H*.14,e.lc,.08+.06*Math.sin(T*4))});
 bossLit(D,0,bx,by,1,{sil:'#040306',ns:1});envWx(e,cam);
 var u=Math.min(1,t/2),hx=LAND?W*.3:W*.5,hy=H*(1.04-.14*u);heroBack(hx,hy,2,u<1);cx.fillStyle=cg(H*.8,H,['rgba(0,0,0,0)','rgba(0,0,0,.5)']);cx.fillRect(0,H*.8,W,H*.2)}
function shotTalk(e,D,p2,t,s,j){var cam={x:20+j*36+t*3};envDraw(e,cam,.5);var A=D.A,K=bustK(A),bx=Math.round(W*.5),by=Math.round(H*(LAND?.42:.46))+Math.round((1-Math.min(1,t/3))*3*(j%2?-1:1));
 addG(function(){rgl(bx,by-A.ch*K*.1,A.cw*K*.7,e.lc,.22+.04*Math.sin(T*2));rgl(bx-A.cw*K*.5,by-A.ch*K*.3,A.cw*K*.4,e.lc,.18)});
 var typing=CUT&&CUT.t*30<(s.txt||'').length,m=typing&&Math.floor(T*8)%2;bossBust(D,p2,bx,by,K,m);envWx(e,cam)}
function shotTitle(e,D,t,mini){var cam={x:-t*5},hz=envHz(),by=Math.round(H*(LAND?.88:.76));envDraw(e,cam,.08);
 addG(function(){rgl(W/2,by-H*.22,H*.5,e.lc,.2+.08*Math.sin(T*3))});
 var sk=t<.7?(Math.random()-.5)*3*(1-t/.7):0;cx.save();cx.translate(Math.round(sk),Math.round(sk));bossLit(D,0,W/2,by,2,{rim:'#'+((1<<24)+(parseInt(e.lc.split(',')[0])<<16)+(parseInt(e.lc.split(',')[1])<<8)+parseInt(e.lc.split(',')[2])).toString(16).slice(1)});cx.restore();
 for(var i=0;i<3;i++){var r=((t*130+i*34)%120)*CZ;for(var q=0;q<36;q++){var a=q/36*6.283;R(W/2+Math.cos(a)*r,by-H*.12+Math.sin(a)*r*.45,2,1,'rgba('+e.lc+','+Math.max(0,.45-r/CZ/260).toFixed(2)+')')}}
 if(t<.25)R(0,0,W,H,'rgba(255,245,230,'+((.25-t)*2.4).toFixed(2)+')');
 envWx(e,cam);heroBack(LAND?W*.16:W*.18,H*.97,2,0)}
function shotWide(e,D,t){var cam={x:t*3},by=Math.round(H*(LAND?.86:.74));envDraw(e,cam,.15);bossLit(D,0,W/2,by,2,{});envWx(e,cam);heroBack(LAND?W*.16:W*.2,H*.97,2,0)}
function shotKneel(e,D,t){var cam={x:0},by=Math.round(H*(LAND?.88:.76)),kn=Math.min(1,t/.5),sk=(Math.random()-.5)*2.4*kn;envDraw(e,cam,.35+.2*kn);
 bossLit(D,0,W/2+sk,by+kn*5,2,{white:Math.floor(T*14)%5==0});
 for(var i=0;i<30;i++){var a=i*.97+T,r=(1-((t*1.4+i*.13)%1))*H*.35;R(W/2+Math.cos(a)*r,by-H*.15+Math.sin(a)*r*.7,2,2,i%2?'#ff3b2f':'#ffb347')}
 if(Math.floor(t*4)!=Math.floor((t-.017)*4))snd(60,.25,'sine',.12,40);if(Math.floor(T*8)%6==0)R(0,0,W,H,'rgba(255,30,20,.12)')}
function shotP2(e,D,t){var cam={x:0},by=Math.round(H*(LAND?.88:.76)),r=Math.min(1,t/.3);envDraw(e,cam,.1);
 addG(function(){rgl(W/2,by-H*.2,H*.5,'255,60,40',.3+.1*Math.sin(T*6))});
 for(var i=0;i<16;i++){var a=T*3+i*.4,rr=H*.16+6*Math.sin(T*5+i);R(W/2+Math.cos(a)*rr,by-H*.18+Math.sin(a)*rr*.75,3,3,i%2?'#ff3b2f':'#ffb347')}
 bossLit(D,1,W/2,by+(1-r)*6,2,{rim:'#ff3b2f'});if(t<.25)R(0,0,W,H,'rgba(255,255,255,'+(1-t*4).toFixed(2)+')');envWx(e,cam)}
function shotDeath(e,D,t,s){var cam={x:t*2},p2=!D.mini;envDraw(e,cam,.6);var A=D.A,K=bustK(A),bx=Math.round(W*.5),by=Math.round(H*(LAND?.42:.46)),need=cutNeed(s),pg=.68*Math.max(0,Math.min(1,(t-1.4)/Math.max(1,need-1.9)));
 addG(function(){rgl(bx,by,A.cw*K*.6,e.lc,.16*(1-pg))});var typing=CUT&&CUT.t*30<(s.txt||'').length,m=typing&&Math.floor(T*7)%2;bossBust(D,p2,bx,by,K,m,pg);
 addG(function(){for(var i=0;i<22;i++){var ph=(T*.3+hsh(i,1,77))%1,x=bx+(hsh(i,2,77)-.5)*A.cw*K,y=by+A.ch*K*.3-ph*H*.5;R(x,y,1,1,'rgba('+e.lc+','+((1-ph)*.8*Math.max(.2,pg)).toFixed(2)+')')}})}
/* Motor-Überschreibungen */
function maraURL(){return npcPort('mara',0)}
function startCut(k,done,o){CUTO=o||null;var sh=cutShots(k);if(!sh.length){CUTO=null;if(done)done();return}CUT={k:k,t:0,i:0,done:done,S:sh,tt:0,h:'',o:o||null};cutPrewarm(k);CUTO=null;state='cut';cls.style.display='none';bn.style.display='none';ov.className='cut2';ov.innerHTML='';if(skp)skp.style.display='block';if(act)setAct(null)}
function cutUp(dt){if(!CUT)return;cutPrewarmStep();var s=CUT.S[CUT.i];if(!s)return;if(!s._s){s._s=1;if(s.on)s.on()}CUT.t+=dt;CUT.tt+=dt;
 var L=s.txt||'',n=Math.floor(CUT.t*30),h='';
 if(s.card)h='<div class="card2'+(s.cp?' tp':'')+(s.vs?' vs':'')+'">'+s.card+'</div>';else if(L)h='<div class="sub'+(s.who?' dlg':'')+'"'+(s.who?' style="--bc:'+(s.wc||'#ffd24a')+'"':'')+'>'+(s.port=='mara'?'<img src="'+maraURL()+'" alt="">':'')+'<div>'+(s.who?'<b style="color:'+(s.wc||'#ffd24a')+'">'+s.who+'</b>':'')+'<span>'+L.slice(0,n)+'</span>'+(n>=L.length?'<i>▼</i>':'')+'</div></div>';
 if(s.card&&CUT.t<.15)h=h.replace('"card2','"card2 fi');if(h!==CUT.h){CUT.h=h;ov.innerHTML=h}
 if(s.talk&&typeof L=='string'&&n<L.length&&n%3==0&&Math.floor((CUT.t-dt)*30)!=n)snd(s.wc=='#e8b0ff'?520:140+((n*37)%60),.04,'square',.018,s.wc=='#e8b0ff'?560:120);
 if(!s.hold&&CUT.t>=cutNeed(s))cutNext()}
function endCut(){var c=CUT;CUT=null;CUTO=null;artGC();if(skp)skp.style.display='none';ov.className='';ov.innerHTML='';if(!c){shake=0;return}
 if(c.o&&c.o.demo){shake=0;if(c.done)c.done();return}
 if(c.k=='p2'){state='play';bn.style.display='block';B.st='rec';B.t=.8;rings.push({x:B.x,y:B.y,l:.35,big:1});shake=9}else if(c.done)c.done();else{state='play';bn.style.display='block';if(B&&!B.off)B.ia=0}if(c.k!='p2')shake=0}
function drawCutI(){var s=CUT.S[CUT.i];if(!s)return;cx.save();s.f(CUT.t,s);cx.restore();cx.imageSmoothingEnabled=false;cinePost(s.e);
 var lb=Math.round(Math.min(1,CUT.tt/.45)*H*.12);R(0,0,W,Math.round(lb*.75),'#000');R(0,H-lb,W,lb,'#000');
 if(CUT.t<.3)R(0,0,W,H,'rgba(0,0,0,'+((1-CUT.t/.3)*.85).toFixed(2)+')');if(s.fo&&CUT.t>cutNeed(s)-.5)R(0,0,W,H,'rgba(0,0,0,'+Math.min(1,(CUT.t-cutNeed(s)+.5)/.5).toFixed(2)+')')}
function bossAt(D,p2,x,y,z,white,ol){if(!D.A){var o=bossImgP(D,p2),w=o.w*z,h=o.h*z;cx.drawImage(white?bossSil(o,'#ffffff'):o.im,Math.round(x-w/2),Math.round(y-h),w,h);return}return bossLit(D,p2,x,y,z,{white:white,ns:1,rim:ol&&ol!='#0a0a0e'&&ol!='#000'?ol:null})}
function cutShots(k){var o=CUTO||{},D=o.D||(B&&B.D),ix=o.ix!=null?o.ix:(B&&B.ix),L=[],TK=(D&&BTALK[ix])||{},e=ENVS[BENV[ix]]||ENVS.tor,nm=D&&D.n,wc=D&&bcol(D);
 function S(x){x.e=e;L.push(x)}
 if(k=='boss'&&D&&D.A){var lore=(STORY[ix]||[])[0]||'';
  S({d:3.2,txt:lore,f:function(t){shotEst(e,D,t)}});
  (TK.i||[]).forEach(function(line,j){S({txt:line,who:nm,wc:wc,talk:1,f:function(t,s){shotTalk(e,D,0,t,s,j)}})});
  S({d:2.8,cp:1,card:'<div class=bn>'+nm+'</div><div class=bl></div><div class=bs>'+(D.sub||'')+'</div>',on:function(){snd(70,.9,'sawtooth',.12,35);snd(180,.6,'square',.05,60);shake=6},f:function(t){shotTitle(e,D,t)}});
  if(HINT[ix]&&!o.demo)S({txt:HINT[ix],who:'Mara',wc:'#e8b0ff',port:'mara',f:function(t){shotWide(e,D,t)}});return L}
 if(k=='mini'&&D&&D.A){S({d:2.4,f:function(t){shotEst(e,D,t,1)}});if(TK.i)S({txt:TK.i[0],who:nm,wc:wc,talk:1,f:function(t,s){shotTalk(e,D,0,t,s,0)}});
  S({d:2.2,cp:1,card:'<div class=bn>'+nm+'</div><div class=bl></div><div class=bs>Feldboss</div>',on:function(){snd(90,.6,'sawtooth',.08,45)},f:function(t){shotTitle(e,D,t,1)}});return L}
 if(k=='p2'&&D&&D.A){S({d:1.7,f:function(t){shotKneel(e,D,t)}});if(TK.p2)S({txt:TK.p2,who:nm,wc:'#ff5a4a',talk:1,f:function(t,s){shotTalk(e,D,1,t,s,1)}});
  S({d:2.8,cp:1,card:'<div class=bs>ZWEITE PHASE</div><div class=bl></div><div class=bn>'+(D.sub2||D.n)+'</div>',on:function(){snd(50,1,'sawtooth',.13,25);snd(400,.4,'square',.06,90)},f:function(t){shotP2(e,D,t)}});return L}
 if(k=='death'&&D&&D.A){S({txt:TK.d||'...',who:nm,wc:wc,talk:1,fo:1,f:function(t,s){shotDeath(e,D,t,s)}});return L}
 if(k=='boss'||k=='mini'||k=='p2'||k=='death')return cutShots_o(k);
 return cutStory(k)}
function cutShots_o(k){var D=B&&B.D,L=[];if(!D)return L;if(k=='boss')L.push({d:2.6,card:'<div class=bn>'+D.n+'</div><div class=bl></div><div class=bs>'+(D.sub||'')+'</div>',f:function(t){arenaBg(t,.6);bossAt(D,0,W/2,H*.5,2)}});return L}
/* Abschiedsworte nach dem Sieg (einmal pro Boss und Lauf) */
function deathCut(done){var D=B&&B.D;RN.dk=RN.dk||{};if(!D||!D.A||B.off||!(MODE=='world'||MODE=='story')||RN.dk[B.ix]||!BTALK[B.ix]){done();return}RN.dk[B.ix]=1;startCut('death',done)}
/* Kino-Vorführung (Admin) */
function cinema(k,ix){var prev=state,hadP=!!P&&prev!='title'&&prev!='pick'&&prev!='help'&&prev!='win';adm=0;ap.style.display='none';
 startCut(k,function(){if(!hadP){go('title');return}if(prev=='play'){state='play';bn.style.display='block'}else go(prev)},{D:BS[ix],ix:ix,demo:1})}
