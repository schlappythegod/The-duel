(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
await sl(500);await snap('title');
cls.querySelector('[data-k=world]').click();await sl(300);await snap('pick');
cls.querySelector('[data-k=c_m]').click();await sl(200);await snap('pick2');
cls.querySelector('[data-k=go_]').click();await sl(300);L.push('state='+state+' k='+(CUT&&CUT.k)+' shots='+(CUT&&CUT.S.length));
for(let i=0;i<9&&state=='cut';i++){await sl(1500);await snap('in'+i);cutTap();cutTap()}
let n=0;while(state=='cut'&&n<40){cutTap();await sl(50);n++}
await sl(500);L.push('after intro state='+state+' OW='+OW);
return L})()
