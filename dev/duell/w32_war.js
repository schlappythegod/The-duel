/* ===================== VÖLKER & KRIEGE: OGER · MONDGEBORENE · STERNGEBORENE · KIRCHENHEER · ADEL · ANSEHEN ===================== */
/* ---------- Neue Völker ---------- */
ET.wolfk={n:'Wolfsblut-Krieger',ai:'c',hp:6,spd:40,dmg:15,r:7,xp:30,map:mir(['.w..','.ww.','wwww','wwew','.aaa','faaa','.a.a','.k.k']),pal:{w:'#7a7a86',e:'#ffe14a',a:'#5a3a24',f:'#9a9aa6',k:'#2a2a2e'}};
ET.horn={n:'Hornrufer',ai:'r',proj:'o',hp:4,spd:22,dmg:11,r:6,xp:28,map:mir(['h...','.h..','..ff','.fef','.rrr','rrgr','rrrr','.r.r']),pal:{h:'#d8c8a0',f:'#8a7a6a',e:'#9fe8ff',r:'#2a3a5a',g:'#c8d8ff'}};
ET.ogre={n:'Oger',ai:'m',hp:20,spd:16,dmg:26,r:9,xp:60,rng:18,big:1,map:mir(['..hh','.hhh','.heh','.htt','sbbb','sbbb','.bbb','.f.f']),pal:{h:'#7a8a62',e:'#ff4030',t:'#e8e2cc',s:'#6a7a52',b:'#5a4030',f:'#2a1a10'}};
ET.sspae={n:'Sternspäher',ai:'s',hp:3,spd:44,dmg:9,r:5,xp:22,map:mir(['...c','..cw','.cww','cwew','.cww','..cw','...c','....']),pal:{c:'#5a4aff',w:'#c8d0ff',e:'#ffffff'}};
ET.leere={n:'Leerenwandler',ai:'r',proj:'o',hp:6,spd:18,dmg:14,r:7,xp:34,map:mir(['...v','..vv','.vvv','.vvs','.vvv','vvvv','vvvv','v.vv']),pal:{v:'#161028',s:'#f0e0ff'}};
ET.fsold={n:'Flammensoldat',ai:'m',hp:5,spd:26,dmg:13,r:6,xp:24,rng:16,map:mir(['...p','..hh','.hhe','..hh','gttt','gttt','.t.t','.k.k']),pal:{p:'#ff7a1f',h:'#9a9aa6',e:'#1a1a22',t:'#a02020',g:'#ffd24a',k:'#1a120a'}};
ET.farm={n:'Armbrustschütze',ai:'r',proj:'a',hp:4,spd:22,dmg:11,r:6,xp:22,map:mir(['..hh','.hhh','.hef','..ff','bttt','bttt','b.tt','.k.k']),pal:{h:'#9a9aa6',e:'#222222',f:'#e0b890',t:'#a02020',b:'#6a4a2a',k:'#1a120a'}};
ET.asas={n:'Stiller',ai:'c',hp:4,spd:46,dmg:14,r:6,xp:28,map:mir(['..gg','.ggg','.gee','..gg','.ggg','gggg','.g.g','.k.k']),pal:{g:'#5a5a60',e:'#c8c8c8',k:'#1a1a1a'}};
ET.asch={n:'Aschenschütze',ai:'r',proj:'a',hp:4,spd:24,dmg:11,r:6,xp:24,map:ET.archer.map,pal:{g:'#4a4a50',e:'#c8c8c8',f:'#a89888',b:'#3a3a3a',k:'#1a1a1a'}};
ET.kult={n:'Sternkultist',ai:'r',proj:'o',hp:3,spd:20,dmg:10,r:6,xp:20,map:ET.mage.map,pal:{h:'#1a1a2a',e:'#c8d8ff',f:'#d8c8b8',r:'#2a2a4a'}};
ET.msold={n:'Gardist von Morn',ai:'m',hp:6,spd:24,dmg:14,r:7,xp:26,rng:15,map:ET.knight.map,pal:{a:'#2a2a34',e:'#c8d8ff',k:'#0a0a10',g:'#c8c8e0'}};
/* Heerführer */
ET.gen_k={n:'Graf Edric',ai:'m',hp:9,spd:26,dmg:18,r:7,xp:60,rng:16,map:ET.knight.map,pal:{a:'#c8a040',e:'#ff4030',k:'#3a1a0a',g:'#a02020'}};
ET.gen_m={n:'Sharka',ai:'c',hp:8,spd:44,dmg:17,r:7,xp:60,map:ET.wolfk.map,pal:{w:'#d8d8e0',e:'#9fe8ff',a:'#3a2a3a',f:'#e8e8f0',k:'#2a2a2e'}};
ET.gen_o={n:'Grumrak',ai:'m',hp:16,spd:18,dmg:30,r:10,xp:80,rng:20,big:1,map:ET.ogre.map,pal:{h:'#5a6a48',e:'#ffd24a',t:'#fff0c0',s:'#4a5a3a',b:'#8a6a3a',f:'#1a0a04'}};
ET.gen_s={n:'Herold aus Glas',ai:'r',proj:'o',hp:8,spd:22,dmg:16,r:7,xp:70,map:ET.leere.map,pal:{v:'#7a8aff',s:'#ffffff'}};
ET.gen_n={n:'Herzogin Ilvara',ai:'r',proj:'o',hp:7,spd:22,dmg:15,r:6,xp:70,map:ET.mage.map,pal:{h:'#0a0a14',e:'#e0e0ff',f:'#f0e0d8',r:'#3a3a5a'}};
ET.gen_a={n:'Vater Sedrin',ai:'c',hp:7,spd:44,dmg:16,r:6,xp:70,map:ET.asas.map,pal:{g:'#8a8a90',e:'#ffffff',k:'#1a1a1a'}};
/* Waffen der Heerführer */
Object.assign(WP,{gv1:['Valcrests Glutschwert','gs',3.4,.78,48,'fire','#ff9a3a','s'],gv2:['Mondzahn','dg',1.6,.2,28,'frost','#c8e8ff','d'],gv3:['Felsfausts Keule','hm',4,1,42,'','#8a7a5a','s'],
 gv4:['Heroldsprisma','st',2,.48,0,'light','#c8c0ff','i'],gv5:['Morns Schleier','sc',2.6,.45,46,'blood','#c8c8e0','d'],gv6:['Der Graue Faden','sw',2.6,.36,40,'','#9a9aa0','d']});
