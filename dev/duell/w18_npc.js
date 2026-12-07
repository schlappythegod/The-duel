/* ===================== LEBENDIGERE NPCs: eigene Gestalten, Tätigkeiten, Sprechblasen, Geschichten, Aufgaben ===================== */
NPD.push({id:'lio',n:'Liora',s:'Pilgerin des Lichts',x:97,y:179,pal:NPCP,fn:'wun',L:['Licht sei mit dir, Wanderer.']});
AST.npc={pre:function(Q){Q.dth=1},post:function(Q,p2,k){aOut('#0a0806',aTh(k))}};AHD.npc=[.05,1];
var NA={},NPDD={},NPOR={},NBK={},NPCX;
(function(){var E=aE,Cp=aCp,Pg=aPg,Bx=aBx,Ln=aLn,Rc=aRc,Dt=aDt,RP=aRP,SK=RP('#5a3a2a','#9a6a50','#d0a080','#f0c8a8'),SK2=RP('#4a2a1a','#7a4a30','#b07a5a','#d8a080');
function face(x,y,sk,ec,m,o){o=o||{};E(x,y,o.rx||2.4,o.ry||2.8,sk);Dt(x-1,y-.2,ec||'#1a1010',{t:9},.8);Dt(x+1,y-.2,ec||'#1a1010',{t:9},.8);if(m)Rc(x-.6,y+1.3,1.2,.9,'#3a1410');else Ln(x-.6,y+1.6,x+.6,y+1.6,.4,'#6a3a2a')}
function N(id,o){o.st='npc';o.es=.8;NA[id]=o}
N('mara',{w:20,h:27,ey:[[9,8.2],[11,8.2]],ec:'#2a1a3a',fc:[10,9],cw:16,ch:14,d:function(o){var cl=RP('#140c26','#24164a','#3c2670','#5a3e98'),bk=RP('#3a1a0a','#6a3414','#9a5a24');
 Pg([[6,9],[14,9],[16.5,25],[3.5,25]],cl,{cyl:.9});Pg([[9,10],[11,10],[11.5,25],[8.5,25]],RP('#4a3a6a','#6a5a90'));E(10,7,4.3,4.5,cl);face(10,8.4,SK,'#2a1a3a',o.m);
 Pg([[7.2,6],[12.8,6],[12.6,7.6],[7.4,7.6]],RP('#2a1440','#3c2670'));Rc(5.5,16,9,1,'#c8a040');Rc(12.4,13,4.4,5.4,'#6a3414');Rc(12.9,13.5,3.4,4.4,'#e8dcc0');Ln(13.4,14.6,15.6,14.6,.3,'#8a7a6a');Ln(13.4,15.8,15.6,15.8,.3,'#8a7a6a');Ln(14,12,17.5,7.5,.6,'#f4f0e8');E(4.6,15,1.4,1.4,SK)}});
N('ger',{w:22,h:28,ey:[[10,10.2],[12,10.2]],fc:[11,10],cw:17,ch:15,d:function(o){var pk=RP('#2a180c','#4a2e18','#6a4424','#8a5e34'),ct=RP('#2e2e18','#4a4a26','#6a6a36','#8a8a4a'),ht=RP('#2a1a0e','#4a3018','#6a4624');
 Bx(4,2,14,15,pk,{tp:2,sd:2.5});E(11,2.4,7,2,RP('#5a1e12','#8a3420','#b04a2c'));E(16.5,9,2.4,2.2,RP('#2a2a2a','#5a5a5a','#9a9a9a'));E(5.5,6,1.8,2.6,RP('#3a5a2a','#5a8a3a'));Ln(4,12,18,12,.5,'#1a0e06');
 Pg([[7.5,13],[14.5,13],[15.5,25],[6.5,25]],ct,{cyl:.9});Rc(6.8,19,8.4,1,'#3a2410');Rc(10.4,19,1.2,1,'#c8a040');Cp(9,24,8.8,26.5,1,1,RP('#2a1a0e','#4a3018'));Cp(13,24,13.2,26.5,1,1,RP('#2a1a0e','#4a3018'));
 face(11,10.4,SK,null,o.m);Pg([[9,11.4],[13,11.4],[12.4,13.6],[11,14.4],[9.6,13.6]],RP('#5a4a3a','#8a7a64','#b0a088'));E(11,7.6,6.4,1.4,ht);E(11,6.6,3.4,2,ht);Rc(7.8,7.3,6.4,.6,'#8a2a1a');
 Ln(18.5,9,19,26,.8,'#4a3018');Rc(17.6,6.4,2.6,3,'#3a2a1a');Rc(18,6.9,1.8,2,'#ffcf5a',{t:5});aQ.pts.push([18.9,7.9])}});
N('brh',{w:22,h:28,ey:[[10,9.4],[12,9.4]],ec:'#ff5a3a',fc:[11,10],cw:17,ch:15,d:function(o){var st=RP('#16161c','#2c2c34','#4a4a54','#6e6e7a','#9a9aa6'),cp=RP('#1a0e0e','#2e1616','#4a2020');
 Pg([[6,10],[16,10],[18,26],[4,26]],cp,{cyl:.8});Pg([[16,26],[18,22],[19,26]],cp);
 Cp(9,18,8.6,25.5,1.6,1.4,st);Cp(13,18,13.4,25.5,1.6,1.4,st);E(11,15,4.6,5,st);E(6.6,11.6,2.4,2,st);E(15.4,11.6,2.4,2,st);Cp(6.8,12,6,18,1.2,1.1,st);Cp(15.2,12,16.6,17,1.2,1.1,st);
 Ln(17.5,10,17.5,25.5,.9,'#b8b8c4');Rc(15.8,16.2,3.4,1,'#6a5a3a');Rc(17,17,1,2,'#4a3018');Ln(10,13,12.4,17,.4,'#0a0a0e');
 E(11,8.6,3.2,3.4,st);Rc(8.6,8.8,4.8,1.6,'#0e0e12');face(11,9.6,SK2,'#ff5a3a',o.m,{rx:1.8,ry:1.4});Ln(12.6,6,13.6,8.4,.4,'#0a0a0e');Rc(9.6,5.6,2.8,1,'#4a1414')}});
N('sel',{w:22,h:28,ey:[[10,10.4],[12,10.4]],ec:'#9fd8ff',fc:[11,10.5],cw:17,ch:15,d:function(o){var rb=RP('#0a0e26','#141c44','#22306a','#34488e');
 Pg([[7,10],[15,10],[18,26],[4,26]],rb,{cyl:.9});for(var i=0;i<14;i++){var x=5+hsh(i,1,3)*12,y=12+hsh(i,2,3)*13;Dt(x,y,i%3?'#cfe8ff':'#ffe9a0',{t:5},.6)}
 E(11,9,4.2,4.6,rb);Pg([[8,6],[11,-.5],[14,6]],rb,{cyl:.7});face(11,10.4,SK,'#9fd8ff',o.m);Pg([[7.4,8.4],[14.6,8.4],[14.4,9.6],[7.6,9.6]],RP('#1a2450','#2a3a74'));
 Cp(13.5,12,17,9,.9,.8,rb);Ln(15.4,10.6,20,6.4,1.4,'#a87a2a');Ln(15.4,10.6,20,6.4,.6,'#f0c860');E(20,6.4,1,1,RP('#5a8aaa','#cfe8ff'));Cp(8,12,6,17,.9,.8,rb);E(6,17.4,1,1,SK)}});
N('brn',{w:24,h:28,ey:[[11,9.6],[13,9.6]],fc:[12,11],cw:18,ch:15,d:function(o){var sk=RP('#4a2414','#7a4224','#b06a40','#d89068'),ap=RP('#2a160a','#4a2a12','#6a3e1c'),br=RP('#5a1e06','#9a3a0e','#d0601a','#f08a2a');
 Cp(9.4,19,9,26,1.8,1.6,RP('#1a1410','#2e2620'));Cp(14.6,19,15,26,1.8,1.6,RP('#1a1410','#2e2620'));E(12,15.5,6.4,6.4,sk);Pg([[8.4,11.4],[15.6,11.4],[16.4,24],[7.6,24]],ap,{cyl:.8});Rc(7.8,17,8.4,.8,'#2a160a');
 Cp(6,12,4,19,2.2,2,sk);Cp(18,12,20,17,2.2,2,sk);E(4,19.6,1.8,1.6,sk);E(20,17.4,1.8,1.6,sk);Ln(20,17,21,9,1,'#5a3a1e');Bx(19.6,6.4,4,3.4,RP('#2a2a30','#4a4a54','#7a7a88'),{tp:1,sd:1});
 E(12,9.6,3.2,3.2,sk);Dt(11,9.4,'#1a0a06',{t:9},.8);Dt(13,9.4,'#1a0a06',{t:9},.8);Ln(10.4,8.4,11.6,8.6,.5,'#5a1e06');Ln(13.6,8.4,12.4,8.6,.5,'#5a1e06');
 Pg([[9.2,10.8],[14.8,10.8],[14.4,14],[12.8,17.4],[12,20],[11.2,17.4],[9.6,14]],br);Ln(12,13,12,19,.3,'#5a1e06');if(o.m)Rc(11.4,11.4,1.2,.8,'#2a0a04');E(12,7.4,2.6,1.4,RP('#9a6040','#d08a60','#f0b088'))}});
N('pip',{w:18,h:22,ey:[[8,10.6],[10,10.6]],ec:'#ffe14a',fc:[9,11],cw:14,ch:12,d:function(o){var hd=RP('#1e260e','#34421a','#4e6226','#6e8436'),sk=RP('#4a5a2a','#7a8a46','#a8b868');
 Pg([[5,12],[13,12],[15,21],[3,21]],hd,{cyl:.8});Cp(6.4,20,6.2,21.6,1,1,RP('#2a1a0e','#4a3018'));Cp(11.6,20,11.8,21.6,1,1,RP('#2a1a0e','#4a3018'));
 E(9,10,4.4,4.2,hd);Pg([[5,9],[1.2,6.4],[5.4,11]],sk);Pg([[13,9],[16.8,6.4],[12.6,11]],sk);E(9,11,3,2.8,RP('#06080a','#0e1210'));
 Dt(8,10.6,'#ffe14a',{t:9},.9);Dt(10,10.6,'#ffe14a',{t:9},.9);Rc(7.6,12.2,2.8,o.m?1.4:.8,'#e8e0c8');Ln(7.6,12.4,10.4,12.4,.3,'#1a1a1a');Pg([[7.4,6.2],[9,3],[10.6,6.2]],hd);
 Cp(5,13,3,16,.8,.8,hd);Cp(13,13,15,15.6,.8,.8,hd);E(2.8,16.4,.9,.9,sk);E(15.2,16,.9,.9,sk)}});
N('ils',{w:20,h:27,ey:[[9,9.6],[11,9.6]],fc:[10,10.5],cw:16,ch:14,d:function(o){var fr=RP('#7a8090','#a8b0c0','#d0d8e4','#f0f4f8'),rb=RP('#2a2028','#443440','#605060');
 Pg([[6,12],[14,12],[16,25.5],[4,25.5]],rb,{cyl:.8});E(10,13.4,5.6,3,fr);Pg([[4.6,13],[15.4,13],[15,17],[5,17]],fr,{cyl:.9,tex:function(x,y,l){return l+(hsh(Math.floor(x*2),Math.floor(y*2),5)-.5)*.3}});
 Ln(3,8,3.4,25.5,.8,'#5a3a1e');E(3,7.6,1,1,RP('#7a5a2e','#a07a3e'));Cp(5,14,3.6,15.6,.8,.8,rb);E(10,9.8,2.6,2.9,SK);
 Dt(9,9.6,'#2a1a10',{t:9},.6);Dt(11,9.6,'#2a1a10',{t:9},.6);Ln(8.4,8.6,9.6,8.8,.3,'#8a6a5a');Ln(11.6,8.6,10.4,8.8,.3,'#8a6a5a');if(o.m)Rc(9.5,11.2,1,.8,'#3a1410');else Ln(9.4,11.5,10.6,11.5,.3,'#7a4a3a');
 E(10,7.4,3,1.8,RP('#8a8a90','#b8b8c0','#e0e0e6'));E(10,5.6,1.6,1.4,RP('#8a8a90','#c8c8d0'));Pg([[7.6,12],[12.4,12],[12,13.4],[8,13.4]],RP('#6a1010','#a01c1c','#c83030'))}});
N('lio',{w:20,h:28,ey:[[9,10.2],[11,10.2]],ec:'#7a5a2a',fc:[10,10.5],cw:16,ch:15,d:function(o){var wh=RP('#8a8478','#c0b8a8','#e8e0d0','#fffaf0'),gd=RP('#6a4a10','#a87a1a','#e0b030','#ffe08a');
 for(var a=0;a<6.28;a+=.25)Ln(10+Math.cos(a)*5.4,9.6+Math.sin(a)*5.4,10+Math.cos(a+.25)*5.4,9.6+Math.sin(a+.25)*5.4,.7,'#ffe08a',{t:3});
 Pg([[6.4,12],[13.6,12],[16,26],[4,26]],wh,{cyl:.9});Pg([[9.2,12],[10.8,12],[11.4,26],[8.6,26]],gd,{cyl:.5});Ln(4.2,25.6,15.8,25.6,.6,'#c89a2a');
 E(10,9.4,3.6,3.8,wh);Pg([[6.4,9],[13.6,9],[14.4,15],[5.6,15]],wh,{cyl:.8});E(10,10.4,2.3,2.6,SK);
 Dt(9,10.2,'#7a5a2a',{t:9},.6);Dt(11,10.2,'#7a5a2a',{t:9},.6);if(o.m)Rc(9.5,11.8,1,.8,'#7a3a2a');else Ln(9.4,12,10.6,12,.3,'#a8705a');Rc(7.8,7.6,4.4,.7,'#e0b030');
 Cp(7,14,9.2,17,.9,.8,wh);Cp(13,14,10.8,17,.9,.8,wh);E(10,17.6,1.9,1.9,gd,{t:5});Ln(10,16,10,19.2,.4,'#fff6d0',{t:5});Ln(8.4,17.6,11.6,17.6,.4,'#fff6d0',{t:5})}});
})();
NPCX={
 mara:{bk:['Ich schreibe gerade über dich.','Vergiss nicht zu rasten.','Die Asche erzählt Geschichten ...']},
 ger:{who:'Gerold, Händler in vierter Generation. Mein Urgroßvater verkaufte dem Ersten König seine Krone. Behauptet er jedenfalls.',L1:['Seit du die Gluten holst, kommen wieder Kunden. Gute Zeiten!','Ich habe ein neues Lied gelernt. Willst du es hören? Nein? Schade.'],L2:['Bald brennt das Feuer wieder. Dann eröffne ich einen richtigen Laden. Mit Dach!'],bk:['Waren! Feine Waren!','Psst! Sonderangebot!','Kaufen, nicht gucken!']},
 brh:{who:'Ich diente dem Ersten Kriegsherrn, bevor er dem Wahnsinn verfiel. Ich floh. Seitdem bin ich ein Ritter ohne Eid.',L1:['Du kämpfst gut. Fast so gut wie ich früher.','Der Kriegsherr ruft im Schlaf nach seinen Soldaten. Ich höre ihn bis hierher.'],L2:['Wenn alles vorbei ist ... vielleicht leiste ich einen neuen Eid. Auf dich.'],bk:['Hm.','Schärfe dein Schwert.','Ich höre noch die Trommeln.']},
 sel:{who:'Ich lese die Sterne, seit ich ein Kind war. Meine Mutter sagte immer, ich hätte den Kopf in den Wolken. Sie lebt allein im Schnee.',L1:['Die Sterne stehen anders, seit du unterwegs bist. Besser.'],L2:['Heute Nacht sah ich einen neuen Stern. Ich habe ihn nach dir benannt.'],bk:['Der Himmel ist unruhig.','Siehst du den roten Stern?','Psst ... ich zähle.']},
 brn:{who:'Mein Vater schmiedete die Klinge des Kriegsherrn. Ich schmiede Klingen, die ihn töten. Das nennt man Familie.',L1:['Gute Klinge. Pass auf sie auf.'],L2:['Bring mir Sternenstahl. Dann schmiede ich Wunder.'],bk:['*Klang* *Klang*','Hart. Kalt. Gut.','Nicht stören.']},
 pip:{who:'Pip! Nur Pip. Früher war ich größer. Oder die Welt kleiner. Eins von beiden.',L1:['Hehe! Du lebst ja immer noch!'],L2:['Pip hat gewettet, dass du es schaffst. Pip gewinnt!'],bk:['Hehe!','Würfel? Würfel!','Psst! Ein Rätsel?']},
 ils:{who:'Meine Tochter ging fort, um die Sterne zu lesen. Ich blieb, um das Feuer zu hüten. Wir haben beide recht. Und beide sind wir allein.',L1:['Du hast Farbe im Gesicht. Das Feuer tut dir gut.'],L2:['Der Fluss taut. Zum ersten Mal seit Jahren höre ich ihn.'],bk:['Komm ans Feuer, Kind.','Brr. Nordwind.','Hast du gegessen?']},
 lio:{who:'Ich war Schwester im Orden des Lichts. Als das Feuer erlosch, schwiegen die Gebete. Doch mit jeder Glut, die du zurückbringst, höre ich sie wieder.',L0:['Glaube ist kein Gefühl, Wanderer. Er ist eine Kraft. Je stärker dein Glaube, desto heller deine Wunder.','Steigere deinen Glauben an den Schreinen. Dann wachsen deine Wunder mit dir.'],L1:['Ich spüre die Gluten in dir. Neue Gebete kehren zu mir zurück.'],L2:['Die Gebete sind fast vollständig. Bald lehre ich dich das Himmelslicht.'],bk:['Licht sei mit dir.','Ich bete für dich.','Die Gebete kehren zurück.']}};
