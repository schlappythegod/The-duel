(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];const ids=window.__IDS||[0,1,2,3,10,11,12,13,14,15,4,5,6,7,8,9,16,17,18,19,20,21,22];
for(const ix of ids){const k=BS[ix].mini?'mini':'boss';cinema(k,ix);await sl(1500);await snap('e'+ix);cutNext();await sl(1700);await snap('t'+ix);
 // jump to title card
 while(CUT&&CUT.S[CUT.i]&&!CUT.S[CUT.i].card)cutNext();await sl(900);await snap('c'+ix);
 while(state=='cut'){skp.click();await sl(60)}await sl(150);L.push(ix+':'+state)}
return L})()
