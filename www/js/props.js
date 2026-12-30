'use strict';
// Малюнки знахідок і п'ять кімнат містечка. Кімната: 7.3 завширшки, 3.5 заввишки, підлога на 3.5

const wood='#8a5a30',wood2='#b57a42',wood3='#5f3b20',iron='#7d8492',brass='#d9a441';
const box=(k,c,x,y,w,h,r=.05)=>{k.fillStyle=c;k.beginPath();k.roundRect(x,y,w,h,r);k.fill()};
const PIC={
 pick:k=>{line(k,wood,.09,[.24,.9],[.64,.26]);line(k,'#9aa3b2',.11,[.3,.2],[.62,.08,.92,.44]);line(k,'#e4e9f0',.035,[.34,.18],[.62,.1,.86,.36])},
 tally:k=>{box(k,'#7c8a80',.06,.12,.88,.76,.1);for(let i=0;i<4;i++)line(k,'#f4ecd0',.05,[.2+i*.13,.28],[.18+i*.13,.7]);line(k,'#f4ecd0',.05,[.12,.62],[.66,.36]);line(k,'#f4ecd0',.05,[.8,.28],[.79,.48])},
 pot:k=>{line(k,iron,.045,[.24,.42],[.5,.02,.76,.42]);k.fillStyle='#3d4048';k.beginPath();k.moveTo(.16,.4);k.quadraticCurveTo(.12,.92,.5,.92);k.quadraticCurveTo(.88,.92,.84,.4);k.fill();oval(k,'#c98a3a',.5,.41,.33,.07);line(k,wood2,.06,[.6,.4],[.78,.1]);oval(k,'#5b606c',.34,.62,.06,.14,.3)},
 note:k=>{k.save();k.translate(.5,.5);k.rotate(-.08);box(k,'#efe0b4',-.36,-.42,.72,.84,.04);poly(k,'#cdb67e',[.36,.42],[.16,.42],[.36,.22]);for(let i=0;i<5;i++)line(k,'#6b4a3a',.028,[-.26,-.26+i*.13],[-.05,-.29+i*.13,.05,-.25+i*.13],[.12,-.24+i*.13,i===4?.02:.26,-.27+i*.13]);k.restore()},
 feet:k=>{box(k,'#d9aa62',.06,.1,.88,.8,.12);for(const[x,y]of[[.32,.26],[.62,.42],[.36,.62],[.66,.78]]){oval(k,'#8a5f2c',x,y,.075,.11,.1);oval(k,'#8a5f2c',x+.01,y+.13,.05,.045)}},
 door:k=>{box(k,'#6b4a3a',.16,.06,.68,.9,[.34,.34,.02,.02]);for(let y=0;y<6;y++)for(let x=0;x<3;x++)box(k,(x+y)%2?'#c0764a':'#a9623c',.2+x*.21-(y%2)*.05,.2+y*.125,.19,.105,.02);oval(k,'#120812',.56,.5,.07,.05)},
 toy:k=>{for(const x of[.26,.4,.62,.74])line(k,wood,.07,[x,.62],[x+(x<.5?-.03:.03),.86]);k.fillStyle=wood2;k.beginPath();k.ellipse(.5,.55,.3,.15,0,0,TAU);k.fill();poly(k,wood2,[.64,.52],[.72,.18],[.94,.32],[.9,.42],[.8,.4],[.78,.58]);line(k,'#c7301f',.05,[.7,.2],[.62,.36,.6,.46]);line(k,wood3,.05,[.12,.9],[.5,1,.88,.9]);oval(k,INK,.8,.3,.02,.025);line(k,'#c7301f',.05,[.2,.5],[.1,.6,.12,.72])},
 lamp:k=>{line(k,iron,.04,[.36,.2],[.5,.02,.64,.2]);box(k,'#5b606c',.32,.18,.36,.1,.03);box(k,'#ffd873',.34,.28,.32,.44,.05);oval(k,'#fff6c8',.5,.52,.07,.14);box(k,'#5b606c',.28,.72,.44,.14,.04);line(k,'#5b606c',.03,[.5,.28],[.5,.38])},
 mirror:k=>{box(k,'#9cc9e6',.1,.06,.8,.88,.14);poly(k,'#dff4ff',[.16,.5],[.5,.1],[.66,.1],[.16,.7]);oval(k,'#4a6c8c',.52,.36,.09,.1);k.fillStyle='#4a6c8c';k.beginPath();k.moveTo(.36,.84);k.quadraticCurveTo(.38,.48,.52,.48);k.quadraticCurveTo(.68,.48,.68,.84);k.fill();line(k,'#4a6c8c',.05,[.62,.56],[.8,.3])},
 ear:k=>{box(k,'#7ba3c9',.06,.08,.88,.84,.12);k.strokeStyle='#f4fcff';k.lineWidth=.045;for(const r of[.12,.23,.34]){k.beginPath();k.arc(.3,.5,r,-1,1);k.stroke()}oval(k,'#f4fcff',.28,.5,.06,.06)},
 bell:k=>{oval(k,wood,.5,.1,.08,.06);k.fillStyle=brass;k.beginPath();k.moveTo(.14,.78);k.quadraticCurveTo(.28,.66,.28,.42);k.quadraticCurveTo(.3,.12,.5,.12);k.quadraticCurveTo(.7,.12,.72,.42);k.quadraticCurveTo(.72,.66,.86,.78);k.fill();oval(k,'#8a5a1c',.5,.79,.36,.07);oval(k,'#5b3a10',.5,.88,.08,.07);line(k,INK,.04,[.62,.8],[.56,.62],[.64,.5],[.58,.36]);line(k,'#ffe6a0',.04,[.38,.3],[.36,.5])},
 anvil:k=>{poly(k,'#4c515e',[.06,.3],[.3,.24],[.92,.24],[.92,.42],[.66,.5],[.62,.68],[.8,.82],[.8,.92],[.24,.92],[.24,.82],[.42,.68],[.4,.5],[.2,.44]);poly(k,'#8a92a2',[.1,.3],[.3,.25],[.9,.25],[.9,.3]);k.strokeStyle=brass;k.lineWidth=.035;k.beginPath();k.arc(.56,.4,.06,0,TAU);k.stroke()},
 hand:k=>{box(k,'#54303a',.06,.06,.88,.88,.1);k.fillStyle='#ff9a4a';k.beginPath();k.ellipse(.5,.62,.17,.19,0,0,TAU);k.fill();for(const[x,y,a]of[[.33,.36,-.2],[.45,.27,-.05],[.57,.28,.08],[.68,.38,.24]])line(k,'#ff9a4a',.085,[.5+(x-.5)*.75,.52],[x,y]);line(k,'#ff9a4a',.085,[.36,.66],[.2,.54])}};

