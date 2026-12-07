(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';DIF=0;go('pick');newRun('p');await sl(80);if(state=='cut')skp.click();await sl(300);
enterFight('mb',WBA.find(a=>a.ix==11));await sl(1500);
const of=animeFilter;let tt=0,n=0;animeFilter=function(){const t0=performance.now();of();tt+=performance.now()-t0;n++};
const od=drawCut;let dt2=0,n2=0;drawCut=function(){const t0=performance.now();od();dt2+=performance.now()-t0;n2++};
await sl(2000);L.push('W='+W+' H='+H+' filter ms='+(tt/n).toFixed(2)+' drawCut ms='+(dt2/n2).toFixed(2)+' n='+n);await snap('x');return L})()
