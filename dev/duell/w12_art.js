/* ===================== BOSS-KUNST: jeder Boss in eigenem Stil (prozedurale Pixelmalerei) ===================== */
var BART={},aQ=null,BYR=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],_bec=null,_bsp=0,AFN=null;
function aHx(h){var n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]}
function aRP(){return Array.prototype.map.call(arguments,aHx)}
function aNorm(v){var l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]}
function aPk(r,g,b,a){return(((a==null?255:a)<<24)|((b&255)<<16)|((g&255)<<8)|(r&255))>>>0}
function aLum(e){return((e&255)*.3+(e>>8&255)*.59+(e>>16&255)*.11)/255}
function aMul(e,f){var r=Math.min(255,(e&255)*f),g=Math.min(255,(e>>8&255)*f),b=Math.min(255,(e>>16&255)*f);return((e&0xff000000)|((b&255)<<16)|((g&255)<<8)|(r&255))>>>0}
function aTh(k){return k>=3?2:1}
function aBegin(w,h,k){var W2=Math.max(1,Math.round(w*k)),H2=Math.max(1,Math.round(h*k));aQ={w:w,h:h,k:k,W:W2,H:H2,c:new Uint32Array(W2*H2),t:new Uint8Array(W2*H2),l:new Float32Array(W2*H2),p:new Uint16Array(W2*H2),pid:0,L:aNorm([-.5,-.62,.6]),amb:.2,dif:.9,dth:1,sm:0,fac:0,pts:[]};return aQ}
function aLit(n,o){var L=o.L?aNorm(o.L):aQ.L,d=n[0]*L[0]+n[1]*L[1]+n[2]*L[2],l=(o.amb!=null?o.amb:aQ.amb)+aQ.dif*Math.max(0,d);if(o.sh)l+=o.sh;return l}
function aFacet(n){if(!AFN){AFN=[];for(var i=0;i<14;i++){var a=i/14*6.283+.3,z=i%2?.5:.82,r=Math.sqrt(1-z*z);AFN.push([Math.cos(a)*r,Math.sin(a)*r,z])}AFN.push([0,0,1])}var b=AFN[0],bd=-9;for(var j=0;j<AFN.length;j++){var d=n[0]*AFN[j][0]+n[1]*AFN[j][1]+n[2]*AFN[j][2];if(d>bd){bd=d;b=AFN[j]}}return b}
function aPut(px,py,l,rp,o,N,pid){var Q=aQ,i=py*Q.W+px,c,n;
 if(o.er){Q.c[i]=0;Q.t[i]=0;return}
 if(o.alt&&o.alt.f((px+.5)/Q.k,(py+.5)/Q.k,N))rp=o.alt.rp;n=rp.length;
 if(l<0)l=0;else if(l>.999)l=.999;
 if(n==1)c=rp[0];
 else if(o.sm||Q.sm){var v=l*(n-1),b=v|0,f=v-b,c0=rp[b],c1=rp[Math.min(n-1,b+1)];c=[c0[0]+(c1[0]-c0[0])*f,c0[1]+(c1[1]-c0[1])*f,c0[2]+(c1[2]-c0[2])*f]}
 else{var v2=l*n-.5,b2=Math.floor(v2),f2=v2-b2,th=(Q.dth&&!o.nd)?(BYR[(py&3)*4+(px&3)]+.5)/16:.5,j=b2+(f2>th?1:0);c=rp[j<0?0:j>=n?n-1:j]}
 var a=o.a==null?255:o.a,r=c[0],g=c[1],bb=c[2];
 if(a<255){var e=Q.c[i],ea=e>>>24;if(ea){var t=a/255;r=(e&255)*(1-t)+r*t;g=(e>>8&255)*(1-t)+g*t;bb=(e>>16&255)*(1-t)+bb*t;a=Math.max(a,ea)}}
 Q.c[i]=aPk(r,g,bb,a);if(!o.kt){Q.t[i]=o.t||0;Q.p[i]=pid}Q.l[i]=l}
function aF(x0,y0,x1,y1,fn,rp,o){o=o||{};var Q=aQ,k=Q.k,a=Math.max(0,Math.floor(x0*k)),b=Math.min(Q.W-1,Math.ceil(x1*k)),c=Math.max(0,Math.floor(y0*k)),d=Math.min(Q.H-1,Math.ceil(y1*k)),px,py,pid=o.pid||++Q.pid;
 for(py=c;py<=d;py++)for(px=a;px<=b;px++){var bx=(px+.5)/k,by=(py+.5)/k,N=fn(bx,by);if(!N)continue;if(o.cl&&!o.cl(bx,by))continue;if(Q.fac&&!o.nf)N=aFacet(N);var l=o.fl!=null?o.fl:aLit(N,o);if(o.tex)l=o.tex(bx,by,l,N);aPut(px,py,l,rp,o,N,pid)}}
function aE(x,y,rx,ry,rp,o){aF(x-rx,y-ry,x+rx,y+ry,function(X,Y){var nx=(X-x)/rx,ny=(Y-y)/ry,d=nx*nx+ny*ny;return d>1?null:[nx,ny,Math.sqrt(1-d)]},rp,o)}
function aCp(x0,y0,x1,y1,r0,r1,rp,o){var dx=x1-x0,dy=y1-y0,L2=dx*dx+dy*dy||1e-6,m=Math.max(r0,r1);aF(Math.min(x0,x1)-m,Math.min(y0,y1)-m,Math.max(x0,x1)+m,Math.max(y0,y1)+m,function(X,Y){var t=((X-x0)*dx+(Y-y0)*dy)/L2;t=t<0?0:t>1?1:t;var ex=X-x0-dx*t,ey=Y-y0-dy*t,d=Math.sqrt(ex*ex+ey*ey),r=r0+(r1-r0)*t;if(d>r)return null;var u=d/r,s=d>1e-6?u/d:0;return[ex*s,ey*s,Math.sqrt(Math.max(0,1-u*u))]},rp,o)}
function aPg(P,rp,o){o=o||{};var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,n=P.length,q;for(q=0;q<n;q++){x0=Math.min(x0,P[q][0]);x1=Math.max(x1,P[q][0]);y0=Math.min(y0,P[q][1]);y1=Math.max(y1,P[q][1])}
 var cxp=(x0+x1)/2,hw=Math.max(.5,(x1-x0)/2),cyp=(y0+y1)/2,hh=Math.max(.5,(y1-y0)/2),cyl=o.cyl==null?.8:o.cyl,nn=o.n?aNorm(o.n):null;
 aF(x0,y0,x1,y1,function(X,Y){var ins=false,i,j;for(i=0,j=n-1;i<n;j=i++){var xi=P[i][0],yi=P[i][1],xj=P[j][0],yj=P[j][1];if((yi>Y)!=(yj>Y)&&X<(xj-xi)*(Y-yi)/(yj-yi)+xi)ins=!ins}if(!ins)return null;if(nn)return nn;
  var nx=(X-cxp)/hw*cyl,ny=(o.cy?(Y-cyp)/hh*o.cy:0)+(o.ny||0),s2=nx*nx+ny*ny;if(s2>.96){var s=Math.sqrt(.96/s2);nx*=s;ny*=s;s2=.96}return[nx,ny,Math.sqrt(1-s2)]},rp,o)}
