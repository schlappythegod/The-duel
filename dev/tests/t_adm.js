(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
ab.click();await sl(300);await snap('a_title');ap.querySelector('[data-k=tab_boss]').click();await sl(400);await snap('a_gal');
ap.querySelector('[data-k=g10]').click();await sl(300);await snap('a_sel');ap.querySelector('[data-k=ph]').click();await sl(200);await snap('a_sel2');
ap.querySelector('[data-k=x]').click();await sl(200);
MODE='world';DIF=0;go('pick');newRun('p');await sl(80);if(state=='cut')skp.click();await sl(400);
ab.click();await sl(200);ap.querySelector('[data-k=tab_held]').click();await sl(150);['god','inf','dmg'].forEach(k=>ap.querySelector('[data-k='+k+']').click());await sl(150);await snap('a_held');
ap.querySelector('[data-k=ash]').click();ap.querySelector('[data-k=tab_welt]').click();await sl(200);await snap('a_welt');ap.querySelector('[data-k=fog]').click();
ap.querySelector('[data-k=tab_sys]').click();await sl(100);ap.querySelector('[data-k=fps]').click();ap.querySelector('[data-k=hb]').click();await sl(100);await snap('a_sys');
ap.querySelector('[data-k=x]').click();await sl(300);L.push('ash='+JSON.stringify(RN.ash)+' ae='+RN.ae+' god='+ADM.god);
// shrine ash UI
let s0=shById('s0');P.x=s0.x;P.y=s0.y+10;await sl(300);doAct(IA);await sl(300);L.push('state '+state+' btn='+!!cls.querySelector('[data-k=ash]'));cls.querySelector('[data-k=ash]').click();await sl(300);await snap('a_shrine');
cls.querySelector('[data-k=a_10]').click();await sl(200);L.push('ae='+RN.ae);cls.querySelector('[data-k=ab]').click();await sl(200);wHandle('go');await sl(300);
// fight + summon
ADM.dmg=0;RN.ow.fb={};WFB.forEach(f=>RN.ow.fb[f.id]=1);enterFight('mb',WBA.find(a=>a.ix==1));await sl(100);if(state=='cut')skp.click();await sl(600);
L.push('sum visible='+getComputedStyle(document.getElementById('sum')).display);document.getElementById('sum').click();await sl(1400);await snap('a_spirit');
const h0=B.hp;await sl(3000);L.push('spirit alive='+alz.length+' boss hp '+h0.toFixed(1)+' -> '+B.hp.toFixed(1)+' max '+B.max.toFixed(1));await snap('a_spirit2');
L.push('sum visible after='+getComputedStyle(document.getElementById('sum')).display);
return L})()
