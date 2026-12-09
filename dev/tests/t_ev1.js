(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];try{localStorage.clear()}catch(e){}
MODE='world';go('pick');await sl(100);
const clk=k=>{const b=cls.querySelector('[data-k="'+k+'"]');if(!b){L.push('NO BTN '+k);return}b.click()};
clk('go_');await sl(200);L.push('state='+state+' cls='+cls.className);await snap('oath');
clk('oa_gier');clk('oa_nacht');await sl(100);await snap('oath2');clk('oa_go');await sl(300);
while(state=='cut'){skp.click();await sl(100)}await sl(500);
L.push('oath='+JSON.stringify(RN.oath)+' seed='+RN.ow.seed+' wt='+JSON.stringify(RN.wt)+' WGS='+WGS);
await snap('world');
// event: blood moon
RN.lv=10;RN.xp=50000;evStart('blut');await sl(1200);await snap('blut');L.push('EV='+(EV&&EV.k)+' bm='+WENL.filter(e=>e.bm).length+'/'+WENL.length);
EV.t=0.01;await sl(300);L.push('after='+(EV&&EV.k)+' bm='+WENL.filter(e=>e.bm).length);
// phantom
evStart('phantom');await sl(600);L.push('ph='+(EV&&EV.tg&&Math.round(Math.hypot(EV.tg.x-P.x,EV.tg.y-P.y))));
if(EV&&EV.tg){P.inv=99;EV.tg.x=P.x+30;EV.tg.y=P.y;await sl(1500);await snap('phantom');L.push('ph hp '+Math.round(EV.tg.hp)+'/'+Math.round(EV.tg.max));hitE(EV.tg,EV.tg.hp+1);await sl(600);L.push('after kill EV='+(EV&&EV.k)+' LDR='+LDR.length);await snap('phwin')}
// thief
await sl(3000);evStart('dieb');await sl(1500);if(EV){L.push('thief d='+Math.round(Math.hypot(EV.tg.x-P.x,EV.tg.y-P.y)));await snap('dieb');const e=EV.tg;const d0=Math.hypot(e.x-P.x,e.y-P.y);P.x=e.x-30;P.y=e.y;await sl(1500);L.push('thief fled '+Math.round(Math.hypot(e.x-P.x,e.y-P.y)));await snap('dieb2');hitE(e,e.hp+1);await sl(300);L.push('thief EV='+(EV&&EV.k))}
// merchant
await sl(3000);evStart('haendler');await sl(400);if(EV){P.x=EV.x;P.y=EV.y+14;await sl(500);L.push('act='+act._t);await snap('selka');doAct(IA);await sl(300);L.push('state='+state);await snap('shop');
 const b=cls.querySelector('[data-k=eb_0]');if(b){b.click();await sl(200)}await snap('shop2');L.push('bought='+EV.b+' inv='+RN.inv.length);clk('evx');await sl(300);L.push('state2='+state)}
L.push('ERRN='+ERRN);return L})()
