(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));
MODE='world';go('pick');newRun('s');let n=0;while(state=='cut'&&n<60){cutTap();n++}await sl(200);
enterFight('mb',WBA.find(a=>a.ix==3));let m=0;while(state=='cut'&&m<30){cutTap();m++}await sl(300);
B.hp=B.max=1e5;P.inv=999;P.x=W/2;P.y=H-60;
for(const k of [26,28,1]){B.st='rec';B.t=99;B.x=W/2;B.y=60;B.kind=B.lk=k;B.n=1;if(k==28)B.ro=.2;wind(1,0);await sl(B.T0*700);await snap('d'+k);await sl(1500)}
return 1})()
