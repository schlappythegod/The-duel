(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];try{localStorage.clear()}catch(e){}
MODE='world';go('pick');await sl(100);
const clk=k=>{const b=cls.querySelector('[data-k="'+k+'"]');if(!b){L.push('NO BTN '+k);return}b.click()};
clk('go_');await sl(200);clk('oa_go');await sl(300);while(state=='cut'){skp.click();await sl(100)}await sl(500);
RN.lv=12;RN.xp=90000;P.inv=0;RN.st.v=60;
// meteor
evStart('stern');await sl(800);await snap('stern0');L.push('stern d='+Math.round(Math.hypot(EV.x-P.x,EV.y-P.y)));await sl(2000);
P.x=EV.x;P.y=EV.y+60;await sl(800);L.push('guards='+EV.need+' en='+EV.en.length);await snap('stern1');
EV.en.slice().forEach(e=>hitE(e,e.hp+1));await sl(400);L.push('n='+EV.n+'/'+EV.need);P.x=EV.x;P.y=EV.y+12;await sl(500);L.push('act='+act._t);await snap('stern2');doAct(IA);await sl(600);await snap('stern3');L.push('EV='+(EV&&EV.k)+' LDR='+LDR.length);
// pick up the drop
if(LDR.length){P.x=LDR[0].x;P.y=LDR[0].y;await sl(400);L.push('picked LDR='+LDR.length+' inv='+RN.inv.join(','))}
// fog
P.inv=99;await sl(4000);evStart('nebel');await sl(5000);await snap('nebel');L.push('wraiths='+EV.en.length+' EVXM='+EVXM);EV.t=.01;await sl(300);L.push('EVXM after='+EVXM+' en='+WENL.filter(e=>e.wr).length);
// ember rain
await sl(4000);P=mkP();P.x=WS[0].x;P.y=WS[0].y+20;P.w=P.ws[P.ci];evStart('glut');P.inv=99;await sl(3000);await snap('glut');for(let i=0;i<20;i++){if(EV&&EV.sh&&EV.sh.length){P.x=EV.sh[0].x;P.y=EV.sh[0].y}await sl(120)}L.push('glut n='+(EV?EV.n:'end')+' hp='+Math.round(P.hp));
if(EV)EV.t=.01;await sl(500);await snap('glutend');
// help
P.hp=P.max;P.inv=99;await sl(4000);evStart('hilfe');await sl(500);if(EV){L.push('hilfe d='+Math.round(Math.hypot(EV.x-P.x,EV.y-P.y))+' en='+EV.en.length);P.x=EV.x;P.y=EV.y+50;await sl(1500);await snap('hilfe');EV.en.slice().forEach(e=>hitE(e,e.hp+1));await sl(500);L.push('hilfe EV='+(EV&&EV.k));await snap('hilfe2')}
L.push('ERRN='+ERRN);return L})()
