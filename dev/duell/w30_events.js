/* ===================== ZUFALLS-EREIGNISSE IN DER OFFENEN WELT · MUTIERTE BOSSE ===================== */
var EV=null,EVQ={t:95},EVF=null,EVLAST='',EVCE=null;
/* Neue Gegner nur für Ereignisse */
ET.phantom={n:'Phantom',ai:'c',hp:9,spd:36,dmg:18,r:7,xp:40,map:ET.knight.map,pal:{a:'#3a1a22',e:'#ff3b2f',k:'#0a0406',g:'#c0283a'}};
ET.wraith={n:'Nebelgeist',ai:'s',hp:3,spd:38,dmg:10,r:6,xp:20,map:ET.ghul.map,pal:{g:'#9aaab8',b:'#6a7a88',e:'#e8fbff',y:'#3a4a58'}};
ET.thief={n:'Glutdieb',ai:'m',hp:5,spd:30,dmg:0,r:6,xp:30,rng:13,map:ET.bandit.map,pal:{b:'#2a1a10',e:'#ffd24a',r:'#ff7a1f',t:'#4a2a14',k:'#120804'}};
var PHN=['Varek der Verfluchte','Seraphine die Leere','Ulrich Aschenhand','Morwen die Gefallene','Kael ohne Namen','Thessa Dornherz','Gorm der Treulose','Isolde Nachtklinge','Brannoc der Hohle','Lysa vom Grauen Turm'];
/* ---------- Hilfen ---------- */
function evTier(b){var g=WB.r>=0?RG[WB.r]:null;return Math.max(0,Math.min(4,(g?g.t:0)+(b||0)))}
function evRw(f){return Math.max(30,Math.round(cost()*f*oathMul()))}
function evMsg(h,t){msg(h,t);ov.className='msg evm'}
function evBan(c,t,s){return '<div class=evb style="--c:'+c+'"><b>'+t+'</b>'+(s?'<small>'+s+'</small>':'')+'</div>'}
function evE(t,x,y,tr,el,ex){var T0=ET[t],tf=[1,1.3,1.7][DIF]*(1+.6*(RN.ng||0)),m=[1.4,2.4,3.6,5,6.5][tr]*tf*(el?2.4:1);
 var e={t:t,x:x,y:y,hx:x,hy:y,hp:T0.hp*m,max:T0.hp*m,r:T0.r+(el?2:0),dm:T0.dmg*(1.1+.45*tr)*(el?1.3:1),xp:T0.xp*(1+1.1*tr)*(el?3:1)*[1,1.2,1.5][DIF],st:'walk',tm:1,dx:0,dy:1,fl:0,wk:Math.random()*6,sp:.6,el:el,ag:0,wt:Math.random()*2,tx:x,ty:y,evg:1};
 if(ex)for(var k in ex)e[k]=ex[k];if(EV)EV.en.push(e);WENL.push(e);if(OW&&EN!==WENL)EN.push(e);burst(x,y,12,'#2a1a2a',40);return e}
function evNear(x,y){for(var q=0;q<20;q++){var a=x+(q?(Math.random()-.5)*q*3:0),b=y+(q?(Math.random()-.5)*q*3:0);if(!sol2(a,b,4))return{x:a,y:b}}return{x:x,y:y}}
function evSpot(a,b){var cave=WB.r==CAVE_RI,mt=evTier(0);for(var q=0;q<90;q++){var an=Math.random()*6.283,d=a+Math.random()*(b-a),x=Math.round(P.x+Math.cos(an)*d),y=Math.round(P.y+Math.sin(an)*d);
 if(x<24||y<24||x>WW-24||y>WH-24)continue;var i=(y>>3)*WN+(x>>3);if(!RCH[i]||SOL[i]||sol2(x,y,5))continue;var ri=RGN[i];if((ri==CAVE_RI)!=cave||RG[ri].k=='thron'||RG[ri].t>mt)continue;
 var bad=0;WS.forEach(function(s){if(Math.hypot(s.x-x,s.y-y)<34)bad=1});WNP.forEach(function(n){if(Math.hypot(n.x-x,n.y-y)<30)bad=1});WBA.forEach(function(o){if(Math.hypot(o.gx-x,o.gy-y)<60)bad=1});
 WFB.forEach(function(o){if(!RN.ow.fb[o.id]&&Math.hypot(o.x-x,o.y-y)<70)bad=1});if(bad)continue;return{x:x,y:y,r:ri}}return null}
