function KX(v){return Math.round(v*WK)}
function KP(x,y){if(Math.hypot(x-100,y-88)<21)return[TX+(x-100),TY+(y-88)];return[KX(x),KX(y)]}
/* ===================== OFFENE WELT · KAMPF-FX ===================== */
var act=document.getElementById('act'),mp=document.getElementById('mp');
var WK=1.4,WN=364,WW=2912,WH=2912,FGW=46,TX=140,TY=123,TM=null,OB,RGN,R2,BR,SOL,FOGB,RCH,KC,GCV,MCV,TRS={},PIL=null,OW=0,camX=0,camY=0,XW=128,YH=200,Y0=20,MAPO=0,AGG=0,IA=null,GLC=0,
 WB={r:-1,mt:0,fq:0,lt:{},ct:[0,0,0,0],lf:4,fl:0},WS=[],WNP=[],WFB=[],WBA=[],WI=[],WEN=[],WDE=[],WENL=[],SEAL={x:804,y:850},CSH=null,TN=null,ES=0,MBK='lvl',
 sl=[],wv=[],ck=[],gh=[],pl=[],SPC=null,CRT=0,PHV=0,TF=[1.8,2.8,4.2,5.8,7.6],TDM=[1.15,1.45,1.8,2.2,2.6],MEL={3:1,6:1,11:1,26:1},
 WDB={n:'',dm:1,r:1,hp:1,mv:[0],m2:[0],map:['.'],sc:1,e1:0,e2:0,er:0,ec:'#fff',wl:0,pal:{}};
