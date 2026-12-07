(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];try{localStorage.clear()}catch(e){}
MODE='world';go('pick');newRun('p');await sl(200);while(state=='cut'){skp.click();await sl(100)}await sl(300);
L.push('colW='+colW('<b>Stahlschwert</b> und Urflamme'));L.push('twice='+colW(colW('<b>Urflamme</b>')).split('data-r').length);
const a=WBA.find(a=>a.ix==0);enterFight('mb',a);await sl(200);while(state=='cut'){skp.click();await sl(100)}await sl(500);
B.p2=1;let errs=0;const ids=Object.keys(UNQ);
for(const id of ids){P.ws[0]=wo(id);P.w=P.ws[0];P.ci=0;P.fp=999;P.sta=999;P.cd=0;P.dr=0;P.roll=0;P.gd=0;P.hv=false;P.hp=P.max;P.inv=9;B.hp=B.max;
 P.x=B.x;P.y=B.y+50;const fp0=P.fp;const h0=B.hp;try{doSkill()}catch(e){errs++;L.push('ERR '+id+' '+e.message)}await sl(700);if(id=='ng3'||id=='urf'||id=='rit')await snap('sk_'+id);L.push(id+' fp-'+(fp0-P.fp)+' dmg='+Math.round(h0-B.hp)+' st='+state);while(state=='cut'){skp.click();await sl(100)}if(state!='play')break}
L.push('ERRN='+ERRN+' errs='+errs);
// eq UI
RN.inv=['sw0','urf','rit','ros','hm0'];leaveFight&&0;return L})()
