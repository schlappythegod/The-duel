(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),L=[];
MODE='world';go('pick');newRun('c');let n=0;while(state=='cut'&&n<60){cutTap();n++}await sl(200);
const spots=[['moon',56,140],['sand',150,150],['blood',160,100],['bloom',36,86],['ash',172,44],['storm',110,34],['ice',40,36],['war',44,182],['thron',100,112]];
for(const s of spots){P.x=s[1]*8+4;P.y=s[2]*8+4;RN.ow.cd=9;EN.forEach(e=>e.ag=0);camX=cl(P.x-W/2,0,WW-W);camY=cl(P.y-H*.54,0,WH-H);for(let i=0;i<4;i++)WB.ct=[...(RG[RGN[(P.y>>3)*WN+(P.x>>3)]].tint||[0,0,0,0])];await sl(700);ov.innerHTML='';await snap('r_'+s[0]);L.push(s[0]+'->'+RG[WB.r].k)}
return L})()
