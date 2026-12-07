(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));
MODE='dungeon';go('pick');newRun('m');await sl(1600);await snap('dungeon');
MODE='world';go('pick');newRun('b');let n=0;while(state=='cut'&&n<60){cutTap();n++}await sl(300);
let s=shById('s0');P.x=s.x;P.y=s.y+10;await sl(400);doAct(IA);await sl(300);await snap('shrine');wHandle('go');await sl(200);
RN.ow.sd.s2=1;RN.ow.sd.s3=1;openMap();await sl(300);await snap('map');closeMap();
enterFight('mb',WBA.find(a=>a.ix==3));let m=0;while(state=='cut'&&m<30){cutTap();m++}await sl(1200);await snap('final');
await sl(100);go('title');await sl(300);await snap('title');return 1})()
