(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];try{localStorage.clear()}catch(e){}
MODE='world';go('pick');await sl(100);
const clk=k=>{const b=cls.querySelector('[data-k="'+k+'"]');if(!b){L.push('NO BTN '+k);return 0}b.click();return 1};
clk('go_');await sl(200);clk('oa_eisen');clk('oa_go');await sl(300);while(state=='cut'){skp.click();await sl(100)}await sl(500);
RN.lv=12;RN.xp=90000;RN.st.v=60;
// mark first field boss as defeated -> echo
RN.ow.fb[WFB[0].id]=1;P.inv=99;
evStart('echo');await sl(400);L.push('echo '+(EV&&EV.k)+' ix='+(EV&&EV.ix)+' mut='+(EV&&EV.mut)+' d='+(EV&&Math.round(Math.hypot(EV.x-P.x,EV.y-P.y))));
P.x=EV.x;P.y=EV.y+60;await sl(800);await snap('echo0');RN.ow.cd=0;P.x=EV.x;P.y=EV.y+20;await sl(600);
for(let i=0;i<40&&state=='cut';i++){skp.click();await sl(100)}await sl(1500);L.push('state='+state+' B='+(B&&B.D&&B.D.n)+' mut='+B.mut+' hp='+Math.round(B.hp)+'/'+Math.round(B.max)+' mx='+(B.mx&&B.mx.length));
await snap('echofight');await sl(4000);await snap('echofight2');
P.inv=99;hitBoss(B.hp+1,1);for(let q=0;q<80&&state!='loot';q++){if(state=='cut')skp.click();await sl(150)}L.push('loot='+ov.innerText.replace(/\n/g,' | '));await snap('echoloot');
clk('lw');await sl(600);L.push('back state='+state+' OW='+OW);
// perk + forge at shrine
P.x=WS[0].x;P.y=WS[0].y+10;await sl(400);doAct({k:'sh',o:WS[0],t:''});await sl(400);L.push('lvl state='+state+' pkDue='+pkDue());await snap('perk');
const pb=cls.querySelector('[data-k^=pk_]');if(pb){L.push('perk '+pb.dataset.k);pb.click();await sl(300)}L.push('pk='+JSON.stringify(RN.pk)+' due='+pkDue());
while(pkDue()>0){const b=cls.querySelector('[data-k^=pk_]');if(!b)break;b.click();await sl(100)}
await snap('shrine');L.push('frg btn='+!!cls.querySelector('[data-k=frg]'));clk('frg');await sl(300);await snap('forge');RN.rn=1;clk('frg_x0');await sl(200);clk('frg_r1');await sl(200);await snap('forge2');L.push('wt='+JSON.stringify(RN.wt)+' rn='+RN.rn);clk('frgx');await sl(200);
clk('eq');await sl(300);await snap('eq');
L.push('ERRN='+ERRN);return L})()
