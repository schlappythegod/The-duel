(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));
MODE='world';DIF=0;go('pick');newRun('p');await sl(100);var s1=state;if(state=='cut')skp.click();await sl(300);
return [s1,state,typeof WBA,WBA&&WBA.length,WBA&&WBA.map(a=>a.ix).join(','),typeof WFB, WFB&&WFB.length]})()
