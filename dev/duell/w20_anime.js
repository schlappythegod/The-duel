/* ===================== ZWISCHENSEQUENZ-NACHBEARBEITUNG (einheitlicher Dark-Fantasy-Pixelstil) ===================== */
/* Dunkles Grading + Korn aus dem Kino-Modul, dazu Lichtstrahlen, Aschestreifen, Augen-Cut-in und Lichtblitze */
var TLUT=null,AN={k:'',t:0,e:null,D:null,j:0,bust:null};
var _w13CP=cinePost;
function hx2(c){c=c.replace('#','');if(c.length==3)c=c[0]+c[0]+c[1]+c[1]+c[2]+c[2];var n=parseInt(c,16);return[(n>>16)&255,(n>>8)&255,n&255]}
function mixc(a,b,t){return[Math.round(a[0]+(b[0]-a[0])*t),Math.round(a[1]+(b[1]-a[1])*t),Math.round(a[2]+(b[2]-a[2])*t)]}
function rgbs(a,al){return 'rgba('+a[0]+','+a[1]+','+a[2]+','+(al==null?1:al)+')'}
/* Hochauflösende Fläche mit willReadFrequently, damit der Filter flüssig läuft */
hcOn=function(){if(!HC){HC=document.createElement('canvas');HC.id='hc';HC.style.cssText='position:absolute;left:0;top:0;image-rendering:pixelated;pointer-events:none';cv.parentNode.insertBefore(HC,cv.nextSibling);HC.g=HC.getContext('2d',{willReadFrequently:true})}
 var w=W*CQ,h=H*CQ;if(HC.width!=w||HC.height!=h){HC.width=w;HC.height=h}HC.style.width=cv.style.width;HC.style.height=cv.style.height;if(HC.style.display!='block')HC.style.display='block'};
/* Kern: Cel-Filter */
function animeFilter(){var w=W|0,h=H|0,n=w*h;if(n<16)return;var id;try{id=cx.getImageData(0,0,w,h)}catch(e){return}var d=id.data;
 if(!AN.b||AN.b.length!=n*3){AN.b=new Float32Array(n*3);AN.c=new Float32Array(n*3);AN.L=new Float32Array(n)}
 var b=AN.b,c=AN.c,L=AN.L,x,y,i,j,k;
 // horizontale Box-Unschärfe (3) gegen Dither-Rauschen
 for(y=0;y<h;y++){var r0=y*w;for(x=0;x<w;x++){i=r0+x;var a=(x>0?i-1:i)*4,m=i*4,z=(x<w-1?i+1:i)*4;k=i*3;c[k]=(d[a]+2*d[m]+d[z])*.25;c[k+1]=(d[a+1]+2*d[m+1]+d[z+1])*.25;c[k+2]=(d[a+2]+2*d[m+2]+d[z+2])*.25}}
 // vertikal
 for(y=0;y<h;y++){var up=(y>0?y-1:y)*w,dn=(y<h-1?y+1:y)*w,r1=y*w;for(x=0;x<w;x++){i=r1+x;k=i*3;var ku=(up+x)*3,kd=(dn+x)*3;b[k]=(c[ku]+2*c[k]+c[kd])*.25;b[k+1]=(c[ku+1]+2*c[k+1]+c[kd+1])*.25;b[k+2]=(c[ku+2]+2*c[k+2]+c[kd+2])*.25;L[i]=.299*b[k]+.587*b[k+1]+.114*b[k+2]}}
 // Tonstufen + Sättigung + Konturen
 var thr=30*30;if(!TLUT){TLUT=new Float32Array(257);for(var u=0;u<257;u++){var sq=Math.sqrt(u/255),qq=Math.min(1,Math.round(sq*6+.18)/6),lq=qq*qq*255*1.03+3;TLUT[u]=u>1?lq/u:1}}
 for(y=0;y<h;y++){for(x=0;x<w;x++){i=y*w+x;k=i*3;var l=L[i],R0=b[k],G0=b[k+1],B0=b[k+2];
   var f=TLUT[l|0];
   var sb=l>150?1.05:1.18,r=l+(R0-l)*sb,g=l+(G0-l)*sb,bb=l+(B0-l)*sb;r*=f;g*=f;bb*=f;
   var gx=x<w-1?L[i+1]-l:0,gy=y<h-1?L[i+w]-l:0,gx2=x>0?l-L[i-1]:0,gy2=y>0?l-L[i-w]:0,e2=Math.max(gx*gx+gy*gy,gx2*gx2+gy2*gy2);
   if(e2>thr){var ink=Math.min(1,(Math.sqrt(e2)-30)/30)*.85;r=r*(1-ink)+18*ink;g=g*(1-ink)+12*ink;bb=bb*(1-ink)+26*ink}
   j=i*4;d[j]=r;d[j+1]=g;d[j+2]=bb}}
 cx.putImageData(id,0,0)}