['gv1','gv2','gv3','gv4','gv5','gv6'].forEach(function(id){RARM[id]='e'});WNM=null;
Object.assign(WLORE,{gv1:'Das Schwert des Grafen Edric. Es brennt mit dem Gebet seines Trägers – und erlischt, wenn er zweifelt.',gv2:'Ein Reißzahn der Wolfsmutter Sharka, in Silber gefasst. Ihr Geschenk an Freunde des Rudels.',
 gv3:'Grumraks Keule, gespickt mit Rüstungsteilen gefressener Ritter. Unhandlich. Unaufhaltsam.',gv4:'Der Stab des Herolds aus Glas. In seinem Inneren dreht sich ein winziger Sternhimmel – in die falsche Richtung.',
 gv5:'Die Sichel der Herzogin. Am Griff ein Medaillon mit einem Glassplitter, der im Dunkeln singt.',gv6:'Die Klinge des Grauen Abts. Sie ist vollkommen glanzlos – damit man sie von den Sternen aus nicht sieht.'});
Object.assign(UNQ,{gv1:{n:'Läuterung',f:function(w,f,T){for(var k=0;k<5;k++)(function(k){skLater(k*.08,function(){var x=P.x+Math.cos(f)*(12+k*13),y=P.y+Math.sin(f)*(12+k*13);pillar(x,y,'255,150,60',8);hitAt(x,y,15,w,.8)})})(k)}},
 gv2:{n:'Rudelsprung',f:function(w,f,T){for(var j=0;j<3;j++)(function(j){skLater(j*.16,function(){var a=Math.atan2(T.y-P.y,T.x-P.x)+(j-1)*.9;dashTo(T.x-Math.cos(a)*(T.r+10),T.y-Math.sin(a)*(T.r+10),'#c8e8ff');hitAt(T.x,T.y,12,w,.7)})})(j)}},
 gv3:{n:'Schlundhieb',f:function(w,f,T){shake=9;crack(P.x,P.y,12,44,1);rings.push({x:P.x,y:P.y,l:.35,big:1});hitAt(P.x+Math.cos(f)*18,P.y+Math.sin(f)*18,40,w,2.4)}},
 gv4:{n:'Sternbild',f:function(w,f,T){for(var k=0;k<6;k++){var a=k*1.047;shoot(w,a,.6,110,{l:.9,wv:1})}skLater(.3,function(){for(var k=0;k<6;k++)shoot(w,k*1.047+.52,.6,110,{l:.9})})}},
 gv5:{n:'Silberschnitt',f:function(w,f,T){shoot(w,f,1.2,130,{pi:1,l:1});P.hp=Math.min(P.max,P.hp+P.max*.05);P.inv=Math.max(P.inv,.3)}},
 gv6:{n:'Stille',f:function(w,f,T,bd,c){dashTo(T.x+Math.cos(f)*(T.r+10),T.y+Math.sin(f)*(T.r+10),'#9a9aa0');hitAt(T.x,T.y,14,w,2.2);if(B&&!B.off)B.stun=Math.max(B.stun||0,.5)}}});
