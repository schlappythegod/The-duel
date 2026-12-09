(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];try{localStorage.clear()}catch(e){}
MODE='world';go('pick');await sl(100);
const clk=k=>{const b=cls.querySelector('[data-k="'+k+'"]');if(!b){L.push('NO BTN '+k);return 0}b.click();return 1};
clk('go_');await sl(200);clk('oa_go');await sl(300);while(state=='cut'){skp.click();await sl(100)}await sl(500);
const s1=RN.ow.seed,f1=WFB.map(f=>f.ix+'@'+f.x+','+f.y).join(' ');RN.lv=30;RN.xp=1000;
// pretend we won
RN.won=1;RN.ow.bd={0:1,1:1,2:1,3:1};go('win');await sl(300);await snap('win');clk('ng');await sl(300);L.push('state='+state);await snap('ngoath');
clk('oa_glas');clk('oa_durst');clk('oa_go');await sl(800);
L.push('after ng: state='+state+' ng='+RN.ng+' seed changed='+(RN.ow.seed!=s1)+' oath='+JSON.stringify(RN.oath)+' mut='+JSON.stringify(RN.mut));
L.push('WFB changed='+(WFB.map(f=>f.ix+'@'+f.x+','+f.y).join(' ')!=f1)+' P.max='+P.max+' fl='+P.fl+' flm='+P.flm);
await snap('ngworld');
// save/continue roundtrip
save();const sd=RN.ow.seed;go('title');await sl(300);TM=TM;// simulate reload: clear world gen state
clk('cont');await sl(800);L.push('cont state='+state+' seed='+(RN.ow.seed==sd)+' WGS='+(WGS==sd)+' ex='+CAV.ex.length);
// field boss with mutation in world
const mf=WFB.find(f=>RN.mut[f.ix]&&!RN.ow.fb[f.id]);if(mf){P.x=mf.x;P.y=mf.y+70;await sl(600);await snap('mutfb');RN.ow.cd=0;P.x=mf.x;P.y=mf.y+30;await sl(400);for(let i=0;i<40&&state=='cut';i++){skp.click();await sl(100)}await sl(800);L.push('fight B='+(B.D&&B.D.n)+' mut='+B.mut+' eisen? hp='+Math.round(B.hp));await snap('mutfight')}
// Sammlung
go('play');adm=1;ADM.tab='sam';try{admRender()}catch(e){L.push('admRender err '+e.message)}await sl(300);await snap('sam');L.push('sam has Pfad='+(ap.innerHTML.indexOf('Pfad')>=0)+' Saat='+(ap.innerHTML.indexOf('Saat')>=0));adm=0;ap.style.display='none';
L.push('ERRN='+ERRN);return L})()
