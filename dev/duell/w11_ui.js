/* ---------- Hoch- und Querformat, Startbildschirm, Klassenwahl ---------- */
var LAND=0,PSEL=null,skp=document.getElementById('skp');
function fit(){var iw=innerWidth,ih=innerHeight,ow=W,oh=H;if(iw>ih*1.1){H=150;W=Math.max(150,Math.min(352,Math.round(H*iw/ih)))}else{W=128;H=Math.max(150,Math.min(260,Math.round(W*ih/iw)))}LAND=W>H*1.05;
 cv.width=W;cv.height=H;S=Math.min(iw/W,ih/H);cv.style.width=W*S+'px';cv.style.height=H*S+'px';ov.style.fontSize=5.5*S+'px';cls.style.fontSize=(LAND?3.6:3.4)*S+'px';ab.style.width=ab.style.height=10*S+'px';ab.style.fontSize=6*S+'px';ap.style.fontSize=3.4*S+'px';ap.style.top=11*S+'px';bn.style.top=20*S+'px';bn.style.fontSize=3.2*S+'px';cx.imageSmoothingEnabled=false;
 if(act){act.style.fontSize=3.4*S+'px';mp.style.fontSize=3*S+'px';mp.style.top=11*S+'px'}if(skp)skp.style.fontSize=3.4*S+'px';var sb=document.getElementById('sum');if(sb)sb.style.fontSize=3.2*S+'px';ap.style.top='';ap.style.fontSize=(LAND?3.1:3.3)*S+'px';
 document.body.classList.toggle('land',LAND);if(ow&&oh&&(ow!=W||oh!=H))rescale(ow,oh);if(state=='pick'&&typeof pickUI=='function')pickUI()}
function rescale(ow,oh){if(!P||OW||!B)return;var fx=W/ow,fy=H/oh,sp=function(o){if(o&&o.x!=null){o.x*=fx;o.y*=fy}};sp(P);sp(B);if(B.tx!=null){B.tx*=fx;B.ty*=fy}[EN,alz,bul,pb,mt,pk,rings].forEach(function(L){L&&L.forEach(sp)});
 if(A&&A.ob)OBS=A.ob.map(function(o){return[Math.round(o[0]*W-o[2]/2),Math.round(o[1]*H-o[3]/2),o[2],o[3]]})}
/* Titelbild: Dämmerung, Gebirge, Flammenthron, Held auf der Klippe */
function ridge(base,amp,col,seed,off){cx.fillStyle=col;for(var x=0;x<W;x++){var h=amp*(.35+vn((x+off)/(16+seed*7),seed*10,seed+40)*.95+.25*vn((x+off)/5,seed*3,seed+60));cx.fillRect(x,Math.round(base-h),1,H)}}
function castle(kx,b,s,lit){var c='#0b0814',u=function(n){return Math.round(n*s)},i;
 R(kx-u(30),b-u(26),u(60),u(26)+4,c);for(i=0;i<6;i++)R(kx-u(30)+i*u(11),b-u(30),u(6),u(4),c);
 R(kx-u(36),b-u(46),u(12),u(46),c);R(kx+u(24),b-u(42),u(12),u(42),c);R(kx-u(38),b-u(50),u(16),u(5),c);R(kx+u(22),b-u(46),u(16),u(5),c);
 R(kx-u(9),b-u(72),u(18),u(72),c);R(kx-u(5),b-u(86),u(10),u(14),c);R(kx-u(2),b-u(96),u(4),u(10),c);
 var wc=lit?'#ffd070':'#ff8a2a';R(kx-u(2),b-u(58),u(4),u(7),wc);R(kx-u(32),b-u(36),u(3),u(4),wc);R(kx+u(28),b-u(32),u(3),u(4),wc);R(kx-u(14),b-u(14),u(3),u(4),wc);R(kx+u(11),b-u(16),u(3),u(4),wc);
 var fy=b-u(98),f=Math.floor(T*10)%3,fs=lit?2.2:1;disc(kx,fy,u(16*fs),'rgba(255,150,60,.12)');disc(kx,fy,u(9*fs),'rgba(255,190,90,.16)');R(kx-u(3*fs),fy-u(5*fs)-f,u(6*fs),u(7*fs)+f,'#ff7a1f');R(kx-u(2*fs),fy-u(8*fs)-f,u(4*fs),u(5*fs),'#ffd24a');R(kx-1,fy-u(10*fs)-f,2,u(3*fs),'#fff0b0')}