/* ---------- Fraktionen ---------- */
var FAC={kirche:{s:'Flamme',n:'Heer der Flamme',c:'#ff9a3a',b:['#a02020','#ffd24a'],u:['fsold','fsold','farm'],g:'gen_k',gn:'Graf Edric von Valcrest',gl:'a5',gw:'gv1',rel:'Kirche der Ersten Flamme',vl:'v6'},
 mond:{s:'Mond',n:'Mondgeborene',c:'#9fd8ff',b:['#1a2a4a','#c8e8ff'],u:['wolfk','wolfk','horn'],g:'gen_m',gn:'Sharka Mondzahn',gl:'a7',gw:'gv2',rel:'Mondglaube',vl:'v1'},
 oger:{s:'Oger',n:'Clan Felsfaust',c:'#a8b878',b:['#3a3020','#c8b890'],u:['ogre','ogre','wolf'],g:'gen_o',gn:'Grumrak Felsfaust',gl:'a8',gw:'gv3',rel:'Der Große Schlund',vl:'v3'},
 stern:{s:'Sterne',n:'Sternenschar',c:'#b0a0ff',b:['#0a0a1a','#c8c8ff'],u:['sspae','leere','kult'],g:'gen_s',gn:'Der Herold aus Glas',gl:'a9',gw:'gv4',rel:'Sternenkult',vl:'v4'},
 morn:{s:'Morn',n:'Haus Morn',c:'#d8d8f0',b:['#0a0a10','#e0e0f0'],u:['msold','msold','kult'],g:'gen_n',gn:'Herzogin Ilvara von Morn',gl:'a6',gw:'gv5',rel:'Sternenkult (heimlich)',vl:'v9'},
 asche:{s:'Asche',n:'Orden der Asche',c:'#b8b8b8',b:['#3a3a3a','#d8d8d8'],u:['asas','asas','asch'],g:'gen_a',gn:'Vater Sedrin, der Graue Abt',gl:'a10',gw:'gv6',rel:'Orden der Asche',vl:'v7'}};
var WARS=[{a:'kirche',b:'mond',n:'Der Mondkrieg',l:['w2','g6','w7']},{a:'kirche',b:'stern',n:'Sternenkreuzzug',l:['w3','g6','w7']},{a:'oger',b:'mond',n:'Klauen gegen Keulen',l:['w6','w7']},
 {a:'kirche',b:'morn',n:'Fehde der Häuser',l:['w4','a1','a2','w7']},{a:'stern',b:'oger',n:'Invasion aus den Sternen',l:['w3','w7']},{a:'asche',b:'kirche',n:'Die Stille Klinge',l:['g3','g6','w7']},
 {a:'morn',b:'mond',n:'Die Silberjagd',l:['a2','g6','w7']},{a:'asche',b:'stern',n:'Asche gegen Sterne',l:['g3','g2','w7']}];
var GTALK={kirche:{mond:'Die Bestien haben meine Söhne zerrissen. Heute brennt ihr Wald. Kämpfst du für das Licht, Aschenritter?',stern:'Glas und Gesang – Teufelswerk! Jeder Stern, der fällt, ist ein Dämon. Hilf mir, sie zurück in den Himmel zu schicken.',morn:'Morn betet mit gespaltener Zunge. Am Ascherand haben sie uns verraten. Heute zahlen sie.',asche:'Mörder des Lichts! Sie haben das Erste Feuer gelöscht. Wer ihnen hilft, brennt mit ihnen.'},
 mond:{kirche:'Sie haben Iluns Baum verbrannt, mit unseren Kindern darin. Riechst du die Asche an ihren Klingen? Das sind wir.',oger:'Die Steinmäuler fressen unsere Toten. Hilf dem Rudel, Funke – der Mond vergisst keinen Freund.',morn:'Die Silberhunde jagen unsere Hörner für ihren Sternenkult. Nimm ihnen die Klingen.'},
 oger:{mond:'Du riechst nach Feuer, kleines Fleisch. Hilf Grumrak, dann frisst Grumrak dich zuletzt. Wolf schmeckt nach Mond.',stern:'Glasleute schmecken nach nichts. Aber sie bringen den Schlund. Zerschlag sie, kleines Fleisch!'},
 stern:{kirche:'Ihr Lichtvater … wie niedlich. Sie beten zu unserem Hirten und wissen es nicht einmal. Hilf uns, ihnen die Augen zu öffnen.',oger:'Diese Fresser wollen die Herde verschlingen, bevor der Hirte sie schert. Das darf nicht sein, kleiner Funke.',asche:'Die Grauen verstecken die Welt im Dunkeln. Aber der Hirte findet jede Weide. Hilf uns, und er findet dich zuletzt.'},
 morn:{kirche:'Valcrest nennt mich Ketzerin. Dabei bete ich nur zu jemandem, der wirklich zuhört. Steh an meiner Seite, und Haus Morn wird es nicht vergessen.',mond:'Hörner von Hornrufern singen, wenn man sie poliert. Meine Herrin am Himmel liebt Gesang. Hilf mir bei der Jagd.'},
 asche:{kirche:'Jedes Feuer ruft etwas. Diese Priester tragen Fackeln, als wären es Gebete. Hilf uns, sie zu löschen, bevor es zu spät ist.',stern:'Das Glas singt dem Hunger ein Wiegenlied. Zerschlag es. Lass die Welt dunkel und still.'}};
var FTIT={kirche:['Knappe der Flamme','Ritter der Flamme','Paladin von Valcrest'],mond:['Mondfreund','Rudelbruder','Iluns Erwählter'],oger:['Redendes Fleisch','Felsfaust-Freund','Großer Fresser'],
 stern:['Gesehener','Sternenkind','Herold der Herde'],morn:['Gast des Hauses Morn','Vertrauter der Herzogin','Graf von Morn'],asche:['Stiller Bruder','Graue Klinge','Hand des Abts']};
