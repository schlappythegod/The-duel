(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];let bad=0;
function clickK(k){var b=cls.querySelector('[data-k='+k+']');if(b){b.click();return 1}return 0}
async function run(mode,cl,secs,god){MODE=mode;go('pick');newRun(cl);let t0=performance.now(),fights=0,deaths=0,st={};
 while(performance.now()-t0<secs*1000){await sl(80);st[state]=(st[state]||0)+1;
  if(state=='cut'){cutTap();continue}
  if(state=='lvl'){if(Math.random()<.3)clickK('v');clickK('go');continue}
  if(state=='loot'){clickK('lw');continue}
  if(state=='lose'){deaths++;clickK('wake')||clickK('retry');continue}
  if(state=='npc'){clickK('back2');continue}
  if(state=='talk'||state=='shop'||state=='inf'||state=='eq'){clickK('bye')||clickK('sb')||clickK('xb')||clickK('eb');continue}
  if(state=='win'){clickK('ng');continue}
  if(state!='play')continue;
  if(MAPO){clickK('mx');continue}
  if(god&&P.hp<P.max*.4)P.hp=P.max;
  if(!OW)fights++;
  for(const k of ['w','a','s','d'])keys[k]=Math.random()<.3?1:0;
  let r=Math.random();if(r<.35)atk=true;else if(r<.42)rq.roll=1;else if(r<.47){P.fp=P.fpm;rq.skill=1}else if(r<.5)startHeavy();else if(r<.53)relHeavy();else if(r<.56)guardOn();else if(r<.58)P.gd=0;else if(r<.6)drink();else if(r<.61)rq.swap=1;
  if(OW&&IA&&Math.random()<.1)doAct(IA);
  if(OW&&Math.random()<.004){openMap()}
  if(!OW&&B&&!B.off&&Math.random()<.1)hitBoss(B.max*.12);
  if(OW&&Math.random()<.03){let e=WEN[Math.floor(Math.random()*WEN.length)];P.x=e.x+20;P.y=e.y+20;}
  if(OW&&Math.random()<.01){let f=WFB[Math.floor(Math.random()*WFB.length)];P.x=f.x;P.y=f.y+30;RN.ow.cd=0}
  if(!god&&Math.random()<.01)P.hp=Math.min(P.hp,2);
  for(const v of [P.x,P.y,P.hp,B.hp,B.x,B.y])if(!isFinite(v)){bad++;L.push('NaN in '+mode+' '+state)}}
 for(const k of ['w','a','s','d'])keys[k]=0;
 L.push(mode+'/'+cl+' states='+JSON.stringify(st)+' deaths='+deaths+' kills='+QS().kills+' xp='+RN.xp+' glut='+(typeof GLC!='undefined'?GLC:'-'))}
await run('world','p',25,1);await run('world','j',15,0);await run('dungeon','b',15,1);await run('endless','d',15,1);await run('dungeon','c',10,0);
L.push('bad='+bad);return L})()
