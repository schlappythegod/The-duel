(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
for(const ix of [0,3,11,13,15]){cinema('p2',ix);await sl(900);cutNext();await sl(1300);await snap('p'+ix);while(state=='cut'){skp.click();await sl(60)}cinema('death',ix);await sl(2600);await snap('d'+ix);while(state=='cut'){skp.click();await sl(60)}await sl(100);L.push(ix+':'+state)}
for(const ix of [5,20]){cinema('death',ix);await sl(2600);await snap('d'+ix);while(state=='cut'){skp.click();await sl(60)}}
ab.click();await sl(200);ap.querySelector('[data-k=tab_kino]').click();await sl(150);ap.querySelector('[data-k=k_end]').click();await sl(2500);L.push('end cut '+state+' '+(CUT&&CUT.k));await snap('end');while(state=='cut'){skp.click();await sl(60)}L.push('after '+state);
return L})()