function fav(f){return (RN&&RN.fav&&RN.fav[f])||0}
function favRank(f){var v=fav(f);return v>=20?3:v>=12?2:v>=6?1:0}
function favAdd(f,d,L){RN.fav=RN.fav||{};RN.frk=RN.frk||{};var o=favRank(f);RN.fav[f]=fav(f)+d;var n=favRank(f);
 if(n>o&&n>(RN.frk[f]||0)){RN.frk[f]=n;var t=FTIT[f][n-1],g='';if(n==1){RN.rn=(RN.rn||0)+1;g='+1 Wandelrune'}else if(n==2){g=addW(FAC[f].gw).replace(/<br>/g,' ')}else{var xp=Math.round(cost()*1.5);RN.xp+=xp;g='+'+xp+' XP'}
  if(L)L.push('<span style="color:'+FAC[f].c+'">Neuer Titel: '+t+'</span><br><small>'+g+'</small>')}}
/* ---------- Die Schlacht ---------- */
var WARP=[];
function warAlive(E,f){var s=E.sd[f],n=0;s.u.forEach(function(e){if(e.hp>0&&EN.indexOf(e)>=0)n++});var g=s.g&&s.g.hp>0&&EN.indexOf(s.g)>=0;return{n:n,g:g,t:n+(g?1:0)}}
function warFoe(E,f){return f==E.w.a?E.w.b:E.w.a}
EVD.krieg={n:'Schlacht',c:'#e05a3a',x:'Wähle eine Seite – oder keine',endT:'Die Heere ziehen sich zurück',d:200,w:18,
 st:function(E){var L=WARS.filter(function(w){return !(w.a==EVLW||w.b==EVLW)}),w=L[Math.floor(Math.random()*L.length)],p=evSpot(170,260);if(!p)return 0;EVLW=w.a;
  E.x=p.x;E.y=p.y;E.w=w;E.nm=w.n;E.s=FAC[w.a].n+' gegen '+FAC[w.b].n;E.sd={};E.side=null;E.host={};E.kp=0;var an=Math.random()*6.283,ax=Math.cos(an),ay=Math.sin(an),tr=evTier(1),n=4+Math.min(3,evTier(0));
  [w.a,w.b].forEach(function(f,si){var s=si?1:-1,c0=p.x+ax*40*s,c1=p.y+ay*40*s,F=FAC[f];E.sd[f]={u:[],g:null,k:0};
   for(var i=0;i<n;i++){var q=evNear(c0+(Math.random()-.5)*34,c1+(Math.random()-.5)*34),e=evE(F.u[i%F.u.length],q.x,q.y,tr,0,{war:1,wf:f,ag:0,sp:.3});E.sd[f].u.push(e)}
   var gq=evNear(c0+ax*16*s,c1+ay*16*s),g=evE(F.g,gq.x,gq.y,tr,1,{war:1,wf:f,gen:1,nm:F.gn,sp:.3});g.hp*=1.8;g.max=g.hp;E.sd[f].g=g;var sq=evNear(c0+ax*26*s,c1+ay*26*s);E.sd[f].bx=sq.x;E.sd[f].by=sq.y});
  E.s+=' · '+FAC[w.a].rel+' gegen '+FAC[w.b].rel;return 1},
 up:function(E,dt){if(!E.kp&&Math.hypot(P.x-E.x,P.y-E.y)<300){E.kp=1;snd(98,1.6,'sawtooth',.07,92);setTimeout(function(){snd(131,1.2,'sawtooth',.06,128)},500)}if(!E.kp)return;var a=warAlive(E,E.w.a),b=warAlive(E,E.w.b),win=null;
  if(a.t==0||(!a.g&&a.n<=1&&b.t>2))win=E.w.b;else if(b.t==0||(!b.g&&b.n<=1&&a.t>2))win=E.w.a;if(win||(a.t==0&&b.t==0))warEnd(E,win)},
 kill:function(E,e){if(e.war&&E.sd[e.wf]){E.sd[e.wf].k++;if(E.side)favAdd(e.wf,e.gen?-2:-.5)}},
 under:function(E){for(var f in E.sd){var o=E.sd[f],F=FAC[f];if(!o.bx||!vis(o.bx,o.by,30))continue;var w=Math.round(Math.sin(T*2.4+o.bx)*1.5);R(o.bx-3,o.by+2,7,2,'rgba(0,0,0,.35)');R(o.bx,o.by-24,1,27,'#4a2a12');R(o.bx-1,o.by-25,3,2,'#c8a040');
  R(o.bx+1,o.by-23,9+w,12,F.b[0]);R(o.bx+1,o.by-11,6+w,3,F.b[0]);R(o.bx+4,o.by-20,3+(w>0?1:0),5,F.b[1]);addL(o.bx-camX,o.by-camY-14,26,.5,rgbOf(F.c),.14)}},
 act:function(E){if(E.side)return null;for(var f in E.sd){var g=E.sd[f].g;if(g&&g.hp>0&&Math.hypot(P.x-g.x,P.y-g.y)<24)return{k:'ev',t:'Sprechen · '+FAC[f].gn.split(',')[0],o:g}}return null},
 use:function(E){var g=null;for(var f in E.sd){var q=E.sd[f].g;if(q&&q.hp>0&&Math.hypot(P.x-q.x,P.y-q.y)<24)g=q}if(g)warTalk(E,g)},
 g:function(E){var a=warAlive(E,E.w.a),b=warAlive(E,E.w.b);return FAC[E.w.a].s+' '+a.t+' · '+FAC[E.w.b].s+' '+b.t+(E.side?' · du: '+FAC[E.side].s:' · wähle eine Seite')}};
