/* ---------- Boss-Grafik: Pixel-Art-Hochskalierung (Scale2x/3x) + Licht/Schatten, zwischengespeichert ---------- */
var BIMG={};
function mkc(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
function sc2(M){var h=M.length,w=M[0].length,o=[],x,y;for(y=0;y<h;y++){var r1='',r2='';for(x=0;x<w;x++){var E=M[y][x],B_=y>0?M[y-1][x]:'.',D_=x>0?M[y][x-1]:'.',F_=x<w-1?M[y][x+1]:'.',H_=y<h-1?M[y+1][x]:'.',e0=E,e1=E,e2=E,e3=E;
 if(B_!=H_&&D_!=F_){e0=D_==B_?D_:E;e1=B_==F_?F_:E;e2=D_==H_?D_:E;e3=H_==F_?F_:E}r1+=e0+e1;r2+=e2+e3}o.push(r1,r2)}return o}
function sc3(M){var h=M.length,w=M[0].length,o=[],x,y,g=function(yy,xx){return yy<0||xx<0||yy>=h||xx>=w?'.':M[yy][xx]};
 for(y=0;y<h;y++){var a='',b='',c='';for(x=0;x<w;x++){var A_=g(y-1,x-1),B_=g(y-1,x),C_=g(y-1,x+1),D_=g(y,x-1),E=g(y,x),F_=g(y,x+1),G_=g(y+1,x-1),H_=g(y+1,x),I_=g(y+1,x+1),e=[E,E,E,E,E,E,E,E,E];
 if(B_!=H_&&D_!=F_){e[0]=D_==B_?D_:E;e[1]=(D_==B_&&E!=C_)||(B_==F_&&E!=A_)?B_:E;e[2]=B_==F_?F_:E;e[3]=(D_==B_&&E!=G_)||(D_==H_&&E!=A_)?D_:E;e[5]=(B_==F_&&E!=I_)||(H_==F_&&E!=C_)?F_:E;e[6]=D_==H_?D_:E;e[7]=(D_==H_&&E!=I_)||(H_==F_&&E!=G_)?H_:E;e[8]=H_==F_?F_:E}
 a+=e[0]+e[1]+e[2];b+=e[3]+e[4]+e[5];c+=e[6]+e[7]+e[8]}o.push(a,b,c)}return o}
function hex3(h){var n=parseInt((h||'#888888').slice(1),16);return[n>>16,n>>8&255,n&255]}
function bossImg(D,p2){var key=D.n+(p2?'#2':'#1'),o=BIMG[key];if(o)return o;
 var M=D.map,u=D.sc==2?sc2(M):D.sc==3?sc3(M):D.sc==4?sc2(sc2(M)):M,pal=p2?(D.pal2||D.pal):D.pal,w=u[0].length,h=u.length,c=mkc(w,h),g=c.getContext('2d'),id=g.createImageData(w,h),d=id.data,x,y;
 for(y=0;y<h;y++)for(x=0;x<w;x++){var ch=u[y][x];if(ch=='.')continue;var col=hex3(pal[ch]),f=1.08-.24*y/h,up=y==0||u[y-1][x]=='.',lf=x==0||u[y][x-1]=='.',dn=y==h-1||u[y+1][x]=='.',rt=x==w-1||u[y][x+1]=='.';
  if(up)f*=1.3;else if(lf)f*=1.16;if(dn)f*=.66;else if(rt)f*=.8;if(!up&&u[y-1][x]!=ch)f*=.82;if(!lf&&u[y][x-1]!=ch)f*=.92;
  var i=(y*w+x)*4;d[i]=Math.min(255,col[0]*f);d[i+1]=Math.min(255,col[1]*f);d[i+2]=Math.min(255,col[2]*f);d[i+3]=255}
 g.putImageData(id,0,0);o=BIMG[key]={im:c,w:w,h:h,sil:{}};return o}
function bossSil(o,col){if(!o.sil[col]){var c=mkc(o.w,o.h),g=c.getContext('2d');g.drawImage(o.im,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,o.w,o.h);o.sil[col]=c}return o.sil[col]}
function bossDraw(D,p2,ox,oy,offx,offy,white,pg,ol){var o=bossImg(D,p2),mh=D.map.length,rs=o.h/mh,y,k,sil=bossSil(o,ol||'#0a0a0e'),img=white?bossSil(o,'#ffffff'):o.im;
 if(pg)cx.globalAlpha=Math.max(0,1-pg*1.1);
 for(k=0;k<4;k++){var dx=[-1,1,0,0][k],dy=[0,0,-1,1][k];for(y=0;y<mh;y++)cx.drawImage(sil,0,y*rs,o.w,rs,ox+(offx?offx[y]:0)+dx,oy+y*rs+(offy?offy[y]:0)+dy,o.w,rs)}
 for(y=0;y<mh;y++)cx.drawImage(img,0,y*rs,o.w,rs,ox+(offx?offx[y]:0),oy+y*rs+(offy?offy[y]:0),o.w,rs);
 if(pg&&Math.random()<.6)pt.push({x:ox+Math.random()*o.w,y:oy+Math.random()*o.h,vx:(Math.random()-.5)*10,vy:-20-Math.random()*20,l:.8,c:Math.random()<.5?'#fff0c0':(D.ec||'#ffd24a'),s:1});cx.globalAlpha=1}
/* Boss-Waffe mit Umriss und Glanzkante */
function bossBlade(hx,hy,sa,D,pal,p2){var co=Math.cos(sa),si=Math.sin(sa),nx=-si,ny=co,i;for(i=0;i<D.wl;i++)R(hx+co*i-2,hy+si*i-2,5,5,'#0a0a0e');
 for(i=0;i<D.wl;i++){var c=i<3?'#6b4a1a':(i<5?pal.g:(p2?(i%3?D.b2:'#fff0b0'):(i%3?D.b1:D.b3)));R(hx+co*i-1,hy+si*i-1,3,3,c);if(i>=5&&i<D.wl-1)R(hx+co*i+nx-.5,hy+si*i+ny-.5,1,1,'rgba(255,255,255,.75)')}
 var gx=hx+co*4,gy=hy+si*4;if(!D.st){for(var q=-3;q<=3;q++)R(gx+nx*q-1.5,gy+ny*q-1.5,3,3,'#0a0a0e');for(q=-3;q<=3;q++)R(gx+nx*q-1,gy+ny*q-1,2,2,q==0?'#fff0b0':pal.g)}
 else{var qx=hx+co*D.wl,qy=hy+si*D.wl,pg=.5+.5*Math.sin(T*6);disc(qx,qy,7,ra(p2?'#ff5a2a':'#9fd8ff',.18+.12*pg));R(qx-4,qy-4,8,8,'#0a0a0e');R(qx-3,qy-3,6,6,Math.floor(T*10)%2?'#9fd8ff':'#e8f6ff');R(qx-2,qy-3,2,2,'#fff')}}
/* Held: Licht-/Schattenkante beim Vorrendern */
function hShade(c){var g=c.getContext('2d'),d=g.getImageData(0,0,18,26),D=d.data,o=new Uint8Array(468),i,x,y;for(i=0;i<468;i++)o[i]=D[i*4+3]>0&&!(D[i*4]==12&&D[i*4+1]==10&&D[i*4+2]==16)?1:0;
 for(y=0;y<26;y++)for(x=0;x<18;x++){i=y*18+x;if(!o[i])continue;var f=1;if(y>0&&!o[i-18])f=1.22;else if(x>0&&!o[i-1])f=1.1;if(y<25&&!o[i+18])f*=.78;else if(x<17&&!o[i+1])f*=.86;if(f!=1){D[i*4]=Math.min(255,D[i*4]*f);D[i*4+1]=Math.min(255,D[i*4+1]*f);D[i*4+2]=Math.min(255,D[i*4+2]*f)}}
 g.putImageData(d,0,0);var w=c.wh.getContext('2d');w.clearRect(0,0,18,26);w.globalCompositeOperation='source-over';w.drawImage(c,0,0);w.globalCompositeOperation='source-in';w.fillStyle='#fff';w.fillRect(0,0,18,26);w.globalCompositeOperation='source-over';return c}