function evDel(e){var i=WENL.indexOf(e);if(i>=0)WENL.splice(i,1);i=EN.indexOf(e);if(i>=0)EN.splice(i,1)}
function evTgt(E){var e=E.tg;if(e&&e.hp>0&&EN.indexOf(e)>=0)return{x:e.x,y:e.y};if(E.x!=null)return{x:E.x,y:E.y};return null}
function evFade(E){return Math.max(0,Math.min(1,(E.d-E.t)/3,E.t/3))}
/* ---------- Die Ereignisse ---------- */
var EVD={
 blut:{n:'Blutmond',c:'#ff3b4a',x:'Gegner stärker · XP ×2 · mehr Elite-Beute',endT:'Der Blutmond verblasst',d:150,w:14,cave:1,
  st:function(E){E.s='Die Toten erheben sich';respawnE();return 1},
  re:function(E){WENL.forEach(function(e){if(e.bm||e.evg)return;e.bm=1;e.hp*=1.35;e.max*=1.35;e.dm*=1.3;e.xp*=2})},
  end:function(E){WENL.forEach(function(e){if(!e.bm)return;e.bm=0;e.hp/=1.35;e.max/=1.35;e.dm/=1.3;e.xp/=2})},
  g:function(E){return 'Gegner stärker · XP ×2'}},
 phantom:{n:'Phantom-Invasion',c:'#ff3b2f',x:'Es jagt dich',endT:'Das Phantom zieht sich zurück',d:150,w:13,cave:1,req:function(){return RN.lv>=2},
  st:function(E){var p=evSpot(150,210);if(!p)return 0;var nm=PHN[Math.floor(Math.random()*PHN.length)],e=evE('phantom',p.x,p.y,evTier(1),1,{ph:1,ag:1,nm:nm});e.hp*=2.2;e.max=e.hp;e.dm*=1.2;e.xp*=2.5;e.sp=0;E.tg=e;E.nm=nm;E.sh=4;E.s=nm+' ist eingedrungen';snd(90,1.4,'sawtooth',.07,40);return 1},
  up:function(E,dt){var e=E.tg;if(!e||e.hp<=0)return;E.sh-=dt;var d=Math.hypot(P.x-e.x,P.y-e.y);if(E.sh<=0&&d>50&&d<150&&e.st=='walk'){E.sh=3.5+Math.random()*2.5;fireE(e,(P.x-e.x)/d,(P.y-e.y)/d,ET.mage)}},
  kill:function(E,e){if(!e.ph)return;var L=[],xp=evRw(.6);RN.xp+=xp;L.push('+'+xp+' XP');RN.rn=(RN.rn||0)+1;L.push('<span style=color:#9fe8ff>+1 Wandelrune</span>');var id=rndW(rollRar(2));if(id){dropW(e.x,e.y,id);L.push('Es ließ eine Waffe fallen')}
   evEnd(1,evBan('#ff3b2f','Phantom besiegt',E.nm+'<br>'+L.join('<br>')))},
  g:function(E){return E.nm}},
 dieb:{n:'Glutdieb',c:'#ffb020',x:'Fang ihn, bevor er entkommt',endT:'Der Dieb ist entkommen',d:75,w:12,
  st:function(E){var p=evSpot(80,130);if(!p)return 0;var e=evE('thief',p.x,p.y,evTier(1),0,{th:1,ag:1});e.hp*=2.6;e.max=e.hp;e.sp=0;E.tg=e;E.s='Er trägt gestohlene Glut';return 1},
  kill:function(E,e){if(!e.th)return;var xp=evRw(.6),L=['+'+xp+' XP'];RN.xp+=xp;RN.rn=(RN.rn||0)+1;L.push('<span style=color:#9fe8ff>+1 Wandelrune</span>');if(Math.random()<.35){var id=rndW(rollRar(1));if(id){dropW(e.x,e.y,id);L.push('Beute fällt zu Boden')}}
   burst(e.x,e.y,30,'#ffd24a',100);evEnd(1,evBan('#ffb020','Dieb gestellt',L.join('<br>')))},
  g:function(E){var e=E.tg;return e&&e.hp>0?'Fang den Dieb! '+Math.round(Math.hypot(P.x-e.x,P.y-e.y)/8)+' m':'Fang den Dieb!'}},
 haendler:{n:'Wandernde Händlerin',c:'#c07aff',x:'Seltene Waren, nur kurz',endT:'Selka ist weitergezogen',d:180,w:12,
  st:function(E){var p=evSpot(60,110);if(!p)return 0;E.x=p.x;E.y=p.y;E.of=shopRoll();E.b=0;E.s='Selka rastet ganz in der Nähe';return 1},
  act:function(E){if(Math.hypot(P.x-E.x,P.y-E.y)<20)return{k:'ev',t:'Handeln · Selka',o:E}},
  use:function(E){go('evs');shopEvUI()},
  fig:function(E){drawSelka(E)},
  g:function(E){return 'Selka handelt'+(E.b?' · '+E.b+' gekauft':'')}},
 stern:{n:'Sternschnuppe',c:'#ffe07a',x:'Wächter bewachen den Splitter',endT:'Der Splitter ist erloschen',d:240,w:12,
  st:function(E){var p=evSpot(170,300);if(!p)return 0;E.x=p.x;E.y=p.y;E.fall=2.4;E.ri=p.r;E.n=0;E.need=0;E.s='Folge dem Leuchten';return 1},
  up:function(E,dt){if(E.fall>0){E.fall-=dt;if(E.fall<=0){if(vis(E.x,E.y,60))shake=8;snd(55,1.1,'sawtooth',.09,30);burst(E.x,E.y,40,'#ffe07a',120);rings.push({x:E.x,y:E.y,l:.35,big:1})}return}
   if(!E.gd&&Math.hypot(P.x-E.x,P.y-E.y)<120){E.gd=1;var tr=evTier(1),ts=RG[E.ri].en,n=3+(Math.random()<.5?1:0);for(var i=0;i<n;i++){var a=i/n*6.283+Math.random(),q=evNear(E.x+Math.cos(a)*26,E.y+Math.sin(a)*26);evE(ts[Math.floor(Math.random()*ts.length)],q.x,q.y,tr,i==0?1:0,{ag:1})}
    E.need=n;evMsg(evBan('#ffe07a','Wächter erwachen','Besiege sie, dann birg den Splitter'),2.4)}},
  kill:function(E,e){E.n++},
  act:function(E){if(E.fall<=0&&E.gd&&E.n>=E.need&&Math.hypot(P.x-E.x,P.y-E.y)<18)return{k:'ev',t:'Sternsplitter bergen',o:E}},
  use:function(E){var L=[],xp=evRw(.5);RN.xp+=xp;L.push('+'+xp+' XP');var id=rndW(rollRar(1));if(id){dropW(E.x,E.y+12,id);L.push('Eine Waffe liegt im Krater')}if(Math.random()<.4){RN.rn=(RN.rn||0)+1;L.push('<span style=color:#9fe8ff>+1 Wandelrune</span>')}
   burst(E.x,E.y,30,'#ffe07a',90);evEnd(1,evBan('#ffe07a','Sternsplitter geborgen',L.join('<br>')))},
  under:function(E){drawCrater(E)},sky:function(E){if(E.fall>0)drawFall(E)},
  g:function(E){return E.fall>0?'Ein Stern fällt …':!E.gd?'Finde den Einschlag':E.n<E.need?'Wächter '+E.n+' / '+E.need:'Birg den Splitter!'}},
 nebel:{n:'Nebelsturm',c:'#b8c8d8',x:'Nebelgeister jagen dich · XP ×1,6',endT:'Der Nebel lichtet sich',d:100,w:10,cave:1,
  st:function(E){E.sp=2;EVXM=1.6;E.s='Du siehst kaum die Hand vor Augen';return 1},
  up:function(E,dt){E.sp-=dt;var al=E.en.filter(function(e){return e.hp>0}).length;if(E.sp<=0&&al<5){E.sp=11+Math.random()*7;for(var i=0;i<2;i++){var a=Math.random()*6.283;evE('wraith',cl(P.x+Math.cos(a)*90,20,WW-20),cl(P.y+Math.sin(a)*90,20,WH-20),evTier(1),0,{wr:1,ag:1})}}},
  end:function(E){EVXM=1},
  g:function(E){return 'XP ×1,6 · kaum Sicht'}},
 echo:{n:'Hüter-Echo',c:'#b07aff',x:'Ein besiegter Feldboss kehrt mutiert zurück',endT:'Das Echo verhallt',d:240,w:10,req:function(){return WFB.some(function(f){return RN.ow.fb[f.id]})},
  st:function(E){var L=WFB.filter(function(f){return RN.ow.fb[f.id]&&BS[f.ix]});if(!L.length)return 0;var f=L[Math.floor(Math.random()*L.length)],p=evSpot(150,260);if(!p)return 0;
   var ks=Object.keys(MUT);E.x=p.x;E.y=p.y;E.ix=f.ix;E.tier=Math.min(4,Math.max(f.tier,evTier(0))+1);E.mut=ks[Math.floor(Math.random()*ks.length)];E.o={id:'echo',ix:f.ix,x:p.x,y:p.y};E.s=BS[f.ix].n+' · '+MUT[E.mut].n+'-Mutation';return 1},
  up:function(E,dt){if(RN.ow.cd<=0&&Math.hypot(P.x-E.x,P.y-E.y)<30){EVF={ix:E.ix,mut:E.mut};var o={id:'echo',ix:E.ix,x:E.x,y:E.y,r:WB.r>=0?WB.r:0,tier:E.tier};evEnd(2);enterFight('fb',o)}},
  fig:function(E){drawEcho(E)},
  g:function(E){return BS[E.ix].n+' · '+MUT[E.mut].n}},
 glut:{n:'Glutregen',c:'#ff9a3a',x:'Sammle die Splitter, weich den Einschlägen aus',endT:'Der Glutregen ist vorbei',d:45,w:8,cave:1,
  st:function(E){E.em=[];E.sh=[];E.sp=0;E.n=0;E.dm=ET.wyrm.dmg*(1.1+.45*evTier(0));E.s='Glühende Splitter fallen vom Himmel';return 1},
  up:function(E,dt){E.sp-=dt;if(E.sp<=0){E.sp=.3;var a=Math.random()*6.283,r=Math.random()*90,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(Math.random()<.22){x=P.x+(P.vx||0)*.5;y=P.y+(P.vy||0)*.5}if(!sol(x,y))E.em.push({x:x,y:y,t:1.1})}
   var i;for(i=E.em.length-1;i>=0;i--){var m=E.em[i];m.t-=dt;if(m.t<=0){E.em.splice(i,1);burst(m.x,m.y,10,'#ff9a3a',60);snd(120,.12,'sawtooth',.03,60);if(Math.hypot(P.x-m.x,P.y-m.y)<10)hurt(E.dm);if(Math.random()<.6)E.sh.push({x:m.x,y:m.y,t:9})}}
   for(i=E.sh.length-1;i>=0;i--){var s=E.sh[i];s.t-=dt;if(s.t<=0){E.sh.splice(i,1);continue}if(Math.hypot(P.x-s.x,P.y-s.y)<9){E.sh.splice(i,1);var v=Math.max(4,Math.round(cost()*.012*oathMul()));RN.xp+=v;E.n+=v;dn.push({x:s.x,y:s.y-6,v:v,l:.7,c:'#ffd24a'});snd(1100+Math.random()*300,.08,'triangle',.04,1600)}}},
  under:function(E){drawEmbers(E)},sky:function(E){drawEmFall(E)},
  end:function(E,ok){if(E.n&&!ok)E.endT='Glutregen vorbei · +'+E.n+' XP'},
  g:function(E){return '+'+E.n+' XP gesammelt'}},
 hilfe:{n:'Hilferuf',c:'#7fe08a',x:'Rette den Pilger',endT:'Zu spät … der Pilger ist gefallen',d:120,w:10,
  st:function(E){var p=evSpot(150,240);if(!p)return 0;E.x=p.x;E.y=p.y;E.hp=100;E.n=0;var tr=evTier(1),ts=RG[p.r].en,n=4;for(var i=0;i<n;i++){var a=i/n*6.283,q=evNear(p.x+Math.cos(a)*22,p.y+Math.sin(a)*22);evE(ts[Math.floor(Math.random()*ts.length)],q.x,q.y,tr,i==0?1:0)}E.need=n;E.s='Ein Pilger wird angegriffen';return 1},
  up:function(E,dt){var k=0;E.en.forEach(function(e){if(e.hp>0&&Math.hypot(e.x-E.x,e.y-E.y)<80)k++});E.hp-=k*.55*dt;if(k&&Math.random()<dt*2)burst(E.x,E.y-6,3,'#ff3b2f',30);if(E.hp<=0)evEnd(0,evBan('#ff3b2f','Zu spät','Der Pilger ist gefallen'))},
  kill:function(E,e){E.n++;if(E.n<E.need)return;var L=[],xp=evRw(.5);RN.xp+=xp;L.push('+'+xp+' XP');if(P){P.fl=P.flm||P.fl;P.hp=P.max}L.push('Flaschen gefüllt');
   if(Math.random()<.5){var id=rndW(rollRar(1));if(id){dropW(E.x+10,E.y+6,id);L.push('Ein Geschenk liegt bereit')}}else{RN.rn=(RN.rn||0)+1;L.push('<span style=color:#9fe8ff>+1 Wandelrune</span>')}
   evEnd(1,evBan('#7fe08a','Pilger gerettet','„Möge die Glut dich leiten.“<br>'+L.join('<br>')))},
  fig:function(E){drawPilgrim(E)},
  g:function(E){return 'Pilger '+Math.max(0,Math.round(E.hp))+' % · Angreifer '+E.n+' / '+E.need}}};
