(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));
MODE='world';go('pick');PSEL='p';newRun('p');await sl(200);if(state=='cut')skp.click();await sl(500);
// find clear spot
var best=null;for(var r=40;r<400&&!best;r+=16)for(var a=0;a<6.28&&!best;a+=.3){var x=Math.round(P.x+Math.cos(a)*r),y=Math.round(P.y+Math.sin(a)*r),ok=1;
for(var dx=-30;dx<=30&&ok;dx+=6)for(var dy=-30;dy<=30&&ok;dy+=6)if(sol(x+dx,y+dy))ok=0;
if(ok){var near=0;(RN.ow.npc||[]).forEach(function(n){if(Math.hypot(n.x-x,n.y-y)<60)near=1});if(!near)best=[x,y]}}
if(best){P.x=best[0];P.y=best[1]}
EN&&EN.length&&EN.splice(0);
await sl(700);
var rc=cv.getBoundingClientRect(),out={rc:[rc.left,rc.top,rc.width,rc.height],W:W,H:H,S:S,p:[]};
function pos(){return [Math.round(rc.left+(P.x-camX)*S),Math.round(rc.top+(P.y-camY)*S)]}
keys.d=1;await sl(300);out.p.push(pos());await snap('walk');await sl(120);out.p.push(pos());await snap('walk2');keys.d=0;await sl(300);
P.fx=0;P.fy=1;atk=true;await sl(60);out.p.push(pos());await snap('atk1');await sl(60);out.p.push(pos());await snap('atk1b');await sl(250);
P.fx=1;P.fy=0;atk=true;await sl(70);out.p.push(pos());await snap('atk2');await sl(300);
keys.w=1;await sl(300);out.p.push(pos());await snap('up');keys.w=0;await sl(100);
keys.a=1;await sl(250);out.p.push(pos());await snap('left');keys.a=0;
rq.roll=1;await sl(110);out.p.push(pos());await snap('roll');
return out})()