/* neue Feldbosse */
BS[16]={n:'Grabritter',mini:1,hp:11,sp:1,dm:1,cs:22,mv:[0,3,26],map:MK,sc:2,r:13,e1:3,e2:7,er:3,ec:'#9fe8d0',wl:18,b1:'#9ab8a8',b2:'#9ab8a8',b3:'#d8f0e8',pal:{a:'#4a5a52',h:'#6a7a72',g:'#7a8a5a',c:'#2a3a32',k:'#101814'}};
BS[17]={n:'Frostgolem',mini:1,hp:15,sp:.85,dm:1.1,cs:12,mv:[6,22,25],map:MC,sc:3,r:19,e1:5,e2:6,er:3,ec:'#bfeaff',wl:22,b1:'#bfeaff',b2:'#bfeaff',b3:'#ffffff',pal:{m:'#9ab8d0',a:'#c8dcec',k:'#2a3a4a',g:'#eaf6ff',c:'#6a8aa8'}};
BS[18]={n:'Wüstenkoloss',mini:1,hp:15,sp:.85,dm:1.1,cs:12,mv:[10,25,8],map:MC,sc:3,r:19,e1:5,e2:6,er:3,ec:'#ffcf5a',wl:24,b1:'#c8a870',b2:'#c8a870',b3:'#e8d8a8',pal:{m:'#b08a4a',a:'#c8a870',k:'#2a1e10',g:'#e8d090',c:'#8a6a3a'}};
BS[19]={n:'Blutjäger',mini:1,hp:12,sp:1.1,dm:1.15,cs:28,mv:[7,19,26],map:MB,sc:2,r:13,e1:4,e2:7,er:3,ec:'#ff3b2f',wl:20,b1:'#8a2a34',b2:'#ff3b2f',b3:'#ffb0b0',pal:{k:'#1a0608',d:'#5a1a24',g:'#c03040',w:'#8a1a2a'}};
BS[20]={n:'Blütenhexe',mini:1,hp:11,sp:1,dm:1.1,cs:15,kite:1,fly:1,st:1,mv:[4,29,1],map:MW,sc:2,r:13,e1:4,e2:7,er:4,ec:'#ff7ab0',wl:14,b1:'#8a5a6a',b2:'#8a5a6a',b3:'#c8a0b0',pal:{h:'#a8164a',g:'#ffd0e0',f:'#f0d4c0',r:'#6a1a4a',k:'#1a0a10'}};
BS[21]={n:'Sturmritter',mini:1,hp:13,sp:1.05,dm:1.1,cs:24,mv:[23,2,27],map:MK,sc:2,r:13,e1:3,e2:7,er:3,ec:'#ffe14a',wl:18,b1:'#c0d0ff',b2:'#ffe14a',b3:'#ffffff',pal:{a:'#3a4458',h:'#5a6a8a',g:'#ffe14a',c:'#2a2a5a',k:'#0a0c14'}};
BS[22]={n:'Aschewyrm',mini:1,hp:14,sp:.95,dm:1.15,cs:15,mv:[13,25,2],map:BS[11].map,sc:2,r:16,e1:5,e2:10,er:4,ec:'#ffb347',wl:0,b1:'#5a5852',b2:'#c8501a',b3:'#8a8780',pal:{s:'#5a3a2a',h:'#ffb347',k:'#10100e',w:'#8a2a1a',g:'#ff7a1f'}};
[16,17,18,19,20,21,22].forEach(function(k,i){var b=BS[k];b.m2=b.mv;b.wp=['grb','fgh','wst','blj','bhx','stk','awy'][i];ARM[k]=[0,13,2,10,15,14,11][i];MINIS.push(k)});
/* neue Boss-Angriffe: 25 Erdbebensprung, 26 Klingenkombo, 27 Wirbelansturm, 28 Sternbruch, 29 Kometenregen */
[[0,[26,25]],[1,[29,28]],[2,[25,28]],[3,[26,27]],[10,[26,28]],[11,[25,29]],[12,[26,25]],[13,[28,29]],[14,[27,29]],[15,[26,27]]].forEach(function(a){var b=BS[a[0]];b.mv=b.mv.concat(a[1]);b.m2=b.m2.concat(a[1])});
[[4,26],[5,25],[7,25],[8,27],[9,28],[6,29]].forEach(function(a){BS[a[0]].mv=BS[a[0]].mv.concat([a[1]])});
/* neue Waffen */
WP.grb=['Grabklinge','sw',1.6,.42,38,'frost','#9ad0c0','s'];WP.fgh=['Frosthammer','hm',2.9,.95,40,'frost','#bfeaff','s'];WP.wst=['Wüstenspeer','sp',1.9,.45,56,'','#d8b070','d'];
WP.blj=['Jägersichel','sc',1.9,.48,44,'blood','#c03040','d'];WP.bhx=['Blütenstab','st',1.5,.5,0,'blood','#ff7ab0','i'];WP.stk=['Sturmklinge','gs',2.8,.78,48,'light','#c0d0ff','s'];
WP.awy=['Aschebogen','bw',1.6,.45,0,'fire','#ff9a3a','d'];WP.rsw=['Ritterschwur','gs',3.2,.8,48,'light','#f2d57a','s'];WP.sst=['Sternenstab','st',1.9,.5,0,'frost','#c8d8ff','i'];WP.pip=['Glücksdolch','dg',1.3,.2,28,'light','#ffe14a','d'];
/* neue Gegner */
ET.wolf={n:'Wolf',ai:'c',hp:4,spd:40,dmg:12,r:6,xp:18,map:mir(['.w..','.ww.','wwww','wewk','wwww','.wkk','.ww.','.w..']),pal:{w:'#8a8a92',e:'#ffe14a',k:'#2a2a2e'}};
ET.knight={n:'Ritter',ai:'m',hp:9,spd:22,dmg:18,r:7,xp:34,rng:15,map:mir(['..aa','.aaa','.aek','..aa','gaaa','gaaa','.a.a','.k.k']),pal:{a:'#6a6a7a',e:'#ff4030',k:'#1a1a22',g:'#c9a23a'}};
ET.frost={n:'Eisgeist',ai:'r',proj:'o',hp:4,spd:24,dmg:10,r:6,xp:22,map:mir(['...b','..bb','.bbb','.bew','.bbb','bbbb','.b.b','b..b']),pal:{b:'#9fd8ff',e:'#ffffff',w:'#3a6a9a'}};
STORY.wintro=['Das Reich ist erloschen. Asche bedeckt das Land.','Du bist der Letzte, der sich noch an das Feuer erinnert.','Mara: Endlich wach! Ich bin Mara, die Chronistin.','Mara: Neun Hüter bewachen die Gluten des Ersten Feuers. Jeder herrscht über sein eigenes Land.','Mara: Bring alle neun Gluten zum Siegel in der Mitte der Welt. Erst dann öffnet sich der Flammenthron.','Mara: Doch hüte dich. Jede Nebelwand bleibt verschlossen, bis die Feldbosse ihres Landes gefallen sind.','Mara: An den Schreinen kannst du rasten. Dort findest du auch mich.'];
QL.forEach(function(q){if(q.id=='r1')q.dg=1});
QL.splice(3,0,{id:'w1',t:'Entdecke 4 Schreine',g:4,p:function(){return Object.keys(RN.ow&&RN.ow.sd||{}).filter(function(k){return k[0]=='s'}).length},r:{fl:1},wo:1});
QL.splice(6,0,{id:'w2',t:'Besiege 6 Feldbosse',g:6,p:function(){return fbN()},r:{wl:1},wo:1});
QL.splice(8,0,{id:'w3',t:'Sammle 3 Gluten',g:3,p:function(){return GLC},r:{xp:1000},wo:1});
/* Regionen: p = [Boden1, Boden2, hell, dunkel, Weg, Wasser, Stein] */
var RG=[
{k:'tor',n:'Tor des Verfalls',c:[100,160],t:0,ar:0,dn:.09,rk:.012,bn:.008,tr:'oak',camp:1,en:['skel','bandit','bat'],tint:null,rc:'#4e463e',p:['#2f4a2c','#35522f','#4d6e3c','#22361f','#6e5c3e','#22406a','#5e5e66']},
{k:'moon',n:'Mondhain',c:[48,128],t:1,ar:1,dn:.15,rk:.008,bn:.004,tr:'moon',en:['ghul','bat','mage','wolf'],tint:[20,24,70,.22],rc:'#2e3448',p:['#1f2a44','#243050','#3a4a7a','#151c30','#3c3c5c','#14203a','#4a4e66']},
{k:'sand',n:'Sternenwüste',c:[156,150],t:1,ar:2,dn:.02,rk:.02,bn:.01,tr:'dead',camp:1,en:['bandit','archer','wyrm'],tint:[90,60,10,.06],rc:'#8a6a42',p:['#8a744a','#927b4f','#b09868','#6a5636','#a48c5c','#2a5a7a','#9a8462']},
{k:'war',n:'Kriegsebene',c:[36,180],t:2,ar:12,dn:.03,rk:.015,bn:.02,tr:'dead',camp:1,mt:1,en:['bandit','archer','knight'],tint:[60,40,10,.08],rc:'#5a4a36',p:['#5e4a2e','#665034','#7a6440','#463620','#7c6a4a','#2a3a4a','#6a5e50']},
{k:'blood',n:'Blutmark',c:[166,96],t:2,ar:10,dn:.06,rk:.012,bn:.02,tr:'blood',en:['ghul','skel','mage','knight'],tint:[70,0,10,.16],rc:'#4a2228',p:['#3e1c24','#46202a','#5a2a34','#2a1016','#4c3032','#5a0a14','#5a3a40']},
{k:'bloom',n:'Blütengarten',c:[32,80],t:2,ar:15,dn:.12,rk:.006,bn:.004,tr:'bloom',en:['whelp','archer','mage'],tint:[60,10,40,.08],rc:'#4a3444',p:['#3e2438','#462840','#6a3a5a','#2a1626','#6c4c5c','#2a3a6a','#5a4458']},
{k:'ash',n:'Aschefeld',c:[164,36],t:3,ar:11,dn:.04,rk:.02,bn:.012,tr:'burnt',mt:1,en:['drake','whelp','wyrm'],tint:[80,30,0,.14],rc:'#2e2a28',p:['#3e3c3a','#46433f','#5a5650','#2a2826','#5c5249','#c8501a','#4a4440']},
{k:'storm',n:'Sturmhöhen',c:[100,26],t:3,ar:14,dn:.05,rk:.02,bn:.008,tr:'pine',mt:1,en:['knight','mage','archer'],tint:[20,20,50,.24],rc:'#3a3a46',p:['#2c2c3c','#323244','#4a4a5e','#1e1e2a','#4c4c56','#1a2a40','#4a4a58']},
{k:'ice',n:'Eisgipfel',c:[34,30],t:3,ar:13,dn:.08,rk:.012,bn:.004,tr:'snow',mt:1,en:['wolf','frost','skel'],tint:[200,220,255,.05],rc:'#7a8698',p:['#c4d0dc','#ccd8e4','#eef4fa','#9aaabb','#9aa6b4','#6a90b8','#8a96a8']},
{k:'thron',n:'Erster Flammenthron',c:[100,88],w:1.9,t:4,ar:3,dn:0,rk:.01,bn:.01,tr:'burnt',en:['knight','mage','drake','ghul'],tint:[20,0,30,.22],rc:'#2a2434',p:['#1e1a28','#241f30','#3a3248','#141018','#3a3444','#1a1428','#4a4458']}];
/* Hüter-Arenen [Boss, x, y] in Regionsreihenfolge */
var ARN=[[0,100,150],[1,46,120],[2,160,144],[12,34,172],[10,168,88],[15,30,72],[11,164,28],[14,100,16],[13,34,22],[3,100,82]];
var SHR=[['s0','Erste Glut',100,186],['s1','Torvorhof',112,163],['s2','Mondsee',56,138],['s3','Sterngrube',146,160],['s4','Kriegslager',46,186],['s5','Blutpforte',158,106],['s6','Blütenhain',40,90],['s7','Ascherand',152,46],['s8','Sturmpass',114,30],['s9','Frostgipfel',46,40],['s10','Thronvorhof',100,99]];
var FBD=[[4,84,176],[5,110,140],[8,28,142],[6,66,112],[7,180,164],[18,140,138],[16,18,164],[9,60,190],[19,186,110],[5,150,82],[20,14,94],[6,50,62],[22,186,20],[9,142,22],[21,122,12],[7,78,14],[17,16,12],[8,22,38],[16,86,92],[19,114,92]];
var ITC=[[{xp:150},{fl:1},{w:'sp0'}],[{up:1},{w:'bw1'},{xp:300}],[{fl:1},{w:'ax0'},{xp:300}],[{w:'gs0'},{up:1},{xp:500}],[{w:'mc0'},{up:1},{xp:500}],[{w:'st1'},{fl:1},{xp:500}],[{up:1},{xp:800},{w:'kno'}],[{up:1},{xp:800},{w:'irr'}],[{fl:1},{xp:800},{w:'nab'}],[{up:1},{up:1},{xp:1200}]];
var RDS=[[[100,186],[100,158]],[[100,172],[80,167],[64,151],[50,137],[46,128]],[[100,172],[122,168],[146,160],[160,152]],[[100,168],[111,161],[113,140],[106,122],[100,109]],
 [[46,128],[42,142],[40,160],[34,180]],[[46,128],[36,124],[34,106],[30,80]],[[160,152],[171,154],[176,140],[175,118],[168,96]],[[168,96],[179,97],[183,80],[177,54],[164,36]],
 [[30,80],[20,78],[18,60],[26,42],[34,30]],[[34,30],[56,36],[80,30],[100,24]],[[100,24],[124,32],[148,40],[164,36]],[[46,128],[72,118],[100,109]],[[168,96],[136,104],[100,109]],[[30,80],[56,96],[80,106],[100,109]]];
