'use strict';
// Панелі, кнопки, картки
const HEAD=()=>lang==='uk'?'"Ruslan Display","Neucha",serif':'"Skranji","Patrick Hand",serif',HAND=()=>lang==='uk'?'"Neucha",cursive':'"Patrick Hand",cursive';
const DIR={k:0,t:0,ask:0,next:55};
const icon={};
function icoURL(k){const id=k+S;if(icon[id])return icon[id];const f={pick:PIC.pick,forge:PIC.anvil,food:PIC.pot,lamp:PIC.lamp,museum:PIC.mirror,
  crew:k2=>{const o=g;g=k2;g.save();g.translate(.5,.18);g.scale(1.55,1.55);figure(pose('idle',0),HERO,'hero');g.restore();g=o},
  lift:k2=>{cog(k2,'#a5713f',.5,.5,.42,10,1);cog(k2,brass,.5,.5,.24,8,1)},gem:null}[k];
  const c=k==='gem'?artOf(0).gem:k==='ore'?inked(1,1,q=>{for(const[a,b,z]of[[.36,.4,.25],[.68,.46,.18],[.5,.72,.2]]){oval(q,'#c98524',a,b,z,z*.85);oval(q,'#ffd45e',a-z*.25,b-z*.28,z*.55,z*.36)}},.04):inked(1,1,f,.034);return icon[id]=c.toDataURL()}
const ico=(k,c='')=>`<img alt="" class="${c}" src="${icoURL(k)}">`;
const effect=k=>({pick:'pickI',crew:'crewI',forge:'forgeI',lift:'liftI',food:'foodI',lamp:'lampI',museum:'museumI'})[k];
const waitFor=k=>{const o=oreAt(G)*(DIR.k===2?3:1);return(cost(k,G)-G.ore)/o};
let zone='dig',dockKey='';
const CARDS={dig:['pick','crew','forge'],town:['lift','food','lamp','museum']};
function dock(force){ // структура панелі міняється рідко, числа щокадру
  const gi=atGate(G),list=CARDS[zone==='dig'?'dig':'town'].filter(k=>canSee(k,G)),b=bestBuy(G),st=ended(G)&&gi<0?'end':gi>=0?(G.quest?'busy':'gate'):'';
  const key=[zone,list,b,st,gi,lang,canRise(G),S].join('|');
  if(key!==dockKey||force){dockKey=key;let h='';
    if(st==='gate')h+=`<div class="gate"><b>${GUARD[gi][lang][0]}</b><p>${GUARD[gi][lang][1]}</p><button id="give" class="main">${ico('ore')}<span><b></b><small>${tr('giveT',{t:dur(QUEST[gi].min)})}</small></span></button></div>`;
    else if(st==='busy')h+=`<div class="gate"><p id="busy"></p></div>`;
    if(canRise(G))h+=`<button id="rise" class="strip"><span>${tr('rise')}</span><b>${tr('riseI',{n:gain()})}</b><small></small></button>`;
    if(st!=='gate'&&b&&list.length>1)h+=`<button id="best" class="main" data-k="${b}">${ico(b)}<span><b>${tr(b)}</b><small></small></span><i></i></button>`;
    h+=`<div class="cards">`+list.map(k=>`<button class="card${list.length===1?' one':''}" data-k="${k}">${ico(k)}<b>${tr(k)}</b><small class="lv"></small><em></em><i></i></button>`).join('')+'</div>';
    $('up').innerHTML=h;measure()}
  for(const q of $('up').querySelectorAll('.card')){const k=q.dataset.k,m=G.lv[k]>=UP[k].max,c=cost(k,G),ok=canBuy(k,G);set(q.children[2],G.lv[k]||'');set(q.children[3],m?tr('max'):num(c));q.classList.toggle('ok',ok);q.classList.toggle('max',m);q.setAttribute('aria-label',`${tr(k)}, ${tr(effect(k))}, ${num(c)}`);bar(q.lastChild,m?1:G.ore/c)}
  const m=$('best');if(m){const k=m.dataset.k,ok=canBuy(k,G);m.classList.toggle('ok',ok);set(m.querySelector('small'),tr(effect(k))+' · '+num(cost(k,G))+(ok?'':' · '+tr('wait',{t:dur(waitFor(k))})));bar(m.lastChild,G.ore/cost(k,G))}
  if($('rise')){const far=gi<0&&!ended(G)&&(GATES[worldAt(G.d)]-G.d)/speedAt(G)/TUNE.off;set($('rise').querySelector('small'),far>480?tr('riseHint',{t:dur(far)}):'')}
  if($('give')){const q=QUEST[gi],ok=G.ore>=q.ore;$('give').classList.toggle('ok',ok);set($('give').querySelector('b'),ok?tr('give',{n:num(q.ore)}):tr('need',{n:num(q.ore-G.ore)}))}
  if($('busy')&&G.quest)set($('busy'),tr('busy',{n:GUARD[G.quest.i][lang][0],t:dur(G.quest.left)}));
}
const set=(e,s)=>{if(e&&e.textContent!==s)e.textContent=s};
const bar=(e,v)=>{e.style.transform=`scaleX(${Math.max(0,Math.min(1,v)).toFixed(3)})`};
const gain=()=>String(Math.round(idolGain(G)*10)/10).replace('.',lang==='uk'?',':'.');
function measure(){const h=$("dock").getBoundingClientRect().height;dockH=h/cssS;$("box").style.setProperty("--dock",h+"px")}
function hud(){set($('ore'),num(G.ore));set($('gem'),num(G.gem));set($('rate'),tr('perMin',{n:'+'+num(oreAt(G)*(V.hold?TUNE.hold:1)*(DIR.k===2?3:DIR.k===1?.5:1))}));const d=shownD??G.d;set($('depth'),(d<100?d.toFixed(1).replace('.',lang==='uk'?',':'.'):Math.floor(d))+' '+tr('m'));const w=shownD===null?WN():worldAt(d);set($('world'),tr('w'+w));
  const gt=GATES[w],a=w?GATES[w-1]:0;bar($('prog'),(d-a)/(gt-a));set($('next'),gt+' '+tr('m'));dot($('bookb'),G.bag.length)}