/* ---------- Ablauf ---------- */
function evPick(){var cave=WB.r==CAVE_RI,L=[],s=0;for(var k in EVD){var D=EVD[k];if(cave&&!D.cave)continue;if(D.req&&!D.req())continue;if(k==EVLAST)continue;L.push(k);s+=D.w}
 var x=Math.random()*s;for(var i=0;i<L.length;i++){x-=EVD[L[i]].w;if(x<=0)return L[i]}return L[0]}
function evStart(k){var D=EVD[k];if(!D||!P||!RN.ow||!OW||state!='play'||EV)return 0;var E={k:k,t:D.d,d:D.d,en:[],n:0};EV=E;var ok=0;try{ok=D.st(E)}catch(er){ok=0}
 if(!ok){E.en.forEach(evDel);EV=null;return 0}
 EVLAST=k;RN.evs=RN.evs||{};RN.evs[k]=(RN.evs[k]||0)+1;
 evMsg('<div class=evb style="--c:'+D.c+'"><i>Ereignis</i><b>'+(E.nm||D.n)+'</b>'+(E.s?'<span>'+E.s+'</span>':'')+'<small>'+D.x+' · '+fmt(D.d)+'</small></div>',3.6);
 snd(70,1.3,'sawtooth',.06,45);snd(440,.7,'triangle',.05,220);setTimeout(function(){snd(660,.5,'triangle',.04,330)},180);tip('ev');return 1}
function evEnd(ok,txt){var E=EV;if(!E)return;var D=EVD[E.k];EV=null;try{if(D.end)D.end(E,ok)}catch(er){}E.en.forEach(evDel);EVXM=1;EVQ.t=110+Math.random()*100;
 if(ok!==2){if(txt)evMsg(txt,3.6);else evMsg(evBan('#a89a8a',E.endT||D.endT||D.n,''),2.2)}if(ok===1)snd(520,.5,'triangle',.07,1040);if(RN)save()}