function aBx(x,y,w,h,rp,o){o=o||{};var tp=o.tp==null?Math.min(h*.28,2.4):o.tp,sd=o.sd==null?Math.min(w*.22,2):o.sd;aF(x,y,x+w,y+h,function(X,Y){if(X<x||X>=x+w||Y<y||Y>=y+h)return null;if(Y<y+tp&&X<x+w-sd*(1-(Y-y)/tp))return[-.2,-.92,.34];if(X>=x+w-sd)return[.94,-.05,.33];return[-.12,-.18,.97]},rp,o)}
function aLn(x0,y0,x1,y1,w,col,o){o=o||{};var Q=aQ,k=Q.k;if(w*k<1.5){var c=aHx(col),pid=++Q.pid,X0=x0*k,Y0=y0*k,X1=x1*k,Y1=y1*k,m=Math.max(1,Math.ceil(Math.max(Math.abs(X1-X0),Math.abs(Y1-Y0))));for(var i=0;i<=m;i++){var px=Math.floor(X0+(X1-X0)*i/m),py=Math.floor(Y0+(Y1-Y0)*i/m);if(px<0||py<0||px>=Q.W||py>=Q.H)continue;aPut(px,py,.5,[c],o,null,pid)}return}var o2=Object.assign({},o,{fl:.5});aCp(x0,y0,x1,y1,w/2,w/2,[aHx(col)],o2)}
function aRc(x,y,w,h,col,o){o=o||{};var Q=aQ,k=Q.k,c=aHx(col);if(w*k<1.2||h*k<1.2){var px=Math.floor((x+w/2)*k),py=Math.floor((y+h/2)*k),pw=Math.max(1,Math.round(w*k)),ph=Math.max(1,Math.round(h*k)),pid=++Q.pid,xx,yy;for(yy=0;yy<ph;yy++)for(xx=0;xx<pw;xx++){var X=px+xx-(pw>>1),Y=py+yy-(ph>>1);if(X>=0&&Y>=0&&X<Q.W&&Y<Q.H)aPut(X,Y,.5,[c],o,null,pid)}return}
 aF(x,y,x+w,y+h,function(X,Y){return X>=x&&X<x+w&&Y>=y&&Y<y+h?[0,0,1]:null},[c],Object.assign({},o,{fl:.5}))}
function aDt(x,y,col,o,s){s=s||1;aRc(x-s/2,y-s/2,s,s,col,o)}
/* ---------- Nachbearbeitung pro Stil ---------- */
function aEdgeT(cp,W2,H2,x,y){var i=y*W2+x;return x==0||y==0||x==W2-1||y==H2-1||!(cp[i-1]>>>24)||!(cp[i+1]>>>24)||!(cp[i-W2]>>>24)||!(cp[i+W2]>>>24)}
function aOut(col,th,al){var Q=aQ,W2=Q.W,H2=Q.H,c=aHx(col),pc=aPk(c[0],c[1],c[2],al==null?255:al),r,x,y,i;
 for(r=0;r<(th||1);r++){var cp=Q.c.slice();for(y=0;y<H2;y++)for(x=0;x<W2;x++){i=y*W2+x;if(cp[i]>>>24)continue;if((x>0&&cp[i-1]>>>24)||(x<W2-1&&cp[i+1]>>>24)||(y>0&&cp[i-W2]>>>24)||(y<H2-1&&cp[i+W2]>>>24)){Q.c[i]=pc;Q.t[i]=250}}}}
function aSel(f){var Q=aQ,W2=Q.W,cp=Q.c.slice(),i,x,y;for(y=1;y<Q.H;y++)for(x=1;x<W2;x++){i=y*W2+x;var e=cp[i];if(!(e>>>24)||Q.t[i]==250||Q.t[i]==9)continue;var u=i-W2,lf=i-1;if(((cp[u]>>>24)&&Q.p[u]!=Q.p[i]&&Q.t[u]!=250)||((cp[lf]>>>24)&&Q.p[lf]!=Q.p[i]&&Q.t[lf]!=250))Q.c[i]=aMul(e,f)}}
function aStars(tag,n,seed,cols){var Q=aQ;for(var i=0;i<n;i++){var x=Math.floor(hsh(i,seed,1)*Q.W),y=Math.floor(hsh(i,seed,2)*Q.H),j=y*Q.W+x;if(Q.t[j]==tag){var c=aHx(cols[i%cols.length]);Q.c[j]=aPk(c[0],c[1],c[2])}}}
function aHatch(ink,k){var Q=aQ,c=aHx(ink),I=aPk(c[0],c[1],c[2]),s=k>=3?5:4,x,y,i;for(y=0;y<Q.H;y++)for(x=0;x<Q.W;x++){i=y*Q.W+x;var t=Q.t[i];if(!(Q.c[i]>>>24)||t==250||t==9||t==4||t==3)continue;var l=Q.l[i];if(l<.1||(l<.7&&(x+y)%s==0)||(l<.42&&(x-y+999)%s==0)||(l<.24&&x%2==0&&y%2==0))Q.c[i]=I}}
function aInk(){var Q=aQ,W2=Q.W,H2=Q.H,cp=Q.c.slice(),x,y,i;for(y=0;y<H2;y++)for(x=0;x<W2;x++){i=y*W2+x;if(!(cp[i]>>>24)||Q.t[i]==9||Q.t[i]==6)continue;if(aEdgeT(cp,W2,H2,x,y)&&hsh(x,y,77)<.3)Q.c[i]=0}}
function aWood(paper,ink,k){var Q=aQ,p=aHx(paper),q=aHx(ink),P0=aPk(p[0],p[1],p[2]),I0=aPk(q[0],q[1],q[2]),s=k>=3?3:2,x,y,i;for(y=0;y<Q.H;y++)for(x=0;x<Q.W;x++){i=y*Q.W+x;var e=Q.c[i];if(!(e>>>24)||Q.t[i]==9)continue;var l=Q.l[i],h=aLum(e)<.16||l<.22||(l<.5&&(x+y)%s==0)||(l<.72&&(x-y+999)%(s*2)==0);Q.c[i]=h?I0:P0}}
function aGhost(){var Q=aQ,W2=Q.W,H2=Q.H,cp=Q.c.slice(),x,y,i;for(y=0;y<H2;y++)for(x=0;x<W2;x++){i=y*W2+x;var e=cp[i];if(!(e>>>24))continue;var a=(Q.t[i]==9||Q.t[i]==5)?255:aEdgeT(cp,W2,H2,x,y)?140:212;Q.c[i]=((a<<24)|(e&0xffffff))>>>0}aOut('#8affc0',1,60)}
function aSil(base,rim,rim2,k){var Q=aQ,W2=Q.W,H2=Q.H,cp=Q.c.slice(),b=aHx(base),r=aHx(rim),r2=aHx(rim2),B0=aPk(b[0],b[1],b[2]),R0=aPk(r[0],r[1],r[2]),R2=aPk(r2[0],r2[1],r2[2]),d=Math.max(1,Math.round(k*.9)),x,y,i,dx,dy;
 for(y=0;y<H2;y++)for(x=0;x<W2;x++){i=y*W2+x;if(!(cp[i]>>>24)||Q.t[i]==9)continue;var near=0;for(dy=-d;dy<=d&&!near;dy++)for(dx=-d;dx<=d;dx++){var xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=W2||yy>=H2||!(cp[yy*W2+xx]>>>24)){near=1;break}}
  var pb=!near&&((x>0&&Q.p[i-1]!=Q.p[i]&&(cp[i-1]>>>24))||(y>0&&Q.p[i-W2]!=Q.p[i]&&(cp[i-W2]>>>24))),l=Q.l[i];Q.c[i]=near&&l>.6?R0:((near&&l>.36)||(pb&&l>.55)?R2:B0)}}