var RIDL=[{q:'Ich habe Städte, aber keine Häuser, Berge, aber keine Bäume, Wasser, aber keine Fische. Was bin ich?',a:['Eine Karte','Ein Traum','Ein Spiegel'],r:0,gl:0,xp:600},
 {q:'Je mehr du davon nimmst, desto mehr lässt du hinter dir. Was ist es?',a:['Gold','Schritte','Asche'],r:1,gl:3,xp:1200},
 {q:'Füttere mich, und ich lebe. Gib mir zu trinken, und ich sterbe. Was bin ich?',a:['Ein Pferd','Ein Drache','Feuer'],r:2,gl:6,xp:2000}];
function nStage(){return GLC>=7?2:GLC>=3?1:0}
function npcD(id){return NPDD[id]||(NPDD[id]={n:'npc_'+id,A:NA[id]||NA.mara,ec:'#222'})}
function npcPort(id,m){var k=id+m;if(NPOR[k])return NPOR[k];var D=npcD(id),A=D.A,K=6,o=artImg(D,0,K,m),c=mkc(A.cw*K,A.ch*K),g=c.getContext('2d');g.drawImage(o.im,Math.round((A.fc[0]-A.cw/2)*K),Math.round((A.fc[1]-A.ch/2)*K),c.width,c.height,0,0,c.width,c.height);return NPOR[k]=c.toDataURL()}
function npcLine(n){var X=NPCX[n.id]||{},s=nStage(),L=(s==2&&X.L2)||(s>=1&&X.L1)||X.L0||n.L,i=RN.ow.nt[n.id]||0;if(s>0&&X['L'+s]&&i%3==2)L=n.L||L;return L[i%L.length]}
function rumor(){var L=[];WBA.forEach(function(a){if(!RN.ow.bd[a.ix]&&a.ix!=3)L.push({x:a.gx,y:a.gy,t:BS[a.ix].n,h:1})});WFB.forEach(function(f){if(!RN.ow.fb[f.id])L.push({x:f.x,y:f.y,t:BS[f.ix].n,h:0})});
 if(!L.length)return 'Alle Hüter sind gefallen. Nur der Flammenthron in der Mitte wartet noch auf dich.';
 L.sort(function(a,b){return Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y)});RN.ow.ru=(RN.ow.ru||0)+1;var q=L[RN.ow.ru%Math.min(3,L.length)],dx=q.x-P.x,dy=q.y-P.y,d=Math.hypot(dx,dy),
 dir=['Osten','Südosten','Süden','Südwesten','Westen','Nordwesten','Norden','Nordosten'][((Math.round(Math.atan2(dy,dx)/(Math.PI/4))%8)+8)%8],r=RGN[(cl(q.y,0,WH-1)>>3)*WN+(cl(q.x,0,WW-1)>>3)],rn=RG[r]?RG[r].n:'';
 return (q.h?'Man sagt, '+q.t+' wacht ':'Ich hörte, '+q.t+' streift ')+(d<320?'nicht weit von hier':'weit von hier')+' im '+dir+(rn?' umher, dort wo das '+rn+' beginnt':' umher')+'. '+(q.h?'Sei vorbereitet.':'Pass auf dich auf.')}
