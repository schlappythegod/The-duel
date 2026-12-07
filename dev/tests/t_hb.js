(async()=>{const c=document.createElement('canvas');c.width=7*200;c.height=260;const g=c.getContext('2d');g.fillStyle='#3a3048';g.fillRect(0,0,c.width,c.height);const old=cx;cx=g;
['p','m','s','b','j','c','d'].forEach((k,i)=>{heroBust(100+i*200,120,2.2,{k:k,talk:i%2,mood:i==3?'calm':''})});cx=old;
document.body.innerHTML='';document.body.appendChild(c);await snap('hb');return 1})()