function aNoir(){var Q=aQ,W2=Q.W,H2=Q.H,cp=Q.c.slice(),K=aPk(7,6,7),Dk=aPk(44,40,42),Wt=aPk(239,232,222),x,y,i;for(y=0;y<H2;y++)for(x=0;x<W2;x++){i=y*W2+x;var e=cp[i];if(!(e>>>24))continue;var t=Q.t[i];if(t==6||t==9)continue;var v=aLum(e),rim=Q.l[i]>.78&&((x>0&&!(cp[i-1]>>>24))||(y>0&&!(cp[i-W2]>>>24)));Q.c[i]=rim||v>.6?Wt:v>.28?Dk:K}}
function aCrack(col,th,sd){var Q=aQ,c=aHx(col),C0=aPk(c[0],c[1],c[2]),x,y,i;for(y=0;y<Q.H;y++)for(x=0;x<Q.W;x++){i=y*Q.W+x;if(Q.t[i]!=1)continue;var X=(x+.5)/Q.k,Y=(y+.5)/Q.k,n=vn(X*.42,Y*.42,sd);if(Math.abs(n-.5)<th){Q.c[i]=C0;Q.t[i]=3}else Q.t[i]=0}}
function aCel(){var Q=aQ,i;for(i=0;i<Q.c.length;i++){if(!(Q.c[i]>>>24)||Q.t[i]==9||Q.t[i]==1)continue;if(Q.l[i]>.95)Q.c[i]=aPk(255,248,224)}}
function aFacEdge(){var Q=aQ,W2=Q.W,cp=Q.c.slice(),x,y,i;for(y=1;y<Q.H;y++)for(x=1;x<W2;x++){i=y*W2+x;if(!(cp[i]>>>24)||Q.t[i]==9)continue;var u=i-W2,lf=i-1;if(((cp[u]>>>24)&&Math.abs(Q.l[u]-Q.l[i])>.08&&Q.p[u]==Q.p[i])||((cp[lf]>>>24)&&Math.abs(Q.l[lf]-Q.l[i])>.08&&Q.p[lf]==Q.p[i]))Q.c[i]=aMul(cp[i],1.32)}}
function aAqua(){var Q=aQ,W2=Q.W,H2=Q.H,cp=Q.c.slice(),x,y,i;for(y=0;y<H2;y++)for(x=0;x<W2;x++){i=y*W2+x;var e=cp[i];if(!(e>>>24)||Q.t[i]==9)continue;var X=(x+.5)/Q.k,Y=(y+.5)/Q.k,f=1+(vn(X*.5,Y*.5,21)-.5)*.22+(hsh(x,y,5)-.5)*.07,et=aEdgeT(cp,W2,H2,x,y),ep=(x>0&&(cp[i-1]>>>24)&&Q.p[i-1]!=Q.p[i])||(y>0&&(cp[i-W2]>>>24)&&Q.p[i-W2]!=Q.p[i]);if(ep)f*=.84;if(et)f*=.86;var a=et?185:(e>>>24),m=aMul(e,f);Q.c[i]=((a<<24)|(m&0xffffff))>>>0}}
function aGB(){var Q=aQ,P=['#0f380f','#306230','#8bac0f','#9bbc0f'].map(aHx),x,y,i;for(y=0;y<Q.H;y++)for(x=0;x<Q.W;x++){i=y*Q.W+x;var e=Q.c[i];if(!(e>>>24))continue;var p;if(Q.t[i]==9)p=P[3];else{var v=aLum(e)*4-.5,b=Math.floor(v),f=v-b,j=b+(f>(BYR[(y&3)*4+(x&3)]+.5)/16?1:0);p=P[j<0?0:j>3?3:j]}Q.c[i]=aPk(p[0],p[1],p[2])}}
function aQuant(pal){var Q=aQ,P=pal.map(aHx),i;for(i=0;i<Q.c.length;i++){var e=Q.c[i];if(!(e>>>24))continue;var r=e&255,g=e>>8&255,b=e>>16&255,best=0,bd=1e9;for(var j=0;j<P.length;j++){var d=(r-P[j][0])*(r-P[j][0])*.3+(g-P[j][1])*(g-P[j][1])*.59+(b-P[j][2])*(b-P[j][2])*.11;if(d<bd){bd=d;best=j}}var p=P[best];Q.c[i]=aPk(p[0],p[1],p[2],e>>>24)}}
function aUp2(){var Q=aQ,W2=Q.W*2,H2=Q.H*2,c=new Uint32Array(W2*H2),t=new Uint8Array(W2*H2),l=new Float32Array(W2*H2),p=new Uint16Array(W2*H2),x,y;for(y=0;y<H2;y++)for(x=0;x<W2;x++){var s=(y>>1)*Q.W+(x>>1),d=y*W2+x;c[d]=Q.c[s];t[d]=Q.t[s];l[d]=Q.l[s];p[d]=Q.p[s]}Q.c=c;Q.t=t;Q.l=l;Q.p=p;Q.W=W2;Q.H=H2;Q.k*=2}
function aManga(k){var Q=aQ,cs=k>=3?4:3,x,y,i;for(y=0;y<Q.H;y++)for(x=0;x<Q.W;x++){i=y*Q.W+x;var e=Q.c[i];if(!(e>>>24))continue;var t=Q.t[i];if(t==6||t==9)continue;var l=aLum(e),gx=x%cs-(cs-1)/2,gy=y%cs-(cs-1)/2,d=Math.sqrt(gx*gx+gy*gy),ink=l<.2?1:l<.72?d<(.72-l)/.52*cs*.62:0;Q.c[i]=ink?aPk(12,12,12):aPk(250,248,244)}}
function aGlass(lead){var Q=aQ,W2=Q.W,H2=Q.H,k=Q.k,cs=4.2,id=new Int32Array(W2*H2).fill(-1),cp=Q.c.slice(),lc=aHx(lead),L0=aPk(lc[0],lc[1],lc[2]),x,y,i;
 for(y=0;y<H2;y++)for(x=0;x<W2;x++){i=y*W2+x;if(!(cp[i]>>>24))continue;var X=(x+.5)/k,Y=(y+.5)/k,gx=Math.floor(X/cs),gy=Math.floor(Y/cs),bd=1e9,bid=0,dx,dy;for(dy=-1;dy<=1;dy++)for(dx=-1;dx<=1;dx++){var cx_=gx+dx,cy_=gy+dy,sx=(cx_+.15+.7*hsh(cx_,cy_,3))*cs,sy=(cy_+.15+.7*hsh(cx_,cy_,4))*cs,dd=(X-sx)*(X-sx)+(Y-sy)*(Y-sy);if(dd<bd){bd=dd;bid=(cy_+50)*200+cx_+50}}id[i]=bid;if(Q.t[i]!=1&&Q.t[i]!=9)Q.c[i]=aMul(cp[i],1.24-.5*Math.min(1,Math.sqrt(bd)/cs))}
 for(y=0;y<H2;y++)for(x=0;x<W2;x++){i=y*W2+x;if(id[i]<0||Q.t[i]==9)continue;var r=x<W2-1?i+1:-1,dn=y<H2-1?i+W2:-1,sk=Q.t[i]==1;if((r>=0&&id[r]>=0&&((id[r]!=id[i]&&!sk&&Q.t[r]!=1)||Q.p[r]!=Q.p[i]))||(dn>=0&&id[dn]>=0&&((id[dn]!=id[i]&&!sk&&Q.t[dn]!=1)||Q.p[dn]!=Q.p[i])))Q.c[i]=L0}
 aOut(lead,1)}