var EVLW='';
function warSide(E,f,talk){if(E.side==f)return;E.side=f;E.host[warFoe(E,f)]=1;var F=FAC[f];if(!talk)evMsg(evBan(F.c,'Du kämpfst für '+F.n,'Ihre Feinde sind jetzt deine Feinde'),2.2);snd(400,.4,'triangle',.06,800);loreAdd(F.gl,1)}
function warEnd(E,win){var L=[],F=win?FAC[win]:null;
 E.w.l.forEach(function(k){loreAdd(k,1)});RN.wars=(RN.wars||0)+1;
 if(!win){evEnd(1,evBan('#e05a3a','Keine Überlebenden','Beide Heere sind gefallen'));return}
 if(E.side==win){var xp=evRw(.7);RN.xp+=xp;L.push('+'+xp+' XP');favAdd(win,3,L);favAdd(warFoe(E,win),-2);var g=E.sd[win].g;
  if(g&&g.hp>0){loreAdd(F.gl,1);if(Math.random()<.35){var s=addW(F.gw);L.push(s.split('<br>')[0]+' – ein Geschenk des Heerführers')}else{RN.rn=(RN.rn||0)+1;L.push('<span style=color:#9fe8ff>+1 Wandelrune</span>')}}
  if(win=='mond'&&!(RN.mtr&&RN.mtr[2])){RN.mtr=RN.mtr||{};RN.mtr[2]=1;L.push('<span style=color:#c8e8ff>Sharka schenkt dir eine Träne des Mondes</span>');if(Object.keys(RN.mtr).length>=2)loreAdd('s5',1)}
  if(Math.random()<.4){var fr=['f11','f12','f13','f14'].filter(function(k){return !loreHas(k)});if(fr.length)loreAdd(fr[0],1)}
  evEnd(1,evBan(F.c,F.n+' siegt',L.join('<br>')))}
 else if(E.side){favAdd(win,-1);evEnd(0,evBan('#a89a8a','Deine Seite ist gefallen',F.n+' hält das Feld'))}
 else if(E.host[E.w.a]&&E.host[E.w.b]){var x2=evRw(1);RN.xp+=x2;favAdd(E.w.a,-2);favAdd(E.w.b,-2);evEnd(1,evBan('#c03a2a','Schlächter beider Heere','+'+x2+' XP · beide Seiten werden sich erinnern'))}
 else evEnd(0,evBan(F.c,F.n+' siegt','Du hast nur zugesehen'))}
function warTalk(E,g){var f=g.wf,F=FAC[f],fo=warFoe(E,f),q=(GTALK[f]&&GTALK[f][fo])||'Kämpf an unserer Seite.',r=favRank(f);loreAdd(F.gl,1);go('evs');cls.className='vx';
 cls.innerHTML='<div class=vh><b>'+F.gn+'</b><small>'+F.n+' · '+F.rel+(r?' · dein Titel: '+FTIT[f][r-1]:'')+'</small></div><div class=lpg><i>'+E.nm+'</i><p>„'+q+'“</p></div>'+
  '<button class=w data-k=wt_j style="border-color:'+F.c+'"><b>Für '+F.n+' kämpfen</b><br><small>Gegen '+FAC[fo].n+' · '+FAC[fo].rel+'</small></button><button class=w data-k=wt_x>Zurück</button>';WTG2=g}
var WTG2=null;
var _kwUH=uiHandle;uiHandle=function(v){if(state=='evs'&&(v=='wt_j'||v=='wt_x')){if(v=='wt_j'&&EV&&EV.k=='krieg'&&WTG2)warSide(EV,WTG2.wf,1);go('play');if(v=='wt_j'&&WTG2)evMsg(evBan(FAC[WTG2.wf].c,'Für '+FAC[WTG2.wf].n,'Ihre Feinde sind jetzt deine Feinde'),2.2);WTG2=null;return 1}return _kwUH(v)};
/* Seite wählen durch den ersten Schlag */
var _kwHE=hitEW;hitEW=function(e,w,m){if(e&&e.war&&EV&&EV.k=='krieg'&&e.hp>0){var E=EV;if(!E.side){warSide(E,warFoe(E,e.wf))}else if(E.side==e.wf&&!E.host[e.wf]){E.host[e.wf]=1;evMsg(evBan('#c03a2a','Verrat!',FAC[e.wf].n+' wendet sich gegen dich'),2.2);favAdd(e.wf,-3)}}_kwHE(e,w,m)};
/* KI der Soldaten: sie kämpfen gegeneinander */
function warPow(e){return e.gen?1.7:ET[e.t].big?1.5:1}
function warHit(t,e){var E=EV;if(!t||t.hp<=0)return;var d=t.max*.11*warPow(e)*(t.gen?.55:1)*(.8+Math.random()*.4);t.hp-=d;t.fl=.12;burst(t.x,t.y,4,'#ffffff',40);if(t.hp<=0){t.hp=0;burst(t.x,t.y,16,FAC[t.wf].c,70);evDel(t);if(E&&E.k=='krieg'&&E.sd[t.wf]){E.sd[t.wf].k++}}}
function warTgt(e,E){var best=null,bd=1e9,fo=warFoe(E,e.wf),s=E.sd[fo];if(s){s.u.concat(s.g?[s.g]:[]).forEach(function(o){if(o.hp<=0||EN.indexOf(o)<0)return;var d=Math.hypot(o.x-e.x,o.y-e.y);if(d<bd){bd=d;best=o}})}
 if(E.host[e.wf]){var dp=Math.hypot(P.x-e.x,P.y-e.y);if(dp<130&&dp<bd*1.3){best=P;bd=dp}}return best}
