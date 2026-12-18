/* ===================== MUSIK (w37): eigene Stücke für Titel, jede Region, Höhle, Schrein, Schlacht und jeden Boss ===================== */
/* Präfix mu / MU. Alles mit WebAudio erzeugt (keine Dateien). Phase 2 eines Bosses = schnellere, härtere Fassung seines Themas. */
var MUON=1;try{MUON=localStorage.getItem('duell_mus')=='0'?0:1}catch(e){}
var MU={bus:null,lp:null,nz:null,pw:null,th:null,id:'',want:'-',nt:0,st:0,sw:0,vol:.5,cache:{},iv:0};
var MSC={ae:[0,2,3,5,7,8,10],dor:[0,2,3,5,7,9,10],phr:[0,1,3,5,7,8,10],hm:[0,2,3,5,7,8,11],pd:[0,1,4,5,7,8,10],hu:[0,2,3,6,7,8,11],ly:[0,2,4,6,7,9,11],mx:[0,2,4,5,7,9,10],pm:[0,3,5,7,10]};
/* Themen: b=Tempo r=Grundton(MIDI) s=Tonleiter p=Akkordstufen je Takt l=Melodie-Klang o=Oktave bs=Bass dr=Schlagzeug pd=Fläche ar=Arpeggio de=Dichte sd=Saat v=Lautstärke */
var MTH={
 title:{b:76,r:50,s:'hm',p:[0,5,3,4,0,5,1,4],l:'tri',o:0,bs:'drone',dr:'soft',pd:1,ar:0,de:.3,sd:11},
 rast:{b:66,r:55,s:'dor',p:[0,3,0,4],l:'bel',o:0,bs:'drone',dr:'none',pd:1,ar:'bel',de:.2,sd:23},
 r0:{b:82,r:57,s:'ae',p:[0,5,2,6,0,5,3,4],l:'tri',o:0,bs:'pulse',dr:'soft',pd:1,ar:0,de:.4,sd:101},
 r1:{b:74,r:50,s:'dor',p:[0,3,5,4],l:'sin',o:1,bs:'drone',dr:'none',pd:1,ar:'bel',de:.3,sd:102},
 r2:{b:92,r:52,s:'pd',p:[0,1,0,6],l:'pul',o:0,bs:'pulse',dr:'tribal',pd:0,ar:0,de:.5,sd:103},
 r3:{b:104,r:48,s:'hm',p:[0,5,3,4],l:'sq',o:0,bs:'march',dr:'march',pd:0,ar:0,de:.55,sd:104,v:.8},
 r4:{b:70,r:53,s:'hu',p:[0,5,4,0],l:'pul',o:0,bs:'walk',dr:'waltz',pd:1,ar:1,de:.45,sd:105},
 r5:{b:88,r:55,s:'dor',p:[0,3,6,4],l:'tri',o:1,bs:'pulse',dr:'soft',pd:0,ar:1,de:.45,sd:106},
 r6:{b:68,r:47,s:'phr',p:[0,1,0,5],l:'saw',o:0,bs:'drone',dr:'tribal',pd:1,ar:0,de:.25,sd:107,v:.7},
 r7:{b:112,r:52,s:'ae',p:[0,6,5,6],l:'sq',o:0,bs:'pulse',dr:'drive',pd:0,ar:1,de:.55,sd:108,v:.8},
 r8:{b:80,r:57,s:'ae',p:[0,5,3,4],l:'bel',o:1,bs:'drone',dr:'none',pd:1,ar:'bel',de:.35,sd:109},
 r9:{b:90,r:50,s:'hm',p:[0,5,1,4],l:'sq',o:0,bs:'walk',dr:'pulse',pd:'org',ar:0,de:.45,sd:110,v:.8},
 r10:{b:96,r:54,s:'dor',p:[0,3,0,4],l:'tri',o:1,bs:'pulse',dr:'soft',pd:0,ar:1,de:.5,sd:111},
 r11:{b:78,r:49,s:'phr',p:[0,1,6,0],l:'saw',o:0,bs:'walk',dr:'tribal',pd:1,ar:0,de:.35,sd:112,v:.7},
 r12:{b:64,r:52,s:'hm',p:[0,4,5,4],l:'bel',o:0,bs:'drone',dr:'none',pd:1,ar:0,de:.25,sd:113},
 r13:{b:84,r:51,s:'dor',p:[0,6,3,4],l:'pul',o:0,bs:'walk',dr:'soft',pd:1,ar:1,de:.4,sd:114},
 r14:{b:72,r:56,s:'ae',p:[0,2,5,4],l:'bel',o:1,bs:'drone',dr:'none',pd:1,ar:'bel',de:.3,sd:115},
 hoehle:{b:72,r:56,s:'ae',p:[0,2,5,4],l:'bel',o:1,bs:'drone',dr:'none',pd:1,ar:'bel',de:.3,sd:115},
 krieg:{b:120,r:45,s:'pm',p:[0,0,3,4],l:'sq',o:1,bs:'march',dr:'march',pd:0,ar:0,de:.6,sd:120,v:.85},
 feld:{b:140,r:52,s:'ae',p:[0,5,6,4],l:'sq',o:0,bs:'gallop',dr:'drive',pd:0,ar:1,de:.68,sd:130},
 b0:{b:132,r:50,s:'hm',p:[0,5,3,4],l:'sq',o:0,bs:'gallop',dr:'drive',pd:0,ar:0,de:.68,sd:200},
 b1:{b:126,r:53,s:'phr',p:[0,1,5,1],l:'pul',o:1,bs:'pulse',dr:'pulse',pd:1,ar:1,de:.68,sd:201},
 b2:{b:108,r:45,s:'ae',p:[0,6,5,4],l:'saw',o:0,bs:'march',dr:'tribal',pd:1,ar:0,de:.45,sd:202,v:.8},
 b3:{b:150,r:50,s:'hm',p:[0,1,0,4],l:'sq',o:1,bs:'gallop',dr:'blast',pd:0,ar:1,de:.75,sd:203,v:.85},
 b10:{b:126,r:53,s:'hu',p:[0,5,1,4],l:'pul',o:1,bs:'walk',dr:'waltz',pd:'org',ar:1,de:.68,sd:210},
 b11:{b:140,r:47,s:'phr',p:[0,1,6,1],l:'saw',o:1,bs:'gallop',dr:'tribal',pd:1,ar:0,de:.68,sd:211,v:.8},
 b12:{b:136,r:45,s:'pm',p:[0,3,0,4],l:'sq',o:1,bs:'march',dr:'march',pd:0,ar:0,de:.65,sd:212,v:.85},
 b13:{b:120,r:57,s:'ae',p:[0,5,3,4],l:'bel',o:1,bs:'pulse',dr:'drive',pd:1,ar:'bel',de:.68,sd:213},
 b14:{b:146,r:50,s:'dor',p:[0,6,3,4],l:'sq',o:0,bs:'pulse',dr:'drive',pd:0,ar:1,de:.7,sd:214,v:.85},
 b15:{b:132,r:55,s:'dor',p:[0,3,6,4],l:'tri',o:1,bs:'walk',dr:'waltz',pd:0,ar:1,de:.68,sd:215},
 b23:{b:138,r:52,s:'pd',p:[0,1,6,1],l:'saw',o:1,bs:'gallop',dr:'tribal',pd:1,ar:0,de:.68,sd:223,v:.8},
 b24:{b:116,r:50,s:'ly',p:[0,1,4,6,0,1,5,4],l:'tri',o:1,bs:'pulse',dr:'drive',pd:'org',ar:'bel',de:.68,sd:224}
};
var MDR={soft:{k:'x.......x.......',h:'....x.......x...'},
 pulse:{k:'x.......x.......',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.'},
 march:{k:'x.......x.......',s:'....x..x....x.xx',h:'x...x...x...x...'},
 drive:{k:'x...x...x...x...',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.'},
 blast:{k:'x.x.x.x.x.x.x.x.',s:'....x.......x...',h:'xxxxxxxxxxxxxxxx'},
 tribal:{k:'x.....x...x.....',t:'..x.x....x..x.x.',h:'....x.......x...'},
 waltz:{k:'x...........x...',s:'....x...x.......',h:'..x...x...x...x.'},none:{}};
var MUP={soft:'pulse',pulse:'drive',march:'drive',drive:'blast',tribal:'drive',waltz:'drive',blast:'blast',none:'soft'};
/* Rhythmus-Bausteine für Melodien: [Start, Länge] in Sechzehnteln */
var MRT=[[[[0,8],[8,4],[12,4]],[[0,6],[6,2],[8,8]],[[0,4],[4,4],[8,8]],[[0,12],[12,4]],[[0,4],[4,12]]],
 [[[0,4],[4,2],[6,2],[8,4],[12,4]],[[0,3],[3,3],[6,2],[8,6],[14,2]],[[0,2],[2,2],[4,4],[8,2],[10,2],[12,4]],[[0,6],[6,2],[8,4],[12,4]]],
 [[[0,2],[2,2],[4,2],[6,2],[8,4],[12,2],[14,2]],[[0,1],[1,1],[2,2],[4,2],[6,2],[8,2],[10,2],[12,4]],[[0,3],[3,3],[6,3],[9,3],[12,2],[14,2]],[[0,2],[2,1],[3,1],[4,4],[8,2],[10,1],[11,1],[12,4]]]];
function muDg(th,d){var S=MSC[th.s],n=S.length,o=Math.floor(d/n),i=((d%n)+n)%n;return th.r+S[i]+12*o}
function muHz(m){return 440*Math.pow(2,(m-69)/12)}
/* Melodie aus Motiven bauen: A a B C (4 Takte) bzw. A a B b A a B C (8 Takte); starke Zählzeiten landen auf Akkordtönen */
function muGen(th){var rnd=srng(th.sd||7),bars=th.p.length,n=MSC[th.s].length,T=MRT[th.de<.35?0:th.de<.62?1:2];
 function pk(a){return a[Math.floor(rnd()*a.length)]}
 function mot(c){var rh=pk(T),d=c+pk([0,2,4]),o=[];for(var i=0;i<rh.length;i++){if(i){var q=rnd();d+=q<.34?1:q<.68?-1:q<.8?2:q<.92?-2:0;if(d>c+8)d-=2;if(d<c-3)d+=2}o.push([rh[i][0],d,rh[i][1]])}return o}
 function tr(m,k){return m.map(function(e){return[e[0],e[1]+k,e[2]]})}
 function vary(m){var o=tr(m,0),j=o.length-1;o[j]=[o[j][0],o[j][1]+(rnd()<.5?1:-1)*(rnd()<.5?1:2),o[j][2]];return o}
 function cad(c,m){var o=tr(m,0).slice(0,Math.max(1,m.length-2)),ls=o[o.length-1],st=Math.min(14,Math.max(ls[0]+1,Math.min(12,ls[0]+ls[2])));o[o.length-1]=[ls[0],ls[1],st-ls[0]];o.push([st,(ls[1]>3?n:0),16-st]);return o}
 var c0=th.p[0],A=mot(c0),Bm=mot(th.p[2%bars]),form=bars>=8?['A','a','B','b','A','a','B','C']:['A','a','B','C'],out=[];
 for(var i=0;i<bars;i++){var c=th.p[i],f=form[i%form.length],m=f=='A'?tr(A,c-c0):f=='a'?vary(tr(A,c-c0)):f=='B'?tr(Bm,c-th.p[2%bars]):f=='b'?vary(tr(Bm,c-th.p[2%bars])):cad(c,tr(A,c-c0));
  var mx=-99,mn=99;m.forEach(function(e){mx=Math.max(mx,e[1]);mn=Math.min(mn,e[1])});var sh=mx>9?-n:mn<-3?n:0;if(sh)m=tr(m,sh);
  m=m.map(function(e){if(e[0]%8==0){var best=e[1],bd=99;[c,c+2,c+4,c+n,c-n+2,c-n+4,c+n+2].forEach(function(t){var dd=Math.abs(t-e[1]);if(dd<bd){bd=dd;best=t}});return[e[0],best,e[2]]}return e});out.push(m)}
 return out}
function muTheme(id){if(MU.cache[id])return MU.cache[id];var x=id.slice(-1)=='x',b=MTH[x?id.slice(0,-1):id];if(!b)return null;var th=Object.assign({},b);
 if(x){th.b=Math.round(b.b*1.14);th.dr=MUP[b.dr||'none'];th.ar=b.ar||1;th.o=Math.min(1,(b.o||0)+(b.l=='bel'?0:1));th.v=(b.v||1)*1.05;th.dbl=1}
 if(th.p.length==4)th.p=th.p.concat(th.p);th.il=!/^b|^feld|^krieg/.test(id);th.mel=muGen(th);MU.cache[id]=th;return th}
function muInit(){if(MU.bus||!AC)return;try{MU.lp=AC.createBiquadFilter();MU.lp.type='lowpass';MU.lp.frequency.value=3600;MU.bus=AC.createGain();MU.bus.gain.value=0;MU.bus.connect(MU.lp);MU.lp.connect(AC.destination);
 var n=Math.floor(AC.sampleRate*.6),b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;MU.nz=b;
 var N=24,re=new Float32Array(N),im=new Float32Array(N);for(var k=1;k<N;k++)re[k]=4/(k*Math.PI)*Math.sin(k*Math.PI*.25);MU.pw=AC.createPeriodicWave(re,im,{disableNormalization:false})}catch(e){MU.bus=null}}
/* Instrumente */
function muO(t,m,d,w,v,a,r){var o=AC.createOscillator(),g=AC.createGain();if(w=='pul')o.setPeriodicWave(MU.pw);else o.type=w=='sq'?'square':w=='tri'?'triangle':w=='saw'?'sawtooth':'sine';o.frequency.setValueAtTime(muHz(m),t);
 a=a||.01;r=r||.06;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.linearRampToValueAtTime(v*.7,t+Math.max(a+.01,d*.6));g.gain.linearRampToValueAtTime(0,t+d+r);o.connect(g);g.connect(MU.bus);o.start(t);o.stop(t+d+r+.03)}
function muBel(t,m,v,d){[[1,1],[2.76,.28],[5.4,.08]].forEach(function(p){var o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(muHz(m)*p[0],t);g.gain.setValueAtTime(v*p[1],t);g.gain.exponentialRampToValueAtTime(.0005,t+(d||1.4)/p[0]*1.2);o.connect(g);g.connect(MU.bus);o.start(t);o.stop(t+(d||1.4)+.05)})}
function muPad(t,ms,d,v,org){var f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=org?1500:800;var g=AC.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(org?.05:.35));g.gain.setValueAtTime(v,t+d-.3);g.gain.linearRampToValueAtTime(0,t+d+.1);f.connect(g);g.connect(MU.bus);
 ms.forEach(function(m){[-6,6].forEach(function(dt){var o=AC.createOscillator();o.type=org?'square':'sawtooth';o.frequency.setValueAtTime(muHz(m),t);o.detune.value=dt;o.connect(f);o.start(t);o.stop(t+d+.15)})})}
function muK(t,v,f0,f1,d){var o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(f0||140,t);o.frequency.exponentialRampToValueAtTime(f1||42,t+(d||.13));g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+(d||.13)+.06);o.connect(g);g.connect(MU.bus);o.start(t);o.stop(t+(d||.13)+.08)}
function muN(t,v,ty,fq,d){var s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=MU.nz;f.type=ty;f.frequency.value=fq;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(MU.bus);s.start(t,Math.random()*.3);s.stop(t+d+.02)}
/* Ein Sechzehntel spielen */
function muStep(t,s){var th=MU.th,bars=th.p.length,bar=Math.floor(s/16)%bars,pos=s%16,c=th.p[bar],sd=60/th.b/4,V=th.v||1,n=MSC[th.s].length;
 var rt=muDg(th,c)-12,fi=muDg(th,c+4)-12;
 /* Bass */
 var bs=th.bs;if(bs=='drone'){if(pos==0)muO(t,rt-12,sd*16,'tri',.075,.08,.3)}
 else if(bs=='pulse'){if(pos%2==0)muO(t,rt-(pos%8==0?12:0),sd*1.7,'tri',.07)}
 else if(bs=='walk'){if(pos%4==0)muO(t,[rt,fi,rt+12,fi][pos/4],sd*3.5,'tri',.075)}
 else if(bs=='gallop'){if(pos%4!=1)muO(t,rt-12+(pos%8==6?12:0),sd*.9,'saw',.045)}
 else if(bs=='march'){if(pos%8==0)muO(t,rt-12,sd*3,'tri',.085);else if(pos%8==4)muO(t,fi-12,sd*2.5,'tri',.07)}
 /* Fläche */
 if(th.pd&&pos==0)muPad(t,[muDg(th,c),muDg(th,c+2),muDg(th,c+4)],sd*16,th.pd=='org'?.018:.026,th.pd=='org');
 /* Arpeggio */
 if(th.ar&&(th.ar=='bel'?pos%4==2:pos%2==0)){var ch=[c,c+2,c+4,c+n],k=th.ar=='bel'?(pos>>2):((pos>>1)%4),m=muDg(th,ch[k%4])+12;if(th.ar=='bel')muBel(t,m+12,.03*V,1.1);else muO(t,m,sd*1.4,'pul',.022*V,.005,.03)}
 /* Melodie */
 var ev=th.il&&Math.floor(s/(16*bars))%3==2?[]:th.mel[bar],lo=12+12*(th.o||0);for(var i=0;i<ev.length;i++)if(ev[i][0]==pos){var e=ev[i],m2=muDg(th,e[1])+lo,du=sd*e[2]*.92;
  if(th.l=='bel')muBel(t,m2,.07*V,Math.max(.6,du*2));else{muO(t,m2,du,th.l,(th.l=='sq'?.04:th.l=='saw'?.038:th.l=='pul'?.045:.07)*V,.012,.08);if(th.dbl)muO(t,m2-12,du,'tri',.04*V)}}
 /* Schlagzeug */
 var D=MDR[th.dr||'none']||{};if(D.k&&D.k[pos]=='x')muK(t,.17*V);if(D.s&&D.s[pos]=='x'){muN(t,.09*V,'bandpass',1800,.12);muK(t,.04*V,220,160,.05)}if(D.h&&D.h[pos]=='x')muN(t,.035*V,'highpass',7000,.035);if(D.t&&D.t[pos]=='x')muK(t,.13*V,120,70,.22);
 if(th.dr&&th.dr!='none'&&th.dr!='soft'&&pos==0&&bar==0)muN(t,.06*V,'highpass',5000,.6)}
