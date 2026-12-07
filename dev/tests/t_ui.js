(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];try{localStorage.clear()}catch(e){}
go('title');await sl(300);L.push('title:'+[...cls.querySelectorAll('button')].map(b=>b.dataset.k).join(','));await snap('title');
MODE='world';go('pick');newRun('p');await sl(200);while(state=='cut'){skp.click();await sl(100)}await sl(1500);await snap('world');
ab.click();await sl(200);ap.querySelector('[data-k=tab_hilfe]').click();await sl(200);await snap('help');
ap.querySelector('[data-k=tips]').click();await sl(200);L.push('TOFF='+TOFF);ap.querySelector('[data-k=tab_sys]').click();await sl(200);await snap('sys');
ap.querySelector('[data-k=tips]').click();await sl(100);ap.querySelector('[data-k=x]').click();await sl(200);
TSEEN={};TQ=[];tip('b');await sl(800);await snap('tip');L.push('tipop='+TEL.style.opacity);return L})()
