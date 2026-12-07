(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));try{localStorage.clear()}catch(e){}
MODE='world';go('pick');newRun('p');await sl(200);for(let q=0;q<40&&state=='cut';q++){skp.click();await sl(120)}await sl(500);
MAPO=1;await sl(300);await snap('map');return [P.x,P.y,WW,WH]})()
