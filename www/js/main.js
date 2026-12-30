'use strict';
// Цикл гри, керування, збереження
const KEY='dno-1';let G,cssS=43,shownD=null,flight=null,idleT=0;
function load(){for(const k of[KEY,KEY+'-b'])try{const q=JSON.parse(localStorage.getItem(k));if(q&&q.v===1&&isFinite(q.ore)&&isFinite(q.d)){const f=newGame(Date.now());return{...f,...q,lv:{...f.lv,...q.lv},opt:{...f.opt,...q.opt}}}}catch(e){}return newGame(Date.now())}
let qual=1,slowN=0,saves=0,frozen=false;
function keep(){if(frozen)return;G.last=Date.now();try{const s=JSON.stringify(G);if(saves++%6===5){const o=localStorage.getItem(KEY);o&&localStorage.setItem(KEY+'-b',o)}localStorage.setItem(KEY,s)}catch(e){}}
function wipe(){frozen=true;try{localStorage.removeItem(KEY);localStorage.removeItem(KEY+'-b')}catch(e){}location.reload()}
G=load();lang=G.lang||(/^(uk|ru)/.test(navigator.language||'')?'uk':'en');document.documentElement.lang=lang;

function size(){const b=$('box').getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1)*qual;if(!b.width)return;cv.width=Math.round(b.width*dpr);cv.height=Math.round(b.height*dpr);S=cv.width/VW;cssS=b.width/VW;vh=cv.height/S;measure();if(!flight)cam=zone==='dig'?digY():zone==='town'?townCam():camMin()}
new ResizeObserver(size).observe($('box'));new ResizeObserver(measure).observe($('dock'));

/* ---- камера ---- */
const target=()=>zone==='dig'?digY():zone==='town'?townCam():camMin();
function go(z){if(flight)return;zone=z;$('hint').hidden=z!=='dig'||!!G.seen.hold||atGate(G)>=0;camGoal=target();dock();for(const[i,k]of[['toSurf','surf'],['toTown','town'],['toDig','dig']])$(i).classList.toggle('on',k===z)}
function descend(d0,d1,len=4.6){flight={from:camMin(),to:digY(),t:d1<=d0?-1.4:0,len,d0,d1};cam=flight.from;zone='dig';$('hint').hidden=true;if(d1<=d0)$('box').classList.add('intro');if(G.opt.calm){flight.t=flight.len-.01}}
function camera(dt){
  if(flight){flight.t+=dt;const t=Math.max(0,Math.min(1,flight.t/flight.len)),e=ease(t);if(flight.d1!==undefined)flight.to=digY();cam=lerp(flight.from,flight.to,e);if(flight.d1!==undefined)shownD=lerp(flight.d0,flight.d1,Math.max(0,(t-.45)/.55)**1.5);if(t>=1){const f=flight;flight=null;$('box').classList.remove('intro');shownD=null;if(f.then)f.then();else{go('dig');cam=digY();camGoal=null;nextCard()}}return}
  if(camGoal!==null){camGoal=drag?null:zone==='dig'?digY():camGoal;if(camGoal!==null){cam+=(camGoal-cam)*Math.min(1,dt*6);if(Math.abs(camGoal-cam)<.01&&zone!=='dig')camGoal=null}}
  else if(!drag){cam+=camV*dt;camV*=Math.exp(-dt*4);cam=Math.max(camMin(),Math.min(camMax(),cam));const z=cam>digY()-vh*.35?'dig':cam>-vh*.42?'town':'surf';if(z!==zone&&Math.abs(camV)<6){zone=z;go(z);if(z!=='dig')camGoal=null}}}

/* ---- палець ---- */
let drag=null;
cv.addEventListener('pointerdown',e=>{wake();idleT=0;if(flight){flight.t=Math.max(flight.t,flight.len*.8);return}try{cv.setPointerCapture(e.pointerId)}catch(x){}const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)/cssS,y=(e.clientY-b.top)/cssS;drag={y:e.clientY,y0:e.clientY,cam,t:performance.now(),x,wy:y+cam,v:0,mv:false};
  if(zone==='dig'){V.hold=1;$('hint').hidden=true;G.seen.hold=1;tapDig(x,y+cam)}});
