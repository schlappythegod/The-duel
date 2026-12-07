(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];try{localStorage.clear()}catch(e){}
MODE='world';go('pick');newRun('j');await sl(300);
for(const i of [2,3,5]){CUT.i=i;CUT.t=1.5;CUT.h=null;await sl(150);await snap('m'+i)}
while(state=='cut'){skp.click();await sl(100)}await sl(300);
const a=WBA.find(a=>a.ix==0);enterFight('mb',a);await sl(300);
for(const [i,t] of [[2,1.6],[4,1.4],[5,1.6]]){CUT.i=i;CUT.t=t;CUT.h=null;await sl(150);await snap('b'+i)}
while(state=='cut'){skp.click();await sl(100)}
L.push('P '+Math.round(P.x)+','+Math.round(P.y));return L})()
