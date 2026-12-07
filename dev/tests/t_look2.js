(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';go('pick');newRun('d');let n=0;while(state=='cut'&&n<60){cutTap();n++}await sl(900);await snap('start');
keys.d=1;await sl(500);await snap('walk_side');keys.d=0;keys.w=1;await sl(400);await snap('walk_up');keys.w=0;
const spots=[['moon',56,140],['thron',100,112],['ash',172,44],['blood',160,100]];
for(const s of spots){P.x=s[1]*8+4;P.y=s[2]*8+4;RN.ow.cd=9;EN.forEach(e=>e.ag=0);camX=cl(P.x-W/2,0,WW-W);camY=cl(P.y-H*.54,0,WH-H);WB.ct=[...RG[RGN[(P.y>>3)*WN+(P.x>>3)]].dk];await sl(700);ov.innerHTML='';await snap('r_'+s[0])}
enterFight('mb',WBA.find(a=>a.ix==11));let m=0;while(state=='cut'&&m<30){cutTap();m++}await sl(1500);hitBoss(B.max*.2);await sl(300);await snap('fight');
return L})()
