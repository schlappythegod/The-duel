const fs=require('fs');const src=fs.readFileSync(process.argv[2],'utf8').match(/<script>([\s\S]*)<\/script>/)[1];
function el(){return{style:{},dataset:{},innerHTML:'',className:'',textContent:'',getContext:()=>new Proxy({},{get:(t,k)=>k in t?t[k]:()=>{},set:(t,k,v)=>(t[k]=v,true)}),getBoundingClientRect:()=>({left:0,top:0}),setPointerCapture(){},closest(){return this}}}
const els={};global.document={getElementById:id=>els[id]||(els[id]=el())};
global.innerWidth=390;global.innerHeight=844;global.addEventListener=()=>{};global.navigator={};
const store={};global.localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=String(v)};
let raf;global.requestAnimationFrame=f=>raf=f;global.window=global;
const run=new Function(src+';return{get state(){return state},set atk(v){atk=v},rq,go,newRun,get P(){return P},get B(){return B},get EN(){return EN},set MODE(v){MODE=v},get RN(){return RN},cls,hitBoss,killE,nextFight,update};');
const g=run();let t=0;function frames(n){for(let i=0;i<n;i++){t+=16.7;raf(t);if(i%7==0)g.atk=true;if(i%40==0)g.rq.roll=1;if(i%90==0)g.rq.skill=1;}}
for(const mode of ['story','dungeon','endless']){for(const k of ['p','m','s','b','j','c','d']){g.MODE=mode;g.newRun(k);
 // skip cutscenes
 for(let i=0;i<400&&g.state!='play';i++){frames(1);document.getElementById('c').onpointerdown&&0;}
 if(g.state=='cut'){/*tap through*/}
 frames(600);if(isNaN(g.P.hp)||isNaN(g.B.hp))throw new Error('NaN '+mode+k);}}
console.log('SMOKE_OK state=',g.state);
