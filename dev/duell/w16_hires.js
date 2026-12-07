/* ===================== HOCHAUFLÖSENDE ZWISCHENSEQUENZEN (doppelte Pixeldichte) ===================== */
var CQ=2,CZ=1,HC=null,PREW=[];
function hcOn(){if(!HC){HC=document.createElement('canvas');HC.id='hc';HC.style.cssText='position:absolute;left:0;top:0;image-rendering:pixelated;pointer-events:none';cv.parentNode.insertBefore(HC,cv.nextSibling);HC.g=HC.getContext('2d')}
 var w=W*CQ,h=H*CQ;if(HC.width!=w||HC.height!=h){HC.width=w;HC.height=h}HC.style.width=cv.style.width;HC.style.height=cv.style.height;if(HC.style.display!='block')HC.style.display='block'}
function hcOff(){if(HC&&HC.style.display!='none')HC.style.display='none'}
function drawCut(){if(!CUT)return;hcOn();var c0=cx,W0=W,H0=H;cx=HC.g;W=W0*CQ;H=H0*CQ;CZ=CQ;
 try{cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=1;cx.globalCompositeOperation='source-over';cx.imageSmoothingEnabled=false;drawCutI()}finally{cx=c0;W=W0;H=H0;CZ=1}}
function heroAt(v,fr,x,y,z,white){z*=CZ;var k=(C&&C.k)||PSEL||'p',Hh=HERO[k]||(HERO[k]=mkHero(k)),im=Hh[v][fr];if(white)im=im.wh;cx.drawImage(im,Math.round(x-9*z),Math.round(y-17*z),18*z,26*z)}
function maraAt(x,y,z){var zz=z*CZ,o=artImg(npcD('mara'),0,zz*.5,0);cx.drawImage(o.im,Math.round(x-o.w/2),Math.round(y+6*zz-o.h));var f=Math.floor(T*10)%2;R(x+5*zz,y+zz-f*CZ,2*zz,3*zz,'#ff9a3a');R(x+5*zz+CZ,y+zz+CZ,Math.max(1,zz-CZ),Math.max(1,zz),'#fff0b0');disc(x+6*zz,y+2*zz,10*zz,'rgba(255,170,80,.08)')}
function fireAt(x,y){cx.save();cx.translate(Math.round(x),Math.round(y));cx.scale(CZ,CZ);drawFire(0,0);cx.restore()}
function preK(A){var W0=W,H0=H;W*=CQ;H*=CQ;var k=bustK(A);W=W0;H=H0;return k}
function cutPrewarm(k){PREW=[];var D=(CUT&&CUT.o&&CUT.o.D)||(B&&B.D);if(!D||!D.A||['boss','mini','p2','death'].indexOf(k)<0)return;var K=preK(D.A),p2=k=='p2'||(k=='death'&&!D.mini);
 PREW.push(function(){artImg(D,p2?1:0,K,0)},function(){artImg(D,p2?1:0,K,1)});if(k!='death')PREW.push(function(){artImg(D,0,2*CQ,0)},function(){if(k=='p2')artImg(D,1,2*CQ,0)})}
function cutPrewarmStep(){if(PREW.length&&CUT&&CUT.tt>.08){var f=PREW.shift();try{f()}catch(e){}}}