function npcBadge(n){var o=RN.ow,q=o.nq,b=n.fn=='mara'?hasQ():n.fn=='q'?(!q[n.id]&&n.q.p()>=n.q.g):n.fn=='gift'?!q[n.id]:false;if(b)return true;
 if(n.id=='lio')return !(RN.wk&&RN.wk.length)||WORD.some(function(id){return (RN.wk||[]).indexOf(id)<0&&GLC>=WUN[id].gl&&RN.xp>=WUN[id].xp});
 if(n.id=='ils')return q.ils&&!o.lt;if(n.id=='sel')return o.lt==1;if(n.id=='pip')return RIDL.some(function(r,i){return !(o.rd||{})[i]&&GLC>=r.gl});
 if(n.id=='brn')return QS().boss[2]&&!q.brn2;if(n.id=='brh')return q.brh&&QS().boss[12]&&!q.brh2;return false}
function talkUI(){var n=TN,o=RN.ow,q=o.nq,h='<div class="h npt"><img id=npi src="'+npcPort(n.id,0)+'" alt=""><div><b>'+n.n+'</b><small>'+n.s+'</small></div></div><div class="h nsp" id=nt></div>';NT.full=npcLine(n);NT.t=0;NPCT={id:n.id,t:0};
 if(n.id=='lio'&&!(RN.wk&&RN.wk.length)){RN.wk=['heal','orb'];if(!RN.wu)RN.wu='heal';save();NT.full='Du trägst noch einen Funken in dir. Hier, nimm zwei Gebete: Heilung und Lichtkugeln. Rüste sie am Schrein unter „Wunder“ aus.';snd(880,.5,'sine',.06,1320)}
 if(n.fn=='shop')h+='<button data-k=shop><b>Handeln</b></button>';if(n.fn=='inf')h+='<button data-k=inf><b>Waffe veredeln</b></button>';if(n.fn=='gam')h+='<button data-k=gam><b>Glücksspiel</b><br><small>250 XP</small></button>';
 if(n.fn=='wun')h+='<button data-k=wl><b>Wunder lernen</b><br><small>skalieren mit Glaube</small></button>';
 if(n.fn=='gift'&&!q[n.id])h+='<button data-k=gf><b>Geschenk annehmen</b></button>';
 if(n.fn=='q'&&!q[n.id]){var Q2=n.q,p=Math.min(Q2.g,Q2.p());h+='<div class=h>Aufgabe: '+Q2.t+' ('+p+'/'+Q2.g+')<br><small>Belohnung: '+rwT(Q2.r)+'</small></div>';if(p>=Q2.g)h+='<button data-k=qr><b>Belohnung holen</b></button>'}
 if(n.id=='ils'&&q.ils&&!o.lt)h+='<button data-k=lt><b>Brief annehmen</b><br><small>für Selma, ihre Tochter</small></button>';
 if(n.id=='sel'&&o.lt==1)h+='<button data-k=lg><b>Brief von Ilse übergeben</b></button>';
 if(n.id=='brn'&&!q.brn2)h+=QS().boss[2]?'<button data-k=bq><b>Sternenstahl geben</b><br><small>vom Sternenkoloss</small></button>':'<div class=h><small>Aufgabe: Besiege den Sternenkoloss und bring Brann Sternenstahl.</small></div>';
 if(n.id=='brh'&&q.brh&&!q.brh2)h+=QS().boss[12]?'<button data-k=bh><b>Vom Kriegsherrn berichten</b></button>':'<div class=h><small>Aufgabe: Besiege den Ersten Kriegsherrn, Bernhards alten Herrn.</small></div>';
 if(n.id=='pip'){var ri=RIDL.filter(function(r,i){return !(o.rd||{})[i]&&GLC>=r.gl})[0];if(ri)h+='<button data-k=rz><b>Rätsel lösen</b><br><small>'+ri.xp+' XP</small></button>'}
 h+='<button data-k=tk>Reden</button><button data-k=ww>Wer bist du?</button><button data-k=wr>Gerüchte</button><button class=w data-k=bye>Zurück</button>';cls.innerHTML=h}
