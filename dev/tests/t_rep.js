(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];try{localStorage.clear()}catch(e){}
for(let run=0;run<2;run++){MODE='world';go('pick');newRun('p');await sl(200);while(state=='cut'){skp.click();await sl(100)}await sl(300);
const a=WBA.find(a=>a.ix==0);enterFight('mb',a);await sl(200);L.push('run'+run+' '+(CUT&&CUT.S.length)+' d='+(CUT&&CUT.S.map(s=>s.d||'t').join(',')));if(run==1){await sl(1300);await snap('rep')}while(state=='cut'){skp.click();await sl(100)}}
return L})()