function evClear(){if(EV){var E=EV;EV=null;try{var D=EVD[E.k];if(D.end)D.end(E,0)}catch(er){}E.en.forEach(evDel)}EVXM=1;EVF=null;LDR=[];EVQ.t=80+Math.random()*50}
function evTick(dt){if(!RN||MODE!='world'||!RN.ow||!OW||!TM||!P||state!='play'||adm||pz||MAPO)return;
 if(EV){var D=EVD[EV.k];EV.t-=dt;try{if(D.up)D.up(EV,dt)}catch(er){}if(EV&&EV.t<=0)evEnd(0)}
 else{EVQ.t-=dt*(hasOath('nacht')?2:1);if(EVQ.t<=0){EVQ.t=25;var k=evPick();if(k&&!evStart(k))EVQ.t=12}}}
/* ---------- Gegner-Verhalten für Ereignis-Gegner ---------- */
function thiefAI(e,d,dt){if(e.al>0)e.al-=dt;e.fl-=dt;e.wk+=dt*6;if(e.sp>0){e.sp-=dt;return false}if(e.stun>0){e.stun-=dt;return false}if(e.slow>0)e.slow-=dt;
 if(e.burn>0){e.burn-=dt;e.hp-=e.bd*dt;if(e.hp<=0){killE(e);return false}}
 if(d>300){if(EV&&EV.tg===e)evEnd(0);else evDel(e);return false}
 e.dt2=(e.dt2||1.5)-dt;var sp=(e.slow>0?22:38)*[1,1.08,1.16][DIF];if(e.ds>0){e.ds-=dt;sp=95}else if(e.dt2<=0&&d<64){e.ds=.35;e.dt2=2.4+Math.random()*2;burst(e.x,e.y,8,'#ffb020',50);snd(700,.1,'square',.03,300)}
 if(d<230){var a=Math.atan2(e.y-P.y,e.x-P.x)+Math.sin(T*1.7+e.wk)*.55,ox=e.x,oy=e.y;e.x+=Math.cos(a)*sp*dt;e.y+=Math.sin(a)*sp*dt;fixPos(e,ox,oy,3,1);
  if(Math.abs(e.x-ox)+Math.abs(e.y-oy)<sp*dt*.3){var b=a+(e.sd||1.57);e.x=ox+Math.cos(b)*sp*dt;e.y=oy+Math.sin(b)*sp*dt;fixPos(e,ox,oy,3,1);if(Math.abs(e.x-ox)+Math.abs(e.y-oy)<.01)e.sd=-(e.sd||1.57)}
  e.x=cl(e.x,8,WW-8);e.y=cl(e.y,8,WH-8);e.dx=Math.cos(a);e.dy=Math.sin(a);e.st='walk'}
 e.hx=e.x;e.hy=e.y;if(Math.random()<dt*4)pt.push({x:e.x+(Math.random()-.5)*6,y:e.y,vx:(Math.random()-.5)*6,vy:-10,l:.6,c:Math.random()<.5?'#ffb020':'#ff7a1f',s:1,nd:1});return false}
var _xWE=wE;wE=function(e,d,dt){if(e.th)return thiefAI(e,d,dt);
 if(e.ph||e.wr){if(e.al>0)e.al-=dt;e.ag=1;if(d>330){if(e.wr){evDel(e);return false}var a=Math.random()*6.283,x=P.x+Math.cos(a)*150,y=P.y+Math.sin(a)*150;if(!sol2(x,y,4)){gh.push({k:'p',x:e.x,y:e.y,c:'#ff3b2f',l:.3,l0:.3});e.x=x;e.y=y}}e.hx=e.x;e.hy=e.y;return true}
 return _xWE(e,d,dt)};
var _xRE=respawnE;respawnE=function(){_xRE();if(EV&&MODE=='world'){var D=EVD[EV.k];EV.en.forEach(function(e){if(e.hp>0&&WENL.indexOf(e)<0)WENL.push(e)});if(D.re)D.re(EV)}};
var _xKE=killE;killE=function(e){var ev=!!(EV&&e&&e.evg&&EN.indexOf(e)>=0);_xKE(e);if(ev&&EV){var D=EVD[EV.k];if(D.kill)try{D.kill(EV,e)}catch(er){}}};
var _xSA=setAct;setAct=function(ia){if(!ia&&EV&&OW&&state=='play'&&!MAPO){var D=EVD[EV.k];if(D.act){var a=D.act(EV);if(a)ia=a}}_xSA(ia)};
var _xDA=doAct;doAct=function(ia){if(ia&&ia.k=='ev'&&state=='play'&&!MAPO){ac();if(EV&&EVD[EV.k].use)EVD[EV.k].use(EV);return}_xDA(ia)};
var _xGO=go;go=function(s){_xGO(s);if(s=='lose'&&state=='lose'&&MODE=='world'){if(EV)evEnd(2);EVF=null}};
/* ---------- Händlerin Selka ---------- */
function shopRoll(){var L=[],tries=0;while(L.length<3&&tries<40){tries++;var id=rndW(rollRar(1));if(!id||L.some(function(o){return o.id==id})||(RN.inv||[]).indexOf(id)>=0)continue;L.push({k:'w',id:id,tr:rollT(id),c:Math.round(cost()*{g:.45,s:.8,e:1.4,l:2.6}[rar(id)])})}
 L.push({k:'rn',n:'Wandelrune',d:'Würfelt die Eigenschaften einer Waffe neu',c:Math.round(cost()*.45)});
 var X=[{k:'el',n:'Glutelixier',d:'5 Minuten: +20 % Schaden und −20 % erlittener Schaden',c:Math.round(cost()*.35)},{k:'fl',n:'Flaschenbündel',d:'Füllt alle Heilflaschen und dein Leben',c:Math.round(cost()*.2)}];
 if(!RN.ow.evf)X.push({k:'fs',n:'Flaschensplitter',d:'+1 Heilflasche für immer (einmal pro Welt)',c:Math.round(cost()*1.1)});return L.concat(shuf(X).slice(0,2))}
function shopEvUI(){var E=EV;if(!E||E.k!='haendler'){go('play');return}var h='<div class=vh><b>SELKA</b><small>Wandernde Händlerin · „Erinnerungen gegen Wunder.“ · Deine XP: '+RN.xp+'</small></div>';
 E.of.forEach(function(o,i){var dis=o.so||RN.xp<o.c,pr='<small style="color:'+(o.so?'#7a6a5a':RN.xp<o.c?'#c0605a':'#ffd24a')+'">'+(o.so?'verkauft':o.c+' XP')+'</small>';
  if(o.k=='w'){var r=rar(o.id);h+='<button class=vc style="--c:'+RARC[r]+'" data-k=eb_'+i+(dis?' disabled':'')+'><b>'+WP[o.id][0]+'</b><small>'+RARN[r]+' · '+(WT[WP[o.id][1]]||'')+(UNQ[o.id]?' · '+UNQ[o.id].n:'')+'</small>'+trHtml(o.tr,1)+pr+'</button>'}
  else h+='<button class=vc style="--c:#c07aff" data-k=eb_'+i+(dis?' disabled':'')+'><b>'+o.n+'</b><small>'+o.d+'</small>'+pr+'</button>'});
 cls.className='vx';cls.innerHTML=h+'<button class=w data-k=evx>Zurück</button>'}