var NPD=[
 {id:'mara',n:'Mara',s:'Chronistin',x:105,y:186,pal:NPCP,fn:'mara'},
 {id:'ger',n:'Gerold',s:'Wandernder Händler',x:116,y:170,pal:{h:'#7a5a2a',e:'#222222',f:'#e0b890',r:'#5a4020'},fn:'shop',L:['Ah, ein Kunde! Ich bin Gerold. Gold nehme ich nicht, nur Erinnerungen. Also XP.','Ich reise von Schrein zu Schrein. Wer kauft, überlebt länger. So einfach ist das.','Im Osten fiel einst ein Stern vom Himmel. Seitdem wächst dort nur noch Sand.','Siehst du die Nebelwände? Dahinter warten die Hüter. Geh nie ohne volle Flaschen hinein.']},
 {id:'brh',n:'Bernhard',s:'Ritter ohne Eid',x:62,y:142,pal:{h:'#7a7a88',e:'#ff4030',f:'#7a7a88',r:'#3a3a4a'},fn:'q',q:{t:'Besiege 3 Feldbosse',g:3,p:function(){return fbN()},r:{w:'rsw'}},L:['Ich war ein Ritter des Throns. Dann zerbrach mein Eid, und mit ihm mein Wappen.','Überall im Land lauern Feldbosse. Besiege drei, dann gebe ich dir mein altes Schwert.','Ein Parry im richtigen Moment ist mehr wert als zehn Hiebe. Danach triffst du kritisch.','Schwere Schläge brechen die Haltung eines Feindes. Dann ist er wehrlos.']},
 {id:'sel',n:'Selma',s:'Sternleserin',x:150,y:166,pal:{h:'#2a3a8a',e:'#9fd8ff',f:'#e0b890',r:'#1a2a6a'},fn:'q',q:{t:'Besiege die Mondhexe',g:1,p:function(){return QS().boss[1]?1:0},r:{w:'sst'}},L:['Die Sterne erzählen mir Dinge. Meistens schlechte.','Die Mondhexe stahl das Licht der Sterne. Bring es zurück, und ich gebe dir meinen Stab.','Der Sternenkoloss wurde aus gefallenem Sternenstaub geboren. Weiche seinen Kometen aus.']},
 {id:'brn',n:'Brann',s:'Schmied',x:50,y:180,pal:{h:'#3a2a1a',e:'#222222',f:'#c89070',r:'#6a2a1a'},fn:'inf',L:['Brann. Schmied. Mehr Worte brauche ich nicht.','Gib mir deine Klinge und etwas XP. Ich lege Feuer, Frost, Blitz oder Blut hinein.','Feuer verbrennt. Frost verlangsamt. Blitz betäubt. Blut heilt dich. Wähle klug.']},
 {id:'pip',n:'Pip',s:'Der Verlorene',x:148,y:52,pal:{h:'#4a5a2a',e:'#ffe14a',f:'#d0a080',r:'#3a4a1a'},fn:'gam',L:['Hehe! Ein Wanderer! Willst du dein Glück versuchen? Nur 250 XP!','Manchmal gewinnt man. Manchmal nicht. Meistens gewinne ich.','Ich habe den Aschedrachen gesehen. Er schläft nie. Er wartet nur.']},
 {id:'ils',n:'Ilse',s:'Eremitin im Schnee',x:50,y:44,pal:{h:'#d8e0e8',e:'#222222',f:'#e8c8b0',r:'#8aa0b8'},fn:'gift',r:{fl:1},gl:'Nimm diese Scherbe. Sie wärmt eine Flasche mehr.',L:['Kalt, nicht wahr? Setz dich ans Feuer, Wanderer.','Der Eisfürst ließ den Fluss erstarren. Seitdem lebe ich allein hier oben.','Im Norden steht der Sturmturm. Dort schlagen die Blitze auf deine alte Stelle.']}];
var SHOP=[{k:'fl',n:'Flaschenscherbe',d:'+1 Heilflasche',c:600,mx:2},{k:'up',n:'Schmiedestein',d:'+1 Stufe aktive Waffe',c:350,mx:9},{k:'w',w:'gs0',c:500},{k:'w',w:'bw1',c:350},{k:'w',w:'sp0',c:400},{k:'w',w:'st1',c:450},{k:'w',w:'ax0',c:400},{k:'w',w:'mc0',c:450}];
