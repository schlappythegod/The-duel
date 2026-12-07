(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));
MODE='world';go('pick');newRun('p');let n=0;while(state=='cut'&&n<60){cutTap();n++}await sl(200);
enterFight('mb',WBA.find(a=>a.ix==11));let m=0;while(state=='cut'&&m<30){cutTap();m++}await sl(300);
B.hp=B.max=1e5;P.inv=999;P.x=W/2;P.y=150;B.st='rec';B.t=99;B.kind=B.lk=29;B.n=1;wind(1,0);await sl(B.T0*1000+600);await snap('k29a');await sl(450);await snap('k29b');
return [mt.length,mt.filter(x=>x.w>0).length]})()
