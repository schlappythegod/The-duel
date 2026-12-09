(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];try{localStorage.clear()}catch(e){}
MODE='world';go('pick');await sl(100);
const clk=k=>{const b=cls.querySelector('[data-k="'+k+'"]');if(!b){L.push('NO BTN '+k);return 0}b.click();return 1};
clk('go_');await sl(200);clk('oa_go');await sl(300);while(state=='cut'){skp.click();await sl(100)}await sl(300);
// simulate a legacy save that already won: no seed
RN.ow.bd={3:1};delete RN.ow.seed;RN.won=1;RN.lv=40;delete RN.pkT;delete RN.pkB;delete RN.wt;save();
go('title');await sl(200);TM=null;WGS=-1;clk('cont');await sl(800);L.push('legacy seed='+RN.ow.seed+' WGS='+WGS+' pkDue='+pkDue()+' wt='+Object.keys(RN.wt).length);
doAct({k:'sh',o:WS[0],t:''});await sl(300);L.push('state='+state+' perk ui='+!!cls.querySelector('[data-k^=pk_]'));const pb=cls.querySelector('[data-k^=pk_]');if(pb)pb.click();await sl(200);
L.push('ngp btn='+!!cls.querySelector('[data-k=ngp]'));await snap('shrine');clk('ngp');await sl(200);await snap('ngconfirm');clk('ngp_y');await sl(300);L.push('state='+state);clk('oa_gier');clk('oa_go');await sl(800);
L.push('after: state='+state+' ng='+RN.ng+' seed='+RN.ow.seed+' oath='+JSON.stringify(RN.oath)+' mut='+Object.keys(RN.mut||{}).length+' bd='+JSON.stringify(RN.ow.bd));
await snap('after');L.push('ERRN='+ERRN);return L})()