function evBuy(i){var E=EV;if(!E||E.k!='haendler')return;var o=E.of[i];if(!o||o.so||RN.xp<o.c)return;RN.xp-=o.c;o.so=1;E.b=(E.b||0)+1;var s='';
 if(o.k=='w')s=addW(o.id,o.tr);else if(o.k=='rn'){RN.rn=(RN.rn||0)+1;s='+1 Wandelrune'}else if(o.k=='el'){RN.elx=300;s='Das Glutelixier wirkt'}else if(o.k=='fl'){if(P){P.fl=P.flm||P.fl;P.hp=P.max}s='Flaschen und Leben gefüllt'}else if(o.k=='fs'){RN.ow.evf=1;s=giveR({fl:1})}
 snd(600,.2,'triangle',.06,1000);save();shopEvUI();var h=cls.querySelector('.vh small');if(h)h.innerHTML='Gekauft: <b style="display:inline;font-size:1em;color:#9fe8a0">'+(o.k=='w'?WP[o.id][0]:o.n)+'</b> · Deine XP: '+RN.xp}
var _xUH=uiHandle;uiHandle=function(v){if(state=='evs'){if(v=='evx'){go('play');return 1}if(v.slice(0,3)=='eb_'){evBuy(+v.slice(3));return 1}return 1}return _xUH(v)};
/* ---------- Zeichnen in der Welt ---------- */
function drawSelka(E){var x=E.x,y=E.y,oy=[];for(var i=0;i<8;i++)oy[i]=Math.round(Math.sin(T*2+i*.3)*(i<4?1:0));
 R(x-12,y+5,26,3,'rgba(0,0,0,.35)');R(x+5,y-1,10,7,'#4a3020');R(x+5,y-1,10,1,'#6a4a2a');R(x+6,y+5,2,2,'#1a100a');R(x+12,y+5,2,2,'#1a100a');R(x+7,y-5,6,4,'#6a4a7a');R(x+8,y-6,3,1,'#8a6a9a');
 sprite(NPCM,{h:'#3a2448',e:'#ffd24a',f:'#d8b090',r:'#2a1838'},x-8,y-11,2,false,null,oy,0,'#0a0a0e');
 var f=Math.floor(T*10)%2;R(x-10,y-4,1,4,'#3a2a1a');R(x-11,y-f,3,4,'#c07aff');R(x-10,y+1,1,2,'#fff0ff');addL(x-camX-10,y-camY+1,36,.9,'192,122,255',.22);
 if(Math.hypot(P.x-x,P.y-y)<70){var by=y-21+Math.round(Math.sin(T*4));R(x-3,by,7,7,'#0a0a0e');R(x-2,by+1,5,5,'#c07aff');R(x-1,by+2,3,3,'#fff0ff')}}
function drawPilgrim(E){var x=E.x,y=E.y,oy=[];for(var i=0;i<8;i++)oy[i]=Math.round(Math.sin(T*9+i)*.5);R(x-6,y+5,12,3,'rgba(0,0,0,.35)');
 sprite(NPCM,{h:'#a89870',e:'#222222',f:'#e0b890',r:'#7a6a4a'},x-8,y-11,2,false,null,oy,0,'#0a0a0e');R(x-9,y-19,18,3,'#0a0a0e');R(x-8,y-18,16,1,'#3a1010');R(x-8,y-18,Math.round(16*Math.max(0,E.hp)/100),1,E.hp<35?'#ff5a3a':'#7fe08a');
 if(Math.floor(T*3)%2){R(x-1,y-28,3,5,'#7fe08a');R(x-1,y-22,3,2,'#7fe08a')}addL(x-camX,y-camY,30,.6,'127,224,138',.14)}
function drawEcho(E){var o=E.o,c=MUT[E.mut].c;if(!vis(o.x,o.y,50))return;disc(o.x,o.y+4,24,ra(c,.1+.05*Math.sin(T*3)));cx.globalAlpha=.55+.15*Math.sin(T*3);try{drawFBw(o)}catch(er){}cx.globalAlpha=1;
 for(var i=0;i<5;i++){var a=T*2+i*1.256;R(o.x+Math.cos(a)*16,o.y-6+Math.sin(a)*9,2,2,c)}if(Math.random()<.3)pt.push({x:o.x+(Math.random()-.5)*20,y:o.y,vx:0,vy:-18,l:.8,c:c,s:1,nd:1});addL(o.x-camX,o.y-camY,44,.7,rgbOf(c),.2)}
function drawCrater(E){var x=E.x,y=E.y;if(E.fall>0){var p=1-E.fall/2.4;disc(x,y,Math.round(4+p*16),'rgba(255,224,122,'+(.06+.14*p)+')');return}
 disc(x,y,16,'rgba(24,16,10,.5)');disc(x,y,11,'rgba(10,8,6,.65)');for(var i=0;i<12;i++){var a=i/12*6.283;R(x+Math.cos(a)*15-1,y+Math.sin(a)*10-1,3,2,i%2?'#5a4630':'#3a2c1e')}
 var p2=.5+.5*Math.sin(T*5),ok=E.gd&&E.n>=E.need;R(x-1,y-8,3,10,'#ffe07a');R(x-3,y-4,7,3,'#ffe07a');R(x,y-7,1,8,'#ffffff');
 cx.fillStyle='rgba(255,224,122,'+(.08+.08*p2+(ok?.08:0))+')';cx.fillRect(x-2,y-70,5,68);addL(x-camX,y-camY-4,ok?56:36,1,'255,224,122',.26)}
function drawFall(E){var k=E.fall/2.4,hx=E.x+k*180,hy=E.y-k*280;for(var i=0;i<14;i++){var q=i*.035,x=hx+q*180*1.1,y=hy-q*280*1.1;R(x-1,y-1,i<3?3:2,i<3?3:2,i<2?'#ffffff':i<6?'#ffe07a':'rgba(255,180,80,'+(1-i/14).toFixed(2)+')')}addL(hx-camX,hy-camY,40,1,'255,224,122',.3)}
function drawEmbers(E){var i;for(i=0;i<E.em.length;i++){var m=E.em[i],p=1-m.t/1.1;disc(m.x,m.y,Math.round(3+p*5),'rgba(255,110,40,'+(.1+.2*p)+')');R(m.x-1,m.y-1,3,3,'rgba(255,200,120,'+(.3+.5*p)+')')}
 for(i=0;i<E.sh.length;i++){var s=E.sh[i],b=Math.floor(T*6+i)%2;if(s.t<2&&b)continue;R(s.x-1,s.y-2,3,5,'#ffb347');R(s.x-2,s.y-1,5,3,'#ffb347');R(s.x,s.y-1,1,3,'#fff0b0');addL(s.x-camX,s.y-camY,14,.6,'255,170,70',.2)}}