var NPCT=null;
function npcSay(t){NT.full=t;NT.t=0;if(NPCT)NPCT.t=0}
function lioUI(){var K=RN.wk||[],h='<div class="h npt"><img id=npi src="'+npcPort('lio',0)+'" alt=""><div><b>Liora</b><small>Wunder lernen · XP '+RN.xp+' · Glaube '+RN.st.f+'</small></div></div><div class="h nsp" id=nt></div><div class=asl>';
 WORD.forEach(function(id){var w=WUN[id],kn=K.indexOf(id)>=0,lk=GLC<w.gl,dis=kn||lk||RN.xp<w.xp;h+='<button data-k="ln_'+id+'"'+(dis?' disabled':'')+'><i class=wi style="background:'+w.c+'"></i><b>'+w.n+'</b><small>'+(kn?'Gelernt':lk?'Ab '+w.gl+' Gluten':(w.xp?w.xp+' XP':'frei'))+' · GLB '+w.rq+'<br>'+w.d+'</small></button>'});
 cls.innerHTML=h+'</div><button class=w data-k=lb>Zurück</button>'}
function npcHandle(v){if(state!='talk'||!TN||!v)return 0;var n=TN,o=RN.ow,q=o.nq;
 if(v=='tk'){o.nt[n.id]=(o.nt[n.id]||0)+1;npcSay(npcLine(n));return 1}
 if(v=='ww'){npcSay((NPCX[n.id]||{}).who||n.L[0]);return 1}
 if(v=='wr'){npcSay(rumor());return 1}
 if(v=='wl'){lioUI();npcSay('Welches Gebet möchtest du lernen? Die stärksten öffnen sich erst, wenn du mehr Gluten heimbringst.');return 1}
 if(v=='lb'){talkUI();return 1}
 if(v.slice(0,3)=='ln_'){var id=v.slice(3),w=WUN[id];if(!w||RN.xp<w.xp||GLC<w.gl)return 1;RN.wk=RN.wk||[];if(RN.wk.indexOf(id)<0){RN.xp-=w.xp;RN.wk.push(id);if(!RN.wu)RN.wu=id;save();hud();snd(880,.5,'sine',.06,1320);burst(P.x,P.y,20,'#ffe08a',70)}lioUI();npcSay(w.n+' ist nun dein. Rüste es am Schrein unter „Wunder“ aus.');return 1}
 if(v=='lt'){o.lt=1;save();talkUI();npcSay('Bring diesen Brief zu Selma, der Sternleserin. Sag ihr ... nein. Gib ihr einfach den Brief.');return 1}
 if(v=='lg'){o.lt=2;RN.st.f+=2;save();hud();talkUI();npcSay('Von ... meiner Mutter? Sie schreibt, sie sei stolz auf mich. Hier, nimm diesen Sternensplitter. Er stärkt deinen Glauben. (+2 GLB)');snd(700,.5,'triangle',.06,1400);return 1}
 if(v=='bq'){q.brn2=1;var s=giveR({up:1});save();hud();talkUI();npcSay('Sternenstahl. Endlich. *Klang* Fertig. '+s.replace(/<[^>]+>/g,' '));return 1}
 if(v=='bh'){q.brh2=1;var s2=giveR({xp:3000});save();hud();talkUI();npcSay('Er ist frei. Und ich auch. Danke, Wanderer. Mein Eid gehört ab heute dir. '+s2.replace(/<[^>]+>/g,' '));return 1}
 if(v=='rz'){var i=RIDL.findIndex(function(r,j){return !(o.rd||{})[j]&&GLC>=r.gl});if(i<0)return 1;var r=RIDL[i];cls.innerHTML='<div class="h npt"><img id=npi src="'+npcPort('pip',0)+'" alt=""><div><b>Pip</b><small>Rätsel '+(i+1)+' von 3</small></div></div><div class="h nsp" id=nt></div>'+r.a.map(function(a,j){return '<button data-k="ra'+i+'_'+j+'">'+a+'</button>'}).join('')+'<button class=w data-k=lb>Aufgeben</button>';npcSay(r.q);return 1}
 if(v.slice(0,2)=='ra'){var pr=v.slice(2).split('_'),ri=+pr[0],aj=+pr[1],R0=RIDL[ri];if(aj==R0.r){o.rd=o.rd||{};o.rd[ri]=1;RN.xp+=R0.xp;save();hud();talkUI();npcSay('Hehe! Richtig! Pip ist beeindruckt. Nimm deine '+R0.xp+' XP!');snd(900,.4,'triangle',.06,1500)}else{talkUI();npcSay('Falsch! Hehehe! Denk nochmal nach, Wanderer.');snd(140,.3,'square',.04,90)}return 1}
 return 0}