function skyG(a,b,c2,d){var gr=cx.createLinearGradient(0,0,0,H);gr.addColorStop(0,a);gr.addColorStop(.5,b);gr.addColorStop(.78,c2);gr.addColorStop(1,d);cx.fillStyle=gr;cx.fillRect(0,0,W,H)}
function stars(n,hy){for(var i=0;i<n;i++){var x=(hsh(i,1,77)*W)|0,y=(hsh(i,2,77)*H*hy)|0,tw=Math.sin(T*2+i)*.5+.5;R(x,y,1,1,'rgba(255,255,255,'+(.2+.65*tw*hsh(i,3,77)).toFixed(2)+')')}}
function embers(cxp,by,n,sp){for(var i=0;i<n;i++){var ex=cxp+(hsh(i,5,9)-.5)*W*.6+Math.sin(T*.8+i)*6,ey=by-((T*sp+i*23)%(by*.9));R(ex,ey,1,1+(i%2),'rgba(255,'+(140+(i*37)%90)+',60,.85)')}}
function drawTitle(){var kx=Math.round(W*(LAND?.36:.64)),gr;skyG('#07061a','#21123a','#5a2a3a','#140a10');stars(70,.55);
 var mx=Math.round(W*.16),my=Math.round(H*.15);disc(mx,my,13,'rgba(255,240,210,.05)');disc(mx,my,7,'#e8e0c8');R(mx-3,my-2,2,2,'#cfc6ae');R(mx+1,my+2,3,2,'#cfc6ae');
 gr=cx.createRadialGradient(kx,H*.36,0,kx,H*.36,H*.55);gr.addColorStop(0,'rgba(255,130,50,.32)');gr.addColorStop(1,'rgba(255,130,50,0)');cx.fillStyle=gr;cx.fillRect(0,0,W,H);
 ridge(H*.6,H*.16,'#1d1531',1,T*1.2);castle(kx,Math.round(H*.62),H/230*(LAND?.85:1),0);ridge(H*.7,H*.1,'#120d20',2,T*3.5);
 for(var i=0;i<3;i++){cx.fillStyle='rgba(140,100,150,'+(.05+.02*i)+')';cx.fillRect(0,Math.round(H*(.66+i*.05)+Math.sin(T*.5+i)*2),W,3+i)}
 ridge(H*.86,H*.07,'#07050b',3,0);var cl2=Math.round(W*(LAND?.12:.3)),cy2=Math.round(H*.8);R(cl2-26,cy2,52,H,'#07050b');for(i=-24;i<26;i+=4)R(cl2+i,cy2-1-((i*7)&3),4,3,'#07050b');
 var dim=state=='pick'||state=='help';if(!dim){var k=PSEL||'p',Hh=HERO[k]||(HERO[k]=mkHero(k)),im=Hh.b[0];cx.drawImage(im,cl2-18,cy2-50,36,52)}
 embers(kx,H*.62,28,14);for(i=0;i<8;i++){var wx=(T*40+i*53)%(W+40)-20,wy=H*.3+((i*37)%60);R(wx,wy,3,1,'rgba(255,255,255,.12)')}
 var vg=cx.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,H*.85);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');cx.fillStyle=vg;cx.fillRect(0,0,W,H);if(dim){cx.fillStyle='rgba(6,4,12,.42)';cx.fillRect(0,0,W,H)}}
