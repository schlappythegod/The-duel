(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
await sl(500);L.push('W='+W+' H='+H+' LAND='+LAND);await snap('title');
cls.querySelector('[data-k=world]').click();await sl(300);await snap('pick');
cls.querySelector('[data-k=c_j]').click();cls.querySelector('[data-k=go_]').click();await sl(1600);await snap('intro');skp.click();await sl(800);await snap('world');
let s=shById('s0');P.x=s.x;P.y=s.y+10;await sl(400);doAct(IA);await sl(300);await snap('shrine');wHandle('go');await sl(200);
openMap();await sl(300);await snap('map');closeMap();
RN.ow.fb={f2:1,f3:1};enterFight('mb',WBA.find(a=>a.ix==1));await sl(1500);await snap('bosscut');skp.click();await sl(1500);await snap('fight');
L.push('fight W='+W+' P='+Math.round(P.x)+','+Math.round(P.y)+' B='+Math.round(B.x)+','+Math.round(B.y));
return L})()