var NBQ={};
function npcTick(dt){if(state=='talk'&&NPCT){NPCT.t+=dt;var el=document.getElementById('npi');if(el){var typing=NT.t*42<NT.full.length,m=typing&&Math.floor(NPCT.t*7)%2?1:0;if(el._m!==m){el._m=m;el.src=npcPort(NPCT.id,m)}}}}
function drawNPCw(n){var D=npcD(n.id),o=artImg(D,0,1,0),near=Math.hypot(P.x-n.x,P.y-n.y),bob=Math.round(Math.sin(T*2+n.x*.1)*.6),fl=near<70&&P.x<n.x,x0=Math.round(n.x-o.w/2),y0=Math.round(n.y+7-o.h+bob),t=T+n.x*.01,i;
 R(n.x-7,n.y+5,14,3,'rgba(0,0,0,.35)');
 if(n.id=='brn'){var ax=n.x+12,ay=n.y+3;R(ax-5,ay-3,10,3,'#4a4a54');R(ax-3,ay,6,4,'#2a2a30');R(ax-6,ay-4,12,1,'#7a7a88');if(Math.floor(t*1.4)%2==0&&Math.floor(t*14)%10==0)for(i=0;i<5;i++)pt.push({x:ax,y:ay-4,vx:(Math.random()-.5)*50,vy:-20-Math.random()*30,l:.35,c:i%2?'#ffd24a':'#ff7a1f',s:1})}
 if(n.id=='lio'){for(i=0;i<4;i++){var ph=(t*.4+i*.25)%1;R(n.x-6+i*4+Math.sin(t+i)*2,n.y-4-ph*18,1,1,'rgba(255,224,138,'+(1-ph).toFixed(2)+')')}}
 if(fl){cx.save();cx.translate(n.x*2,0);cx.scale(-1,1);cx.drawImage(o.im,x0,y0);cx.restore()}else cx.drawImage(o.im,x0,y0);
 if(n.id=='pip')for(i=0;i<3;i++){var a=t*5+i*2.09;R(n.x+Math.cos(a)*4-.5,n.y-14-Math.abs(Math.sin(a))*6,2,2,i==1?'#ffe14a':'#f0f0f0')}
 if(n.id=='sel')for(i=0;i<3;i++){var tw=Math.sin(t*3+i*2);if(tw>.3)R(n.x+8+i*4,n.y-22-i*3,1,1,'#cfe8ff')}
 if(n.id=='ger')disc(n.x+(fl?-8:8),n.y-11,4,'rgba(255,207,90,'+(.18+.06*Math.sin(t*6)).toFixed(2)+')');
 if(n.id=='ils'&&Math.floor(t*1.2)%3==0)R(n.x+(fl?-2:2),n.y-13-(t*8%4),2,1,'rgba(230,240,255,.5)');
 if(n.id=='lio')disc(n.x,n.y-14,6,'rgba(255,224,138,'+(.1+.05*Math.sin(t*3)).toFixed(2)+')');
 if(n.fn=='mara'){R(n.x+9,n.y-1,1,3,'#3a2a1a');R(n.x+8,n.y+1-Math.floor(T*10)%2,3,4,'#ff9a3a');R(n.x+9,n.y+2,1,2,'#fff0b0')}
 var q=npcBadge(n),hy=y0-7+Math.round(Math.sin(T*4));
 if(q){R(n.x-3,hy,7,6,'#f1e7d0');R(n.x-1,hy+6,2,2,'#f1e7d0');R(n.x,hy+1,1,3,'#c0392b');R(n.x,hy+4,1,1,'#c0392b')}
 else if(near<60&&state=='play'){var X=NPCX[n.id]||{},bk=X.bk||[n.L[0]],ci=Math.floor((T+n.x)/5.5),txt=bk[ci%bk.length];if(((T+n.x)%5.5)<3.6)npcBubble(n.x,hy+4,txt)}}