/* Speedlines (Fokuslinien) */
function spdLines(x0,y0,col,n,r0,al){var Rm=Math.hypot(W,H),sd=Math.floor(T*14);cx.save();cx.fillStyle=col;for(var i=0;i<n;i++){var a=hsh(i,sd,91)*6.283,w=(.004+hsh(i,sd,92)*.016),ri=r0*(.75+hsh(i,sd,93)*.6);cx.globalAlpha=al*(.4+.6*hsh(i,sd,94));cx.beginPath();cx.moveTo(x0+Math.cos(a)*ri,y0+Math.sin(a)*ri);cx.lineTo(x0+Math.cos(a-w)*Rm,y0+Math.sin(a-w)*Rm);cx.lineTo(x0+Math.cos(a+w)*Rm,y0+Math.sin(a+w)*Rm);cx.closePath();cx.fill()}cx.restore()}
/* Glitzerstern (Anime-"Kira") */
function kira(x,y,s,col,al){cx.save();cx.globalAlpha=al;cx.fillStyle=col;cx.beginPath();cx.moveTo(x,y-s);cx.lineTo(x+s*.18,y-s*.18);cx.lineTo(x+s,y);cx.lineTo(x+s*.18,y+s*.18);cx.lineTo(x,y+s);cx.lineTo(x-s*.18,y+s*.18);cx.lineTo(x-s,y);cx.lineTo(x-s*.18,y-s*.18);cx.closePath();cx.fill();cx.fillStyle='#ffffff';cx.beginPath();cx.arc(x,y,Math.max(1,s*.16),0,6.283);cx.fill();cx.restore()}
/* Anime-Wolken im Himmel */
function animeClouds(e,cam,hz){if(!e||!e.sky)return;var sk=e.sky.map(hx2),lc=(e.lc||'255,255,255').split(',').map(Number),hi=mixc(lc,[255,255,255],e.night?.25:.55),bo=mixc(sk[2],lc,e.night?.18:.35),sh=mixc(sk[1],[0,0,0],.25),al=e.night?.42:.82;
 for(var c=0;c<5;c++){var sc=(.55+hsh(c,1,61)*.6)*H*.07,span=W*1.6,x=wrapX(hsh(c,2,61)*span-cam.x*(.05+c*.02)+T*CZ*(1.5+c*.6),span)-W*.3,y=hz*(.18+hsh(c,3,61)*.55);
  var puffs=[[0,0,1],[-.9,.25,.75],[.95,.2,.8],[-.45,-.45,.7],[.45,-.55,.78],[1.7,.4,.5],[-1.6,.42,.48]];
  cx.save();cx.globalAlpha=al;
  puffs.forEach(function(p){disc(x+p[0]*sc,y+p[1]*sc+sc*.12,p[2]*sc,rgbs(sh))});
  puffs.forEach(function(p){disc(x+p[0]*sc,y+p[1]*sc,p[2]*sc,rgbs(bo))});
  puffs.forEach(function(p){disc(x+p[0]*sc-p[2]*sc*.18,y+p[1]*sc-p[2]*sc*.22,p[2]*sc*.68,rgbs(hi))});
  cx.fillStyle=rgbs(sh);cx.fillRect(x-sc*2.1,y+sc*.62,sc*4.2,Math.max(1,sc*.12));cx.restore()}}