/* ---- полотна, намальовані один раз ---- */
const LAY=new Map();let layS=0,layMade=0,layPx=0;
// f малює у власних клітинках; світло, запалене всередині, запам'ятовується разом із малюнком
function layer(key,w,h,f){
  if(layS!==S){LAY.clear();layPx=0;layS=S}
  let L=LAY.get(key);if(L){LAY.delete(key);LAY.set(key,L);return L}
  const c=document.createElement('canvas');c.width=Math.ceil(w*S);c.height=Math.ceil(h*S);const og=g,ol=LIGHTS;g=c.getContext('2d');g.setTransform(S,0,0,S,0,0);LIGHTS=[];
  try{f()}finally{L={c,w:c.width/S,h:c.height/S,li:LIGHTS};g=og;LIGHTS=ol}
  LAY.set(key,L);layMade++;layPx+=c.width*c.height;if(layPx>19e6)for(const[k,q]of LAY){LAY.delete(k);layPx-=q.c.width*q.c.height;q.c.width=0;if(layPx<15e6)break} // до 76 МБ
  return L}
const stamp=(L,x,y)=>{g.drawImage(L.c,x,y,L.w,L.h);for(const q of L.li)LIGHTS.push([q[0]+x,q[1]+y,q[2],q[3],q[4],q[5]])};

