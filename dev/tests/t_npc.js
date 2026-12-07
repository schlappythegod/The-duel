(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';DIF=0;go('pick');newRun('p');await sl(80);if(state=='cut')skp.click();await sl(400);
L.push('npcs '+WNP.map(n=>n.id).join(','));
const lio=WNP.find(n=>n.id=='lio');P.x=lio.x-30;P.y=lio.y+6;EN.splice(0);await sl(900);await snap('n1');
talk(lio);await sl(700);await snap('n2');L.push('wk='+JSON.stringify(RN.wk)+' wu='+RN.wu);
cls.querySelector('[data-k=wl]').click();await sl(400);await snap('n3');cls.querySelector('[data-k=lb]').click();await sl(150);cls.querySelector('[data-k=wr]').click();await sl(1600);L.push('rumor: '+NT.full);await snap('n4');cls.querySelector('[data-k=bye]').click();await sl(300);
for(const id of ['brn','pip','sel','ger','ils','brh']){const n=WNP.find(q=>q.id==id);P.x=n.x-26;P.y=n.y+4;EN.splice(0);await sl(700);await snap('w_'+id)}
const pip=WNP.find(q=>q.id=='pip');talk(pip);await sl(300);cls.querySelector('[data-k=rz]').click();await sl(1200);await snap('n5');cls.querySelector('[data-k=ra0_0]').click();await sl(300);L.push('riddle: '+NT.full+' xp='+RN.xp);
cls.querySelector('[data-k=ww]').click();await sl(1500);L.push('who: '+NT.full);await snap('n6');cls.querySelector('[data-k=bye]').click();await sl(200);
// shrine wunder
let s0=shById('s0');P.x=s0.x;P.y=s0.y+10;await sl(300);doAct(IA);await sl(300);cls.querySelector('[data-k=wun]').click();await sl(300);await snap('n7');
return L})()
