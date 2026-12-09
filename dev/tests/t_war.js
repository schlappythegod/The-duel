(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];window.__E=[];const ce=console.error;console.error=function(x){if(window.__E.length<5)window.__E.push(String(x&&x.stack||x).slice(0,400))};try{localStorage.clear()}catch(e){}
MODE='world';go('pick');await sl(100);
const clk=k=>{const b=cls.querySelector('[data-k="'+k+'"]');if(!b){L.push('NO BTN '+k);return 0}b.click();return 1};
clk('go_');await sl(200);clk('oa_go');await sl(300);while(state=='cut'){skp.click();await sl(100)}await sl(300);
RN.lv=15;RN.st.v=50;RN.st.s=30;P=mkP();P.flm=P.fl;P.w=P.ws[P.ci];P.x=WS[0].x;P.y=WS[0].y+14;
L.push('patrol types='+[...new Set(WEN.map(e=>e.t))].join(','));
evStart('krieg');await sl(500);if(!EV){L.push('no war');return L}
L.push('war='+EV.nm+' units='+EV.en.length+' d='+Math.round(Math.hypot(EV.x-P.x,EV.y-P.y)));
P.inv=999;P.x=EV.x;P.y=EV.y+70;await sl(1500);await snap('war0');await sl(3000);await snap('war1');
const g=EV.sd[EV.w.a].g;L.push('alive a='+JSON.stringify(warAlive(EV,EV.w.a))+' b='+JSON.stringify(warAlive(EV,EV.w.b)));
// talk to general a
P.x=g.x;P.y=g.y+14;await sl(400);L.push('act='+act._t);if(IA&&IA.k=='ev'){doAct(IA);await sl(300);await snap('talk');clk('wt_j');await sl(300);L.push('side='+EV.side+' state='+state)}
await sl(6000);await snap('war2');L.push('alive a='+JSON.stringify(warAlive(EV,EV.w.a))+' b='+JSON.stringify(warAlive(EV,EV.w.b)));
// finish: kill enemy side
const fo=warFoe(EV,EV.side);EV.sd[fo].u.concat([EV.sd[fo].g]).forEach(e=>{if(e&&e.hp>0&&EN.indexOf(e)>=0)hitE(e,e.hp+1)});await sl(800);
L.push('after EV='+(EV&&EV.k)+' fav='+JSON.stringify(RN.fav)+' frk='+JSON.stringify(RN.frk));await snap('warend');
L.push('lore='+Object.keys(RN.lore).join(','));L.push('ERRN='+ERRN);L.push(...window.__E);return L})()