function aHolo(k){var Q=aQ,W2=Q.W,H2=Q.H,P=['#06202a','#0e4a5e','#1a8aa8','#3ac8e8','#a8f4ff'].map(aHx),per=Math.max(2,Math.round(k*1.5)),x,y,i;for(y=0;y<H2;y++)for(x=0;x<W2;x++){i=y*W2+x;var e=Q.c[i];if(!(e>>>24))continue;var p,a=210;if(Q.t[i]==9){p=[255,255,255];a=255}else p=P[Math.min(4,Math.floor(aLum(e)*5.2))];if(y%per==per-1){p=[p[0]*.55,p[1]*.55,p[2]*.55];a=150}Q.c[i]=aPk(p[0],p[1],p[2],a)}aOut('#3ac8e8',1,100)}
function aChar(k){var Q=aQ,W2=Q.W,H2=Q.H,cp=Q.c.slice(),x,y,i;for(y=0;y<H2;y++)for(x=0;x<W2;x++){i=y*W2+x;var e=cp[i];if(!(e>>>24))continue;var t=Q.t[i];if(t==9||t==3)continue;var X=(x+.5)/k,Y=(y+.5)/k,s=vn(X*.9+Y*.35,(Y*.9-X*.35)*.18,31),l=aLum(e)*1.15+(s-.5)*.55+(hsh(x,y,9)-.5)*.12,top=y>0&&!(cp[i-W2]>>>24);if(top&&Q.l[i]>.45)l=.95;var g2=Math.max(0,Math.min(1,l)),v=Math.round(16+g2*200);Q.c[i]=aPk(v,v,v*.96)}aOut('#0a0a0a',1,215);aOut('#0a0a0a',1,60)}
var AST={
 rust:{pre:function(Q){Q.dth=1},post:function(Q,p2,k){aOut('#08070a',aTh(k))}},
 astral:{pre:function(Q){Q.dth=0;Q.sm=1},post:function(Q,p2,k){aStars(2,Math.round(70*k*k),5,p2?['#ff8a8a','#ffd0a0','#ffffff']:['#cfe8ff','#ffffff','#9fc8ff']);aOut(p2?'#ff9aa8':'#bfe6ff',1,170);aOut('#05061a',1,150)}},
 engrave:{pre:function(Q){Q.dth=0},post:function(Q,p2,k){aHatch('#1e140c',k);aOut('#1e140c',aTh(k))}},
 ink:{pre:function(Q){Q.dth=0},post:function(Q,p2,k){aInk()}},
 nes:{pre:function(Q){Q.dth=0},post:function(Q){aQuant(['#000000','#3c1c08','#7c3c14','#c8803c','#e4a468','#7c7c7c','#bcbcbc','#fcfcfc']);aOut('#000000',1)}},
 wood:{pre:function(Q){Q.dth=0},post:function(Q,p2,k){aWood('#e8dcc0','#1a120a',k);aOut('#1a120a',aTh(k))}},
 ghost:{pre:function(Q){Q.sm=1;Q.dth=0},post:function(Q){aGhost()}},
 rune:{pre:function(Q){Q.dth=1},post:function(Q,p2,k){aOut('#0a0a0c',aTh(k))}},
 shadow:{pre:function(Q){Q.dth=0;Q.amb=0;Q.dif=1},post:function(Q,p2,k){aSil('#07060c','#a898ff','#4a3a8a',k)}},
 chiaro:{pre:function(Q){Q.dth=1;Q.L=aNorm([0,.72,.68]);Q.amb=.03;Q.dif=1.05},post:function(Q,p2,k){aOut('#050202',aTh(k))}},
 noir:{pre:function(Q){Q.dth=0;Q.amb=.08;Q.dif=1},post:function(Q){aNoir()}},
 lava:{pre:function(Q){Q.dth=1},post:function(Q,p2,k){aCrack(p2?'#ffb347':'#e8601a',p2?.038:.024,17);aOut('#050303',aTh(k))}},
 cel:{pre:function(Q){Q.dth=0},post:function(Q,p2,k){aCel();aSel(.74);aOut('#0a0604',aTh(k))}},
 crystal:{pre:function(Q){Q.dth=0;Q.fac=1},post:function(Q,p2,k){aFacEdge();aOut(p2?'#04021a':'#06102a',aTh(k))}},
 neon:{pre:function(Q){Q.dth=0},post:function(Q,p2,k){aOut('#04050a',aTh(k))}},
 aqua:{pre:function(Q){Q.sm=1;Q.dth=0},post:function(Q,p2){aAqua();aOut(p2?'#3a1450':'#8a3a5a',1,90)}},
 gb:{pre:function(Q){Q.dth=0},post:function(Q,p2,k){aGB();aOut('#0f380f',aTh(k))}},
 voxel:{pre:function(Q){Q.dth=0;Q.amb=.06;Q.dif=.8},post:function(Q,p2,k){aOut('#06142a',aTh(k))}},
 egypt:{pre:function(Q){Q.dth=0},post:function(Q,p2,k){aOut('#141010',k>=2?2:1)}},
 manga:{pre:function(Q){Q.dth=0},post:function(Q,p2,k){aManga(k);aOut('#000000',k>=2?2:1)}},
 glass:{pre:function(Q){Q.dth=0},post:function(){aGlass('#1a1210')}},
 holo:{pre:function(Q){Q.dth=0},post:function(Q,p2,k){aHolo(k)}},
 charcoal:{pre:function(Q){Q.dth=0},post:function(Q,p2,k){aChar(k)}}
};
function aMasks(o){var Q=aQ,tags={},i;for(i=0;i<Q.t.length;i++){var t=Q.t[i];if(t&&t!=250)(tags[t]||(tags[t]=[])).push(i)}o.mk={};o.tp=tags;
 for(var t2 in tags){if(!AMK[t2])continue;var c=mkc(Q.W,Q.H),g=c.getContext('2d'),id=g.createImageData(Q.W,Q.H),u=new Uint32Array(id.data.buffer);tags[t2].forEach(function(j){u[j]=0xffffffff});g.putImageData(id,0,0);o.mk[t2]=c}
 if(tags[8])o.te8=tags[8].filter(function(j){return j<Q.W||Q.t[j-Q.W]!=8})}