function drawEmFall(E){for(var i=0;i<E.em.length;i++){var m=E.em[i],h=m.t*90,x=m.x+m.t*24,y=m.y-h;R(x-1,y-1,3,3,'#fff0b0');R(x+2,y-5,2,2,'#ffb347');R(x+4,y-9,1,1,'#ff7a1f')}}
/* Phantom, Dieb, Nebelgeister */
var _xDE=drawE;drawE=function(e){if(e.ph){drawPh(e);return}if(e.wr){cx.globalAlpha=.68;_xDE(e);cx.globalAlpha=1;return}_xDE(e);
 if(e.th){var b=Math.floor(T*6)%2;R(e.x+4,e.y-4+b,4,5,'#ffb020');R(e.x+5,e.y-3+b,2,3,'#fff0b0');addL(e.x-camX,e.y-camY,24,.8,'255,170,60',.22)}};
function drawPh(e){var T0=ET[e.t],sc=3,ox=Math.round(e.x-4*sc),oy=Math.round(e.y-4*sc),of=[],i;for(i=0;i<8;i++)of[i]=Math.round(Math.sin(T*7+e.wk*.5+i*.6)*.6+(e.st=='wind'?(Math.random()-.5)*2:0));
 if(e.sp>0&&Math.floor(T*20)%2)return;disc(e.x,e.y+2,e.r+9,'rgba(255,30,40,'+(.07+.05*Math.sin(T*5))+')');R(e.x-e.r,e.y+e.r*.6,e.r*2,3,'rgba(0,0,0,.4)');
 sprite(T0.map,T0.pal,ox+(e.st=='dash'?2*(e.dx||0):0),oy,sc,e.fl>0,null,of,0,'#ff3b2f');
 if(Math.random()<.45)pt.push({x:e.x+(Math.random()-.5)*12,y:e.y+(Math.random()-.5)*10,vx:0,vy:-14,l:.5,c:Math.random()<.5?'#ff3b2f':'#4a0a14',s:1,nd:1});
 if(e.st=='wind'){R(e.x-1,e.y-e.r-14,3,6,'#ff3b2f');R(e.x-1,e.y-e.r-7,3,2,'#ff3b2f')}
 R(e.x-11,e.y-e.r-6,22,3,'#0a0a0e');R(e.x-10,e.y-e.r-5,20,1,'#300');R(e.x-10,e.y-e.r-5,Math.round(20*Math.max(0,e.hp)/e.max),1,'#ff3b2f');
 cx.font='bold 5px "Pixelify Sans",monospace';cx.textAlign='center';var n=e.nm||'Phantom';cx.fillStyle='#000';cx.fillText(n,e.x+1,e.y-e.r-8);cx.fillStyle='#ff9a9a';cx.fillText(n,e.x,e.y-e.r-9);cx.textAlign='left';
 addL(e.x-camX,e.y-camY,32,.5,'255,40,50',.2)}
var _xDB=drawBul;drawBul=function(){_xDB();try{if(OW&&EV){var D=EVD[EV.k];if(D.fig&&!(EV.y!=null&&P.y>=EV.y))D.fig(EV);if(D.sky)D.sky(EV)}else if(!OW&&B&&B.mut&&!B.off&&state=='play')mutAura()}catch(er){}};
var _xFU=fxUnder;fxUnder=function(){_xFU();try{if(OW&&EV){var D=EVD[EV.k];if(D.under)D.under(EV);if(D.fig&&EV.y!=null&&P.y>=EV.y)D.fig(EV)}}catch(er){}};
/* Licht: Blutmond, Nebel, Ewige Nacht */
var _xLP=lightPass;lightPass=function(amb){if(!(OW&&MODE=='world'&&RN)){_xLP(amb);return}var a=[amb[0],amb[1],amb[2],amb[3]],bm=EV&&EV.k=='blut',k=EV?evFade(EV):0;
 if(hasOath('nacht'))a=[a[0]*.5+6,a[1]*.5+6,a[2]*.5+22,Math.min(.8,a[3]+.3)];
 if(bm)a=[a[0]*(1-k)+70*k,a[1]*(1-k)+4*k,a[2]*(1-k)+12*k,Math.max(a[3],.42*k+a[3]*(1-k))];
 _xLP(a);if(bm)bloodOver(k);if(EV&&EV.k=='nebel')fogOver(k)};
function bloodOver(k){cx.globalCompositeOperation='multiply';cx.fillStyle='rgb(255,'+Math.round(255-110*k)+','+Math.round(255-100*k)+')';cx.fillRect(0,0,W,H);cx.globalCompositeOperation='source-over';
 var mx=Math.round(W*.6),my=LAND?20:24;cx.globalAlpha=k;disc(mx,my,13,'rgba(255,40,50,.1)');disc(mx,my,9,'rgba(255,60,60,.2)');disc(mx,my,6,'#b01822');R(mx-3,my-3,2,2,'#ff6a6a');R(mx+1,my+1,2,1,'#801018');cx.globalAlpha=1;
 if(Math.random()<.5)pt.push({x:camX+Math.random()*W,y:camY+H,vx:(Math.random()-.5)*6,vy:-(8+Math.random()*10),l:3,c:Math.random()<.5?'#a01020':'#ff3b4a',s:1,nd:1})}
function fogOver(k){var fx=P.x-camX,fy=P.y-camY-4,R0=Math.max(W,H),g=cx.createRadialGradient(fx,fy,20,fx,fy,R0*.62);g.addColorStop(0,'rgba(175,185,198,0)');g.addColorStop(.3,'rgba(170,180,194,'+(.55*k).toFixed(3)+')');g.addColorStop(1,'rgba(160,170,184,'+(.94*k).toFixed(3)+')');cx.fillStyle=g;cx.fillRect(0,0,W,H);
 for(var i=0;i<7;i++){var y=((i*53+T*5)%(H+40))-20,x=((i*97+T*(7+i*2))%(W+90))-45;cx.fillStyle='rgba(205,212,222,'+(.07*k).toFixed(3)+')';cx.fillRect(Math.round(x),Math.round(y),64,9)}}
/* Pfeil zum Ereignisort + Mutations-Anzeige im Kampf */
function evArrow(){var D=EVD[EV.k],t=evTgt(EV);if(!t)return;var sx=t.x-camX,sy=t.y-camY;if(sx>6&&sx<W-6&&sy>16&&sy<H-6)return;
 var c0=W/2,c1=H/2,dx=sx-c0,dy=sy-c1,m=Math.max(Math.abs(dx)/(W/2-10),Math.abs(dy)/(H/2-20))||1,ax=c0+dx/m,ay=c1+dy/m,a=Math.atan2(dy,dx),p=Math.floor(T*4)%2;
 cx.save();cx.translate(Math.round(ax),Math.round(ay));cx.rotate(a);cx.fillStyle='#000';cx.beginPath();cx.moveTo(8,0);cx.lineTo(-5,-6);cx.lineTo(-5,6);cx.closePath();cx.fill();cx.fillStyle=p?D.c:'#fff';cx.beginPath();cx.moveTo(6,0);cx.lineTo(-3,-4);cx.lineTo(-3,4);cx.closePath();cx.fill();cx.restore()}