function warAI(e,d,dt){var E=EV;if(!E||E.k!='krieg'||!E.sd){evDel(e);return false}if(!E.kp)return false;
 if(e.al>0)e.al-=dt;e.fl-=dt;e.wk+=dt*6;if(e.sp>0){e.sp-=dt;return false}if(e.stun>0){e.stun-=dt;return false}if(e.slow>0)e.slow-=dt;if(e.burn>0){e.burn-=dt;e.hp-=e.bd*dt;if(e.hp<=0){killE(e);return false}}
 var T0=ET[e.t],ai=T0.ai,sp=T0.spd*(e.slow>0?.5:1);e.rt=(e.rt||0)-dt;if(e.rt<=0||!e.tg||(e.tg!==P&&(e.tg.hp<=0||EN.indexOf(e.tg)<0))){e.rt=.5;e.tg=warTgt(e,E)}var t=e.tg;e.ag=t===P?1:0;
 if(e.gen&&warAlive(E,e.wf).n>=3&&t&&t!==P&&Math.hypot(t.x-e.x,t.y-e.y)>50)t=null;
 var ox=e.x,oy=e.y;if(!t){var hx=e.hx-e.x,hy=e.hy-e.y,hl=Math.hypot(hx,hy);if(hl>4){e.x+=hx/hl*sp*.5*dt;e.y+=hy/hl*sp*.5*dt}e.st='walk'}
 else{var dx=t.x-e.x,dy=t.y-e.y,dl=Math.hypot(dx,dy)||1,ux=dx/dl,uy=dy/dl,reach=ai=='r'?80:(T0.rng||10)+(t.r||6);e.dx=ux;e.dy=uy;e.tm-=dt;
  if(e.st=='wind'){if(e.tm<=0){e.st='rec';e.tm=ai=='r'?1.1:.7+Math.random()*.4;if(ai=='r'){WARP.push({x:e.x,y:e.y-3,vx:ux*90,vy:uy*90,f:e.wf,e:e,l:1.4,c:FAC[e.wf].c,pl:t===P})}
    else if(dl<reach+6){if(t===P)hurt(e.dm);else warHit(t,e);if(ai=='c'){e.x+=ux*10;e.y+=uy*10}}}}
  else if(e.st=='rec'){if(e.tm<=0){e.st='walk';e.tm=.2}}
  else{if(ai=='r'){if(dl<46){e.x-=ux*sp*dt;e.y-=uy*sp*dt}else if(dl>reach){e.x+=ux*sp*dt;e.y+=uy*sp*dt}else if(e.tm<=0){e.st='wind';e.tm=.55}}
   else{if(dl>reach){e.x+=ux*sp*dt;e.y+=uy*sp*dt}else if(e.tm<=0){e.st='wind';e.tm=ai=='c'?.5:.45}}}}
 for(var j=0;j<EN.length;j++){var o=EN[j];if(o===e||Math.abs(o.x-e.x)+Math.abs(o.y-e.y)>24)continue;var sx=e.x-o.x,sy=e.y-o.y,sd=Math.hypot(sx,sy)||1,mn=e.r+o.r;if(sd<mn){e.x+=sx/sd*(mn-sd)*.5;e.y+=sy/sd*(mn-sd)*.5}}
 if(ai!='s')fixPos(e,ox,oy,3,1);e.x=cl(e.x,8,WW-8);e.y=cl(e.y,8,WH-8);return false}
function warpTick(dt){if(!WARP.length)return;var E=EV;for(var i=WARP.length-1;i>=0;i--){var o=WARP[i];o.l-=dt;o.x+=o.vx*dt;o.y+=o.vy*dt;var hit=0;
 if(E&&E.k=='krieg'&&E.sd){var fo=warFoe(E,o.f),s=E.sd[fo];if(s)s.u.concat(s.g?[s.g]:[]).forEach(function(u){if(!hit&&u.hp>0&&Math.hypot(u.x-o.x,u.y-o.y)<u.r+3&&EN.indexOf(u)>=0){hit=1;warHit(u,o.e)}});
  if(!hit&&E.host[o.f]&&Math.hypot(P.x-o.x,P.y-o.y)<7){hit=1;hurt(o.e.dm*.8)}}
 if(hit||o.l<=0||sol(o.x,o.y)){if(hit)burst(o.x,o.y,5,o.c,40);WARP.splice(i,1)}}}