/* ---- людина ---- */
const LOOK=[{coat:'#c9803a',vest:'#2f6f72',hat:'#a86f32'},{coat:'#2f6ba8',vest:'#e0ecf6',hat:'#1f3a5f'},{coat:'#5a48a0',vest:'#b49cff',hat:'#2d2454'},{coat:'#c4362e',vest:'#fff0d6',hat:'#8a201c'}];
const LOOKCOST=[0,20,45,80];
const MEN=[{hair:'#4a2616',skin:'#f0b78e'},{hair:'#2a1a16',skin:'#cf9264'},{hair:'#a04a1c',skin:'#f6c8a2'},{hair:'#e0b04a',skin:'#f8cfaa'},{hair:'#7a7a84',skin:'#e6a882'},{hair:'#1c1214',skin:'#ac6c46'}];
const TOPS=['#f4ead2','#e8bc6a','#8fd0b0','#f0a48c','#b8cdf0','#d8dc80'],COATS=['','#3f8a8f','#b8503c','#6a8f48','#8460b0','#c49a3c'],HELM=['#f6bd38','#f2683c','#38b3a6','#f4ecd8','#8f74e0','#5fa8f0'];
const NF=16;
const POSE={sit:(c,i)=>({lean:.05+.03*sin(c+i),y:.17,tA:1.5,kA:.08,tB:1.35,kB:-.05,uA:.7+.5*Math.max(0,sin(c+i*2)),fA:1.9+.5*Math.max(0,sin(c+i*2)),uB:.5,fB:1.7}),
  cook:c=>({...pose('idle',0),uA:1.3+.25*sin(c),fA:1.7+.3*cos(c)}),bench:c=>({...pose('idle',0),uA:1.2+.15*sin(c),fA:1.65+.2*sin(c)}),bellows:c=>({...pose('push',c),lean:.2}),
  walk:c=>{const o=pose('run',c);return{...o,lean:.06,tA:o.tA*.55,kA:o.kA*.55,tB:o.tB*.55,kB:o.kB*.55,uA:.35*sin(-c)+.1,fA:.35*sin(-c)+.4,uB:.35*sin(c)+.1,fB:.35*sin(c)+.4}}};
function manArt(i,L,po,c,tool,helm){ // малює людину в полі 2×1.7, ноги на 1.5, середина 0.9
  const m=MEN[i%6],P={...HERO,...L,coat:i%6?COATS[i%6]:L.coat,vest:i%2?dim(L.vest,.12):L.vest,hair:m.hair,skin:m.skin,skin2:dim(m.skin,.3),top:TOPS[i%6],top2:dim(TOPS[i%6],.25)};
  if(i%6&&L!==LOOK[0])P.coat=mix(L.coat,COATS[i%6],.35);
  const oc=clock;clock=c/2.4;const o=POSE[po]?POSE[po](c,i):pose(po,c);g.save();g.translate(.9,1.5-.965);
  const h=figure(o,P,'hero',1,helm?'bare':'hat');clock=oc;
  if(helm){const[x,y]=h.hd,c2=HELM[i%6],E=new Path2D;g.save();g.translate(x,y-.045);g.rotate(o.lean*.6);E.moveTo(-.155,.015);E.bezierCurveTo(-.16,-.2,.15,-.21,.15,.01);E.lineTo(.215,.03);E.quadraticCurveTo(.2,.055,.14,.05);E.lineTo(-.15,.05);E.closePath();ink(E,c2,.28,.014,-.014,.036);line(g,lit(c2,.45),.02,[-.03,-.128],[.02,-.13]);line(g,dim(c2,.35),.018,[-.005,-.145],[.0,.03]);
    oval(g,INK,.125,-.05,.056,.056);oval(g,'#fff7cf',.128,-.05,.038,.038);g.restore()}
  if(tool==='pick'){const a=o.fA+1.05,q=h.hA,e=[q[0]+sin(a)*.34,q[1]+cos(a)*.34],b=[q[0]-sin(a)*.14,q[1]-cos(a)*.14],n=[cos(a),-sin(a)];line(g,INK,.085,b,e);line(g,wood2,.045,b,e);const u=(l,s)=>[e[0]+n[0]*l+sin(a)*s,e[1]+n[1]*l+cos(a)*s];line(g,INK,.105,u(-.21,-.07),[...u(0,.06),...u(.21,-.07)]);line(g,'#9fb0c8',.06,u(-.21,-.07),[...u(0,.06),...u(.21,-.07)]);line(g,'#f4f8ff',.018,u(-.18,-.06),[...u(0,.045),...u(.12,-.02)])}
  if(tool==='hammer'){const a=o.fA+1.2,q=h.hA,e=[q[0]+sin(a)*.2,q[1]+cos(a)*.2],n=[cos(a),-sin(a)];line(g,INK,.08,q,e);line(g,wood2,.045,q,e);const u=l=>[e[0]+n[0]*l,e[1]+n[1]*l];line(g,INK,.16,u(-.07),u(.07));line(g,'#9aa6b8',.11,u(-.06),u(.06))}
  if(tool==='mug'){const q=h.hA;box(g,INK,q[0]-.02,q[1]-.1,.12,.14,.02);box(g,wood2,q[0],q[1]-.08,.08,.1,.02);box(g,'#fff6dc',q[0],q[1]-.09,.08,.03,.01)}
  if(tool==='crate'){box(g,INK,h.hA[0]-.1,h.hA[1]-.19,.3,.26,.03);box(g,wood2,h.hA[0]-.075,h.hA[1]-.165,.25,.21,.02);oval(g,'#ffcf4a',h.hA[0]+.05,h.hA[1]-.17,.09,.04)}
  if(tool==='lamp'){const q=h.hA;g.save();g.translate(q[0]-.09,q[1]-.02);g.scale(.2,.26);PIC.lamp(g);g.restore()}
  g.restore()}