/* Lichtstrahlen */
function godRays(e,x,y,al){var lc=e&&e.lc||'255,230,190';addG(function(){for(var i=0;i<6;i++){var a=1.05+i*.13+Math.sin(T*.4+i)*.03,w=.025+hsh(i,4,33)*.03,Rr=Math.hypot(W,H)*1.2;cx.fillStyle='rgba('+lc+','+(al*(.5+.5*Math.sin(T*.7+i*1.3))).toFixed(3)+')';cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+Math.cos(a-w)*Rr,y+Math.sin(a-w)*Rr);cx.lineTo(x+Math.cos(a+w)*Rr,y+Math.sin(a+w)*Rr);cx.closePath();cx.fill()}})}
/* Szenen-Hooks: merken, welche Einstellung gerade läuft */
(function(){function wrap(nm,kind){var o=window[nm];if(typeof o!='function')return;window[nm]=function(){AN.k=kind;AN.e=arguments[0];AN.D=arguments[1];AN.t=kind=='talk'?arguments[3]:arguments[2];if(kind=='talk')AN.j=arguments[5]||0;return o.apply(this,arguments)}}
 wrap('shotEst','est');wrap('shotTalk','talk');wrap('shotTitle','title');wrap('shotWide','wide');wrap('shotKneel','kneel');wrap('shotP2','p2');wrap('shotDeath','death')})();
var _anBB=bossBust;bossBust=function(D,p2,cxp,cyp,K,m,pg,ec){
 var r=_anBB.apply(this,arguments),A=D.A;AN.bust={x0:r[0],y0:r[1],w:r[2],h:r[3],K:K,sx:Math.round((A.fc[0]-A.cw/2)*K),sy:Math.max(0,Math.round((A.fc[1]-A.ch/2)*K)),A:A,ec:ec||(p2?(A.ec2||'#ff3b2f'):(A.ec||D.ec)),pg:pg||0};return r};
function impactFrame(red){cx.save();cx.globalCompositeOperation='screen';cx.fillStyle=red?'rgba(255,60,40,.55)':'rgba(255,245,225,.7)';cx.fillRect(0,0,W,H);cx.restore()}
var _anDCI=drawCutI;drawCutI=function(){AN.k='';AN.bust=null;AN.imp=0;try{_anDCI()}catch(er){AN.err=(AN.err||0)+1;if(AN.err>3){AN.err=0;try{cutNext()}catch(e2){}}}if(AN.imp)impactFrame(AN.imp==2);AN.noimp=0};
cinePost=function(e){_w13CP(e);
 var k=AN.k,t=AN.t||0,lc=e&&e.lc||'255,235,200',bu=AN.bust;
 if(k=='est')godRays(e,W*.9,-H*.05,.05);
 if(k=='title'||k=='p2'){var by=Math.round(H*(LAND?.88:.76))-H*.2;spdLines(W/2,by,k=='p2'?'rgba(255,60,40,1)':'rgba(0,0,0,1)',40,H*.3,.22)}
 if(k=='pow')spdLines(W/2,H*.62,'#000000',30,H*.32,.22);
 if(bu&&bu.A&&bu.A.ey&&(k=='talk'||k=='death')){var K=bu.K,ec=bu.ec,ex=0,ey=0,ne=0;
  bu.A.ey.forEach(function(q){var x=bu.x0+q[0]*K-bu.sx,y=bu.y0+q[1]*K-bu.sy;ex+=x;ey+=y;ne++;if(bu.pg>.5)return;addG(function(){rgl(x,y,K*2.2,rgbS(ec),.45)})});
  if(k=='talk'&&AN.j==0&&ne&&t<1.05&&bu.pg<.5){ex/=ne;ey/=ne;var sh=Math.round(H*(LAND?.2:.13)),sy=Math.round(H*(LAND?.1:.16)),inP=Math.min(1,t/.14),outP=t>.9?(t-.9)/.15:0,slide=(1-inP)*W-outP*W,zm=2,cw=W/zm,chh=sh/zm;
   cx.save();cx.translate(Math.round(slide),0);cx.fillStyle='#000';cx.fillRect(0,sy-CZ*2,W,sh+CZ*4);cx.beginPath();cx.rect(0,sy,W,sh);cx.clip();
   try{cx.imageSmoothingEnabled=false;cx.drawImage(cx.canvas,Math.round(ex-cw/2),Math.round(ey-chh/2),Math.round(cw),Math.round(chh),0,sy,W,sh)}catch(er){}
   cx.restore();cx.fillStyle='#8a6a2a';cx.fillRect(Math.round(slide),sy-CZ*2,W,CZ);cx.fillRect(Math.round(slide),sy+sh+CZ,W,CZ)}}};