function warpDraw(){for(var i=0;i<WARP.length;i++){var o=WARP[i],l=Math.hypot(o.vx,o.vy)||1;R(o.x-1,o.y-1,3,3,'#0a0a0e');R(o.x-o.vx/l*3,o.y-o.vy/l*3,2,2,o.c);R(o.x,o.y,1,1,'#ffffff')}}
var _kwWE=wE;wE=function(e,d,dt){if(e.war)return warAI(e,d,dt);return _kwWE(e,d,dt)};
/* ---------- Zeichnen: große Oger, Heerführer mit Banner, Fraktionsmarken ---------- */
function drawBig(e,sc){var T0=ET[e.t],ox=Math.round(e.x-4*sc),oy=Math.round(e.y-4*sc-sc),of=[],i;for(i=0;i<8;i++)of[i]=Math.round(Math.sin(T*5+e.wk*.4+i*.6)*.5+(e.st=='wind'?(Math.random()-.5)*2:0));
 if(e.sp>0&&Math.floor(T*20)%2)return;R(e.x-e.r-2,e.y+e.r*.6,e.r*2+4,3,'rgba(0,0,0,.4)');sprite(T0.map,T0.pal,ox+(e.st=='dash'?2*(e.dx||0):0),oy,sc,e.fl>0,null,of,0,e.st=='wind'?'#ff3b2f':(e.el?'#ffd24a':'#0a0a0e'));
 if(e.st=='wind'){R(e.x-1,e.y-e.r-12,3,6,'#ff3b2f');R(e.x-1,e.y-e.r-5,3,2,'#ff3b2f')}if(e.hp<e.max){R(e.x-e.r,e.y-e.r-7,e.r*2,2,'#400');R(e.x-e.r,e.y-e.r-7,Math.round(e.r*2*Math.max(0,e.hp)/e.max),2,'#d33')}
 if(e.burn>0)R(e.x+(Math.random()-.5)*8,e.y-e.r-Math.random()*5,2,2,'#ff7a1f');if(e.stun>0)R(e.x+(Math.random()-.5)*10,e.y-e.r,2,2,'#ffe14a')}
var _kwDE=drawE;drawE=function(e){if(ET[e.t]&&ET[e.t].big&&!e.ph){drawBig(e,e.gen?4:3)}else _kwDE(e);if(!e.war||!EV||EV.k!='krieg')return;var F=FAC[e.wf];if(!F)return;
 var al=EV.side==e.wf&&!EV.host[e.wf],hs=EV.host[e.wf],top=e.y-e.r-(ET[e.t].big?(e.gen?20:14):9);
 if(e.gen){R(e.x+6,top-12,1,16,'#5a3a1a');var w=Math.round(Math.sin(T*3+e.x)*1);R(e.x+7,top-12,6+w,5,F.b[0]);R(e.x+9,top-11,2,2,F.b[1]);
  cx.font='bold 5px "Pixelify Sans",monospace';cx.textAlign='center';var n=F.gn.split(',')[0];cx.fillStyle='#000';cx.fillText(n,e.x+1,top-14);cx.fillStyle=F.c;cx.fillText(n,e.x,top-15);cx.textAlign='left'}
 R(e.x-2,top-3,5,3,'#0a0a0e');R(e.x-1,top-2,3,1,al?'#7fe08a':hs?'#ff3b2f':F.c)};
var _kwDB=drawBul;drawBul=function(){_kwDB();if(OW)try{warpDraw()}catch(er){}};
var _kwAT=admTick;admTick=function(dt){_kwAT(dt);if(OW&&state=='play'&&!adm&&!pz&&!MAPO)try{warpTick(dt)}catch(er){}};
var _kwEE=evEnd;evEnd=function(ok,txt){WARP=[];_kwEE(ok,txt)};
/* ---------- Strafzug: verhasste Fraktionen schicken Jäger ---------- */
EVD.straf={n:'Strafzug',c:'#c03a2a',x:'Sie wollen dich tot sehen',endT:'Die Jäger verlieren deine Spur',d:120,w:9,req:function(){return Object.keys(FAC).some(function(f){return fav(f)<=-6})},
 st:function(E){var L=Object.keys(FAC).filter(function(f){return fav(f)<=-6});if(!L.length)return 0;var f=L[Math.floor(Math.random()*L.length)],F=FAC[f],p=evSpot(110,170);if(!p)return 0;E.f=f;E.nm='Strafzug: '+F.n;E.s=F.gn+' hat ein Kopfgeld auf dich ausgesetzt';E.n=0;E.need=4;
  for(var i=0;i<4;i++){var q=evNear(p.x+(Math.random()-.5)*30,p.y+(Math.random()-.5)*30);evE(i==0?F.g:F.u[i%F.u.length],q.x,q.y,evTier(1),i==0?1:0,{ag:1,hunt:1,nm:i==0?F.gn:null})}E.tg=E.en[0];return 1},
 kill:function(E,e){E.n++;if(E.n>=E.need){var xp=evRw(.6);RN.xp+=xp;favAdd(E.f,2);evEnd(1,evBan(FAC[E.f].c,'Strafzug zerschlagen','+'+xp+' XP · '+FAC[E.f].n+' lernt Respekt'))}},
 g:function(E){return 'Jäger '+E.n+' / '+E.need}};
