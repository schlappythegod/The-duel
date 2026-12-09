(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];try{localStorage.clear()}catch(e){}
MODE='world';go('pick');await sl(100);
const clk=k=>{const b=cls.querySelector('[data-k="'+k+'"]');if(!b)return 0;b.click();return 1};
clk('go_');await sl(200);clk('oa_nacht');clk('oa_go');await sl(300);while(state=='cut'){skp.click();await sl(100)}await sl(300);
RN.lv=20;RN.st.v=45;RN.st.s=30;RN.xp=20000;RN.ow.fb[WFB[0].id]=1;RN.ow.fb[WFB[1].id]=1;P=mkP();P.flm=P.fl;P.w=P.ws[P.ci];P.x=WS[0].x;P.y=WS[0].y+14;
ADM.ts=3;const seen={},st={};let deaths=0,fights=0,buys=0,t0=performance.now(),lastK='';
while(performance.now()-t0<200000){
 st[state]=(st[state]||0)+1;
 if(state=='cut'){skp.click();await sl(80);continue}
 if(state=='lose'){deaths++;clk('wake');await sl(300);continue}
 if(state=='loot'){clk('lw');await sl(300);continue}
 if(state=='lvl'){clk('go');await sl(200);continue}
 if(state=='evs'){const b=[...cls.querySelectorAll('[data-k^=eb_]')].filter(x=>!x.disabled);if(b.length&&Math.random()<.5){b[0].click();buys++}clk('evx');await sl(200);continue}
 if(state=='talk'||state=='npc'||state=='shop'){go('play');await sl(100);continue}
 if(state!='play'){await sl(100);continue}
 if(!OW){ // fight
  fights++;if(B&&!B.off&&Math.random()<.5)hitBoss(B.max*.2);atk=true;await sl(120);continue}
 if(!EV&&EVQ.t>4)EVQ.t=2;
 if(EV&&EV.k!=lastK){lastK=EV.k;seen[EV.k]=(seen[EV.k]||0)+1}
 // move towards target
 let tx=P.x+(Math.random()-.5)*60,ty=P.y+(Math.random()-.5)*60;if(EV){const t=evTgt(EV);if(t){tx=t.x;ty=t.y}}
 const dx=tx-P.x,dy=ty-P.y,d=Math.hypot(dx,dy)||1;joy={id:1,ox:40,oy:200,x:40+dx/d*14,y:200+dy/d*14};
 if(d>220){P.x+=dx/d*120;P.y+=dy/d*120;if(sol2(P.x,P.y,3)){P.x-=dx/d*120;P.y-=dy/d*120}}
 if(EN.some(e=>Math.hypot(e.x-P.x,e.y-P.y)<40))atk=true;if(Math.random()<.05)rq.roll=1;
 if(IA&&IA.k=='ev')doAct(IA);
 if(P.hp<P.max*.35&&P.fl>0)drink();
 await sl(100)}
joy=null;ADM.ts=1;
return {seen:seen,st:st,deaths:deaths,fights:fights,buys:buys,ERRN:ERRN,xp:RN.xp,lv:RN.lv,rn:RN.rn,inv:RN.inv.length,EV:EV&&EV.k,evs:RN.evs}})()
