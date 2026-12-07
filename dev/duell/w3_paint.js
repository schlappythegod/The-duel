/* ---------- Boden vorrendern + Minikarte ---------- */
function paintWorld(){var N=WN,tx,ty,i,t,g,pa,X,Y,xx,yy,h,k,q,o;
 GCV=document.createElement('canvas');GCV.width=WW;GCV.height=WH;var gx=GCV.getContext('2d'),img=gx.createImageData(WW,WH),DB=new Uint32Array(img.data.buffer);
 function pp(x,y,c){DB[y*WW+x]=c}
 function rc(x,y,w,h2,c){for(var j=0;j<h2;j++){var o2=(y+j)*WW+x;for(var k2=0;k2<w;k2++)DB[o2+k2]=c}}
 function dk(x,y,f){var o2=y*WW+x;DB[o2]=shI(DB[o2],f)}
 function tAt(x,y){return(x<0||y<0||x>=N||y>=N)?6:TM[y*N+x]}
 var NC=new Float32Array((N+1)*(N+1)),BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];for(ty=0;ty<=N;ty++)for(tx=0;tx<=N;tx++)NC[ty*(N+1)+tx]=vn(tx/3.5,ty/3.5,31);
 var nb=[[0,-1],[0,1],[-1,0],[1,0]],WHT=0xffffffff,OR=ci('#ff7a1f'),OR2=ci('#a83a10'),LV=ci('#ffb347'),PK=ci('#7a5634'),PD=ci('#4a321c');
 for(ty=0;ty<N;ty++)for(tx=0;tx<N;tx++){i=ty*N+tx;t=TM[i];g=RG[RGN[i]];pa=g.P;X=tx*8;Y=ty*8;o=OB[i];
  var c00=NC[ty*(N+1)+tx],c10=NC[ty*(N+1)+tx+1],c01=NC[(ty+1)*(N+1)+tx],c11=NC[(ty+1)*(N+1)+tx+1],gb=(c00+c11)/2>.5?pa[0]:pa[1],hi=shI(pa[0],1.07);
  for(yy=0;yy<8;yy++){var v0=(yy+.5)/8;for(xx=0;xx<8;xx++){var u0=(xx+.5)/8,nv=c00+(c10-c00)*u0+(c01-c00)*v0+(c00-c10-c01+c11)*u0*v0,th=.5+(BY[(yy&3)*4+(xx&3)]/16-.47)*.2;DB[(Y+yy)*WW+X+xx]=nv>th+.16?hi:nv>th?pa[0]:pa[1]}}
  if(t==0||t==1){
   if(BR[i]&&R2[i]!=RGN[i]){var gb2=RG[R2[i]].P[0];for(yy=0;yy<8;yy++)for(xx=0;xx<8;xx++)if(((xx+yy)&1)==0&&hsh(X+xx,Y+yy,33)<.45)pp(X+xx,Y+yy,gb2)}
   for(k=0;k<4;k++){h=hsh(tx*4+k,ty,32);pp(X+((h*97)|0)%8,Y+((h*313)|0)%8,h<.5?pa[2]:pa[3])}}
  if(t==0){h=hsh(tx,ty,34);
   if(g.k=='tor'||g.k=='moon'||g.k=='bloom'){if(h<.55){xx=(h*53|0)%7;yy=(h*91|0)%6;pp(X+xx,Y+yy,pa[2]);pp(X+xx,Y+yy+1,pa[2]);pp(X+xx+1,Y+yy+1,pa[3])}}
   else if(g.k=='sand'||g.k=='war'){if(h<.45){yy=1+(h*71|0)%6;for(xx=1;xx<6;xx++)pp(X+xx,Y+yy+((xx>>1)&1),pa[2])}}
   else if(g.k=='ice'){if(h<.3)pp(X+(h*61|0)%8,Y+(h*37|0)%8,WHT)}
   else if(g.k=='ash'){if(h<.09){xx=1+(h*41|0)%5;yy=1+(h*77|0)%5;pp(X+xx,Y+yy,OR);pp(X+xx+1,Y+yy,OR2);pp(X+xx,Y+yy+1,OR2)}}
   else if(g.k=='storm'){if(h<.12)rc(X+1+(h*17|0)%4,Y+2+(h*29|0)%4,3,1,ci('#3a4a62'))}
   else if(g.k=='blood'){if(h<.1)rc(X+2,Y+3,2,2,ci('#5a0a14'))}
   else if(g.k=='thron'){if(h<.2)pp(X+(h*61|0)%8,Y+(h*37|0)%8,ci('#4a3a5a'))}}
  else if(t==1){var rd=pa[4];rc(X,Y,8,8,rd);for(k=0;k<5;k++){h=hsh(tx*5+k,ty,36);pp(X+((h*97)|0)%8,Y+((h*313)|0)%8,h<.5?shI(rd,1.14):shI(rd,.84))}
   for(k=0;k<4;k++){var nt=tAt(tx+nb[k][0],ty+nb[k][1]);if(nt!=1&&nt!=3&&nt!=5&&nt!=7&&nt!=9){for(q=0;q<8;q++){if(hsh(X+q,Y+k,37)<.65){var ex=k<2?X+q:(k==2?X:X+7),ey=k<2?(k==0?Y:Y+7):Y+q;pp(ex,ey,mixI(rd,gb,.55))}}}}}
  else if(t==2){var lava=g.k=='ash',wc=lava||g.k=='blood'?pa[5]:ci('#24507e'),deep=tAt(tx-1,ty)==2&&tAt(tx+1,ty)==2&&tAt(tx,ty-1)==2&&tAt(tx,ty+1)==2;if(deep&&!lava)wc=shI(wc,.82);rc(X,Y,8,8,wc);for(k=0;k<3;k++){h=hsh(tx*3+k,ty,38);pp(X+((h*97)|0)%8,Y+((h*313)|0)%8,shI(wc,lava?1.3:.78))}
   for(k=0;k<4;k++){var nt2=tAt(tx+nb[k][0],ty+nb[k][1]);if(nt2!=2&&nt2!=3){for(q=0;q<8;q++){var ex2=k<2?X+q:(k==2?X:X+7),ey2=k<2?(k==0?Y:Y+7):Y+q;pp(ex2,ey2,lava?LV:shI(wc,1.7));if(hsh(ex2,ey2,39)<.5){var ix2=k<2?ex2:(k==2?ex2+1:ex2-1),iy2=k<2?(k==0?ey2+1:ey2-1):ey2;pp(ix2,iy2,lava?OR:shI(wc,1.3))}}}}}
  else if(t==3){var wr=0,wcn=0;for(q=-3;q<=3;q++){if(tAt(tx+q,ty)==2)wr++;if(tAt(tx,ty+q)==2)wcn++}rc(X,Y,8,8,PK);
   if(wr>wcn){for(yy=0;yy<8;yy+=2)rc(X,Y+yy,8,1,PD);if(tAt(tx-1,ty)!=3)rc(X,Y,1,8,PD);if(tAt(tx+1,ty)!=3)rc(X+7,Y,1,8,PD)}
   else{for(xx=0;xx<8;xx+=2)rc(X+xx,Y,1,8,PD);if(tAt(tx,ty-1)!=3)rc(X,Y,8,1,PD);if(tAt(tx,ty+1)!=3)rc(X,Y+7,8,1,PD)}}
  else if(t==4){var sb=shI(pa[6],1.08),sd=shI(pa[6],.7);rc(X,Y,8,8,sb);for(yy=0;yy<8;yy+=3){rc(X,Y+yy,8,1,sd);var of=((ty*3+yy)/3|0)%2?4:1;rc(X+of,Y+yy,1,3,sd)}
   if(tAt(tx,ty-1)!=4)rc(X,Y,8,1,shI(pa[6],1.4));
   if(tAt(tx,ty+1)!=4&&tAt(tx,ty+1)!=9){rc(X,Y+5,8,3,shI(pa[6],.5));rc(X,Y+5,8,1,shI(pa[6],.64))}}
  else if(t==5||t==7||t==9){var fb=mixI(pa[6],pa[1],.4),fd=shI(fb,.8);rc(X,Y,8,8,fb);rc(X,Y,8,1,fd);rc(X,Y+4,8,1,fd);rc(X+((ty&1)?3:7),Y,1,4,fd);rc(X+((ty&1)?7:3),Y+4,1,4,fd);if(hsh(tx,ty,40)<.2)pp(X+2,Y+2,shI(fb,1.25));if(hsh(tx,ty,44)<.12)rc(X+4,Y+5,2,1,shI(fb,.65))}
  else if(t==6){var cb=ci(g.rc);rc(X,Y,8,8,cb);for(k=0;k<6;k++){h=hsh(tx*6+k,ty,41);pp(X+((h*97)|0)%8,Y+((h*313)|0)%8,h<.5?shI(cb,1.25):shI(cb,.75))}
   if(tAt(tx,ty-1)!=6)rc(X,Y,8,2,g.k=='ice'?ci('#eef4fa'):shI(cb,1.35));
   if(tAt(tx,ty+1)!=6){rc(X,Y+5,8,3,shI(cb,.55));for(xx=1;xx<8;xx+=3)rc(X+xx,Y+5,1,3,shI(cb,.4))}
   if(tAt(tx-1,ty)!=6)rc(X,Y,1,8,shI(cb,1.15));if(tAt(tx+1,ty)!=6)rc(X+7,Y,1,8,shI(cb,.72))}
  else if(t==11){rc(X,Y,8,8,ci('#a8c8e0'));h=hsh(tx,ty,42);if(h<.5)rc(X+1,Y+(h*13|0)%7,(h*11|0)%5+2,1,WHT);if(h>.8)pp(X+5,Y+5,ci('#7aa0c0'))}
  /* eingebackene Objekte */
  if(o==2){var rk=g.k=='ice'?ci('#8a96a8'):shI(pa[6],.95);for(yy=1;yy<7;yy++)for(xx=1;xx<7;xx++){var dx=(xx-3.5)/3,dy=(yy-4)/2.6;if(dx*dx+dy*dy<1)pp(X+xx,Y+yy,dy<-.3&&dx<.2?shI(rk,1.3):dy>.4?shI(rk,.65):rk)}if(g.k=='ice')rc(X+2,Y+2,4,1,WHT);for(xx=1;xx<7;xx++)dk(X+xx,Y+7,.6)}
  else if(o==5){h=hsh(tx,ty,43);xx=1+(h*37|0)%5;yy=1+(h*53|0)%4;
   if(g.k=='tor'){var fc=h<.5?ci('#f0e070'):ci('#f0f0f0');pp(X+xx,Y+yy,fc);pp(X+xx+2,Y+yy+2,fc);pp(X+xx,Y+yy+1,pa[3]);pp(X+xx+2,Y+yy+3,pa[3])}
   else if(g.k=='bloom'){var fc2=h<.5?ci('#ff8ab8'):ci('#ffd0e0');pp(X+xx,Y+yy,fc2);pp(X+xx+1,Y+yy,fc2);pp(X+xx,Y+yy+1,fc2);pp(X+xx+3,Y+yy+2,fc2)}
   else if(g.k=='moon'){pp(X+xx,Y+yy+2,ci('#c8d8e8'));rc(X+xx-1,Y+yy+1,3,1,ci('#5ad8ff'));pp(X+xx,Y+yy,ci('#9fe8ff'))}
   else if(g.k=='ice'){rc(X+xx,Y+yy+1,4,2,WHT);rc(X+xx+1,Y+yy,2,1,WHT)}
   else if(g.k=='ash'){pp(X+xx,Y+yy,OR);pp(X+xx+1,Y+yy+1,OR2)}
   else if(g.k=='storm')rc(X+xx,Y+yy+2,3,1,ci('#4a5a78'));
   else{pp(X+xx,Y+yy,pa[3]);pp(X+xx+1,Y+yy,pa[2]);pp(X+xx+3,Y+yy+1,pa[3])}}
  else if(o==6){if(g.k=='tor'||g.k=='storm'){rc(X+2,Y+2,4,5,ci('#7a7a80'));rc(X+2,Y+2,4,1,ci('#9a9aa0'));rc(X+3,Y+3,2,1,ci('#4a4a50'));rc(X+2,Y+7,4,1,shI(pa[1],.6))}else{var bc=ci('#d8d0b8');rc(X+1,Y+4,5,1,bc);pp(X+1,Y+3,bc);pp(X+5,Y+5,bc);pp(X+6,Y+2,bc);pp(X+7,Y+2,bc)}}
  else if(o==8){var tc=g.k=='sand'?ci('#c8a060'):ci('#8a3a2a');for(yy=0;yy<7;yy++){var hw=Math.floor(yy*.6)+1;rc(X+4-hw,Y+1+yy,hw*2,1,yy<2?shI(tc,1.2):tc)}rc(X+3,Y+5,2,3,ci('#1a1208'))}
  if(o==1||o==4){for(xx=1;xx<7;xx++){dk(X+xx,Y+6,.72);dk(X+xx,Y+7,.78)}}}
 /* zweiter Durchgang: hohe Felswände und Mauern ragen in die Kachel darunter */
 for(ty=0;ty<N-1;ty++)for(tx=0;tx<N;tx++){i=ty*N+tx;t=TM[i];if(t!=6&&t!=4)continue;var tb=TM[i+N];if(tb==t||tb==6||tb==4||tb==2||tb==9||tb==7)continue;g=RG[RGN[i]];pa=g.P;X=tx*8;Y=ty*8+8;
  var fc0=t==6?shI(ci(g.rc),.62):shI(pa[6],.66),fc1=shI(fc0,.78),fc2=shI(fc0,1.18);
  for(yy=0;yy<6;yy++)for(xx=0;xx<8;xx++){var hv=hsh(X+xx,Y+yy,61);DB[(Y+yy)*WW+X+xx]=t==4?(((yy==2)||((xx+(yy>2?4:0))%8==0))?fc1:(yy==0?fc2:fc0)):(xx%3==0?fc1:hv<.2?fc2:yy>3?fc1:fc0)}
  rc(X,Y+5,8,1,shI(fc0,.5));for(xx=0;xx<8;xx++){dk(X+xx,Y+6,.6);dk(X+xx,Y+7,.8)}}
 gx.putImageData(img,0,0);
 MCV=document.createElement('canvas');MCV.width=N;MCV.height=N;var mx2=MCV.getContext('2d'),mi=mx2.createImageData(N,N),MD=new Uint32Array(mi.data.buffer);
 for(i=0;i<N*N;i++){t=TM[i];g=RG[RGN[i]];pa=g.P;MD[i]=t==0?(OB[i]==1?shI(pa[3],1.4):shI(pa[0],1.3)):t==1?ci('#b8a478'):t==2?(g.k=='ash'||g.k=='blood'?shI(pa[5],1.2):ci('#3a78b8')):t==3?ci('#9a7a4a'):t==4?ci('#a4a4ae'):t==5||t==7?ci('#5e5a6a'):t==6?shI(ci(g.rc),.6):t==9?ci('#c8a040'):t==11?ci('#b8d8f0'):pa[0]}
 mx2.putImageData(mi,0,0)}