cv.addEventListener('pointermove',e=>{if(!drag)return;const d=e.clientY-drag.y0;if(!drag.mv&&Math.abs(d)>14){drag.mv=true;V.hold=0;camGoal=null}if(drag.mv){const n=performance.now(),dy=(drag.y-e.clientY)/cssS;cam=Math.max(camMin(),Math.min(camMax(),cam+dy));drag.v=lerp(drag.v,dy/Math.max(.008,(n-drag.t)/1000),.5);drag.t=n;drag.y=e.clientY}});
const lift=()=>{if(!drag)return;V.hold=0;if(drag.mv)camV=performance.now()-drag.t<60?drag.v:0;else if(zone!=='dig')tapTown(drag.x,drag.wy);drag=null};
cv.addEventListener('pointerup',lift);cv.addEventListener('pointercancel',lift);
function tapDig(x,y){const n=V.glint;if(n&&Math.hypot(n.x-x,n.y+digY()-y)<1){V.glint=null;V.gT=35+Math.random()*50;if(n.gem){G.gem+=1;toast(tr('glint'),1300);fly(n.x,n.y+digY(),'gem',0)}else{const o=oreAt(G)*1.5;G.ore+=o;toast(tr('glintO',{n:num(o)}),1300);for(let i=0;i<9;i++)fly(n.x,n.y+digY(),'ore',i*.04)}SFX('ore');buzz(20);return}
  spark(x,Math.max(digY()+faceY()-.1,Math.min(y,digY()+faceY()+.4)),'#ffe6a0',5,3);V.rp=Math.min(.999,V.rp+.03)}
function tapTown(x,y){if(x<.4||x>7.9)return;const i=Math.floor(y/FLOOR),k=TOWN[i];if(!k||y<0||y>TOWN.length*FLOOR)return;purchase(k)}

/* ---- купівлі: утримання купує підряд ---- */
function purchase(k,quiet){if(!buy(k,G)){if(!quiet){SFX('no');const q=$('up').querySelector(`.card[data-k="${k}"]`);if(q){q.classList.remove('shake');void q.offsetWidth;q.classList.add('shake')}}return false}
  SFX('buy',G.lv[k]%7);buzz(8);if(k==='crew')toast(tr('joins',{n:NAMES[lang][(G.lv.crew-1)%NAMES[lang].length]}));if(CARDS.town.includes(k)&&G.lv[k]===1){toast(tr(k));go('town');camGoal=Math.max(townCam(),TOWN.indexOf(k)*FLOOR-vh*.25)}
  idleT=0;dock();return true}
let rep=null;
$('up').addEventListener('pointerdown',e=>{wake();const q=e.target.closest('button');if(!q)return;idleT=0;
  if(q.id==='give'){if(startQuest(G)){SFX('buy',3);keep()}else SFX('no');return dock(1)}if(q.id==='rise')return riseCard();
  const k=q.dataset.k;if(!k)return;purchase(k);rep={k,t:.38}});
addEventListener('pointerup',()=>rep=null);addEventListener('pointercancel',()=>rep=null);
$('up').addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const q=e.target.closest('button');if(!q)return;e.preventDefault();q.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));rep=null});
$('up').addEventListener('contextmenu',e=>e.preventDefault());
$('toSurf').onclick=()=>{wake();SFX('tap');go('surf')};$('toTown').onclick=()=>{wake();SFX('tap');go('town')};$('toDig').onclick=()=>{wake();SFX('tap');go('dig')};
$('bookb').onclick=()=>{wake();SFX('tap');if(G.bag.length)openBag();else book()};
for(const[i,k]of[['deep',1],['rich',2]])$(i).onclick=()=>{DIR.k=k;DIR.t=40;DIR.ask=0;$('vein').hidden=true;SFX('buy',4)};

/* ---- повернення ---- */
function back(){const d0=G.d,o=offline(G,Date.now());for(const q of o.ev)if(q.k==='gate')queue.push([null,{gate:q.i}]);const gates=o.ev.filter(q=>q.k==='gate').map(q=>q.i);queue=queue.filter(q=>q[0]);keep();
  if(o.min>=3&&(o.ore>1||o.m>.5)){descend(d0,G.d);nightCard(o);gates.forEach(gateCard)}else{gates.forEach(gateCard);if(G.bag.length)dot($('bookb'),G.bag.length)}}
document.addEventListener('visibilitychange',()=>{if(document.hidden){keep();rep=null;V.hold=0;drag=null;ac&&ac.suspend()}else{prev=0;back();ac&&ac.resume()}});
addEventListener('pagehide',keep);