const dot=(e,n)=>{const q=e.querySelector('u');q.hidden=!n;q.textContent=n};
let bumpT;const bump=()=>{$('orebox').classList.remove('bump');void $('orebox').offsetWidth;$('orebox').classList.add('bump')};
let toastT;function toast(s,ms=2600){$('toast').textContent=s;$('toast').classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>$('toast').classList.remove('on'),ms)}

/* ---- картки ---- */
let queue=[],cardOn=null;
function card(h,o={}){queue.push([h,o]);nextCard()}
function nextCard(){if(cardOn||!queue.length||flight)return;const[h,o]=queue.shift();cardOn=o;$('card').innerHTML=h;$('veil').hidden=false;o.snd&&SFX(o.snd);const b=$('card').querySelector('button');b&&b.focus({preventScroll:true});$('card').onclick=e=>{const q=e.target.closest('button');if(!q)return;const r=o.on?o.on(q.dataset.a,q):0;if(r!=='stay')closeCard()}}
function closeCard(){cardOn=null;$('veil').hidden=true;$('card').innerHTML='';dock(1);setTimeout(nextCard,140)}
const picImg=n=>`<img class="pic" alt="" src="${picture(n).toDataURL()}">`;
function findCard(id){const f=FINDS.find(q=>q.id===id);if(!f)return;const[a,b]=f[lang];
  card(`<small class="deep">${f.d} ${tr('m')}</small>${picImg(f.pic)}<h2>${a}</h2><p class="tale">${b}</p><div class="row">${f.c?f.c.map((c,i)=>`<button data-a="${i}">${c[lang][0]}</button>`).join(''):`<button data-a="ok">${tr('take')}</button>`}</div>`,{snd:'find',on:(q,e)=>{
    G.found[id]=1;G.bag=G.bag.filter(x=>x!==id);
    if(f.c&&q!=='ok'){const c=f.c[+q];if(c.min)G.ore+=oreAt(G)*c.min;if(c.gem)G.gem+=c.gem;const got=c.min?'+'+num(oreAt(G)*c.min):'+'+c.gem;$('card').innerHTML=`${picImg(f.pic)}<p class="tale">${c[lang][1]}</p><p class="got">${ico(c.min?'ore':'gem')}${got}</p><div class="row"><button data-a="fin">${tr('onward')}</button></div>`;$('card').onclick=x=>{if(x.target.closest('button'))closeCard()};keep();return'stay'}
    G.gem+=2;keep();if(id==='l2'||id==='ear'||id==='bell')SFX('knock')}})}