function artImg(D,p2,k,m){var A=D.A,key=D.n+'|'+(p2?1:0)+'|'+k+'|'+(m?1:0),o=BART[key];if(o)return o;
 var ns=A.st=='nes',S=AST[A.st]||{},Q=aBegin(A.w,A.h,ns?k/2:k);if(S.pre)S.pre(Q,k);A.d({p2:p2,k:k,m:m?1:0});if(k>=2.5&&AHD[A.st])aHiDet(k,A.st);if(S.post)S.post(Q,p2,k);if(ns)aUp2();
 var c=mkc(Q.W,Q.H),g=c.getContext('2d'),id=g.createImageData(Q.W,Q.H);new Uint32Array(id.data.buffer).set(Q.c);g.putImageData(id,0,0);
 o=BART[key]={im:c,w:Q.W,h:Q.H,k:k,sil:{},pts:Q.pts.map(function(p){return[p[0]*k,p[1]*k]})};aMasks(o);aQ=null;return o}
/* ---------- Animierte Stil-Effekte pro Bild ---------- */
function aTint(c,col){var k='_t'+col;if(!c[k]){var t=mkc(c.width,c.height),g=t.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,t.width,t.height);c[k]=t}return c[k]}
function aGlow(g,o,tag,col,a){var m=o.mk[tag];if(!m||a<=0)return;g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,a);g.drawImage(aTint(m,col),0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
function aPx(g,x,y,s,col,a){g.globalAlpha=Math.max(0,Math.min(1,a==null?1:a));g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),s,s);g.globalAlpha=1}
function aBolt(g,x0,y0,x1,y1,col,k){var n=6,px=x0,py=y0,i,j;g.globalCompositeOperation='lighter';g.fillStyle=col;for(i=1;i<=n;i++){var t=i/n,x=x0+(x1-x0)*t+(i<n?(Math.random()-.5)*4*k:0),y=y0+(y1-y0)*t+(i<n?(Math.random()-.5)*4*k:0),m=Math.max(1,Math.ceil(Math.hypot(x-px,y-py)));for(j=0;j<m;j++)g.fillRect(Math.round(px+(x-px)*j/m),Math.round(py+(y-py)*j/m),1,1);px=x;py=y}g.globalCompositeOperation='source-over'}
var AF3={lava:1,neon:1,engrave:1,charcoal:1},AMK={2:1,3:1,4:1,8:1};
function artGC(){for(var k in BART)if(BART[k].k>=3)delete BART[k]}
var AFX={
 astral:function(g,o,D,p2,t){var m=o.mk[2];if(!m)return;var w=o.w,h=o.h,S=o.S||(o.S=mkc(w,h)),s=S.getContext('2d'),k=o.k,i;s.globalCompositeOperation='source-over';s.globalAlpha=1;
  var gr=s.createLinearGradient(0,0,0,h);gr.addColorStop(0,p2?'#1c0412':'#060a26');gr.addColorStop(1,p2?'#40081a':'#141a52');s.fillStyle=gr;s.fillRect(0,0,w,h);
  for(i=0;i<3;i++){var nx=((hsh(i,1,7)+t*.02*(i+1))%1)*w,ny=hsh(i,2,7)*h,rg=s.createRadialGradient(nx,ny,0,nx,ny,w*.4);rg.addColorStop(0,p2?'rgba(230,50,70,.4)':'rgba(90,130,255,.35)');rg.addColorStop(1,'rgba(0,0,0,0)');s.fillStyle=rg;s.fillRect(0,0,w,h)}
  for(i=0;i<46;i++){var sx=((hsh(i,3,9)+t*.012*(1+i%3))%1)*w,sy=((hsh(i,4,9)+t*.006*(i%2))%1)*h,tw=.5+.5*Math.sin(t*3+i*1.7),z=k>2?2:1;s.globalAlpha=.35+.65*tw;s.fillStyle=p2?(i%3?'#ff8a8a':'#ffd0a0'):(i%4?'#cfe8ff':'#ffffff');s.fillRect(sx|0,sy|0,z,z);if(i%11==0&&tw>.85){s.fillRect((sx|0)-k,sy|0,2*k+1,1);s.fillRect(sx|0,(sy|0)-k,1,2*k+1)}}
  s.globalAlpha=1;s.globalCompositeOperation='destination-in';s.drawImage(m,0,0);g.drawImage(S,0,0)},
 lava:function(g,o,D,p2,t){aGlow(g,o,3,p2?'#ffe08a':'#ff9a3a',.3+.3*Math.sin(t*3.3));var k=o.k;for(var i=0;i<(p2?8:5);i++){var ph=(t*.3+hsh(i,1,41))%1;aPx(g,hsh(i,2,41)*o.w+Math.sin(t*2+i)*2*k,o.h*(1-ph),k>2?2:1,i%2?'#ffd24a':'#ff7a1f',1-ph)}},
 neon:function(g,o,D,p2,t){var fl=Math.random()<.05?.15:1;aGlow(g,o,3,p2?'#efd8ff':'#fff6b0',(.3+.25*Math.sin(t*9))*fl);var P=o.pts,k=o.k;if(P.length>1)for(var j=0;j<(p2?3:1);j++){if(Math.random()<.45)continue;var a=P[Math.floor(Math.random()*P.length)],b=P[Math.floor(Math.random()*P.length)];if(a!==b)aBolt(g,a[0],a[1],b[0],b[1],p2?'#e8c8ff':'#fff07a',k)}},
 rune:function(g,o,D,p2,t){aGlow(g,o,4,'#cffaff',.25+.3*Math.sin(t*2))},
 engrave:function(g,o,D,p2,t){var k=o.k;g.globalCompositeOperation='lighter';g.fillStyle=p2?'#ffb070':'#fff6c8';o.pts.forEach(function(p,i){var s=Math.sin(t*2.5+i*1.9);if(s>.5){var r=Math.max(1,Math.round((s-.5)*4*k)),x=Math.round(p[0]),y=Math.round(p[1]);g.fillRect(x-r,y,2*r+1,1);g.fillRect(x,y-r,1,2*r+1)}});g.globalCompositeOperation='source-over';if(p2)aGlow(g,o,3,'#ff9a3a',.3+.3*Math.sin(t*4))},
 crystal:function(g,o,D,p2,t){var L=o.tp[5]||[],k=o.k,n=Math.floor(t*5);g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,255,255,.9)';for(var j=0;j<2&&L.length;j++){var id=L[Math.floor(hsh(n,j,51)*L.length)],x=id%o.w,y=(id/o.w)|0,r=Math.max(1,Math.round(k*1.5));g.fillRect(x-r,y,2*r+1,1);g.fillRect(x,y-r,1,2*r+1)}g.globalCompositeOperation='source-over'},
 ghost:function(g,o,D,p2,t){var k=o.k;g.globalCompositeOperation='lighter';for(var i=0;i<3;i++){var a=t*1.6+i*2.09,x=Math.round(o.w/2+Math.cos(a)*o.w*.42),y=Math.round(o.h*.45+Math.sin(a)*o.h*.12);g.fillStyle='rgba(140,255,190,.5)';g.fillRect(x-k,y-k,2*k,2*k);g.fillStyle='#e0fff0';g.fillRect(x,y,k,k)}g.globalCompositeOperation='source-over'},
 shadow:function(g,o,D,p2,t){var k=o.k;for(var i=0;i<5;i++){var ph=(t*.4+hsh(i,3,61))%1;aPx(g,hsh(i,4,61)*o.w,o.h*.6*(1-ph),k,'#2a2048',(1-ph)*.6)}},
 chiaro:function(g,o,D,p2,t){var A=D.A,k=o.k,x=A.orb[0]*k,y=A.orb[1]*k,r=(6+Math.sin(t*7)*.8)*k,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,200,120,.55)');gr.addColorStop(1,'rgba(255,120,40,0)');g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r);g.globalCompositeOperation='source-over'},
 noir:function(g,o,D,p2,t){var k=o.k;o.pts.forEach(function(p,i){var ph=(t*.5+i*.37)%1;aPx(g,p[0],p[1]+ph*9*k,k,'#c8141c',1-ph)})},
 cel:function(g,o,D,p2,t){if(!p2)return;aGlow(g,o,8,'#ff7a1f',.22+.15*Math.sin(t*8));var L=o.te8||[],k=o.k;for(var j=0;j<L.length;j+=2){var id=L[j],x=id%o.w,y=(id/o.w)|0,h=Math.round((1.5+Math.sin(t*12+j*1.3)*1.2+hsh(j,Math.floor(t*10),71)*1.5)*k);g.fillStyle=hsh(j,2,71)<.5?'#ffb347':'#ffe08a';g.fillRect(x,y-h,1,h)}},
 aqua:function(g,o,D,p2,t){var k=o.k;for(var i=0;i<4;i++){var ph=(t*.18+hsh(i,5,81))%1;aPx(g,(hsh(i,6,81)*o.w+ph*o.w*.5)%o.w,ph*o.h,Math.max(1,k),p2?'#b878d0':'#f7a8c4',Math.sin(ph*3.14))}},
 glass:function(g,o,D,p2,t){var w=o.w,h=o.h,x0=((t*.3)%1.8-.4)*w;g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,255,230,.22)';g.beginPath();g.moveTo(x0,0);g.lineTo(x0+w*.18,0);g.lineTo(x0+w*.18-h*.4,h);g.lineTo(x0-h*.4,h);g.closePath();g.fill();g.globalCompositeOperation='source-over'},
 ink:function(g,o,D,p2,t){var k=o.k;for(var i=0;i<4;i++){var ph=(t*.35+hsh(i,7,91))%1;aPx(g,hsh(i,8,91)*o.w,o.h*.35*(1-ph),k,p2?'#5a0a0e':'#1a1a22',(1-ph)*.7)}},
 charcoal:function(g,o,D,p2,t){aGlow(g,o,3,'#ffb347',.3+.3*Math.sin(t*3));var k=o.k;for(var i=0;i<4;i++){var ph=(t*.25+hsh(i,9,93))%1;aPx(g,hsh(i,10,93)*o.w+Math.sin(t+i)*2*k,ph*o.h,k,'#8a8a8a',.6*(1-ph))}}
};
function aNz(w,h,k){var a=new Float32Array(w*h),x,y;for(y=0;y<h;y++)for(x=0;x<w;x++)a[y*w+x]=.55*vn(x/k*.45,y/k*.45,13)+.45*(y/h);return a}
function aDiss(g,o,pg){var w=o.w,h=o.h,id=g.getImageData(0,0,w,h),u=new Uint32Array(id.data.buffer),nz=o.nz||(o.nz=aNz(w,h,o.k)),q=pg*1.18,i;for(i=0;i<u.length;i++){if(!(u[i]>>>24))continue;var v=nz[i]-q;if(v<0)u[i]=0;else if(v<.06)u[i]=v<.03?0xff4ad2ff:0xff1a82ff}g.putImageData(id,0,0)}
function artFrame(D,p2,o,white,ec,pg){var A=D.A,F=o.F||(o.F=mkc(o.w,o.h)),g=F.getContext('2d');g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,o.w,o.h);
 if(white){g.drawImage(bossSil(o,'#ffffff'),0,0);return F}
 g.drawImage(o.im,0,0);var fx=AFX[A.st];if(fx)fx(g,o,D,p2,T);
 if(o.mk[3]&&!AF3[A.st])aGlow(g,o,3,A.c3||'#ff7a2a',.25+.25*Math.sin(T*4));
 if(ec&&ec.length==7&&A.ey){var k=o.k,es=Math.max(1,Math.round((A.es||1)*k)),eh=Math.max(1,Math.round(es*.8));g.globalCompositeOperation='lighter';A.ey.forEach(function(e){var x=e[0]*k,y=e[1]*k,r=2.6*k,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,ra(ec,.38));gr.addColorStop(1,ra(ec,0));g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)});g.globalCompositeOperation='source-over';g.fillStyle=ec;A.ey.forEach(function(e){g.fillRect(Math.round(e[0]*k-es/2),Math.round(e[1]*k-eh/2),es,eh)})}
 if(pg>0)aDiss(g,o,pg);return F}
