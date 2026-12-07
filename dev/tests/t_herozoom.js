(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));
MODE='world';go('pick');PSEL='p';newRun('p');await sl(200);if(state=='cut')skp.click();await sl(600);
P.x+=0;keys.d=1;await sl(450);await snap('walk');keys.d=0;await sl(300);P.fx=0;P.fy=1;atk=true;await sl(70);await snap('atk1');await sl(250);atk=true;await sl(80);await snap('atk2');
keys.w=1;await sl(400);await snap('up');keys.w=0;rq.roll=1;await sl(120);await snap('roll');return [Math.round(P.x-camX),Math.round(P.y-camY),S]})()