function mutLabel(){var M=MUT[B.mut],t=M.n.toUpperCase()+'-MUTATION';cx.font='bold 5px "Pixelify Sans",monospace';cx.textAlign='center';cx.fillStyle='#000';cx.fillText(t,W/2+1,26);cx.fillStyle=M.c;cx.fillText(t,W/2,25);cx.textAlign='left'}
var _xHN=hudNew;hudNew=function(){_xHN();try{if(OW&&EV&&state=='play'&&!MAPO)evArrow();if(!OW&&B&&B.mut&&!B.off&&B.D!==WDB)mutLabel()}catch(er){}};
var _xDM=drawMap;drawMap=function(){_xDM();try{var ms=LAND?H-18:Math.min(W-6,Math.round(H*.55)),x0=LAND?6:Math.round((W-ms)/2),y0=LAND?14:12,sc=ms/WN;
 LDR.forEach(function(o){R(x0+o.x/8*sc-1,y0+o.y/8*sc-1,3,3,RARC[rar(o.id)]||'#9fe8ff')});
 if(!EV)return;var t=evTgt(EV);if(!t)return;var c=EVD[EV.k].c,X=x0+t.x/8*sc,Y=y0+t.y/8*sc,p=Math.floor(T*4)%2;R(X-4,Y-4,9,9,'#000');R(X-3,Y-3,7,7,p?c:'#fff');R(X-1,Y-1,3,3,c)}catch(er){}};
/* Ereignis-Anzeige (oben links unter der Karte) */
function evChip(){if(!EVCE){EVCE=document.createElement('div');EVCE.id='evc';cv.parentNode.appendChild(EVCE)}
 var on=!!(EV&&OW&&state=='play'&&!MAPO&&MODE=='world');if(!on){if(EVCE.style.display!='none')EVCE.style.display='none';return}
 var D=EVD[EV.k],h='<b>'+(EV.nm||D.n)+'</b> <span>'+fmt(Math.max(0,EV.t))+'</span><br><small>'+(D.g?D.g(EV):'')+'</small>';if(EVCE._h!==h){EVCE._h=h;EVCE.innerHTML=h}
 if(EVCE._c!==D.c){EVCE._c=D.c;EVCE.style.setProperty('--c',D.c)}if(EVCE.style.display!='block')EVCE.style.display='block';
 var fs=Math.max(10,(LAND?3.1:3.3)*S)+'px',tp=(mp&&mp.offsetHeight?mp.offsetTop+mp.offsetHeight+3*S:46*S)+'px',lf=(2*S)+'px';if(EVCE._f!==fs){EVCE._f=fs;EVCE.style.fontSize=fs}if(EVCE._t!==tp){EVCE._t=tp;EVCE.style.top=tp}if(EVCE._l!==lf){EVCE._l=lf;EVCE.style.left=lf}}
/* ---------- Mutierte Bosse (Neues Spiel+ und Echos) ---------- */
var MUT={frost:{n:'Frost',c:'#9fe8ff'},feuer:{n:'Glut',c:'#ff7a1f'},schatten:{n:'Schatten',c:'#b07aff'},sturm:{n:'Sturm',c:'#ffe14a'},blut:{n:'Blut',c:'#ff3b4a'}};
var MSIG={
 frost:{n:'Frostnova',w:.8,g:function(p2){Wv(B.x,B.y,80,22,'170,230,255');later(.5,function(){Wv(B.x,B.y,95,20,'200,240,255')});for(var i=0;i<(p2?8:6);i++){var a=i/(p2?8:6)*6.283;Pj({x:B.x,y:B.y,vx:Math.cos(a)*80,vy:Math.sin(a)*80,r:3,dm:16,sk:'ice',col:'190,240,255',l:2})}return 1.4}},
 feuer:{n:'Feuersbrunst',w:.8,g:function(p2){var a0=aimP();for(var i=0;i<(p2?7:5);i++)(function(i){later(i*.12,function(){var a=a0+(i-2)*.35;Zn({x:cX(B.x+Math.cos(a)*50),y:cY(B.y+Math.sin(a)*50),r:14,t:.45,dm:22,ln:2,col:'255,110,30'})})})(i);return 1.3}},
 schatten:{n:'Schattenstoß',w:.6,g:function(p2){var n=p2?2:1;for(var j=0;j<n;j++)later(j*.7,function(){var a=aimP(),tx=cX(P.x+Math.cos(a)*30),ty=cY(P.y+Math.sin(a)*30);Zn({x:P.x,y:P.y,r:16,t:.55,dm:24,col:'176,122,255'});later(.55,function(){ghB();B.x=tx;B.y=ty;shake=4})});return 1+n*.6}},
 sturm:{n:'Gewitterzorn',w:.7,g:function(p2){for(var i=0;i<(p2?8:6);i++)later(i*.18,function(){Zn({x:cX(P.x+(Math.random()-.5)*30),y:cY(P.y+(Math.random()-.5)*30),r:10,t:.5,dm:20,col:'255,240,120'})});return 1.5}},
 blut:{n:'Blutsog',w:.8,g:function(p2){SGX.push({k:'f',x:B.x,y:B.y,s:40,t:1.2});Zn({x:B.x,y:B.y,r:p2?40:34,t:1.2,dm:26,col:'210,20,40'});return 1.6}}};
function mutAssign(){RN.mut={};var n=RN.ng||0;if(n<1)return;var p=Math.min(.8,.3+.15*(n-1)),r=srng((((RN.ow&&RN.ow.seed)|0)^0x77aa11)>>>0),ks=Object.keys(MUT),ids={};
 WBA.forEach(function(a){if(a.ix!=3||n>=2)ids[a.ix]=1});WFB.forEach(function(f){ids[f.ix]=1});
 Object.keys(ids).sort(function(a,b){return a-b}).forEach(function(ix){if(r()<p)RN.mut[ix]=ks[Math.floor(r()*ks.length)]})}
