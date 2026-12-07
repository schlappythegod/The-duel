(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';go('pick');newRun('p');await sl(50);if(state=='cut')skp.click();await sl(200);
enterFight('mb',WBA.find(a=>a.ix==12));await sl(50);if(state=='cut')skp.click();await sl(400);
B.hp=B.max=1e5;P.inv=999;P.x=W/2;P.y=110;B.x=W/2;B.y=70;B.st='rec';B.t=99;
// Spieler: Kombo
P.fx=0;P.fy=-1;atk=true;await sl(60);await snap('p_sw1');await sl(400);atk=true;await sl(350);atk=true;await sl(70);await snap('p_sw3');
// schwerer Angriff voll aufgeladen
await sl(500);startHeavy();await sl(1000);relHeavy();await sl(60);await snap('p_heavy');
// Waffenkunst Zweihänder (Slot 2)
await sl(600);rq.swap=1;await sl(100);P.fp=P.fpm;rq.skill=1;await sl(70);await snap('p_skill');
// Boss: Klingenkombo
await sl(600);B.st='rec';B.t=99;B.kind=B.lk=26;B.n=3;wind(1,0);await sl(B.T0*1000+90);await snap('b_combo');
await sl(1500);B.st='rec';B.t=99;B.x=W/2;B.y=60;B.kind=B.lk=2;B.n=1;wind(1,0);await sl(B.T0*1000+200);await snap('b_dash');
return L})()