/* ---------- Einbindung ins Spiel (ersetzt die alten Zeichenfunktionen) ---------- */
function bossImgP(D,p2){var key=D.n+(p2?'#2':'#1'),o=BIMG[key];if(o)return o;
 var M=D.map,u=D.sc==2?sc2(M):D.sc==3?sc3(M):D.sc==4?sc2(sc2(M)):M,pal=p2?(D.pal2||D.pal):D.pal,w=u[0].length,h=u.length,c=mkc(w,h),g=c.getContext('2d'),id=g.createImageData(w,h),d=id.data,x,y;
 for(y=0;y<h;y++)for(x=0;x<w;x++){var ch=u[y][x];if(ch=='.')continue;var col=hex3(pal[ch]),f=1.08-.24*y/h,up=y==0||u[y-1][x]=='.',lf=x==0||u[y][x-1]=='.',dn=y==h-1||u[y+1][x]=='.',rt=x==w-1||u[y][x+1]=='.';
  if(up)f*=1.3;else if(lf)f*=1.16;if(dn)f*=.66;else if(rt)f*=.8;if(!up&&u[y-1][x]!=ch)f*=.82;if(!lf&&u[y][x-1]!=ch)f*=.92;
  var i=(y*w+x)*4;d[i]=Math.min(255,col[0]*f);d[i+1]=Math.min(255,col[1]*f);d[i+2]=Math.min(255,col[2]*f);d[i+3]=255}
 g.putImageData(id,0,0);o=BIMG[key]={im:c,w:w,h:h,sil:{}};return o}
