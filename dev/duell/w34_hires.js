/* ===================== FIGUREN MIT MEHR PIXELN: 8×8-Sprites werden (Scale2x/3x) feiner aufgelöst, schattiert und zwischengespeichert ===================== */
var HRC=typeof WeakMap!='undefined'?new WeakMap():null,HRN=0;
function hrUp2(m){var h=m.length,w=m[0].length,o=[],y,x;for(y=0;y<h*2;y++)o.push([]);
 function g(x,y){return x<0||y<0||x>=w||y>=h?'.':m[y][x]}
 for(y=0;y<h;y++)for(x=0;x<w;x++){var P=m[y][x],A=g(x,y-1),B=g(x+1,y),C=g(x-1,y),D=g(x,y+1);
  o[y*2][x*2]=(C==A&&C!=D&&A!=B)?A:P;o[y*2][x*2+1]=(A==B&&A!=C&&B!=D)?B:P;o[y*2+1][x*2]=(D==C&&D!=B&&C!=A)?C:P;o[y*2+1][x*2+1]=(B==D&&B!=A&&D!=C)?D:P}return o}
function hrUp3(m){var h=m.length,w=m[0].length,o=[],y,x;for(y=0;y<h*3;y++)o.push([]);
 function g(x,y){return x<0||y<0||x>=w||y>=h?'.':m[y][x]}
 for(y=0;y<h;y++)for(x=0;x<w;x++){var A=g(x-1,y-1),B=g(x,y-1),C=g(x+1,y-1),D=g(x-1,y),E=m[y][x],F=g(x+1,y),G=g(x-1,y+1),H=g(x,y+1),I=g(x+1,y+1),r=[];
  r[0]=(D==B&&D!=H&&B!=F)?D:E;r[1]=((D==B&&D!=H&&B!=F&&E!=C)||(B==F&&B!=D&&F!=H&&E!=A))?B:E;r[2]=(B==F&&B!=D&&F!=H)?F:E;
  r[3]=((D==B&&D!=H&&B!=F&&E!=G)||(D==H&&D!=B&&H!=F&&E!=A))?D:E;r[4]=E;r[5]=((B==F&&B!=D&&F!=H&&E!=I)||(H==F&&H!=D&&F!=B&&E!=C))?F:E;
  r[6]=(D==H&&D!=B&&H!=F)?D:E;r[7]=((D==H&&D!=B&&H!=F&&E!=I)||(H==F&&H!=D&&F!=B&&E!=G))?H:E;r[8]=(H==F&&H!=D&&F!=B)?F:E;
  for(var k=0;k<9;k++)o[y*3+(k/3|0)][x*3+k%3]=r[k]}return o}
function hrBuild(M,pal,sc,fl,ol){var m=M.map(function(r){return typeof r=='string'?r.split(''):r}),u=sc==2?hrUp2(m):sc==3?hrUp3(m):hrUp2(hrUp2(m)),h=u.length,w=u[0].length,
 c=document.createElement('canvas');c.width=w+2;c.height=h+2;var g=c.getContext('2d'),x,y,k;
 function e(x,y){return x<0||y<0||x>=w||y>=h||u[y][x]=='.'}
 g.fillStyle=ol||'#0a0a0e';for(y=0;y<h;y++)for(x=0;x<w;x++)if(!e(x,y))for(k=0;k<4;k++){var dx=[-1,1,0,0][k],dy=[0,0,-1,1][k];if(e(x+dx,y+dy))g.fillRect(x+1+dx,y+1+dy,1,1)}
 for(y=0;y<h;y++)for(x=0;x<w;x++){if(e(x,y))continue;var ch=u[y][x],col=fl?(SPC||'#fff'):(pal[ch]||'#888');
  if(!fl){var up=e(x,y-1)||u[y-1][x]!=ch,dn=e(x,y+1)||u[y+1][x]!=ch,lf=e(x-1,y),rt=e(x+1,y);
   if(e(x,y-1))col=shd(col,1.3);else if(up)col=shd(col,1.12);else if(e(x,y+1))col=shd(col,.68);else if(dn)col=shd(col,.86);else if(lf)col=shd(col,1.08);else if(rt)col=shd(col,.9);else if((x+y)%2&&((x*7+y*13)%5==0))col=shd(col,.92);if(ch=='e'&&e(x,y-1)==0&&u[y-1][x]!='e'&&(e(x-1,y)||u[y][x-1]!='e'))col=shd(col,1.7)}
  g.fillStyle=col;g.fillRect(x+1,y+1,1,1)}return c}
var _hrSP=sprite;sprite=function(M,pal,x0,y0,sc,fl,ox,oy,pg,ol){if(!HRC||pg||!(sc==2||sc==3||sc==4)||!M||!M.length||M.length>12){_hrSP(M,pal,x0,y0,sc,fl,ox,oy,pg,ol);return}
 var mm=HRC.get(M);if(!mm){mm={};HRC.set(M,mm)}var key='';for(var q in pal)key+=q+pal[q];key+='|'+sc+(fl?'f'+(SPC||''):'')+'|'+(ol||'');var c=mm[key];if(!c){if(HRN>1500){_hrSP(M,pal,x0,y0,sc,fl,ox,oy,pg,ol);return}c=mm[key]=hrBuild(M,pal,sc,fl,ol);HRN++}
 var h=M.length,f=sc,Wc=c.width,y;x0=Math.round(x0);y0=Math.round(y0);
 for(y=0;y<h;y++){var s0=y==0?0:y*f+1,s1=y==h-1?h*f+2:(y+1)*f+1,xo=ox?Math.round(ox[y]):0,yo=oy?Math.round(oy[y]):0;cx.drawImage(c,0,s0,Wc,s1-s0,x0+xo-1,y0+yo+s0-1,Wc,s1-s0)}};