function npcBubble(x,y,t){cx.font='5px "Pixelify Sans",monospace';var w=Math.ceil(cx.measureText(t).width)+6,bx=Math.round(cl(x-w/2,camX+2,camX+W-w-2)),by=Math.round(y-8);
 R(bx,by,w,8,'rgba(241,231,208,.95)');R(bx+1,by-1,w-2,1,'rgba(241,231,208,.95)');R(bx+1,by+8,w-2,1,'rgba(241,231,208,.95)');R(Math.round(x)-1,by+9,2,2,'rgba(241,231,208,.95)');cx.fillStyle='#2a1e14';cx.fillText(t,bx+3,by+6)}
function drawTalk(){if(!TN)return;var k=LAND?2:3,D=npcD(TN.id),typ=NT.t*42<NT.full.length,m=typ&&Math.floor(T*7)%2?1:0,o=artImg(D,0,k,m),by=LAND?Math.round(H*.5):Math.round(H*.36);
 disc(W/2,by-o.h*.45,o.h*.62,'rgba(255,170,70,.07)');disc(W/2,by-o.h*.45,o.h*.4,'rgba(255,190,100,.08)');R(W/2-o.w*.35,by-2,o.w*.7,4,'rgba(0,0,0,.35)');cx.drawImage(o.im,Math.round(W/2-o.w/2),Math.round(by-o.h+Math.sin(T*2)))}
