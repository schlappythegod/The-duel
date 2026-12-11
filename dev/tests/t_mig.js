(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];window.__E=[];console.error=function(x){if(window.__E.length<5)window.__E.push(String(x&&x.stack||x).slice(0,300))};try{localStorage.clear()}catch(e){}
MODE='world';go('pick');newRun('p');await sl(200);while(state=='cut'){skp.click();await sl(100)}await sl(300);
// fake legacy save
RN.ow.seed=0;delete RN.ow.wk;RN.ow.fgw=33;RN.ow.fg=[];for(let i=0;i<33*33;i++)RN.ow.fg[i]=1;RN.ow.lost={x:800,y:1400,xp:50};RN.ow.bd={3:1};save();
go('title');await sl(200);TM=null;WGS=-1;cls.querySelector('[data-k=cont]').click();await sl(1500);
L.push('wk='+RN.ow.wk+' fgw='+RN.ow.fgw+' fgcount='+RN.ow.fg.filter(x=>x).length+' lost='+JSON.stringify(RN.ow.lost)+' state='+state);
const a=WBA.find(a=>a.ix==3);L.push('throne arena b='+a.bx+','+a.by+' gate='+a.gx+','+a.gy+' GODR='+GODR.x+','+GODR.y+' SEAL='+SEAL.x+','+SEAL.y+' sol(GODR)='+sol(GODR.x,GODR.y));
L.push('FB in ring: '+WFB.filter(f=>Math.hypot(f.x/8-TX,f.y/8-TY)<17).map(f=>f.id+'@'+f.x+','+f.y+' rch='+RCH[(f.y>>3)*WN+(f.x>>3)]).join(' '));
L.push('s10='+JSON.stringify(WS.find(s=>s.id=='s10')));
P.x=GODR.x;P.y=GODR.y-4;await sl(500);L.push('act='+act._t);await snap('rift');
P.x=SEAL.x;P.y=SEAL.y+30;await sl(500);await snap('seal');
MAPO=1;await sl(400);await snap('map');MAPO=0;L.push('ERRN='+ERRN);L.push(...window.__E);return L})()