function saveInfo(){try{var s=JSON.parse(localStorage.getItem('duell_save'));if(!s||!s.RN)return '';var R2=s.RN,cn=CN[s.ck]||'',t=Math.floor(R2.t||0),hm=Math.floor(t/3600)+':'+('0'+Math.floor(t%3600/60)).slice(-2)+' h',m=s.MODE=='world'?' · '+(R2.ow?Object.keys(R2.ow.bd||{}).filter(function(k){return k!='3'}).length:0)+'/9 Gluten':s.MODE=='dungeon'?' · Dungeon':s.MODE=='endless'?' · Endlos':'';return cn+' · Lv '+((R2.lv||0)+1)+m+' · '+hm}catch(e){return ''}}
var CN={p:'Paladin',m:'Magier',s:'Schurke',b:'Berserker',j:'Jäger',c:'Kleriker',d:'Drachenritter'};
var CDESC={p:['Schwert & Hammer','Viel Leben, der Schild senkt jeden Schaden um 20 %.'],m:['Stab & Dolch','Starke Zauber aus der Ferne, FP laden schnell nach.'],s:['Dolch & Bogen','Sehr schnell, 10 % mehr kritische Treffer.'],b:['Beil & Zweihänder','Riesiger Schaden, wütet bei wenig Leben.'],j:['Bogen & Dolch','Fernkampf mit billiger Rolle.'],c:['Streitkolben & Stab','Heilt stärker, ein Parry heilt dich.'],d:['Speer & Schwert','Große Reichweite, Guard hält länger.']};
function titleUI(){var sv=saveInfo(),b=[];ov.className='ttl';ov.innerHTML='<div class=logo><div class=l1>DAS DUELL</div><div class=l2>Die neun Gluten</div></div>';
 if(sv)b.push(['cont','Fortsetzen',sv]);b.push(['world','Story','Offene Welt · 9 Hüter · 20 Feldbosse'],['dungeon','Dungeon','4 Kerker voller Monster und Bosse'],['endless','Endlos','Immer stärkere Gegner'],['help','Steuerung','Alle Knöpfe und Tipps']);
 cls.className='menu';cls.innerHTML=b.map(function(c,i){return '<button data-k='+c[0]+(i==0?' class=hi':'')+'><b>'+c[1]+'</b><small>'+c[2]+'</small></button>'}).join('')}
function heroURL(k){HERO[k]=HERO[k]||mkHero(k);var c=HERO[k].f[0];if(!c._u)c._u=c.toDataURL();return c._u}
function pickUI(){PSEL=PSEL||'p';var md=MODE=='world'?'Story · Offene Welt':MODE=='dungeon'?'Dungeon':MODE=='endless'?'Endlos':'Story',sn={v:'VIG',s:'STR',d:'DEX',i:'INT',f:'GLB'};ov.className='';ov.innerHTML='';
 var h='<div class=ph><b>'+md+'</b><span>Wähle deine Klasse</span></div><div class=dif>'+['Normal','Schwer','Albtraum'].map(function(n,i){return '<button data-k=d'+i+(DIF==i?' class=on':'')+'>'+n+'</button>'}).join('')+'</div><div class=cards>';
 Object.keys(CDESC).forEach(function(k){var c=CL[k],st=c.st;h+='<button data-k=c_'+k+' class="card'+(PSEL==k?' on':'')+'"><img src="'+heroURL(k)+'" alt=""><b>'+CN[k]+'</b><small>'+CDESC[k][0]+'</small>'+['v','s','d','i','f'].map(function(s){return '<i><u>'+sn[s]+'</u><s style="width:'+Math.round(st[s]/16*100)+'%"></s></i>'}).join('')+'</button>'});
 h+='</div><div class=pd>'+CDESC[PSEL][1]+'</div><button class=go data-k=go_><b>Als '+CN[PSEL]+' beginnen</b></button><button class=bk data-k=bk_>Zurück</button>';cls.className='pick';cls.innerHTML=h}
function uiHandle(v){if(typeof ashHandle=='function'&&ashHandle(v))return 1;if(typeof wunHandle=='function'&&wunHandle(v))return 1;if(typeof npcHandle=='function'&&npcHandle(v))return 1;if(state=='pick'){if(v.slice(0,2)=='c_'){PSEL=v.slice(2);pickUI();snd(500,.08,'square',.04,700);return 1}if(v=='go_'){newRun(PSEL);return 1}if(v=='bk_'){go('title');return 1}}return 0}
if(skp)skp.onclick=function(e){e.stopPropagation();ac();if(CUT)endCut()};
