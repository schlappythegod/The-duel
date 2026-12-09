(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];try{localStorage.clear()}catch(e){}
MODE='world';go('pick');await sl(100);
const clk=k=>{const b=cls.querySelector('[data-k="'+k+'"]');if(!b){L.push('NO BTN '+k);return 0}b.click();return 1};
clk('go_');await sl(200);await snap('oath');clk('oa_go');await sl(300);while(state=='cut'){skp.click();await sl(100)}await sl(500);
RN.lv=6;RN.xp=9000;P.inv=99;evStart('stern');await sl(1000);await snap('ev');await sl(3000);await snap('ev2');
EV.t=.01;await sl(400);await sl(3000);evStart('haendler');await sl(300);P.x=EV.x;P.y=EV.y+14;await sl(400);doAct(IA);await sl(300);await snap('shop');clk('evx');await sl(200);
doAct({k:'sh',o:WS[0],t:''});await sl(400);await snap('perk');
ab.click();await sl(300);const t=ap.querySelector('[data-k=tab_sam]');if(t){t.click();await sl(300)}await snap('sam');
L.push('ERRN='+ERRN);return L})()
