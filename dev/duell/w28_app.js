/* ===================== APP: SPIELSTAND ÜBERTRAGEN · ALS APP INSTALLIEREN · OFFLINE (PWA) ===================== */
var APPV=window.DUELL_VER||'dev',APPM=!!window.DUELL_PWA;
/* ---------- Spielstand als Code ---------- */
function svKeys(){var o={};try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf('duell')==0&&k!='duell_ver')o[k]=localStorage.getItem(k)}}catch(e){}return o}
function b64e(u8){var s='';for(var i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)}
function b64d(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
function gzp(u8,dir){var cs=dir?new CompressionStream('gzip'):new DecompressionStream('gzip');return new Response(new Blob([u8]).stream().pipeThrough(cs)).arrayBuffer().then(function(b){return new Uint8Array(b)})}
function svExport(){try{if(RN&&P&&state!='title'&&state!='pick'&&state!='cut')save()}catch(e){}var d=svKeys();if(!d.duell_save)return Promise.resolve(null);
 var u=new TextEncoder().encode(JSON.stringify({v:1,t:Date.now(),d:d}));
 if(window.CompressionStream)return gzp(u,1).then(function(z){return 'DUELLZ1:'+b64e(z)}).catch(function(){return 'DUELL1:'+b64e(u)});return Promise.resolve('DUELL1:'+b64e(u))}
function svParse(code){return Promise.resolve().then(function(){code=(code||'').replace(/\s+/g,'');var m=/^(DUELLZ?1):([A-Za-z0-9+\/=]+)$/.exec(code);if(!m)throw new Error('Das ist kein gültiger Spielstand-Code.');var u=b64d(m[2]);
  if(m[1]=='DUELLZ1'){if(!window.DecompressionStream)throw new Error('Dieser Browser kann den Code nicht entpacken.');return gzp(u,0)}return u}).then(function(u){var o=JSON.parse(new TextDecoder().decode(u));if(!o||!o.d||!o.d.duell_save)throw new Error('Im Code steckt kein Spielstand.');return o})}
function svInfo(o){try{var s=JSON.parse(o.d.duell_save),R2=s.RN,t=Math.floor(R2.t||0);return (CN[s.ck]||'?')+' · Lv '+((R2.lv||0)+1)+(R2.ow?' · '+Object.keys(R2.ow.bd||{}).filter(function(k){return k!='3'}).length+'/9 Gluten':'')+' · '+Math.floor(t/3600)+':'+('0'+Math.floor(t%3600/60)).slice(-2)+' h'+(o.t?'<br><small>gespeichert am '+new Date(o.t).toLocaleString('de-AT',{dateStyle:'short',timeStyle:'short'})+'</small>':'')}catch(e){return 'Spielstand'}}
/* ---------- Fenster ---------- */
var SVM=null,SVC='',SVO=null,DLNS=null;
if(!APPM){try{if(window.claude&&typeof claude.use=='function')claude.use('downloads').then(function(n){DLNS=n||null},function(){})}catch(e){}}
function svBox(h){if(!SVM){SVM=document.createElement('div');SVM.id='svm';cv.parentNode.appendChild(SVM);
  ['keydown','keyup','keypress'].forEach(function(t){SVM.addEventListener(t,function(e){e.stopPropagation()})});
  ['pointerdown','touchstart'].forEach(function(t){SVM.addEventListener(t,function(e){e.stopPropagation()},{passive:true})});
  SVM.addEventListener('click',function(e){var b=e.target.closest('[data-s]');if(b){e.stopPropagation();svDo(b.dataset.s)}});
}
 SVM.innerHTML='<div class=sb>'+h+'</div>';SVM.style.display='flex';svFit()}
function svFit(){if(!SVM)return;SVM.style.fontSize=Math.max(12,(LAND?3.6:4.2)*S)+'px'}
function svClose(){if(SVM)SVM.style.display='none';SVO=null}
function svNote(t,c){var n=SVM&&SVM.querySelector('.sn');if(n){n.innerHTML=t;n.style.color=c||'#9fe8a0'}}
function svExportUI(){svBox('<b class=st>SPIELSTAND EXPORTIEREN</b><p>Einen Moment …</p>');svExport().then(function(c){SVC=c;if(!c){svBox('<b class=st>SPIELSTAND EXPORTIEREN</b><p>Es gibt noch keinen Spielstand. Starte zuerst ein Spiel.</p><button data-s=x>Schließen</button>');return}
  svBox('<b class=st>SPIELSTAND EXPORTIEREN</b><p>'+svInfo({d:svKeys(),t:Date.now()})+'</p><p class=sm>Kopiere den Code und füge ihn in der App ein:<br>⚙ → System → Spielstand importieren</p><textarea readonly class=sc>'+c+'</textarea><div class=sn></div><div class=sr><button data-s=copy class=hi>Code kopieren</button>'+(APPM||DLNS?'<button data-s=file>Als Datei speichern</button>':'')+'</div><button data-s=x>Schließen</button>')})}
function svImportUI(){svBox('<b class=st>SPIELSTAND IMPORTIEREN</b><p class=sm>Füge den Code aus dem alten Spiel ein oder wähle die gespeicherte Datei.</p><textarea class=sc placeholder="DUELLZ1:…"></textarea><input type=file accept=".txt,.json,text/plain" style="display:none"><div class=sn></div><div class=sr><button data-s=paste>Einfügen</button><button data-s=pick>Datei wählen</button></div><button data-s=chk class=hi>Spielstand prüfen</button><button data-s=x>Abbrechen</button>');
 var fi=SVM.querySelector('input[type=file]');fi.onchange=function(){var f=fi.files&&fi.files[0];if(!f)return;f.text().then(function(t){SVM.querySelector('.sc').value=t.trim();svDo('chk')})}}
function svDo(k){var ta=SVM&&SVM.querySelector('.sc');
 if(k=='x'){svClose();return}
 if(k=='copy'){var done=function(){svNote('✓ Kopiert! Jetzt in der App einfügen.')},fb=function(){try{ta.removeAttribute('readonly');ta.select();ta.setSelectionRange(0,1e7);var ok=document.execCommand('copy');ta.setAttribute('readonly','');if(ok)done();else svNote('Bitte den Code lange drücken und „Alles auswählen“ → „Kopieren“.','#ffd24a')}catch(e){svNote('Bitte den Code lange drücken und kopieren.','#ffd24a')}};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(SVC).then(done,fb);else fb();return}
 if(k=='file'){var fn='das-duell-spielstand-'+new Date().toISOString().slice(0,10)+'.txt';if(!APPM){if(!DLNS){svNote('Speichern geht hier nicht – bitte „Code kopieren“ nutzen.','#ffd24a');return}DLNS.save({filename:fn,data:SVC}).then(function(){svNote('✓ Datei gespeichert.')},function(e){var c=e&&e.code;svNote(c=='declined'?'Speichern abgebrochen.':c=='host_unavailable'?'Die Claude-App kann hier keine Dateien speichern – bitte „Code kopieren“ nutzen.':'Speichern ging nicht – bitte „Code kopieren“ nutzen.','#ffd24a')});return}
  try{var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([SVC],{type:'text/plain'}));a.download=fn;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},2000);svNote('✓ Datei gespeichert (Ordner „Downloads“).')}catch(e){svNote('Speichern geht hier nicht – bitte „Code kopieren“ nutzen.','#ffd24a')}return}
 if(k=='paste'){if(navigator.clipboard&&navigator.clipboard.readText)navigator.clipboard.readText().then(function(t){ta.value=t.trim();svDo('chk')},function(){svNote('Bitte lange ins Feld drücken und „Einfügen“ wählen.','#ffd24a')});else svNote('Bitte lange ins Feld drücken und „Einfügen“ wählen.','#ffd24a');return}
 if(k=='pick'){SVM.querySelector('input[type=file]').click();return}
 if(k=='chk'){svParse(ta.value).then(function(o){SVO=o;var cur=svKeys().duell_save;svBox('<b class=st>SPIELSTAND LADEN?</b><p>'+svInfo(o)+'</p>'+(cur?'<p class=sm style="color:#ff9a7a">Achtung: Der Spielstand auf diesem Gerät wird ersetzt.</p>':'')+'<button data-s=load class=hi>Ja, laden</button><button data-s=x>Abbrechen</button>')},function(e){svNote(e.message,'#ff8a7a')});return}
 if(k=='load'&&SVO){try{Object.keys(SVO.d).forEach(function(q){if(q.indexOf('duell')==0&&q!='duell_ver')localStorage.setItem(q,SVO.d[q])});svBox('<b class=st>GELADEN ✓</b><p>Das Spiel startet neu …</p>');setTimeout(function(){location.reload()},700)}catch(e){svNote('Speichern fehlgeschlagen: '+e.message,'#ff8a7a')}}}