/* ---------- Baum- und Säulen-Sprites ---------- */
function mkSpr(){function C(w,h,f){var c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d');
  f(function(x,y,w2,h2,col){g.fillStyle=col;g.fillRect(x,y,w2,h2)},function(x,y,r,col){g.fillStyle=col;for(var yy=-Math.ceil(r);yy<=r;yy++)for(var xx=-Math.ceil(r);xx<=r;xx++)if(xx*xx+yy*yy<=r*r)g.fillRect(x+xx,y+yy,1,1)});return c}
 var TD={oak:['#14220e','#2f5a28','#3f7a32','#6aaa4a','#5a3a1e'],moon:['#0a1424','#1e3a5a','#2a5a7a','#9fe8ff','#2a2a3a'],bloom:['#3a1424','#c85a8a','#e88ab0','#fff0f6','#4a2a24'],blood:['#1a0508','#6a1222','#9a2232','#d04050','#2a1418']};
 ['oak','moon','bloom','blood'].forEach(function(k){var p=TD[k];TRS[k]=[0,1].map(function(v){return C(16,22,function(r,d){r(7,13,2,8,p[4]);r(6,19,4,3,p[4]);r(7,13,1,8,'rgba(255,255,255,.12)');
  d(8,9,6.5,p[0]);d(4+v,11,4,p[0]);d(12-v,11,4,p[0]);d(8,9,5.5,p[1]);d(4+v,11,3.1,p[1]);d(12-v,11,3.1,p[1]);d(7,7,3.2,p[2]);d(10,9+v,2,p[2]);r(6,5,2,1,p[3]);r(10,7,1,1,p[3]);
  if(k=='moon'||k=='bloom'){r(4,9,1,1,p[3]);r(11,12,1,1,p[3]);r(8,4,1,1,p[3])}})})});
 [['dead','#5a4a3a','#7a6a52'],['burnt','#1e1a18','#ff7a1f']].forEach(function(a){TRS[a[0]]=[0,1].map(function(v){return C(16,22,function(r){var c=a[1];r(7,8,2,13,c);r(6,19,4,3,c);r(4+v,7,3,1,c);r(3+v,4,1,3,c);r(9,10-v,3,1,c);r(12,6-v,1,4,c);r(8,4,1,4,c);r(6,12,1,1,c);r(10,5,1,1,c);r(3+v,3,1,1,a[2]);r(12,5-v,1,1,a[2]);if(a[0]=='burnt')r(8,3,1,1,a[2])})})});
 [['pine','#0c1c14','#1e3a2a','#2e5440'],['snow','#0c1c14','#1e3a2a','#f0f6fc']].forEach(function(a){TRS[a[0]]=[0,1].map(function(v){return C(16,22,function(r){r(7,17,2,5,'#3a2a1a');
  for(var t2=0;t2<3;t2++){var top=1+t2*5+v,bw=3+t2*2,yy,hw;for(yy=0;yy<6;yy++){hw=Math.min(bw,1+yy);r(7-hw,top+yy,hw*2+2,1,a[1])}for(yy=0;yy<5;yy++){hw=Math.min(bw-1,yy);r(8-hw,top+yy+1,hw*2,1,a[2])}
   if(a[0]=='snow'){r(7,top+1,2,1,a[3]);r(8-bw+1,top+5,3,1,a[3]);r(6+bw-1,top+4,2,1,a[3])}else r(7,top+2,1,1,a[3])}})})});
 PIL=C(8,20,function(r){r(0,17,8,3,'#4a4a54');r(0,17,8,1,'#7a7a86');r(1,3,6,14,'#6a6a76');r(1,3,2,14,'#8a8a96');r(5,3,2,14,'#4a4a56');r(0,0,8,3,'#7a7a86');r(0,0,8,1,'#9a9aa6');r(0,2,8,1,'#4a4a54')})}