// людина на сцені: 16 кадрів циклу лежать готовими
function man(x,y,z,dir,po,c,i=0,tool=null,helm=false){
  const f=((Math.round(c/TAU*NF)%NF)+NF)%NF,lk=G&&G.look?+G.look:0,q=z>1.2?1.6:1,L=layer(`m${i%6}|${lk}|${po}|${f}|${tool}|${helm}|${q}`,2*q,1.7*q,()=>{g.scale(q,q);manArt(i,LOOK[lk],po,f/NF*TAU,tool,helm)}),k=z/q;
  g.save();g.translate(x,y);g.scale(dir*k,k);g.drawImage(L.c,-.9*q,-1.5*q,L.w,L.h);g.restore()}

/* ---- меблі ---- */
const glow=(x,y,r,c,a=1,cone=0)=>LIGHTS.push([x,y,r,c,a,cone]);
const table=(x,y,w,h=.75)=>{for(const q of[x+.12,x+w-.12])line(g,INK,.13,[q,y],[q,y-h]),line(g,wood3,.075,[q,y],[q,y-h]);box(g,INK,x-.05,y-h-.1,w+.1,.2,.05);box(g,wood2,x,y-h-.06,w,.12,.03);box(g,lit(wood2,.35),x,y-h-.06,w,.035,.02)};
const shelf=(x,y,w)=>{box(g,INK,x-.04,y-.03,w+.08,.17,.03);box(g,wood,x,y,w,.1,.02);box(g,lit(wood,.3),x,y,w,.03,.02);for(const q of[x+.15,x+w-.15])poly(g,wood3,[q-.04,y+.1],[q+.04,y+.1],[q,y+.26])};
const barrel=(x,y,z=.6,c='#9a6434')=>{g.save();g.translate(x,y);g.scale(z,z);g.fillStyle=INK;g.beginPath();g.ellipse(0,-.5,.46,.55,0,0,TAU);g.fill();g.fillStyle=c;g.beginPath();g.moveTo(-.3,-.02);g.quadraticCurveTo(-.5,-.5,-.3,-.98);g.lineTo(.3,-.98);g.quadraticCurveTo(.5,-.5,.3,-.02);g.fill();line(g,lit(c,.4),.06,[-.2,-.1],[-.33,-.5,-.2,-.9]);line(g,dim(c,.3),.1,[.25,-.08],[.38,-.5,.25,-.92]);for(const q of[-.24,-.76])line(g,'#4c515e',.08,[-.38,q],[0,q+.05,.38,q]);g.restore()};
const hangLamp=(x,l,r=2.6,c='#ffb84a',i=0)=>{const a=sin(clock*1.1+i)*.05,X=x+sin(a)*l,Y=cos(a)*l;line(g,INK,.035,[x,0],[X,Y]);put(picLamp(c),X-.24,Y-.06,.48,.6);glow(X,Y+.24,r,c)};
const picLamp=c=>layer('lamp'+c,.8,1,()=>{g.scale(.8,1);line(g,INK,.07,[.36,.2],[.5,.02,.64,.2]);box(g,INK,.24,.14,.52,.76,.08);box(g,'#6b7484',.3,.17,.4,.12,.03);box(g,c,.31,.29,.38,.44,.05);box(g,lit(c,.6),.35,.32,.14,.36,.05);oval(g,'#fffbe8',.5,.54,.08,.15);box(g,'#6b7484',.27,.73,.46,.12,.04)}).c;
const spark=(x,y,c,n,v=2)=>{if(PARTS.length<160)for(let i=0;i<n;i++)PARTS.push({x,y,vx:(Math.random()-.5)*v*1.6,vy:-Math.random()*v,l:.3+Math.random()*.5,c,z:.02+Math.random()*.04,f:5,s:1})};
const hammerAt={};
const flame=(x,y,z)=>{for(const[k,q]of[[1,'#ff4f1e'],[.72,'#ff9a30'],[.42,'#ffe98a']]){g.fillStyle=q;g.beginPath();g.moveTo(x-.45*z*k,y);g.quadraticCurveTo(x-.5*z*k,y-.55*z*k,x+.12*z*sin(clock*9+k*3),y-1.1*z*k*(.85+.15*sin(clock*13+k*5)));g.quadraticCurveTo(x+.5*z*k,y-.55*z*k,x+.45*z*k,y);g.fill()}};
const puff=(x,y,c='#efe6d8',z=.14,a=.3)=>PARTS.push({x:x+OX+(Math.random()-.5)*.3,y:y+OY,vx:.1,vy:-.5,l:1.5,c,z,f:-.1,a});
const plant=(x,y,z=1,p='#c4622d')=>{for(const[a,b,c]of[[-.22,-.62,'#4f9a4a'],[.2,-.66,'#6fbb52'],[0,-.82,'#86d060'],[-.1,-.5,'#3f8a45'],[.14,-.48,'#5aa84e']]){line(g,INK,.13*z,[x,y-.3*z],[x+a*z*.6,y-.5*z,x+a*z,y+b*z]);line(g,c,.075*z,[x,y-.3*z],[x+a*z*.6,y-.5*z,x+a*z,y+b*z])}poly(g,INK,[x-.2*z,y-.36*z],[x+.2*z,y-.36*z],[x+.14*z,y+.02],[x-.14*z,y+.02]);poly(g,p,[x-.16*z,y-.31*z],[x+.16*z,y-.31*z],[x+.11*z,y-.02],[x-.11*z,y-.02])};
const rug=(x,y,w,c)=>{oval(g,INK,x,y,w/2+.05,.12);oval(g,c,x,y-.01,w/2,.085);oval(g,lit(c,.35),x,y-.01,w/2-.18,.05);oval(g,c,x,y-.01,w/2-.3,.03)};
const picFrame=(x,y,w,h,f)=>{box(g,INK,x-.05,y-.05,w+.1,h+.1,.05);box(g,brass,x,y,w,h,.04);box(g,'#2a1826',x+.07,y+.07,w-.14,h-.14,.02);g.save();g.translate(x+.07,y+.07);g.scale(w-.14,h-.14);f(g);g.restore()};
const bunting=(x0,x1,y,cs)=>{line(g,INK,.03,[x0,y],[(x0+x1)/2,y+.5,x1,y]);const n=9;for(let i=1;i<n;i++){const t=i/n,x=lerp(x0,x1,t),Y=y+t*(1-t)*2*.5+.0;poly(g,INK,[x-.13,Y-.02],[x+.13,Y-.02],[x,Y+.3]);poly(g,cs[i%cs.length],[x-.09,Y+.015],[x+.09,Y+.015],[x,Y+.23])}};