function mutApply(){if(MODE!='world'||!RN||!RN.ow||!RN.ow.f||!B||B.off||!B.D)return;var f=RN.ow.f;if(f.id=='arena')return;var m=null;
 if(f.id=='echo'&&EVF)m=EVF.mut;else if(RN.mut&&RN.mut[B.ix]&&f.id!='sb')m=RN.mut[B.ix];
 if(hasOath('eisen')){B.hp*=1.5;B.max*=1.5;B.pm*=1.5}if(f.id=='echo'){B.hp*=1.15;B.max*=1.15;B.pm*=1.15;B.f*=1.3}
 if(!m||!MUT[m])return;B.mut=m;B.hp*=1.25;B.max*=1.25;B.pm*=1.25;B.f*=1.6;B.mx=(SIG[B.ix]||[]).concat([MSIG[m]]);B.mtk=2.5;
 if(ov.innerHTML&&state=='play')ov.innerHTML+='<br><span style="color:'+MUT[m].c+'">'+MUT[m].n.toUpperCase()+'-MUTATION</span>';tip('mu')}
var _xRS=reset;reset=function(k,kp){_xRS(k,kp);try{mutApply()}catch(er){}};
function mutTick(dt){if(OW||!B||B.off||!B.mut||state!='play'||adm||pz)return;var m=B.mut;
 if(m=='schatten'&&B.st=='rec')B.t-=dt*.25;
 if(m=='feuer'){B.mfk=(B.mfk||0)-dt;if(B.mfk<=0){B.mfk=.9;SGH=0;Zn({x:B.x,y:B.y+4,r:9,t:.4,dm:12,ln:2.4,col:'255,110,30'})}}
 B.mtk-=dt;if(B.mtk>0)return;SGH=0;
 if(m=='frost'){B.mtk=7;Wv(B.x,B.y,70,18,'170,230,255')}
 else if(m=='sturm'){B.mtk=3.4;Zn({x:P.x,y:P.y,r:11,t:.8,dm:20,col:'255,240,120'})}
 else if(m=='schatten'){B.mtk=6+Math.random()*2;if(B.st=='rec'){var a=Math.random()*6.283;ghB();B.x=cX(P.x+Math.cos(a)*48);B.y=cY(P.y+Math.sin(a)*48);burst(B.x,B.y,14,'#b07aff',80);snd(900,.15,'sine',.05,200)}}
 else if(m=='blut'){B.mtk=6;Zn({x:B.x,y:B.y,r:26,t:.9,dm:16,col:'210,20,40'})}
 else B.mtk=5}
function mutAura(){var c=MUT[B.mut].c,rr=(B.r||10)+5;for(var i=0;i<6;i++){var q=T*2.2+i*1.047;R(B.x+Math.cos(q)*rr,B.y-4+Math.sin(q)*rr*.5,2,2,c)}if(Math.random()<.3)pt.push({x:B.x+(Math.random()-.5)*rr*2,y:B.y+(Math.random()-.5)*rr,vx:0,vy:-16,l:.6,c:c,s:1,nd:1})}
function mutMark(f){var m=RN&&RN.mut&&RN.mut[f.ix];if(!m||!MUT[m])return;var c=MUT[m].c,x=f.bx||f.x,y=f.by||f.y;disc(x,y+4,28,ra(c,.1+.06*Math.sin(T*4)));for(var i=0;i<6;i++){var a=T*1.5+i*1.047;R(x+Math.cos(a)*19-1,y-6+Math.sin(a)*10-1,3,3,'#000');R(x+Math.cos(a)*19,y-6+Math.sin(a)*10,2,2,c)}if(Math.random()<.25)pt.push({x:x+(Math.random()-.5)*24,y:y,vx:0,vy:-16,l:.7,c:c,s:1,nd:1});addL(x-camX,y-camY,40,.5,rgbOf(c),.18)}
var _xFB=drawFBw;drawFBw=function(f){if(f.id!='echo')try{mutMark(f)}catch(er){}_xFB(f)};
var _xAB=drawABw;drawABw=function(a){try{mutMark(a)}catch(er){}_xAB(a)};
/* Echo-Sieg */
var _xFW=fightWon;fightWon=function(){var f=RN.ow&&RN.ow.f;if(!f||f.id!='echo'){_xFW();return}
 var L=['<b>ECHO BEZWUNGEN</b>',B.D.n+(B.mut?' · <span style="color:'+MUT[B.mut].c+'">'+MUT[B.mut].n+'</span>':''),'<small>+'+RN.gx+' XP</small>'],bx=evRw(.8);RN.xp+=bx;L.push('<small>Echo-Bonus: +'+bx+' XP</small>');
 RN.rn=(RN.rn||0)+2;L.push('<span style=color:#9fe8ff>+2 Wandelrunen</span>');var id=rndW(rollRar(2));if(id)L.push(addW(id));
 RN.drop=null;RN.ow.ps={hp:P.hp,fp:P.fp,fl:P.fl};EVF=null;save();go('loot');ov.innerHTML='<div style="line-height:1.45">'+L.join('<br>')+'</div>'};
/* ---------- Ticks, Tipps, Stil ---------- */
var _xAT=admTick;admTick=function(dt){_xAT(dt);try{evTick(dt)}catch(er){}try{mutTick(dt)}catch(er){}try{evChip()}catch(er){}};
TIPS.ev='<b>Ereignis!</b> Ereignisse sind zeitlich begrenzt. Oben links stehen Ziel und Restzeit, ein Pfeil und die Karte zeigen den Ort.';
TIPS.mu='<b>Mutierter Boss!</b> Er kennt eine neue Attacke und hat eine besondere Kraft – dafür gibt er viel mehr XP.';
(function(){var st=document.createElement('style');st.textContent=
'#evc{position:absolute;z-index:5;pointer-events:none;display:none;font-family:"Pixelify Sans",monospace;color:#f1e7d0;background:rgba(14,10,16,.86);border:1px solid rgba(255,255,255,.07);border-left:3px solid var(--c,#d4a73a);padding:.3em .6em .35em;line-height:1.25;white-space:nowrap;text-shadow:1px 1px 0 #000;box-shadow:0 .2em .8em rgba(0,0,0,.5)}'+
'#evc b{color:var(--c,#ffd24a);letter-spacing:.05em}#evc span{opacity:.9}#evc small{opacity:.82;font-size:.86em}'+
'#ov .evb{display:flex;flex-direction:column;align-items:center;gap:.12em;animation:evin .55s ease-out;padding:0 .6em;max-width:92%}'+
'#ov .evb i{font-style:normal;font-size:.62em;letter-spacing:.45em;text-transform:uppercase;color:#d8c8a0;opacity:.85}'+
'#ov .evb b{font-size:1.5em;letter-spacing:.08em;text-transform:uppercase;color:var(--c,#ffd24a);text-shadow:0 0 .6em var(--c,#ffd24a),2px 2px 0 #000}'+
'#ov .evb span{font-size:.85em;font-weight:400}#ov .evb small{font-size:.72em;font-weight:400;opacity:.88}'+
'#ov.evm{padding-top:60%}body.land #ov.evm{padding-top:4.5%}'+
'@keyframes evin{0%{opacity:0;transform:scale(1.3)}100%{opacity:1;transform:none}}';document.head.appendChild(st)})();
