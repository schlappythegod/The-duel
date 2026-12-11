(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];window.__E=[];console.error=function(x){if(window.__E.length<5)window.__E.push(String(x&&x.stack||x).slice(0,300))};try{localStorage.clear()}catch(e){}
MODE='world';go('pick');await sl(100);const clk=k=>{const b=cls.querySelector('[data-k="'+k+'"]');if(b)b.click()};
const t0=performance.now();clk('go_');await sl(200);clk('oa_go');await sl(300);while(state=='cut'){skp.click();await sl(100)}await sl(500);
L.push('WN='+WN+' WW='+WW+' P='+Math.round(P.x)+','+Math.round(P.y)+' s0='+WS[0].x+','+WS[0].y+' enemies='+WEN.length);
P.inv=99;const e=WENL.find(e=>Math.hypot(e.x-P.x,e.y-P.y)>100&&Math.hypot(e.x-P.x,e.y-P.y)<400);if(e){P.x=e.x;P.y=e.y+40}await sl(1200);await snap('enemy');
for(const t of ['ogre','wolfk','horn','sspae','fsold','msold']){const q=WENL.find(e=>e.t==t);if(q){P.x=q.x;P.y=q.y+36;await sl(700);await snap('t_'+t)}}
MAPO=1;await sl(500);await snap('map');MAPO=0;
let fr=0;const f0=performance.now();await new Promise(r=>{function c(){fr++;if(performance.now()-f0<3000)requestAnimationFrame(c);else r()}requestAnimationFrame(c)});L.push('fps~'+Math.round(fr/3));
L.push('ERRN='+ERRN);L.push(...window.__E);return L})()
