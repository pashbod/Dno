'use strict';
// Економіка гри. Чисті функції без екрана: ними ж рахується офлайн і грає бот

const GATES=[300,800,1500,2400];           // ворота світів, м. Проба закінчується на четвертих
const LAST=GATES.length-1;
const TUNE={hard:80,walls:[1,20,1200,200000],speed:4,ore:16,deep:900,hold:1.5,off:.6,cap:8,idol:.4};
// покращення бригади й кімнати: ціна = base * grow^рівень; from: глибина, з якої доступно
const UP={
  pick:{base:15,grow:1.28,max:999,from:0},
  crew:{base:180,grow:1.357,max:24,from:12},
  forge:{base:900,grow:1.434,max:999,from:40},
  lift:{base:2200,grow:1.62,max:30,from:120},
  food:{base:9000,grow:3.2,max:4,from:300},
  lamp:{base:52000,grow:3.4,max:5,from:800},
  museum:{base:240000,grow:4,max:5,from:1500}};
const KEEP=['food','lamp','museum'];       // лишаються в новій експедиції
// сторож просить руду й час бригади, хвилини
const QUEST=[{ore:2600,min:2},{ore:90000,min:25},{ore:2.2e6,min:90},{ore:6e7,min:180}];

const newGame=now=>({v:1,ore:0,gem:0,d:0,best:0,mult:1,exp:1,lv:{pick:0,crew:0,forge:0,lift:0,food:0,lamp:0,museum:0},
  open:[0,0,0,0],quest:null,found:{},bag:[],calm:0,pay:0,t:0,active:0,last:now,start:now,seen:{},looks:[],look:'',opt:{music:.6,sfx:.8,buzz:true,calm:false,note:false},lang:''});

const worldAt=d=>{let w=0;while(w<LAST&&d>=GATES[w])w++;return w};
const nextGate=S=>{for(let i=0;i<=LAST;i++)if(!S.open[i]&&S.d<=GATES[i])return i;return LAST};
const foundN=S=>Object.keys(S.found).length;
const power=S=>S.mult*(1+S.lv.pick)*(1+.3*S.lv.crew)*1.15**S.lv.forge*(1+.02*S.lv.museum*foundN(S));
const hard=d=>(1+d/TUNE.hard)*TUNE.walls[worldAt(d)];
const speedAt=S=>power(S)*TUNE.speed/hard(S.d);                         // м за хвилину
const oreAt=S=>power(S)*TUNE.ore*(1+S.d/TUNE.deep)*(1+.12*S.lv.lift);     // руди за хвилину
const cost=(k,S)=>UP[k].base*UP[k].grow**S.lv[k];
const canSee=(k,S)=>S.best>=UP[k].from;
const canBuy=(k,S)=>canSee(k,S)&&S.lv[k]<UP[k].max&&S.ore>=cost(k,S);
function buy(k,S){if(!canBuy(k,S))return false;S.ore-=cost(k,S);S.lv[k]++;return true}
const capHours=S=>TUNE.cap+S.lv.food;

const atGate=S=>{for(let i=0;i<=LAST;i++)if(!S.open[i]&&S.d>=GATES[i])return i;return-1};
const ended=S=>S.d>=GATES[LAST];
function startQuest(S){const i=atGate(S);if(i<0||S.quest||S.ore<QUEST[i].ore)return false;S.ore-=QUEST[i].ore;S.quest={i,left:QUEST[i].min,all:QUEST[i].min};return true}

// один крок: dt хвилин, k: множник швидкості (утримання пальця, офлайн), dir: 0 рівно, 1 вглиб, 2 до руди
function step(S,dt,k=1,dir=0,ev=null){
  S.t+=dt;
  if(S.quest){S.quest.left-=dt;if(S.quest.left<=0){const i=S.quest.i;S.open[i]=1;S.quest=null;ev&&ev.push({k:'gate',i})}}
  S.ore+=oreAt(S)*k*dt*(dir===2?3:dir===1?.5:1);
  if(S.d>=GATES[LAST]||atGate(S)>=0)return;
  let nd=S.d+speedAt(S)*k*dt*(dir===1?2.2:dir===2?.5:1);
  const g=GATES[worldAt(S.d)],i=worldAt(S.d);
  if(nd>=g&&!S.open[i]){nd=g;ev&&ev.push({k:'reach',i})}else nd=Math.min(nd,GATES[LAST]);
  for(const f of FINDS)if(!S.found[f.id]&&!S.bag.includes(f.id)&&f.d<=nd&&f.d>=0){S.bag.push(f.id);ev&&ev.push({k:'find',id:f.id})}
  if(S.lv.lamp){const a=Math.floor(S.d/60),b=Math.floor(nd/60);if(b>a)S.gem+=(b-a)*(S.lv.lamp>=1?1:0)*(1+(S.lv.lamp-1)*.5)}
  S.d=nd;S.best=Math.max(S.best,nd);
}
// час без гравця. Годинник назад дає нуль, вперед обмежений їдальнею
function offline(S,now){
  const ms=now-S.last;S.last=now;const got={min:0,m:0,ore:0,gem:0,ev:[],full:false};if(!(ms>0))return got;
  const min=ms/6e4,cap=capHours(S)*60,use=Math.min(min,cap),d=S.d,o=S.ore,q=S.gem;let left=use;
  while(left>0){const dt=Math.min(left,Math.max(.25,use/400));step(S,dt,TUNE.off,0,got.ev);left-=dt}
  got.min=min;got.m=S.d-d;got.ore=S.ore-o;got.gem=S.gem-q;got.full=min>cap;return got}

// нова експедиція: сила ідола залежить від того, скільки світів пройдено
const idolGain=S=>1+TUNE.idol*Math.max(0,S.open.reduce((a,v)=>a+(v?1:0),0)+(S.d>=GATES[LAST]?1:0));
const canRise=S=>S.open[1]>0;
function rise(S){if(!canRise(S))return 0;const k=idolGain(S);S.mult*=k;S.exp++;S.d=0;S.ore=0;for(const q in S.lv)if(!KEEP.includes(q))S.lv[q]=0;S.quest=null;return k}
// що порадити великою кнопкою: найдешевше з доступного
const bestBuy=S=>{let b=null;for(const k in UP)if(canSee(k,S)&&S.lv[k]<UP[k].max){const c=cost(k,S);if(!b||c<b[1])b=[k,c]}return b&&b[0]};

if(typeof module!=='undefined')module.exports={GATES,LAST,TUNE,UP,KEEP,QUEST,newGame,worldAt,power,hard,speedAt,oreAt,cost,canSee,canBuy,buy,capHours,atGate,ended,startQuest,step,offline,idolGain,canRise,rise,bestBuy,foundN,nextGate};
