(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));try{localStorage.clear()}catch(e){}
MODE='world';go('pick');newRun('p');await sl(200);while(state=='cut'){skp.click();await sl(100)}await sl(300);
RN.inv=['sw0','hm0','urf','rit','ros','ng3','kri'];RN.drop='ng4';const s0=WS[0];P.x=s0.x;P.y=s0.y+10;await sl(300);doAct(IA);await sl(300);await snap('shr');ES=0;go('eq');await sl(300);await snap('eq');
go('play');await sl(100);P.ws[0]=wo('urf');P.w=P.ws[0];await sl(300);await snap('hud');return 1})()
