(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));try{localStorage.clear()}catch(e){}
MODE='world';RN={ow:{sh:'s0',sd:{s0:1},bd:{},fb:{},it:{},fg:[],seen:{},nt:{},nq:{},sp:{},pf:0,lost:null,f:null,ps:null,cd:0},xp:0,lv:0,st:{v:10,s:10,d:10,i:10,f:10},ws:['sw0','hm0'],ng:0};
genWorld();
function h(a){let x=0;for(let i=0;i<a.length;i++){x=(Math.imul(x,31)+a[i])|0}return x}
return {TM:h(TM),OB:h(OB),SOL:h(SOL),RCH:h(RCH),WFB:JSON.stringify(WFB.map(f=>[f.id,f.ix,f.x,f.y,f.r,f.tier])),WI:JSON.stringify(WI.map(i=>[i.id,i.x,i.y,i.c])),WEN:h(WEN.map(e=>e.x*7+e.y*13+e.t.length)),cave:JSON.stringify(CAV.ex.map(e=>[e.ox,e.oy]))}})()
