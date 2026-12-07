(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms));
MODE='world';go('pick');newRun('p');let n=0;while(state=='cut'&&n<50){cutTap();cutTap();n++}
await sl(1500);
return {state,OW,px:P.x,py:P.y,reg:WB.r,act:act._t,en:EN.length,ws:WS.length,hud:bn.innerText.slice(0,80),ov:ov.innerText}})()