function bossImg(D,p2){return D.A?artImg(D,p2,1,0):bossImgP(D,p2)}
function bossDrawP(D,p2,ox,oy,offx,offy,white,pg,ol){var o=bossImgP(D,p2),mh=D.map.length,rs=o.h/mh,y,k,sil=bossSil(o,ol||'#0a0a0e'),img=white?bossSil(o,'#ffffff'):o.im;
 if(pg)cx.globalAlpha=Math.max(0,1-pg*1.1);
 for(k=0;k<4;k++){var dx=[-1,1,0,0][k],dy=[0,0,-1,1][k];for(y=0;y<mh;y++)cx.drawImage(sil,0,y*rs,o.w,rs,ox+(offx?offx[y]:0)+dx,oy+y*rs+(offy?offy[y]:0)+dy,o.w,rs)}
 for(y=0;y<mh;y++)cx.drawImage(img,0,y*rs,o.w,rs,ox+(offx?offx[y]:0),oy+y*rs+(offy?offy[y]:0),o.w,rs);cx.globalAlpha=1}
function bossDraw(D,p2,ox,oy,offx,offy,white,pg,ol){if(!D.A)return bossDrawP(D,p2,ox,oy,offx,offy,white,pg,ol);
 var A=D.A,o=artImg(D,p2,1,0),mw=D.map[0].length,mh=D.map.length,sc=D.sc,ax=Math.round(ox+(mw*sc-o.w)/2),ay=Math.round(oy+mh*sc-o.h+(A.dy||0)),F=artFrame(D,p2,o,white,_bec||(p2?(A.ec2||'#ff3b2f'):(A.ec||D.ec)),pg),a0=cx.globalAlpha,n=mh,y,k;
 function sl(img,dx,dy,gl){for(y=0;y<n;y++){var s0=Math.round(y*o.h/n),s1=Math.round((y+1)*o.h/n);if(s1<=s0)continue;var gx=gl&&Math.random()<.2?Math.round((Math.random()-.5)*5):0;cx.drawImage(img,0,s0,o.w,s1-s0,ax+(offx?offx[y]:0)+dx+gx,ay+s0+(offy?offy[y]:0)+dy,o.w,s1-s0)}}
 if(A.st=='ghost')cx.globalAlpha=a0*(.84+.12*Math.sin(T*3));
 if(_bsp){cx.globalAlpha=a0*.5;sl(F,0,0);cx.globalCompositeOperation='lighter';cx.globalAlpha=a0*.3;sl(bossSil(o,'#5ac8ff'),0,0);cx.globalCompositeOperation='source-over';cx.globalAlpha=a0;return}
 if(ol=='#ff3b2f'&&!white){var si=bossSil(o,ol);for(k=0;k<4;k++)sl(si,[-1,1,0,0][k],[0,0,-1,1][k])}
 if(A.st=='holo'&&!white){cx.globalAlpha=a0*.3;sl(bossSil(o,'#ff3a7a'),-1,0);sl(bossSil(o,'#3a7aff'),1,0);cx.globalAlpha=a0*(Math.random()<.06?.45:.95);sl(F,0,0,Math.random()<.12)}else sl(F,0,0);
 if(pg&&Math.random()<.5)pt.push({x:ax+Math.random()*o.w,y:ay+Math.random()*o.h*.6,vx:(Math.random()-.5)*10,vy:-20-Math.random()*20,l:.8,c:Math.random()<.5?'#fff0c0':(A.ec||D.ec||'#ffd24a'),s:1});
 cx.globalAlpha=a0}