/* Welches Stück passt gerade? */
function muWant(){var s=state;if(!MUON||mute)return '';
 if(s=='lose'||s=='vic')return '';
 if(s=='title'||s=='pick'||s=='win'||s=='ende'||s=='oath'||s=='help')return 'title';
 if(s=='cut'){if(CUT&&(CUT.k=='intro'||CUT.k=='end'||CUT.k=='godcut'))return 'title';return MU.want=='-'?'title':MU.want}
 if(s=='lvl')return 'rast';
 if(typeof B=='undefined'||!B)return 'title';
 if(!OW&&!B.off&&B.D&&B.D!==WDB){var id=MTH['b'+B.ix]?'b'+B.ix:B.D.mini?'feld':'b0';return B.p2?id+'x':id}
 if(!OW&&B.off)return 'hoehle';
 if(OW){if(typeof EV!='undefined'&&EV&&EV.k=='krieg')return 'krieg';var r=(typeof WB!='undefined'&&WB.r>=0)?WB.r:0;return MTH['r'+r]?'r'+r:'r0'}
 return MU.want=='-'?'title':MU.want}
function muTick(){if(!AC||AC.state!='running')return;muInit();if(!MU.bus)return;var t=AC.currentTime,w=muWant();
 if(w!==MU.want){MU.want=w;var g=MU.bus.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+.5);MU.sw=t+.52}
 if(MU.sw&&t>=MU.sw){MU.sw=0;MU.id=MU.want;MU.th=MU.id?muTheme(MU.id):null;MU.st=0;MU.nt=t+.06;if(MU.th){var g2=MU.bus.gain;g2.cancelScheduledValues(t);g2.setValueAtTime(0,t);g2.linearRampToValueAtTime(MU.vol,t+1)}}
 if(!MU.th)return;if(MU.nt<t)MU.nt=t+.03;var sd=60/MU.th.b/4;
 while(MU.nt<t+.3){try{muStep(MU.nt,MU.st)}catch(e){}MU.nt+=sd;MU.st++}}
MU.iv=setInterval(muTick,70);
/* Im Hintergrund (Bildschirm aus, App gewechselt) schweigt alles */
document.addEventListener('visibilitychange',function(){if(!AC)return;try{if(document.hidden)AC.suspend();else if(!mute)AC.resume()}catch(e){}});
/* ⚙ → System: Musik an/aus */
var _muAH=admHtml;admHtml=function(){var h=_muAH();if(ADM.tab=='sys'){var k='<div class=hl style="grid-column:1/-1"><b>Grafik</b></div>';if(h.indexOf(k)>=0)h=h.replace(k,'<div class=hl style="grid-column:1/-1"><b>Ton & Grafik</b></div>'+admT('mu_on',MUON,'Musik'))}return h};
var _muAD=admDo;admDo=function(k){if(k=='mu_on'){MUON=MUON?0:1;try{localStorage.setItem('duell_mus',MUON?'1':'0')}catch(e){}ac();return}return _muAD(k)};