const openBag=()=>{for(const id of[...G.bag])if(!queue.some(q=>q[1].id===id))findCard(id)};
function gateCard(i){card(`<canvas id="gc" width="260" height="260" class="pic big"></canvas><h2>${GUARD[i][lang][0]}</h2><p class="tale">${GUARD[i][lang][2]}</p><p class="got">${tr('opened')}</p><div class="row"><button>${i===LAST?tr('onward'):tr('w'+Math.min(LAST,i+1))}</button></div>`,{snd:'gate',on:()=>{if(i===LAST)endCard()}});
  const c=$('gc');if(c){const o=g;g=c.getContext('2d');g.setTransform(230,0,0,230,130,20);const K=['#6f8a4f','#b8763f','#5f8fc0','#5a3a48'][i];figure({...pose('idle',0),uA:.35,fA:.6,uB:-.35,fB:-.1},{...GUA,top:K,top2:dim(K,.4),leg:dim(K,.1),leg2:dim(K,.5)},'guard');g=o}}
function endCard(){SFX('knock');card(`<h2>${tr('end')}</h2><p class="tale">${tr('endT')}</p><p class="tale">${tr('endQ')}</p><p class="got">${tr('found',{a:foundN(G),b:FINDS.length})}</p><div class="row"><button>${tr('endGo')}</button></div>`)}
function riseCard(){const n=gain();card(`<canvas id="ic" width="240" height="240" class="pic big"></canvas><h2>${tr('rise')}</h2><p class="tale">${tr('riseT',{n})}</p><p class="fine">${tr('riseKeep')}</p><p class="fine">${tr('riseLose')}</p><div class="row"><button data-a="go">${tr('riseGo')} · ${tr('riseI',{n})}</button><button data-a="no" class="ghost">${tr('riseNo')}</button></div>`,{on:a=>{if(a==='go'){rise(G);V.row=V.rowsBroken=0;V.scroll=0;V.rp=V.done=V.drop=0;SFX('rise');keep();flight={from:cam,to:-vh*.62,t:0,len:2.2,then:()=>{descend(0,0,3.2);toast(tr('exp',{n:G.exp}))}}}}});
  const c=$('ic');if(c){const k=c.getContext('2d');k.setTransform(210,0,0,210,15,15);idolFace(k,G.exp%4,{})}}
function nightCard(o){card(`<h2>${tr('night')}</h2><p class="fine">${tr('nightT',{t:dur(o.min)})}</p><ul class="sum">${o.m>.5?`<li>${ico('pick')}<b>${tr('nightM',{n:Math.floor(o.m)})}</b></li>`:''}<li>${ico('ore')}<b>${tr('nightO',{n:num(o.ore)})}</b></li>${o.gem>=1?`<li>${ico('gem')}<b>${tr('nightG',{n:num(o.gem)})}</b></li>`:''}</ul>${atGate(G)>=0?`<p class="fine">${tr('nightGate')}</p>`:''}${o.m<40&&canRise(G)&&atGate(G)<0?`<p class="tale">${tr('riseHint',{t:dur((GATES[worldAt(G.d)]-G.d)/speedAt(G)/TUNE.off)})}</p>`:''}${o.full?`<p class="fine">${tr('nightFull',{n:capHours(G)})}</p>`:''}${G.bag.length?`<p class="tale">${tr('nightF')}</p>`:''}<div class="row"><button>${tr(G.bag.length?'take':'onward')}</button></div>`,{on:()=>openBag()})}

