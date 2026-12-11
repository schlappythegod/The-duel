/* ---------- Welt-Generator (deterministisch) ---------- */
function hsh(x,y,s){var h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,982451653))|0;h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return (h>>>0)/4294967296}
function vn(x,y,s){var xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),a=hsh(xi,yi,s),b=hsh(xi+1,yi,s),c=hsh(xi,yi+1,s),d=hsh(xi+1,yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function srng(s){return function(){s=(s+0x6D2B79F5)|0;var t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
function ci(h){var n=parseInt(h.slice(1),16);return (0xff000000|((n&255)<<16)|(n&0xff00)|((n>>16)&255))>>>0}
function shI(c,f){var r=Math.min(255,(c&255)*f|0),g=Math.min(255,(c>>8&255)*f|0),b=Math.min(255,(c>>16&255)*f|0);return (0xff000000|(b<<16)|(g<<8)|r)>>>0}
function mixI(a,b,t){var r=(a&255)*(1-t)+(b&255)*t,g=(a>>8&255)*(1-t)+(b>>8&255)*t,bb=(a>>16&255)*(1-t)+(b>>16&255)*t;return (0xff000000|((bb|0)<<16)|((g|0)<<8)|(r|0))>>>0}
function genWorld(){if(TM)return;var N=WN,NN=N*N,i,x,y,r,k,j,t,rnd=srng(7331^WSALT);
 TM=new Uint8Array(NN);OB=new Uint8Array(NN);RGN=new Uint8Array(NN);R2=new Uint8Array(NN);BR=new Uint8Array(NN);KC=new Uint8Array(NN);FOGB=new Int8Array(NN);FOGB.fill(-1);
 WS=[];WNP=[];WFB=[];WBA=[];WI=[];WEN=[];WDE=[];
 RG.forEach(function(g){g.P=g.p.map(ci)});
 /* 1 Regionen: verzerrtes, gewichtetes Voronoi */
 for(y=0;y<N;y++)for(x=0;x<N;x++){var wx=x+(vn(x/(21*WK),y/(21*WK),11)-.5)*30*WK,wy=y+(vn(x/(21*WK),y/(21*WK),12)-.5)*30*WK,b1=1e9,b2=1e9,i1=0,i2=0;
  for(r=0;r<RG.length;r++){var g=RG[r],dd=Math.hypot(wx-g.c[0],wy-g.c[1])*(g.w||1);if(dd<b1){b2=b1;i2=i1;b1=dd;i1=r}else if(dd<b2){b2=dd;i2=r}}
  i=y*N+x;RGN[i]=i1;R2[i]=i2;if(b2-b1<2.4)BR[i]=1}
 /* 2 Felsgrenzen, Kartenrand, Felsen */
 for(y=0;y<N;y++)for(x=0;x<N;x++){i=y*N+x;var g1=RG[RGN[i]],g2=RG[R2[i]];
  if(x<2||y<2||x>N-3||y>N-3){TM[i]=6;continue}
  if(BR[i]&&g1.k!='thron'&&g2.k!='thron'&&vn(x/5,y/5,13)>(g1.t!=g2.t?.3:.56))TM[i]=6;
  if(g1.mt&&vn(x/(9*WK),y/(9*WK),14)>.72&&Math.hypot(x-g1.c[0],y-g1.c[1])>13*WK)TM[i]=6}
 if(typeof wgCave=='function')wgCave(N);
 /* 3 Wasser */
 function dsc(cx,cy,rr,v){for(var yy=Math.floor(cy-rr);yy<=cy+rr;yy++)for(var xx=Math.floor(cx-rr);xx<=cx+rr;xx++){if(xx<1||yy<1||xx>=N-1||yy>=N-1)continue;if(Math.hypot(xx-cx,yy-cy)<=rr)TM[yy*N+xx]=v}}
 var RV=[[58,0],[62,18],[72,40],[70,60],[78,80],[76,98],[68,112],[62,124]].map(function(p){return[KX(p[0]),KX(p[1])]});
 for(k=0;k<RV.length-1;k++){var a=RV[k],b=RV[k+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(var s=0;s<=L;s+=.5){var u=s/L,px=a[0]+(b[0]-a[0])*u,py=a[1]+(b[1]-a[1])*u;dsc(px+(vn(px/7,py/7,16)-.5)*4,py,1.7+vn(px/5,py/5,17)*1.3,2)}}
 dsc(KX(62),KX(129),6.5*WK,2);dsc(KX(167),KX(166),4.2*WK,2);dsc(KX(181),KX(48),5*WK,2);dsc(KX(183),KX(86),4*WK,2);dsc(KX(20),KX(50),6*WK,11);
 /* 4 Flammenthron: Ring, Siegel, Säulen */
 for(y=TY-24;y<=TY+24;y++)for(x=TX-24;x<=TX+24;x++){i=y*N+x;var d2=Math.hypot(x-TX,y-TY);if(d2<16.5){TM[i]=5;OB[i]=0}else if(d2<18.2)TM[i]=4;else if(d2<20.5&&(TM[i]==6||TM[i]==2))TM[i]=0}
 for(y=TY+15;y<=TY+19;y++)for(x=TX-2;x<=TX+2;x++){i=y*N+x;if(TM[i]==4)TM[i]=9}
 for(k=0;k<16;k++){var qa=k/16*6.283,px2=Math.round(TX+Math.cos(qa)*13),py2=Math.round(TY+Math.sin(qa)*13);if(py2>TY+4&&Math.abs(px2-TX)<5)continue;if(px2>=TX-8&&px2<=TX+8&&py2>=TY-13&&py2<=TY+1)continue;OB[py2*N+px2]=4}
 /* 5 Hüter-Arenen */
 ARN.forEach(function(a){var ix=a[0],cx=a[1],cy=a[2],xx,yy,jj;
  for(yy=cy-7;yy<=cy+8;yy++)for(xx=cx-8;xx<=cx+8;xx++){jj=yy*N+xx;if(TM[jj]==6||TM[jj]==2||TM[jj]==11)TM[jj]=0;OB[jj]=0;KC[jj]=1}
  for(yy=cy-5;yy<=cy+5;yy++)for(xx=cx-6;xx<=cx+6;xx++){jj=yy*N+xx;TM[jj]=(yy==cy-5||yy==cy+5||xx==cx-6||xx==cx+6)?4:5;if(yy==cy+5&&Math.abs(xx-cx)<=1){TM[jj]=7;FOGB[jj]=ix}}
  [[-4,-3],[4,-3],[-4,2],[4,2]].forEach(function(p){OB[(cy+p[1])*N+cx+p[0]]=4})});
 /* 6 Wege */
 function carve(x,y,rr){for(var yy=Math.floor(y-rr);yy<=y+rr;yy++)for(var xx=Math.floor(x-rr);xx<=x+rr;xx++){if(xx<2||yy<2||xx>N-3||yy>N-3)continue;if(Math.hypot(xx+.5-x,yy+.5-y)>rr)continue;var jj=yy*N+xx,tt=TM[jj];if(tt==0||tt==6||tt==11){TM[jj]=1;OB[jj]=0}else if(tt==2){TM[jj]=3;OB[jj]=0}}}
 function road(p,rr){for(var k2=0;k2<p.length-1;k2++){var a=p[k2],b=p[k2+1],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/L,ny=(b[0]-a[0])/L;for(var s=0;s<=L;s+=.4){var u=s/L,w=(vn(a[0]*.13+s*.08,a[1]*.13,18)-.5)*3.4*Math.sin(u*Math.PI);carve(a[0]+(b[0]-a[0])*u+nx*w+.5,a[1]+(b[1]-a[1])*u+ny*w+.5,rr||1.5)}}}
 RDS.forEach(function(p){road(p)});
 /* 7 Lichtungen für Schreine, Personen, Feldbosse */
 function clr(cx,cy,rr){for(var yy=Math.floor(cy-rr);yy<=cy+rr;yy++)for(var xx=Math.floor(cx-rr);xx<=cx+rr;xx++){if(xx<2||yy<2||xx>N-3||yy>N-3)continue;if(Math.hypot(xx-cx,yy-cy)>rr)continue;var jj=yy*N+xx;if(TM[jj]==6||TM[jj]==2||TM[jj]==11)TM[jj]=0;if(TM[jj]!=4)OB[jj]=0;KC[jj]=1}}
 SHR.forEach(function(s){clr(s[2],s[3],3.2);for(var yy=s[3]-1;yy<=s[3]+1;yy++)for(var xx=s[2]-1;xx<=s[2]+1;xx++){TM[yy*N+xx]=5;OB[yy*N+xx]=0}});
 NPD.forEach(function(n){clr(n.x,n.y,2.6)});FBD.forEach(function(f){clr(f[1],f[2],3.5)});
 function spur(tx,ty){var best=null,bd=1e9,xx,yy;for(yy=ty-30;yy<=ty+30;yy++)for(xx=tx-30;xx<=tx+30;xx++){if(xx<2||yy<2||xx>N-3||yy>N-3)continue;if(TM[yy*N+xx]==1){var dd=Math.hypot(xx-tx,yy-ty);if(dd<bd){bd=dd;best=[xx,yy]}}}if(best&&bd>2.5)road([[tx,ty],best],1)}
 SHR.forEach(function(s){if(s[0]!='s10')spur(s[2],s[3]+2)});NPD.forEach(function(n){spur(n.x,n.y+1)});
 /* 8 Ruinen und Lager */
 RG.forEach(function(g,ri){if(g.k=='thron')return;var n,cx,cy,jj,q,yy,xx;
  for(n=0;n<12;n++){cx=Math.round(g.c[0]+(rnd()-.5)*56*WK);cy=Math.round(g.c[1]+(rnd()-.5)*56*WK);if(cx<5||cy<5||cx>N-7||cy>N-7)continue;jj=cy*N+cx;if(RGN[jj]!=ri||TM[jj]!=0||KC[jj])continue;
   var len=3+(rnd()*4|0),hz=rnd()<.5;for(q=0;q<len;q++){var j2=(cy+(hz?0:q))*N+cx+(hz?q:0);if(TM[j2]==0&&!KC[j2]&&rnd()<.82)TM[j2]=4}
   for(q=1;q<3;q++){var j3=(cy+(hz?q:0))*N+cx+(hz?0:q);if(TM[j3]==0&&!KC[j3])TM[j3]=4}
   if(rnd()<.6){var j4=(cy+2)*N+cx+3;if(TM[j4]==0&&!KC[j4])OB[j4]=4}}
  if(g.camp)for(n=0;n<14;n++){cx=Math.round(g.c[0]+(rnd()-.5)*44*WK);cy=Math.round(g.c[1]+(rnd()-.5)*44*WK);if(cx<6||cy<6||cx>N-7||cy>N-7)continue;jj=cy*N+cx;if(RGN[jj]!=ri||TM[jj]!=0||KC[jj]||Math.hypot(cx-g.c[0],cy-g.c[1])<11*WK||Math.hypot(cx-SHR[0][2],cy-SHR[0][3])<28)continue;
   var ok=1;for(yy=cy-2;yy<=cy+2;yy++)for(xx=cx-3;xx<=cx+3;xx++)if(TM[yy*N+xx]!=0||KC[yy*N+xx])ok=0;if(!ok)continue;
   for(yy=cy-2;yy<=cy+2;yy++)for(xx=cx-3;xx<=cx+3;xx++){KC[yy*N+xx]=1;OB[yy*N+xx]=0}OB[(cy-1)*N+cx-2]=8;OB[(cy-1)*N+cx+2]=8;WDE.push({k:'fire',x:cx*8+4,y:cy*8+6,r:ri,camp:1});break}});
 NPD.forEach(function(n){if(n.fn!='mara')WDE.push({k:'fire',x:n.x*8+16,y:n.y*8+8})});
 /* 9 Bäume, Steine, Deko */
 for(y=2;y<N-2;y++)for(x=2;x<N-2;x++){i=y*N+x;if(TM[i]!=0||OB[i]||KC[i])continue;var g3=RG[RGN[i]];
  if(hsh(x,y,21)<g3.dn*(.2+1.6*vn(x/(8*WK),y/(8*WK),22)))OB[i]=1;else if(hsh(x,y,23)<g3.rk)OB[i]=2;else if(hsh(x,y,24)<.06)OB[i]=5;else if(hsh(x,y,25)<g3.bn)OB[i]=6;else if(hsh(x,y,26)<(g3.tg||0))OB[i]=9}
 /* 10 Kollision + Erreichbarkeit */
 SOL=new Uint8Array(NN);for(i=0;i<NN;i++){t=TM[i];var o=OB[i];SOL[i]=(t==2||t==4||t==6||o==1||o==2||o==4||o==8)?1:t==7?2:t==9?3:0}
 RCH=new Uint8Array(NN);var Q=new Int32Array(NN),qh=0,qt=0,st=SHR[0][3]*N+SHR[0][2];RCH[st]=1;Q[qt++]=st;if(typeof wgSeeds=='function')wgSeeds(N).forEach(function(jj){if(!RCH[jj]&&SOL[jj]!=1){RCH[jj]=1;Q[qt++]=jj}});
 function pu(jj){if(!RCH[jj]&&(SOL[jj]==0||SOL[jj]==3)){RCH[jj]=1;Q[qt++]=jj}}
 while(qh<qt){var c=Q[qh++],cx2=c%N;if(cx2>0)pu(c-1);if(cx2<N-1)pu(c+1);if(c>=N)pu(c-N);if(c<NN-N)pu(c+N)}
 function snap(tx,ty){tx=Math.round(tx);ty=Math.round(ty);for(var rr=0;rr<24;rr++)for(var yy=ty-rr;yy<=ty+rr;yy++)for(var xx=tx-rr;xx<=tx+rr;xx++){if(Math.max(Math.abs(xx-tx),Math.abs(yy-ty))!=rr||xx<0||yy<0||xx>=N||yy>=N)continue;if(RCH[yy*N+xx])return[xx,yy]}return[tx,ty]}
 /* 11 Objekte platzieren */
 SHR.forEach(function(s){var p=snap(s[2],s[3]);WS.push({id:s[0],n:s[1],x:p[0]*8+4,y:p[1]*8+4})});
 ARN.forEach(function(a,ri){var D=BS[a[0]];WBA.push({ix:a[0],r:ri,tier:RG[ri].t,bx:a[1]*8+4,by:(a[2]-1)*8+4,gx:a[1]*8+4,gy:(a[2]+6)*8+4});WS.push({id:'a'+a[0],n:'Stätte · '+D.n.replace(/^(Der|Die) /,''),x:a[1]*8+4,y:a[2]*8+4,ab:a[0]})});
 NPD.forEach(function(n){var p=snap(n.x,n.y);WNP.push(Object.assign({},n,{x:p[0]*8+4,y:p[1]*8+4}))});
 FBD.forEach(function(f,k2){var p=snap(f[1],f[2]),ri=RGN[p[1]*N+p[0]];WFB.push({id:'f'+k2,ix:f[0],x:p[0]*8+4,y:p[1]*8+4,r:ri,tier:RG[ri].t})});
 var IID=0;RG.forEach(function(g,ri){var n=0,tries=0;while(n<ITC[ri].length&&tries<500){tries++;var a=rnd()*6.283,d=(g.k=='thron'?4:10*WK)+rnd()*(g.k=='thron'?10:24*WK),tx=Math.round(g.c[0]+Math.cos(a)*d),ty=Math.round(g.c[1]+Math.sin(a)*d);if(tx<3||ty<3||tx>N-4||ty>N-4)continue;var jj=ty*N+tx;if(!RCH[jj]||RGN[jj]!=ri||TM[jj]==1||KC[jj])continue;WI.push({id:'i'+(IID++),x:tx*8+4,y:ty*8+4,c:ITC[ri][n],r:ri});n++}});
 var NO=WS.concat(WNP);
 function grp(tx,ty,ri,n,types,el){for(var q=0;q<n;q++){var p=snap(tx+(rnd()-.5)*5,ty+(rnd()-.5)*5);WEN.push({t:types[Math.floor(rnd()*types.length)],x:p[0]*8+4,y:p[1]*8+4,tr:RG[ri].t,el:el&&q==0?1:0})}}
 RG.forEach(function(g,ri){var n=0,tries=0,ng=g.k=='thron'?7:Math.round((8+g.t)*1.6);while(n<ng&&tries<1000){tries++;var a=rnd()*6.283,d=(g.k=='thron'?3:7*WK)+rnd()*(g.k=='thron'?12:34*WK),tx=Math.round(g.c[0]+Math.cos(a)*d),ty=Math.round(g.c[1]+Math.sin(a)*d);
  if(tx<3||ty<3||tx>N-4||ty>N-4)continue;var jj=ty*N+tx;if(!RCH[jj]||RGN[jj]!=ri)continue;var px=tx*8+4,py=ty*8+4,bad=0;
  NO.forEach(function(o){if(Math.hypot(o.x-px,o.y-py)<(o.id=='s0'?160:92))bad=1});WBA.forEach(function(o){if(Math.hypot(o.gx-px,o.gy-py)<84)bad=1});WFB.forEach(function(o){if(Math.hypot(o.x-px,o.y-py)<60)bad=1});if(bad)continue;
  grp(tx,ty,ri,2+(rnd()*2|0)+(g.t>=2?1:0),g.en,rnd()<.12+.1*g.t);n++}});
 WDE.forEach(function(d){if(d.camp)grp(d.x/8|0,d.y/8|0,d.r,3,['bandit','bandit','archer'],0)});
 if(typeof wgPost=='function')wgPost(N,snap);paintWorld();mkSpr()}