/* ---------- ⚙-Menü: System-Reiter ---------- */
var _apAH=admHtml;admHtml=function(){var h=_apAH();if(ADM.tab=='sys'){var j=h.indexOf('<div class=ac>');if(j>=0)h=h.slice(0,j+14)+'<div class=hl style="grid-column:1/-1"><b>Spielstand</b></div>'+admB('sv_ex','Spielstand exportieren')+admB('sv_im','Spielstand importieren')+h.slice(j+14)}return h};
var _apAD=admDo;admDo=function(k){if(k=='sv_ex'){svExportUI();return}if(k=='sv_im'){svImportUI();return}return _apAD(k)};
/* ---------- Installieren & Titel ---------- */
var BIP=null;function appInst(){try{return matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches}catch(e){return false}}
addEventListener('beforeinstallprompt',function(e){e.preventDefault();BIP=e;if(state=='title')titleUI()});
addEventListener('appinstalled',function(){BIP=null;if(state=='title')titleUI()});
var _apTU=titleUI;titleUI=function(){_apTU();if(!APPM)return;var add=function(k,b,s){var e=document.createElement('button');e.dataset.k=k;e.className='app';e.innerHTML='<b>'+b+'</b><small>'+s+'</small>';cls.appendChild(e)};
 if(BIP&&!appInst())add('inst','Als App installieren','Eigenes Symbol · Vollbild · offline spielbar');
 if(!svKeys().duell_save)add('svimp','Spielstand übertragen','Fortschritt aus dem alten Spiel übernehmen')};