/* ---- щоденник і налаштування ---- */
function book(tab='finds'){const a=foundN(G);cardOn&&closeCard();
  const F=FINDS.map(f=>G.found[f.id]?`<li>${picImg(f.pic)}<div><b>${f[lang][0]}</b><p>${f[lang][1]}</p></div></li>`:'').join('');
  const Lk=LOOK.map((l,i)=>`<li class="lk"><canvas data-i="${i}" width="150" height="190"></canvas><b>${tr('l'+i)}</b><button data-l="${i}" ${(G.look||0)==i?'disabled':''}>${(G.look||0)==i?tr('worn'):i&&!G.looks.includes(i)?ico('gem')+LOOKCOST[i]:tr('wear')}</button></li>`).join('');
  $('sheet').innerHTML=`<header><nav><button data-t="finds" class="${tab==='finds'?'on':''}">${tr('finds')}</button><button data-t="look" class="${tab==='look'?'on':''}">${tr('look')}</button><button data-t="set" class="${tab==='set'?'on':''}">${tr('set')}</button></nav><button data-t="x" class="x" aria-label="${tr('close')}">✕</button></header>`+(tab==='finds'?`<p class="fine">${a?tr('found',{a,b:FINDS.length}):tr('nofind')}</p><ul class="book">${F}</ul>`:tab==='look'?`<ul class="looks">${Lk}</ul>`:
   `<div class="opts">${['music','sfx'].map(k=>`<label>${tr(k)}<input type="range" min="0" max="1" step=".1" data-o="${k}" value="${G.opt[k]}"></label>`).join('')}${['buzz','calm'].map(k=>`<label>${tr(k)}<input type="checkbox" data-o="${k}" ${G.opt[k]?'checked':''}></label>`).join('')}<label>${tr('lang')}<select data-o="lang"><option value="uk" ${lang==='uk'?'selected':''}>Українська</option><option value="en" ${lang==='en'?'selected':''}>English</option></select></label><p class="fine">${tr('leave',{n:capHours(G)})}</p><fieldset><legend>${tr('test')}</legend><button data-t="t8">${tr('t8')}</button><button data-t="t10">${tr('t10')}</button></fieldset><button data-t="reset" class="ghost">${tr('reset')}</button></div>`);
  $('sheet').hidden=false;for(const c of $('sheet').querySelectorAll('canvas')){const o=g,l=G.look;g=c.getContext('2d');g.setTransform(170,0,0,170,75,14);G.look=c.dataset.i;man(0,.985,1,1,'idle',0,0);G.look=l;g=o}}
let sure=0;
$('sheet').addEventListener('click',e=>{const q=e.target.closest('button');if(!q)return;SFX('tap');const t=q.dataset.t;if(t==='x')return void($('sheet').hidden=true);if(t==='t8'){$('sheet').hidden=true;G.last-=8*36e5;return back()}if(t==='t10'){G.ore=G.ore*10+100;return}if(t==='reset'){if(!sure){sure=1;q.textContent=tr('resetQ');return}wipe();return}if(t)return book(t);
  if(q.dataset.l){const i=+q.dataset.l;if(i&&!G.looks.includes(i)){if(G.gem<LOOKCOST[i])return SFX('no');G.gem-=LOOKCOST[i];G.looks.push(i)}G.look=i;SFX('buy');keep();book('look')}});
$('sheet').addEventListener('input',e=>{const o=e.target.dataset.o;if(!o)return;if(o==='lang'){G.lang=lang=e.target.value;document.documentElement.lang=lang;labels();book('set')}else G.opt[o]=e.target.type==='checkbox'?e.target.checked:+e.target.value;volumes();keep()});
function labels(){document.title=tr('name');for(const[i,k]of[['bookb','finds'],['toSurf','surf'],['toTown','town'],['toDig','dig']]){$(i).setAttribute('aria-label',tr(k));set($(i).querySelector('span'),tr(k))};set($('vask'),tr('vein'));$('deep').innerHTML=`<b>${tr('deep')}</b><small>${tr('deepI')}</small>`;$('rich').innerHTML=`<b>${tr('rich')}</b><small>${tr('richI')}</small>`;dockKey=''}