/* ---- кадр ---- */
let prev=0,uiT=0,saveT=0,skip=0,simT=0;const EV=[];
function live(dt){ // справжній час гри
  simT+=dt;if(simT<.05)return;const m=simT/60;simT=0;step(G,m,V.hold?TUNE.hold:1,DIR.k,EV);
  while(EV.length){const e=EV.shift();if(e.k==='gate'){gateCard(e.i);keep()}if(e.k==='reach'){SFX('gate');buzz(60);dock(1);keep()}if(e.k==='find'){SFX('find');buzz([20,60,20]);if(!G.seen.find){G.seen.find=1;findCard(e.id)}else toast(FINDS.find(f=>f.id===e.id)[lang][0])}}}
function tick(dt){
  clock+=dt;idleT+=dt;live(dt);digTick(dt);camera(dt);V.shake=Math.max(0,V.shake-dt);
  if(rep){rep.t-=dt;if(rep.t<0){rep.t=.075;if(!purchase(rep.k,1))rep=null}}
  if(DIR.k){DIR.t-=dt;if(DIR.t<=0){DIR.k=0;DIR.next=60+Math.random()*50}}else if(DIR.ask>0){DIR.ask-=dt;if(DIR.ask<=0){$('vein').hidden=true;DIR.next=60+Math.random()*50}}else if(atGate(G)<0&&!ended(G)&&G.d>25&&zone==='dig'){DIR.next-=dt;if(DIR.next<=0){DIR.ask=14;$('vein').hidden=false;SFX('tap')}}
  if(DIR.ask>0&&(atGate(G)>=0||zone!=='dig')){DIR.ask=0;$('vein').hidden=true;DIR.next=20}
  V.gT=(V.gT??22)-dt;if(V.gT<0&&!V.glint&&atGate(G)<0){V.glint={x:Math.random()<.5?1+Math.random()*.4:7.6+Math.random()*.4,y:faceY()-1.2-Math.random()*2.4,t:12,gem:Math.random()<.3}}if(V.glint&&(V.glint.t-=dt)<0){V.glint=null;V.gT=30}
  V.bubT-=dt;if(V.bubT<0){if(V.bubble){V.bubble=null;V.bubT=9+Math.random()*12}else{const L=TALK[lang][worldAt(G.d)];V.bubble={s:L[Math.random()*L.length|0],i:Math.random()*menN()|0};V.bubT=4.5}}
  if((uiT+=dt)>.1){uiT=0;hud();dock()}
  if((saveT+=dt)>5){saveT=0;keep()}}
let still=0;
function frame(t){requestAnimationFrame(frame);if(window.__stop)return;const quiet=idleT>8&&!flight&&PARTS.length<60;if(quiet&&(skip^=1))return;const dt=Math.min(.1,prev?(t-prev)/1000:.016);if(prev&&t-prev>2000){prev=t;back();return}prev=t;tick(dt);draw(dt);
  // слабкий телефон: якщо кадри стабільно довгі, малюємо трохи дрібніше
  if(!quiet&&!flight){slowN=dt>.03?slowN+1:Math.max(0,slowN-2);if(slowN>90&&qual>.6){qual-=.2;slowN=0;size()}}}
$('hint').hidden=!!G.seen.hold;set($('hint'),tr('hold'));labels();size();go('dig');cam=digY();
Promise.race([Promise.all([HEAD(),HAND()].map(f=>document.fonts.load('40px '+f,tr('name')+' 0123'))),new Promise(r=>setTimeout(r,2500))]).catch(()=>0).then(()=>{size();dock(1);hud();artOf(worldAt(G.d));if(G.t>0)back();else if(!G.seen.intro){G.seen.intro=1;descend(0,0,5.6)}draw(.016);$('load').hidden=true;requestAnimationFrame(frame)});
window.__dno={get G(){return G},V,tick,draw,go,back,size,DIR,set cam(v){cam=v;camGoal=null},get cam(){return cam},get flight(){return flight},set flight(v){flight=v;if(!v){shownD=null;$('box').classList.remove('intro')}},set G(v){G=v},UP,T,TALK,GUARD,canSee,buy,QUEST,ended,TUNE,size,purchase,WN,digY,faceY,townH,findCard,gateCard,endCard,riseCard,book,closeCard,dock,hud,FINDS,GATES,offline,step,newGame,E:{cost,speedAt,oreAt,power,rise,buy,atGate,startQuest,capHours}};

/* ---- лише в Android: кнопка «Назад» ---- */
let leaving=0;const native=window.Capacitor?.Plugins?.App;
function goBack(){if(!$('sheet').hidden)return void($('sheet').hidden=true);if(cardOn||flight)return;if(zone!=='dig')return go('dig');if(Date.now()-leaving<2000){keep();return native?.exitApp()}leaving=Date.now();toast(tr('back2'),1900)}
native?.addListener('backButton',goBack);window.__dno.goBack=goBack;