var _apUH=uiHandle;uiHandle=function(v){if(state=='title'){if(v=='inst'&&BIP){BIP.prompt();BIP.userChoice.then(function(){BIP=null;titleUI()});return 1}if(v=='svimp'){svImportUI();return 1}}return _apUH(v)};
/* ---------- Offline-Dienst, Update-Hinweis, dauerhafter Speicher ---------- */
if(APPM){var swReg=function(){if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(function(){})};if(document.readyState=='complete')swReg();else addEventListener('load',swReg);
 try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
 try{var lv=localStorage.getItem('duell_ver');localStorage.setItem('duell_ver',APPV);if(lv&&lv!=APPV)setTimeout(function(){var n=document.createElement('div');n.id='updt';n.innerHTML='✓ Update installiert';cv.parentNode.appendChild(n);setTimeout(function(){n.style.opacity=0},2600);setTimeout(function(){n.remove()},3400)},600)}catch(e){}}
addEventListener('resize',function(){setTimeout(svFit,0)});
(function(){var st=document.createElement('style');st.textContent=
'#svm{position:absolute;inset:0;z-index:30;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.72);font-family:"Pixelify Sans",monospace}'+
'#svm .sb{width:min(92%,30em);max-height:92%;overflow:auto;box-sizing:border-box;background:#120e14;border:2px solid #d4a73a;box-shadow:0 0 0 2px #000,0 .5em 2em rgba(0,0,0,.7);padding:.9em;display:flex;flex-direction:column;gap:.55em;color:#e8dcc0}'+
'#svm .st{color:#ffd24a;letter-spacing:.08em}#svm p{margin:0;line-height:1.35}#svm .sm{color:#b8a888;font-size:.85em}'+
'#svm .sc{width:100%;box-sizing:border-box;height:6.5em;resize:none;background:#07060a;color:#9fe8ff;border:1px solid #5a4a2a;font-family:monospace;font-size:.75em;padding:.4em;word-break:break-all}'+
'#svm .sr{display:flex;gap:.5em}#svm .sr button{flex:1}'+
'#svm button{font-family:inherit;font-size:1em;padding:.75em .6em;background:#221c14;color:#e8dcc0;border:1px solid #8a6a2a;cursor:pointer}#svm button.hi{background:#3a2a10;color:#ffd24a;border-color:#d4a73a}'+
'#svm .sn{min-height:1.1em;font-size:.85em}'+
'#cls button.app{border-color:#5aa8ff!important}#cls button.app b{color:#9fd0ff}'+
'#updt{position:absolute;left:50%;top:6%;transform:translateX(-50%);z-index:31;background:rgba(14,10,16,.92);border:1px solid #7fe08a;color:#9fe8a0;font-family:"Pixelify Sans",monospace;padding:.5em .9em;transition:opacity .6s}';
document.head.appendChild(st)})();