function artHand(b,D,ox,oy){var A=D.A,o=artImg(D,b.p2,1,0),mw=D.map[0].length,mh=D.map.length,sc=D.sc;return[ox+(mw*sc-o.w)/2+A.hd[0]+(b._ox||0),oy+mh*sc-o.h+(A.dy||0)+A.hd[1]+(b._oy||0)]}
function ghB(){var D=B.D,mw=D.map[0].length,mh=D.map.length,ox=Math.round(B.x-mw*D.sc/2),oy=Math.round(B.y-mh*D.sc/2-(B.z||0));if(D.A){var o=artImg(D,0,1,0);ox=Math.round(B.x-o.w/2);oy=Math.round(B.y+mh*D.sc/2-(B.z||0)-o.h+(D.A.dy||0))}gh.push({k:'b',D:D,pal:B.p2?(D.pal2||D.pal):D.pal,ox:ox,oy:oy,c:B.p2?'#ff5a2a':D.ec,l:.24,l0:.24})}
function bossBladeP(hx,hy,sa,D,pal,p2){var co=Math.cos(sa),si=Math.sin(sa),nx=-si,ny=co,i;for(i=0;i<D.wl;i++)R(hx+co*i-2,hy+si*i-2,5,5,'#0a0a0e');
 for(i=0;i<D.wl;i++){var c=i<3?'#6b4a1a':(i<5?pal.g:(p2?(i%3?D.b2:'#fff0b0'):(i%3?D.b1:D.b3)));R(hx+co*i-1,hy+si*i-1,3,3,c);if(i>=5&&i<D.wl-1)R(hx+co*i+nx-.5,hy+si*i+ny-.5,1,1,'rgba(255,255,255,.75)')}
 var gx=hx+co*4,gy=hy+si*4;if(!D.st){for(var q=-3;q<=3;q++)R(gx+nx*q-1.5,gy+ny*q-1.5,3,3,'#0a0a0e');for(q=-3;q<=3;q++)R(gx+nx*q-1,gy+ny*q-1,2,2,q==0?'#fff0b0':pal.g)}
 else{var qx=hx+co*D.wl,qy=hy+si*D.wl,pg=.5+.5*Math.sin(T*6);disc(qx,qy,7,ra(p2?'#ff5a2a':'#9fd8ff',.18+.12*pg));R(qx-4,qy-4,8,8,'#0a0a0e');R(qx-3,qy-3,6,6,Math.floor(T*10)%2?'#9fd8ff':'#e8f6ff');R(qx-2,qy-3,2,2,'#fff')}}
function bossBlade(hx,hy,sa,D,pal,p2){var X=D.A&&D.A.wp;if(!X)return bossBladeP(hx,hy,sa,D,pal,p2);if(X.t=='none')return;
 var co=Math.cos(sa),si=Math.sin(sa),nx=-si,ny=co,L=D.wl,w=X.w||3,b=(p2&&X.p2b)||X.b,ps=X.px||1,i,q,r,a0=cx.globalAlpha;if(X.a)cx.globalAlpha=a0*X.a/255;
 var gc=p2&&X.gl2?X.gl2:X.gl;if(gc)for(i=5;i<L;i+=3)disc(hx+co*i,hy+si*i,w+2,ra(gc,.12));
 for(i=0;i<L;i+=ps)R(hx+co*i-(w+2)/2,hy+si*i-(w+2)/2,w+1+ps,w+1+ps,X.o);
 for(i=0;i<L;i+=ps){var c=i<3?X.h:(i<5?X.g:(i%3?b[1]:b[2]));if(D.st&&i>=5)c=i%2?b[0]:b[1];R(hx+co*i-w/2,hy+si*i-w/2,w+ps-1,w+ps-1,c);if(!D.st&&i>=5&&i<L-1)R(hx+co*i+nx*.6,hy+si*i+ny*.6,1,1,b[2])}
 if(X.t=='axe'){var ex=hx+co*(L-3),ey=hy+si*(L-3);for(var ps2=0;ps2<2;ps2++)for(q=0;q<=6;q++)for(r=-4;r<=4;r++){var e=q*q/36+r*r/16;if(e>1+(ps2?0:.35))continue;if(ps2)R(ex+nx*q+co*r,ey+ny*q+si*r,1,1,e>.55?b[2]:b[1]);else R(ex+nx*q+co*r-1,ey+ny*q+si*r-1,3,3,X.o)}}
 else if(X.t=='saw')for(i=7;i<L;i+=2)R(hx+co*i+nx*2.2-1,hy+si*i+ny*2.2-1,2,2,b[2]);
 var gx=hx+co*4,gy=hy+si*4;
 if(!D.st){for(q=-3;q<=3;q++)R(gx+nx*q-1.5,gy+ny*q-1.5,3,3,X.o);for(q=-3;q<=3;q++)R(gx+nx*q-1,gy+ny*q-1,2,2,q==0?b[2]:X.g)}
 else{var qx=hx+co*L,qy=hy+si*L,pgl=.5+.5*Math.sin(T*6),gm=(p2&&X.gem2)||X.gem||'#9fd8ff';disc(qx,qy,7,ra(gm,.16+.12*pgl));R(qx-4,qy-4,8,8,X.o);R(qx-3,qy-3,6,6,Math.floor(T*10)%2?gm:'#ffffff');R(qx-2,qy-3,2,2,'#fff')}
 cx.globalAlpha=a0}

/* Zusatzdetails für Nahaufnahmen (hohe Auflösung): Oberflächenstruktur + Kantenlicht */
var AHD={rust:[.14,1],lava:[.1,1],rune:[.12,1],chiaro:[.08,-1],neon:[.05,1],cel:[0,1],crystal:[0,1],ink:[.07,0],voxel:[.05,1],engrave:[0,1],astral:[0,1],aqua:[0,1]};
function aHiDet(k,st){var Q=aQ,W2=Q.W,H2=Q.H,cp=Q.c.slice(),d=Math.max(1,Math.round(k*.3)),cf=AHD[st],tx=cf[0],rim=cf[1],x,y,i;
 for(y=0;y<H2;y++)for(x=0;x<W2;x++){i=y*W2+x;var e=cp[i];if(!(e>>>24)||Q.t[i]==9||Q.t[i]==2)continue;var f=1;
  if(tx)f+=(vn(x*.42,y*.42,51)-.5)*tx*2+(hsh(x,y,52)-.5)*tx*.7;
  if(rim){var ux=rim>0?x-d:x,uy=rim>0?y-d:y+d;if(ux<0||uy<0||uy>=H2||!(cp[uy*W2+ux]>>>24))f*=1.3;else{var ux2=rim>0?x+d:x,uy2=rim>0?y+d:y-d;if(ux2>=W2||uy2>=H2||uy2<0||!(cp[uy2*W2+ux2]>>>24))f*=.78}}
  if(f!=1)Q.c[i]=aMul(e,f)}}
