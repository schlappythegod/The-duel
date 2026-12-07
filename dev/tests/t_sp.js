(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';DIF=0;go('pick');newRun('p');await sl(80);if(state=='cut')skp.click();await sl(400);
RN.ash=[10];RN.ae=10;RN.ow.fb={};WFB.forEach(f=>RN.ow.fb[f.id]=1);RN.ow.seen[1]=1;enterFight('mb',WBA.find(a=>a.ix==1));await sl(100);if(state=='cut')skp.click();await sl(600);
P.inv=999;const ob=hitBoss;let hits=0,sum=0;window.hitBoss=function(d,q){hits++;sum+=d;return ob(d,q)};
document.getElementById('sum').click();const h0=B.hp;await sl(10000);L.push('hits='+hits+' dmg='+sum.toFixed(2)+' hp '+h0.toFixed(1)+'->'+B.hp.toFixed(1)+' max='+B.max.toFixed(1)+' alive='+alz.length);
await sl(16000);L.push('after 26s alive='+alz.length+' hits='+hits+' total='+sum.toFixed(2));return L})()