// спільне для всіх кімнат: стіна свого кольору, балки, панель, тінь
function roomBase(w,tintC,panel){
  g.fillStyle=pat(w,'wall');g.fillRect(0,0,7.5,3.6);g.save();g.globalCompositeOperation='soft-light';g.fillStyle=tintC;g.fillRect(0,0,7.5,3.6);g.restore();g.globalAlpha=.42;g.fillStyle=tintC;g.fillRect(0,0,7.5,3.6);g.globalAlpha=1;
  box(g,dim(panel,.35),0,2.62,7.5,.95,0);for(let x=0;x<13;x++){box(g,x%2?panel:lit(panel,.08),x*.6+.02,2.7,.56,.85,.02);box(g,lit(panel,.25),x*.6+.02,2.7,.56,.03,0)}box(g,INK,-.1,2.58,7.7,.13,0);box(g,lit(panel,.2),-.1,2.61,7.7,.06,0);
  for(const x of[2.42,5]){box(g,INK,x-.14,0,.28,2.65,0);box(g,wood3,x-.09,0,.18,2.65,0);box(g,wood,x-.09,0,.06,2.65,0);poly(g,INK,[x-.5,.12],[x+.5,.12],[x+.1,.62],[x-.1,.62]);poly(g,wood,[x-.38,.15],[x+.38,.15],[x+.06,.55],[x-.06,.55])}
  box(g,INK,-.1,-.1,7.7,.3,0);box(g,wood,-.1,-.1,7.7,.23,0);box(g,wood2,-.1,.05,7.7,.05,0);
  const q=g.createLinearGradient(0,0,0,3.5);q.addColorStop(0,'#0c071466');q.addColorStop(.3,'#0c071400');q.addColorStop(.85,'#0c071400');q.addColorStop(1,'#0c071455');g.fillStyle=q;g.fillRect(0,0,7.5,3.6)}

