(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';DIF=0;go('pick');newRun('p');await sl(80);if(state=='cut')skp.click();await sl(400);
const shots=[[4,0],[16,1],[17,2],[1,3]];
for(const [ix,n] of shots){const f=WFB.find(q=>q.ix==ix);if(f){P.x=f.x;P.y=f.y+70;}else{const a=WBA.find(q=>q.ix==ix);P.x=a.gx;P.y=a.gy+40}EN.splice(0);await sl(700);await snap('w'+n)}
ADM.fps=1;await sl(1500);L.push('fps '+FPSN.v);await snap('wf');return L})()