var _kwWE2=wE;wE=function(e,d,dt){if(e.hunt){e.ag=1;if(e.al>0)e.al-=dt;if(d>330){var a=Math.random()*6.283,x=P.x+Math.cos(a)*150,y=P.y+Math.sin(a)*150;if(!sol2(x,y,4)){e.x=x;e.y=y}}e.hx=e.x;e.hy=e.y;return true}return _kwWE2(e,d,dt)};
/* ---------- Die neuen Völker leben auch so in der Welt ---------- */
var PATR={moon:[['wolfk','wolfk','horn'],2],bloom:[['wolfk','horn'],1],storm:[['ogre'],2],ice:[['ogre','wolf'],2],sand:[['sspae','sspae','leere'],2],hoehle:[['sspae','leere'],2],
 war:[['fsold','fsold','farm'],2],tor:[['fsold','farm'],1],kueste:[['msold','kult'],2],sumpf:[['asas','asch'],2],grab:[['fsold','farm'],1],ruin:[['kult','leere'],1],ash:[['asas','asch'],1],blood:[['ogre','wolfk'],1]};
var _kwWP=wgPost;wgPost=function(N,snap){_kwWP(N,snap);try{var r=srng(((WGS>0?WGS:7331)^0x2f00d)>>>0);
 RG.forEach(function(g,ri){var pd=PATR[g.k];if(!pd)return;for(var k=0;k<pd[1];k++){for(var q=0;q<200;q++){var a=r()*6.283,rr=(g.cave?6:10)+r()*(g.cave?24:40)*WK,tx=Math.round(g.c[0]+Math.cos(a)*rr),ty=Math.round(g.c[1]+Math.sin(a)*rr);
   if(g.cave&&CAV.nodes.length){var nd=CAV.nodes[Math.floor(r()*CAV.nodes.length)];tx=nd.p[0];ty=nd.p[1]}
   if(tx<4||ty<4||tx>N-5||ty>N-5)continue;var i=ty*N+tx;if(!RCH[i]||RGN[i]!=ri||SOL[i]||KC[i])continue;var px=tx*8+4,py=ty*8+4,bad=0;WS.forEach(function(s){if(Math.hypot(s.x-px,s.y-py)<110)bad=1});WNP.forEach(function(s){if(Math.hypot(s.x-px,s.y-py)<90)bad=1});
   WFB.forEach(function(s){if(Math.hypot(s.x-px,s.y-py)<60)bad=1});WBA.forEach(function(s){if(Math.hypot(s.gx-px,s.gy-py)<80)bad=1});if(bad)continue;
   var n=2+(r()<.5?1:0);for(var m=0;m<n;m++){var p=snap(tx+(r()-.5)*4,ty+(r()-.5)*4);WEN.push({t:pd[0][Math.floor(r()*pd[0].length)],x:p[0]*8+4,y:p[1]*8+4,tr:g.t,el:m==0&&r()<.25?1:0})}break}}})}catch(e){}};
/* ---------- Mondtränen, Hüter-Taten ---------- */
var _kwFW=fightWon;fightWon=function(){var ix=B&&B.ix,f=RN.ow&&RN.ow.f;_kwFW();try{if(f&&f.k=='mb'&&ix==1&&!(RN.mtr&&RN.mtr[1])){RN.mtr=RN.mtr||{};RN.mtr[1]=1;if(state=='loot')ov.innerHTML+='<br><span style=color:#c8e8ff>Eine Träne des Mondes fällt aus Ilsas Hand</span>'}
 if(ix==23&&!(RN.mtr&&RN.mtr[3])){RN.mtr=RN.mtr||{};RN.mtr[3]=1;if(state=='loot')ov.innerHTML+='<br><span style=color:#c8e8ff>In der erloschenen Glut liegt eine Träne des Mondes</span>'}
 if(RN.mtr&&Object.keys(RN.mtr).length>=2)loreAdd('s5',1)}catch(e){}};
/* ---------- Sammlung: Ansehen & Titel ---------- */
var _kwSam=samHtml;samHtml=function(){var h=_kwSam();if(!RN)return h;var i=h.indexOf('<b>Herausforderungen'),s='<b>Ansehen bei den Völkern</b><p>'+Object.keys(FAC).map(function(f){var F=FAC[f],v=Math.round(fav(f)),r=favRank(f);
  return '<span style="color:'+F.c+'">'+F.n+'</span>: '+(v>0?'+':'')+v+(r?' · <b style="display:inline;color:#f2d57a">'+FTIT[f][r-1]+'</b>':'')+(v<=-6?' · <span style=color:#ff6a5a>verhasst</span>':'')}).join('<br>')+'<br><small>Schlachten erlebt: '+(RN.wars||0)+' · Mondtränen: '+Object.keys(RN.mtr||{}).length+' / 3</small></p>';
 return i>=0?h.slice(0,i)+s+h.slice(i):h+s};
TIPS.wa='<b>Schlacht!</b> Zwei Heere kämpfen gegeneinander. Sprich mit einem Heerführer oder greif eine Seite an – die andere wird dein Verbündeter. Oder kämpf gegen beide.';
var _kwTT=tipTick;tipTick=function(dt){_kwTT(dt);if(EV&&EV.k=='krieg'&&state=='play')tip('wa')};