const ROOM={
 forge:{w:0,tint:'#a8402c',panel:'#6b3a30',
  s(lv){box(g,INK,.25,.62,1.9,2.95,[.9,.9,.05,.05]);box(g,'#6a3a36',.32,.69,1.76,2.85,[.84,.84,.03,.03]);for(let y=0;y<7;y++)for(let x=0;x<4;x++){const c=(x*3+y)%3?'#a85e4c':'#c4745a';box(g,c,.4+x*.42-(y%2)*.12,1.02+y*.35,.38,.3,.04);box(g,lit(c,.25),.4+x*.42-(y%2)*.12,1.02+y*.35,.38,.05,.03)}
   box(g,INK,.62,1.7,1.16,1.3,[.55,.55,.05,.05]);box(g,INK,.9,-.1,.6,.85);box(g,'#7a4640',.96,-.1,.48,.85,.02);box(g,brass,.55,1.5,1.3,.1,.03);
   shelf(5.25,1.02,1.95);for(let i=0;i<Math.min(5,1+(lv/3|0));i++){g.save();g.translate(5.27+i*.38,1.06);g.scale(.42,.62);PIC.pick(g);g.restore()}
   if(lv>6){box(g,INK,5.5,.42,.5,.57,.05);box(g,'#5a6a8a',5.55,.47,.4,.5,.04);oval(g,brass,5.75,.7,.12,.14)}
   rug(3.6,3.46,2.6,'#8f2f2a');g.save();g.translate(3.1,2.42);g.scale(1.15,1.1);PIC.anvil(g);g.restore();barrel(6.65,3.5,.75);barrel(5.98,3.5,.55,'#7486a0');if(lv>10)bunting(2.6,4.85,.3,['#ffcf4a','#f2683c','#fff0d0'])},
  l(lv,c,id){flame(1.2,2.95,.95);const f=.85+.15*sin(clock*11);glow(1.2,2.4,4.1*f,'#ff7a28');glow(1.2,2.6,1.6,'#ffd070',.9);
   const cy=clock*5.2,s=sin(cy);man(4.6,3.5,1.5,-1,'dig',cy,1,'hammer');const n=Math.floor(cy/TAU);if(s<-.92&&hammerAt[id]!==n){hammerAt[id]=n;spark(3.75+OX,2.6+OY,'#ffe28a',9,3.4);SFX('clang')}
   box(g,mix('#ff6a24','#ffe08a',.5+.5*sin(clock*3)),3.35,2.62,.5,.07,.02);glow(3.6,2.6,1.1,'#ffa040',.9);if(lv>4)man(2.6,3.5,1.35,-1,'bellows',clock*3,4)}},
 lift:{w:1,tint:'#1f7a80',panel:'#3f5a5c',
  s(lv){const n=Math.min(6,1+(lv/2|0));for(let i=0;i<n;i++){const x=5.4+(i%3)*.62,y=3.5-(i/3|0)*.62;box(g,INK,x-.03,y-.58,.62,.6,.05);box(g,i%2?wood2:wood,x+.02,y-.53,.52,.5,.03);line(g,wood3,.05,[x+.06,y-.48],[x+.5,y-.08]);oval(g,'#c98524',x+.28,y-.55,.2,.1);oval(g,'#ffd45e',x+.25,y-.58,.13,.06)}
   picFrame(5.35,.42,1.05,.72,k=>{box(k,'#7ab0c8',0,0,1,1,0);poly(k,'#4f7a5a',[0,1],[.3,.4],[.55,.75],[.8,.3],[1,1])});box(g,INK,6.65,.5,.5,.5,.25);oval(g,'#f4ecd8',6.9,.75,.2,.2);rug(4.3,3.46,1.7,'#2f6f72')},
  l(lv){const a=clock*.8;[[1.55,1.45,1.12,'#d08a48',1,14],[3.2,2.15,.75,'#f0bc4a',-1.55,10],[.62,2.8,.58,'#8fa0b8',-1.9,8]].forEach(([x,y,r,q,s,n],i)=>{const L=layer('cog'+i,r*2.2,r*2.2,()=>{g.translate(r*1.1,r*1.1);cog(g,INK,0,0,r+.06,n,1);cog(g,dim(q,.3),0,0,r,n,1);cog(g,q,-.02,-.03,r*.97,n,1);g.strokeStyle=lit(q,.4);g.lineWidth=.05;g.beginPath();g.arc(0,0,r*.62,0,TAU);g.stroke();for(let j=0;j<5;j++)oval(g,INK,cos(j/5*TAU)*r*.5,sin(j/5*TAU)*r*.5,.07,.07)});g.save();g.translate(x,y);g.rotate(a*s);g.drawImage(L.c,-r*1.1,-r*1.1,L.w,L.h);g.restore()});
   line(g,INK,.09,[1.55,1.45],[4.4,.38],[7.4,.38]);line(g,'#e0c68a',.045,[1.55,1.45],[4.4,.38],[7.4,.38]);man(4.5,3.5,1.5,-1,'push',clock*3.2,2);line(g,INK,.12,[3.2,2.15],[3.2+cos(a*1.55)*.55,2.15-sin(a*1.55)*.55]);hangLamp(4.75,.62,3.2,'#ffc46a',1);glow(1.55,1.5,2.4,'#ffb060',.7)}},
 food:{w:2,tint:'#b8862c',panel:'#7a5a30',
  s(lv){for(const x of[.2]){box(g,INK,x+.1,.5,1.15,.9,.5);box(g,'#ffcf7a',x+.17,.57,1.01,.76,.45);line(g,INK,.05,[x+.67,.57],[x+.67,1.33]);line(g,INK,.05,[x+.17,.98],[x+1.18,.98])}
   shelf(2.75,1.02,1.95);const C=['#d0683a','#3f9f98','#f0c84a','#a82f3a','#7a9a4a'];for(let i=0;i<5;i++){const x=2.95+i*.38;box(g,INK,x-.12,.68,.28,.34,.06);box(g,C[i],x-.09,.71,.22,.31,.05);box(g,'#fff6dc',x-.09,.79,.22,.08,.01)}
   for(let i=0;i<4;i++){const x=5.4+i*.42;line(g,INK,.03,[x,.2],[x,.5]);oval(g,INK,x,.62,.11,.17);oval(g,['#d8543a','#f0e0b0','#d8543a','#c98a3a'][i],x,.62,.075,.135)}
   line(g,INK,.09,[.15,3.5],[.75,1.55],[1.35,3.5]);if(lv>1)plant(6.95,3.5,1.1);bunting(2.6,4.9,.24,['#e8573a','#ffd45e','#3f9f98','#fff0d0'])},
  l(lv){flame(.75,3.5,.85);g.save();g.translate(.27,2);g.scale(.96,1);g.drawImage(layer('pot',1,1,()=>PIC.pot(g)).c,0,0,1,1);g.restore();glow(.8,3,2.8,'#ff8a3a');glow(.85,.95,1.7,'#ffd890',.8);if(Math.random()<.1)puff(.75,2.2);
   man(1.8,3.5,1.42,-1,'cook',clock*2.2,3);const w=2.9+Math.min(1.1,lv*.3),n=Math.min(4,1+lv);for(let i=0;i<n;i++)man(3.35+i*.95,3.3,1.55,i%2?-1:1,'sit',clock*1.2+i*2,i+2,'mug');table(3-(lv>2?.2:0),3.5,w+.6,.72);
   for(let i=0;i<n+1;i++){const x=3.25+i*.75;oval(g,INK,x,2.67,.17,.07);oval(g,'#fff6dc',x,2.655,.14,.05);oval(g,i%2?'#e08a3a':'#8fc05a',x,2.635,.08,.03)}hangLamp(3.7,.72,3,'#ffc46a',2);hangLamp(5.8,.6,3,'#ffc46a',4)}},
 lamp:{w:3,tint:'#6a3aa0',panel:'#4a3568',
  s(lv){const C=LAMPC;box(g,INK,5.4,1.7,1.5,1.82,.05);box(g,wood,5.46,1.76,1.38,1.74,.03);for(let y=0;y<3;y++){box(g,'#2a1826',5.54,1.84+y*.56,1.22,.46,.03);for(let i=0;i<3;i++){const q=C[(i+y*2)%6];oval(g,INK,5.75+i*.39,2.14+y*.56,.13,.15);oval(g,q,5.75+i*.39,2.14+y*.56,.1,.12);oval(g,'#fff',5.72+i*.39,2.1+y*.56,.03,.04);glow(5.75+i*.39,2.14+y*.56,.75,q,.6)}}
   table(2.2,3.5,2.7,.85);for(const[x,q]of[[4.6,'#7fd8ff'],[4.8,'#ff8ab0'],[2.45,'#8affc4']]){box(g,INK,x-.1,2.26,.2,.3,.04);box(g,q,x-.07,2.3,.14,.24,.03)}barrel(.7,3.5,.7,'#4f8fa8');if(lv>2)plant(1.5,3.5,.95,'#5a48a0');rug(3.5,3.46,2.2,'#5a3a9a')},
  l(lv){const C=LAMPC,n=Math.min(6,1+lv);for(let i=0;i<n;i++)hangLamp(.75+i*1.15,.62+.42*((i*7)%3)/2,2.3,C[i],i*1.3);man(3.1,3.5,1.45,1,'bench',clock*4,5);put(picLamp('#ffd873'),3.93,2.02,.46,.58);glow(4.16,2.3,1.9,'#ffe08a')}},
 museum:{w:3,tint:'#2a4a9a',panel:'#3a3a62',
  s(){const F=FINDS.filter(f=>G.found[f.id]).slice(-8);for(let r=0;r<2;r++){box(g,INK,.3,.42+r*1.42,5.1,1.28,.06);box(g,'#8a5636',.37,.49+r*1.42,4.96,1.14,.04);box(g,lit('#8a5636',.3),.37,.49+r*1.42,4.96,.05,.02);for(let i=0;i<4;i++){box(g,'#241a34',.47+i*1.2,.58+r*1.42,1.1,.95,.05);const f=F[r*4+i];if(f){oval(g,'#ffdf9a33',1.02+i*1.2,1.05+r*1.42,.5,.44);put(picture(f.pic),.6+i*1.2,.63+r*1.42,.84,.84);glow(1.02+i*1.2,1.05+r*1.42,1.25,'#ffdf9a',.85)}else{g.fillStyle='#ffffff40';g.font=`.6px ${HEAD()}`;g.textAlign='center';g.fillText('?',1.02+i*1.2,1.26+r*1.42)}}}
   rug(6.3,3.46,1.7,'#8a2f4a');picFrame(5.75,.45,1.2,.9,k=>{box(k,'#e8b86a',0,0,1,1,0);oval(k,'#fff0c0',.5,.35,.16,.2);poly(k,'#7a3a4a',[0,1],[.35,.5],[.6,.8],[.8,.55],[1,1])})},
  l(){const p=clock*.09%2,q=p<1?p:2-p;man(5.75+q*1.15,3.5,1.45,p<1?1:-1,'walk',clock*3.4,1,'lamp');glow(5.95+q*1.1,2.8,2.4,'#ffd27a')}}};
const LAMPC=['#ffc04a','#7fd8ff','#ff8ab0','#8affc4','#c79bff','#ffe58a'];

const PICS={};
const picture=n=>PICS[n+S]??=inked(1,1,k=>{k.translate(.05,.05);k.scale(.9,.9);PIC[n](k)},.03);
