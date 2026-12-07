(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';go('pick');newRun('d');let n=0;if(state=='cut')skp.click();await sl(300);
enterFight('mb',WBA.find(a=>a.ix==12));L.push('boss cut='+state+' '+(CUT&&CUT.k));await sl(1400);await snap('b1');cutTap();cutTap();await sl(900);await snap('b2');cutTap();await sl(700);await snap('b3');
n=0;while(state=='cut'&&n<30){cutTap();await sl(60);n++}await sl(600);await snap('b4');L.push('fight '+state+' ia='+B.ia);
B.hp=B.max*.49;hitBoss(1);await sl(200);L.push('p2 cut='+state+' '+(CUT&&CUT.k));await sl(900);await snap('p1');await sl(1100);await snap('p2');n=0;while(state=='cut'&&n<30){cutTap();await sl(60);n++}
B.hp=1;hitBoss(5);await sl(2400);wHandle('lw');await sl(300);
let f=WFB[0];P.x=f.x;P.y=f.y+60;RN.ow.cd=0;await sl(300);P.y=f.y+30;await sl(600);L.push('mini cut='+state+' '+(CUT&&CUT.k));await snap('m1');n=0;while(state=='cut'&&n<30){cutTap();await sl(60);n++}
B.hp=1;hitBoss(5);await sl(2400);wHandle('lw');await sl(300);
for(const i of [0,1,2,10,11,12,13,14,15])RN.ow.bd[i]=1;GLC=glut();RN.ow.fb={f18:1,f19:1};
enterFight('mb',WBA.find(a=>a.ix==3));n=0;while(state=='cut'&&n<30){cutTap();await sl(40);n++}await sl(300);B.p2=1;B.hp=1;hitBoss(9);await sl(2500);L.push('end cut='+state+' '+(CUT&&CUT.k));
for(let i=0;i<6&&state=='cut';i++){await sl(1700);await snap('e'+i);cutTap();cutTap()}
n=0;while(state=='cut'&&n<30){cutTap();await sl(400);n++}L.push('after end '+state);await snap('win');
return L})()
