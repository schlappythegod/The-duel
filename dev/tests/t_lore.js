(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];try{localStorage.clear()}catch(e){}
MODE='world';go('pick');await sl(100);
const clk=k=>{const b=cls.querySelector('[data-k="'+k+'"]');if(!b){L.push('NO BTN '+k);return 0}b.click();return 1};
clk('go_');await sl(200);clk('oa_go');await sl(300);while(state=='cut'){skp.click();await sl(100)}await sl(300);
L.push('stones='+LST2.length+' '+LST2.map(o=>o.l).join(','));
const miss=LST.filter(d=>!LST2.some(o=>o.l==d[1])).map(d=>d[0]+':'+d[1]);L.push('missing='+miss.join(','));
const st=LST2.find(o=>o.l=='z3');if(st){P.x=st.x;P.y=st.y+12;await sl(500);L.push('act='+act._t);await snap('stone');doAct(IA);await sl(300);L.push('state='+state);await snap('read');clk('lr_x');await sl(200);L.push('back='+state+' has='+loreHas('z3'))}
const st2=LST2.find(o=>o.l=='g4');if(st2){P.x=st2.x;P.y=st2.y-10;await sl(500);await snap('altar')}
// chronik
ab.click();await sl(300);const t=ap.querySelector('[data-k=tab_chr]');if(t){t.click();await sl(300)}await snap('chronik');const d=ap.querySelector('details');if(d){d.open=true;await sl(100)}await snap('chronik2');L.push('chr len='+ap.innerText.length);ab.click();await sl(200);
// legacy world also has stones
TM=null;RN.ow.seed=0;genWorld();L.push('legacy stones='+LST2.length);
L.push('ERRN='+ERRN);return L})()
