'use strict';
// Сцена: поверхня, містечко, пласти світів і вибій. Усе в клітинках, 9 завширшки.
// Нерухоме малюється один раз на полотна (layer), щокадру рухаються лише люди, світло й частинки

const WN=()=>{const i=atGate(G);return i>=0?i:worldAt(G.d)}; // біля воріт сцена ще у своєму світі
const VW=9,FLOOR=4,TOWN=['forge','lift','food','lamp','museum'];
let LIGHTS=[],PARTS=[],OX=0,OY=0,cam=0,camGoal=null,camV=0,dockH=4.6;
const V={row:0,rp:0,scroll:0,men:[],bubble:null,bubT:3,hold:0,shake:0,rowsBroken:0,basket:0,acc:0,hits:[]};
const townH=()=>TOWN.length*FLOOR+1;
const STR=7;                                                   // висота одного повного пласта
const strataH=()=>{const w=WN();let h=0;for(let i=0;i<w;i++)h+=STR;const a=w?GATES[w-1]:0;return h+1.5+STR*Math.min(1,(G.d-a)/(GATES[w]-a))};
const digY=()=>townH()+strataH();
const faceY=()=>Math.max(4.4,vh-dockH-2.9);                    // де підлога вибою на екрані
const camMin=()=>-vh*.62,camMax=()=>digY();
const townCam=()=>-1.2;
// настрій світів: темрява, туман, колір пилу
const MOOD=[{amb:'#566c98',fog:'#7fc48a',gleam:'#b8ff8a'},{amb:'#745070',fog:'#ffb56a',gleam:'#ffe09a'},{amb:'#3f5ba6',fog:'#9fe0ff',gleam:'#e8fbff'},{amb:'#7c4668',fog:'#ff6a3a',gleam:'#ffb060'}];
const HUEW=['#5f8f6a','#e0a25a','#8fc4f0','#a04a4a'];

const rockEdge=(r,s)=>.16*sin(r*1.7+s*9)+.22*(hash(r,s*7,3)-.5);
// бічна стіна шахти: нерівний край, x0: базова межа, side: 0 ліва, 1 права. r0: абсолютний ряд угорі
function wall(w,side,y0,y1,x0,r0,tex='earth'){
  const P=new Path2D,X=side?VW+.5:-.5,off=r0-y0;P.moveTo(X,y0-.5);const pts=[];
  for(let r=Math.floor((y0+off)*2)-2;r<=Math.ceil((y1+off)*2)+2;r++)pts.push([x0+rockEdge(r,side),r/2-off]);
  P.lineTo(pts[0][0],pts[0][1]);pts.forEach(([x,y],i)=>{const n=pts[i+1];if(n)P.quadraticCurveTo(x,y,(x+n[0])/2,(y+n[1])/2)});P.lineTo(X,y1+1.5);P.closePath();
  g.save();g.beginPath();g.rect(-.5,y0,VW+1,y1-y0);g.clip();g.fillStyle=pat(w,tex,0,-(off%24));g.fill(P);
  // об'єм: край світліший, глибина темніша
  g.save();g.clip(P);const s=side?1:-1,q=g.createLinearGradient(x0,0,x0+s*1.9,0);q.addColorStop(0,'#ffe2b030');q.addColorStop(.22,'#ffe2b010');q.addColorStop(1,'#0c071466');g.fillStyle=q;g.fillRect(-.5,y0,VW+1,y1-y0);g.restore();
  g.lineJoin='round';g.lineWidth=.42;g.strokeStyle='#0c071440';g.stroke(P);g.lineWidth=.09;g.strokeStyle=INK;g.stroke(P);g.save();g.translate(s*.075,0);g.lineWidth=.035;g.strokeStyle=lit(WORLD[w].dirt,.38)+'b0';g.stroke(P);g.restore();g.restore()}
function backWall(w,y0,y1,x0,x1,r0){g.fillStyle=pat(w,'wall',0,-((r0-y0)%24));g.fillRect(x0,y0,x1-x0,y1-y0);g.globalAlpha=.3;g.fillStyle=HUEW[w];g.fillRect(x0,y0,x1-x0,y1-y0);g.globalAlpha=1;
  const q=g.createLinearGradient(x0,0,x1,0);for(const[a,c]of[[0,'#0a0618b0'],[.24,'#0a061822'],[.5,'#0a061800'],[.76,'#0a061822'],[1,'#0a0618b0']])q.addColorStop(a,c);g.fillStyle=q;g.fillRect(x0,y0,x1-x0,y1-y0)}
const timber=(y,x0,x1)=>{for(const x of[x0+.12,x1-.12]){line(g,INK,.3,[x,y],[x,y+1.25]);line(g,wood3,.2,[x,y],[x,y+1.25]);line(g,wood,.07,[x-.04,y+.1],[x-.04,y+1.2])}for(const s of[1,-1]){const x=s>0?x0+.14:x1-.14;line(g,INK,.22,[x,y+.75],[x+s*.72,y+.06]);line(g,wood,.13,[x,y+.75],[x+s*.72,y+.06])}
  box(g,INK,x0-.14,y-.2,x1-x0+.28,.42,.06);box(g,wood,x0-.08,y-.14,x1-x0+.16,.3,.04);box(g,lit(wood2,.2),x0-.08,y-.14,x1-x0+.16,.075,.03);for(const x of[x0+.12,x1-.12]){oval(g,INK,x,y+.02,.06,.06);oval(g,'#aab4c4',x-.01,y+.01,.03,.03)}};
const seen=(y0,y1)=>y1>cam&&y0<cam+vh;
function at(x,y,f){g.save();g.translate(x,y);const a=OX,b=OY;OX+=x;OY+=y;const n=LIGHTS.length;f();for(let i=n;i<LIGHTS.length;i++){LIGHTS[i][0]+=x;LIGHTS[i][1]+=y}OX=a;OY=b;g.restore()}

/* ---- поверхня ---- */
const hourNow=()=>window.__hour??new Date().getHours();
const SKY=[['#0f1540','#3a3a8a','#a06aa8'],['#3f7fd0','#ffb9a0','#ffe9a8'],['#3f9fe8','#8fd6f0','#fff0c0'],['#4a3a9a','#ff7a6a','#ffd27a']];
const skyI=()=>{const h=hourNow();return h>=21||h<5?0:h<9?1:h<17?2:3};
const SURF=11;
function surfStill(si){
  const sky=SKY[si],night=si===0,W0=WORLD[0],hz=mix(sky[1],sky[2],.6);
  g.translate(0,SURF);
  // шари пагорбів
  for(const[c,y,a,s,o]of[[mix(hz,'#7a6ab8',.45),-3.7,.95,.62,2],[mix(hz,'#3f8f86',.62),-2.6,.7,.95,5],[mix(hz,'#2f7a4a',night?.75:.85),-1.55,.42,1.25,8]]){g.fillStyle=c;g.beginPath();g.moveTo(-1,.5);for(let x=-1;x<=10;x+=.25)g.lineTo(x,y-a*sin(x*s+o)-.22*sin(x*2.3+o));g.lineTo(10,.5);g.fill();const q=g.createLinearGradient(0,y-1,0,y+1.6);q.addColorStop(0,'#ffffff22');q.addColorStop(1,hz+'99');g.fillStyle=q;g.fill()}
  for(let i=0;i<16;i++){const x=hash(i,3)*9.4-.2,y=-1.25-hash(i,4)*.7,z=.28+hash(i,5)*.3;poly(g,mix('#2f7a4a',hz,.25),[x-z*.55,y+z],[x,y-z*1.6],[x+z*.55,y+z])}
  for(const[x,z]of[[.45,1.15],[8.6,1.3],[7.75,.85]])tree(x,.05,z);
  at(1.1,-2.7,()=>{box(g,INK,-.05,.55,2.3,2.2,.05);box(g,'#f0cf96',.02,.62,2.16,2.1,.03);for(let y=0;y<4;y++)line(g,'#c99a5a',.04,[.05,1.05+y*.45],[2.1,1.08+y*.45]);poly(g,INK,[-.46,.76],[1.1,-.8],[2.66,.76]);poly(g,'#d8503c',[-.28,.67],[1.1,-.66],[2.48,.67]);poly(g,'#f07a5a',[-.28,.67],[1.1,-.66],[1.1,-.42],[.05,.67]);for(let i=0;i<4;i++)line(g,'#a83828',.045,[-.05+i*.16,.5-i*.28],[2.25-i*.16,.5-i*.28]);box(g,INK,1.62,-.78,.42,.88);box(g,'#a87a68',1.67,-.73,.32,.78);box(g,INK,1.56,-.86,.54,.18,.03);
    box(g,INK,.28,1.18,.76,.7,.05);box(g,night||si===3?'#ffe08a':'#a8e0f0',.36,1.26,.6,.54,.03);line(g,INK,.05,[.66,1.26],[.66,1.8]);line(g,INK,.05,[.36,1.52],[.96,1.52]);box(g,INK,.22,1.86,.88,.2,.04);for(let i=0;i<5;i++)oval(g,['#ff6a8a','#ffd45e','#ff9a5a'][i%3],.32+i*.17,1.86,.08,.08);box(g,INK,1.28,1.35,.72,1.4,.06);box(g,'#3f7f8a',1.34,1.41,.6,1.32,.04);line(g,'#2a5a66',.04,[1.64,1.45],[1.64,2.7]);oval(g,brass,1.82,2.1,.055,.055);if(night||si===3)glow(.66,1.55,1.9,'#ffd27a')});
  const x0=4.1,x1=7.3;for(const[a,b]of[[x0,5.15],[x1,6.25]]){line(g,INK,.29,[a,.05],[b,-4.3]);line(g,wood,.19,[a,.05],[b,-4.3]);line(g,wood2,.06,[a-.04,.05],[b-.04,-4.3])}for(const y of[-1.1,-2.4]){const k=(-y)/4.35;line(g,INK,.2,[lerp(x0,5.15,k),y],[lerp(x1,6.25,k),y]);line(g,wood2,.11,[lerp(x0,5.15,k),y],[lerp(x1,6.25,k),y])}line(g,INK,.13,[4.4,-1.1],[6.72,-2.4]);line(g,wood3,.07,[4.4,-1.1],[6.72,-2.4]);
  box(g,INK,4.86,-4.66,1.68,.42,.05);box(g,wood2,4.93,-4.59,1.54,.28,.03);
  // земля, трава, квіти
  g.fillStyle=INK;g.fillRect(0,-.05,VW,.16);const a=artOf(0);for(let i=-1;i<11;i++)if(i*.86<4||i*.86>6.6)put(a.tuft[Math.abs(i)%4],i*.86,-.38,1.1,.44);
  for(let i=0;i<13;i++){const x=hash(i,71)*9;if(x>4.2&&x<7)continue;const c=['#ff7a9a','#ffd45e','#fff','#b48aff'][i%4],y=-.18-hash(i,72)*.16;line(g,'#3f8a45',.03,[x,0],[x,y]);for(let j=0;j<5;j++)oval(g,c,x+cos(j*1.257)*.055,y+sin(j*1.257)*.055,.04,.04);oval(g,'#ffb020',x,y,.03,.03)}
  for(const x of[3.92,7.55]){line(g,INK,.12,[x,.05],[x,-.95]);line(g,wood3,.06,[x,.05],[x,-.95]);put(picLamp('#ffcf6a'),x-.2,-1.38,.4,.5);glow(x,-1.1,night?2.4:1.4,'#ffd27a',night?1:.5)}}
function surface(){
  const si=skyI(),sky=SKY[si],night=si===0,top=-vh-1;
  g.drawImage(layer('sky'+si,.05,16,()=>{const q=g.createLinearGradient(0,0,0,16);q.addColorStop(0,sky[0]);q.addColorStop(.62,sky[1]);q.addColorStop(1,sky[2]);g.fillStyle=q;g.fillRect(0,0,1,16)}).c,0,-16,VW,16.05);if(top<-16){g.fillStyle=sky[0];g.fillRect(0,top,VW,-16-top+.1)}
  const par=(cam+vh)*.1,sx=si===1?1.9:7.1,sy=(si===2?-10.6:-7.3)+par;
  // сонце з променями або місяць
  if(!night){g.save();g.translate(sx,sy);g.rotate(clock*.03);const R=layer('rays',12,12,()=>{g.translate(6,6);for(let i=0;i<14;i++){const a=i/14*TAU,q=g.createRadialGradient(0,0,.6,0,0,5.8);q.addColorStop(0,'#fff4c050');q.addColorStop(1,'#fff4c000');g.fillStyle=q;g.beginPath();g.moveTo(0,0);g.arc(0,0,5.8,a,a+.2);g.fill()}});g.drawImage(R.c,-6,-6,12,12);g.restore()}
  put(layer('sun'+si,3.4,3.4,()=>{const q=g.createRadialGradient(1.7,1.7,.3,1.7,1.7,1.7);q.addColorStop(0,night?'#dfe6ffcc':'#fff6d0ee');q.addColorStop(1,'#ffffff00');g.fillStyle=q;g.fillRect(0,0,3.4,3.4);oval(g,night?'#f4f0dc':'#fffbe0',1.7,1.7,.72,.72);if(night){oval(g,'#dcd8c4',1.5,1.55,.14,.12);oval(g,'#dcd8c4',1.95,1.9,.1,.08);oval(g,'#dcd8c4',1.85,1.4,.07,.06)}}).c,sx-1.7,sy-1.7,3.4,3.4);
  if(night)for(let i=0;i<42;i++)oval(g,'#fff',hash(i,1)*9,-15+hash(i,2)*11+par*.4,.018+.03*hash(i,3)*(.6+.4*sin(clock*2+i)),.018+.03*hash(i,3)*(.6+.4*sin(clock*2+i)));
  for(let i=0;i<4;i++){const L=layer('cl'+si+i%2,3.4,1.6,()=>{const c=night?'#6a6ab0':'#ffffff',d=night?'#4a4a90':mix('#ffffff',sky[1],.4);for(const[a,b,r]of[[.7,1,.45],[1.3,.8,.62],[2,.85,.6],[2.6,1.05,.42]])oval(g,d,a,b+.08,r,r*.62);for(const[a,b,r]of[[.7,.95,.42],[1.3,.72,.58],[2,.78,.55],[2.6,1,.38]])oval(g,c,a-.04,b-.03,r,r*.56)});g.globalAlpha=night?.5:.92;g.drawImage(L.c,((i*3.4+clock*.045*(1+i*.35))%13)-3.4,-12+i*1.75+par*(.5+i*.1),L.w*(1-.12*i),L.h*(1-.12*i))}g.globalAlpha=1;
  if(si>0&&si<3||si===3)for(let i=0;i<4;i++){const x=(clock*.35+i*.7+hash(i,9)*2)%14-2,y=-8.7+i*.33+.3*sin(clock*.5+i)+par,f=.13*sin(clock*7+i*2);line(g,'#2a2440',.045,[x-.2,y-f],[x-.08,y-.05,x,y+.03],[x+.08,y-.05,x+.2,y-f])}
  if(cam<-5){const L=layer('title'+lang,8.4,3.4,()=>{const T=tr('name');let z=2.9;g.textAlign='center';g.lineJoin='round';do{z-=.1;g.font=`${z}px ${HEAD()}`}while(g.measureText(T).width>7.4);const t=(c,w,x,y)=>{g.lineWidth=w;g.strokeStyle=c;g.strokeText(T,4.2+x,2.45+y)};t(INK,.52,0,.14);t(INK,.5,0,0);t('#8a3a1c',.24,0,.08);const q=g.createLinearGradient(0,2.45-z*.72,0,2.5);q.addColorStop(0,'#fff3b0');q.addColorStop(.45,'#ffc93f');q.addColorStop(.52,'#f09a26');q.addColorStop(1,'#ffd65a');g.fillStyle=q;g.fillText(T,4.2,2.45)});g.drawImage(L.c,.3,Math.max(-10.6,-vh*.62+(flight&&flight.d1<=flight.d0?.4:2.2))+.06*sin(clock*1.1),L.w,L.h)}
  const L=layer('surf'+si,VW,SURF+.2,()=>surfStill(si));stamp(L,0,-SURF);
  if(Math.random()<.08)puff(2.93,-3.6,'#fff',.18,.4);
  { // кіт на даху
    const b=sin(clock*2)*.02;g.save();g.translate(1.1,-2.75);g.fillStyle=INK;g.beginPath();g.ellipse(.42,-.02,.26,.17+b,-.72,0,TAU);g.fill();oval(g,INK,.66,-.32,.16,.14);poly(g,INK,[.54,-.4],[.55,-.6],[.67,-.44]);poly(g,INK,[.68,-.44],[.79,-.58],[.79,-.38]);line(g,INK,.075,[.24,.12],[.02,.2+b,.0,.46+.06*sin(clock*1.4)]);const e=clock%4.2<.14?.004:.034;oval(g,'#ffd166',.63,-.33,.024,e);oval(g,'#ffd166',.73,-.32,.024,e);g.restore()}
  line(g,INK,.06,[5.72,-4.2],[5.72,.6]);line(g,'#e0c68a',.025,[5.72,-4.2],[5.72,.6]);
  const cg=layer('wheel',1.8,1.8,()=>{g.translate(.9,.9);cog(g,INK,0,0,.82,12,1);cog(g,dim(brass,.25),0,0,.74,12,1);cog(g,'#f4c24a',-.02,-.03,.7,12,1);for(let i=0;i<4;i++)line(g,INK,.06,[0,0],[cos(i*1.571)*.5,sin(i*1.571)*.5])});g.save();g.translate(5.7,-4.85);g.rotate(clock*(V.hold?2.4:1.1));g.drawImage(cg.c,-.9,-.9,1.8,1.8);g.restore();
  line(g,INK,.09,[5.7,-5.6],[5.7,-6.9]);const fw=.12*sin(clock*3);poly(g,INK,[5.7,-6.96],[6.8+fw,-6.6],[5.7,-6.2]);poly(g,'#ff5a48',[5.74,-6.88],[6.64+fw,-6.6],[5.74,-6.3]);poly(g,'#ff8a70',[5.74,-6.88],[6.64+fw,-6.6],[5.74,-6.62]);
  at(7.05,-.95,()=>{const n=Math.min(1,Math.log10(1+G.ore)/9);oval(g,INK,.75,.12,.62,.2+.55*n);oval(g,'#d8922a',.75,.12,.55,.14+.5*n);oval(g,'#ffcf4a',.7,.08-.05*n,.46,.1+.4*n);oval(g,'#fff0a8',.55,.02-.3*n,.16,.07);poly(g,INK,[.02,.02],[1.5,.02],[1.3,.78],[.22,.78]);poly(g,'#7a8cb0',[.1,.09],[1.42,.09],[1.24,.71],[.28,.71]);line(g,'#c0d0ea',.06,[.14,.16],[1.38,.16]);for(const x of[.42,1.08]){oval(g,INK,x,.8,.2,.2);oval(g,'#aab4c4',x,.8,.12,.12)}});
  man(3.45,.05,1.45,1,'idle',clock*2.4,0,'lamp');
  // метелики або світляки
  for(let i=0;i<5;i++){const x=2.2+i*1.3+.8*sin(clock*.6+i*2),y=-1.2-.5*i%1.4-.4*sin(clock*.9+i);if(night){oval(g,'#e8ff9a',x,y,.04,.04);glow(x,y,.6,'#d8ff7a',.8)}else if(i<3){const f=.09*Math.abs(sin(clock*9+i));oval(g,['#ff8ab0','#fff0a0','#9ad0ff'][i],x-f,y,.03+f*.6,.07);oval(g,['#ff8ab0','#fff0a0','#9ad0ff'][i],x+f,y,.03+f*.6,.07)}}}
const tree=(x,y,z)=>{g.save();g.translate(x,y);g.scale(z,z);line(g,INK,.32,[0,0],[.05,-1,.1,-1.9]);line(g,'#8a5a34',.21,[0,0],[.05,-1,.1,-1.9]);line(g,'#b07a48',.06,[-.05,0],[0,-1,.04,-1.8]);for(const[a,b,r]of[[-.42,-2,.55],[.55,-2.05,.6],[.08,-2.65,.68]])oval(g,INK,a,b,r+.08,r*.86+.08);for(const[a,b,r]of[[-.42,-2,.55],[.55,-2.05,.6],[.08,-2.65,.68]])oval(g,'#3f9a4a',a,b,r,r*.86);for(const[a,b,r]of[[-.5,-2.12,.4],[.45,-2.2,.44],[0,-2.8,.5]])oval(g,'#66bf4e',a,b,r,r*.74);for(const[a,b,r]of[[-.58,-2.24,.2],[.34,-2.36,.22],[-.1,-2.98,.26]])oval(g,'#a4e066',a,b,r,r*.6);for(const[a,b]of[[-.3,-1.85],[.7,-1.95],[.3,-2.5],[-.15,-2.45]]){oval(g,INK,a,b,.1,.1);oval(g,'#ff5a4a',a,b,.07,.07)}g.restore()};

/* ---- містечко ---- */
const RX=.45,LX=7.95;
function townStill(H){
  g.fillStyle=pat(0,'earth');g.fillRect(-.5,0,VW+1,H);const q=g.createLinearGradient(0,0,0,2);q.addColorStop(0,'#0c071400');q.addColorStop(1,'#0c071430');g.fillStyle=q;g.fillRect(-.5,0,VW+1,H);
  g.fillStyle='#1a1026';g.fillRect(LX-.02,0,1.1,H);for(const x of[LX+.18,LX+.82]){line(g,INK,.13,[x,0],[x,H]);line(g,'#7a6a78',.07,[x,0],[x,H])}for(let y=0;y<H;y++){line(g,INK,.1,[LX+.18,y+.5],[LX+.82,y+.5]);line(g,'#5a4c5a',.05,[LX+.18,y+.5],[LX+.82,y+.5])}
  for(let i=0;i<TOWN.length;i++){put(picLamp('#ffcf6a'),LX+.34,i*FLOOR+.55,.32,.4);glow(LX+.5,i*FLOOR+.8,1.9,'#ffb860',.8)}
  for(let i=0;i<9;i++){const x=.6+hash(i,40)*7,y=.42;line(g,'#5a3a22',.05,[x,0],[x+.1,.2,x+(hash(i,41)-.5)*.4,y])}}
function roomStill(k,i,lv,open){const y=.12,w=ROOM[k].w; // поле 7.9×4, кімната з (0.2, y)
  g.save();g.translate(.2,y);g.beginPath();g.roundRect(0,0,7.42,3.5,[.4,.16,.05,.05]);g.lineWidth=.34;g.strokeStyle='#0c071466';g.stroke();g.lineWidth=.13;g.strokeStyle=INK;g.stroke();g.clip();
  if(lv>0){roomBase(w,ROOM[k].tint,ROOM[k].panel);ROOM[k].s(lv)}
  else{g.fillStyle=dim(WORLD[w].dirt,.5);g.fillRect(0,0,7.5,3.6);for(let j=0;j<16;j++){oval(g,dim(WORLD[w].dirt,.62),hash(j,i)*7.4,hash(j,i,2)*3.4,.3+hash(j,i,4)*.6,.24)}for(let j=0;j<5;j++){const x=hash(j,i,6)*7,yy=3.5;oval(g,INK,x,yy,.36,.24);oval(g,dim(WORLD[w].dirt,.2),x,yy,.3,.19)}
    if(open){g.setLineDash([.24,.17]);line(g,'#ffe9b0',.06,[.45,.42],[6.95,.42],[6.95,3.1],[.45,3.1],[.45,.42]);g.setLineDash([])}
    g.textAlign='center';g.lineJoin='round';const t=(s,z,yy,f)=>{g.font=`${z}px ${f}`;g.lineWidth=z*.24;g.strokeStyle=INK;g.strokeText(s,3.7,yy);g.fillText(s,3.7,yy)};g.fillStyle=open?'#fff4cf':'#cdbccb';t(tr(k),.7,1.7,HEAD());if(open){box(g,INK,2.05,2.02,3.3,.74,.2);box(g,'#f6bd38',2.11,2.06,3.18,.6,.16);box(g,'#ffe08a',2.11,2.06,3.18,.13,.12);g.fillStyle=INK;g.font=`.42px ${HAND()}`;g.fillText(tr('build')+': '+num(cost(k,G)),3.7,2.5)}else t(tr('locked',{n:UP[k].from}),.42,2.35,HAND())}
  g.restore();
  box(g,INK,0,y+3.44,7.85,.36,.05);box(g,wood3,.06,y+3.5,7.73,.24,.03);box(g,wood2,.06,y+3.5,7.73,.08,.03);for(let x=.4;x<7.7;x+=1.8){oval(g,INK,x,y+3.63,.05,.05);oval(g,'#aab4c4',x-.01,y+3.62,.025,.025)}
}
const plate=(k,lv)=>layer(`pl${k}|${lv}|${lang}`,7.9,.8,()=>{const y=0,s=tr(k)+' '+lv;g.font=`.38px ${HAND()}`;const W=g.measureText(s).width+.36,X=7.5-W;line(g,INK,.04,[X+.15,y],[X+.15,y+.2]);line(g,INK,.04,[X+W-.15,y],[X+W-.15,y+.2]);box(g,INK,X-.05,y+.12,W+.1,.6,.1);box(g,'#f4dfa4',X,y+.17,W,.5,.08);box(g,'#fff4cf',X,y+.17,W,.12,.07);g.fillStyle=INK;g.textAlign='center';g.fillText(s,X+W/2,y+.56)});
function town(){
  const H=townH();for(let i=0;i<=TOWN.length;i++){const y=i*4.2;if(y<H&&seen(y,y+4.2))stamp(layer('tw'+i,VW,Math.min(4.26,H-y),()=>{g.translate(0,-y);const n=LIGHTS.length;townStill(H);LIGHTS=LIGHTS.filter(q=>q[1]>=y&&q[1]<y+4.2);for(const q of LIGHTS)q[1]-=y}),0,y)}
  TOWN.forEach((k,i)=>{const y=i*FLOOR+.42;if(!seen(y-.5,y+FLOOR))return;const lv=G.lv[k],open=canSee(k,G),key=`rm${k}|${lv>0?lv:open?'o':'x'}|${lang}|${k==='museum'?foundN(G):0}`;
    stamp(layer(key,7.9,4,()=>{const n=LIGHTS.length;roomStill(k,i,lv,open);for(let j=n;j<LIGHTS.length;j++){LIGHTS[j][0]+=.2;LIGHTS[j][1]+=.12}}),RX-.2,y-.12);
    if(lv>0){g.save();g.beginPath();g.rect(RX,y,7.42,3.5);g.clip();at(RX,y,()=>ROOM[k].l(lv,clock,i));g.restore();stamp(plate(k,lv),RX-.2,y)}else glow(RX+3.7,y+1.8,open?3:2.2,open?'#ffd27a':'#8a90d0',open?1:.6)});
  const T=clock*.16%2,p=T<1?T:2-T,Y=lerp(.7,H-2.2,ease(p));line(g,'#e0c68a',.045,[LX+.5,0],[LX+.5,Y]);stamp(layer('cab',.9,1.7,()=>{box(g,INK,.02,.02,.86,1.64,.1);box(g,'#d08a48',.08,.08,.74,1.52,.06);box(g,'#f0bc7a',.08,.08,.74,.08,.05);box(g,'#3a2440',.14,.26,.62,.95,.05)}),LX+.06,Y);man(LX+.5,Y+1.42,.95,p<.5?1:-1,'idle',clock*2.4,3);box(g,INK,LX+.12,Y+1.18,.78,.4,.04);box(g,wood2,LX+.16,Y+1.22,.7,.32,.03);glow(LX+.5,Y+.6,2,'#ffd27a')}

/* ---- пласти пройдених світів: кожен намальований один раз ---- */
function stratumStill(w){
  const h=STR+1.5,x0=3.05,x1=5.95,A1=artOf(w),a=w?GATES[w-1]:0,b=GATES[w];backWall(w,0,h,2.6,6.4,0);
  for(let r=2;r<h;r+=3.2)timber(r,x0+.1,x1-.1);
  for(const x of[4.05,4.65]){line(g,INK,.13,[x,0],[x,h]);line(g,wood,.07,[x,0],[x,h])}for(let r=.2;r<h;r+=.42){line(g,INK,.11,[4.05,r],[4.65,r]);line(g,wood2,.06,[4.05,r],[4.65,r])}
  wall(w,0,0,h,x0,0);wall(w,1,0,h,x1,0);
  for(let i=0;i<3;i++){const s=(i+w)%2,cx=s?7.5:1.5,cy=1.35+i*2.4,D=DECO[w];g.save();g.beginPath();g.ellipse(cx,cy,1.2,.92,0,0,TAU);g.lineWidth=.32;g.strokeStyle='#0c071450';g.stroke();g.lineWidth=.13;g.strokeStyle=INK;g.stroke();g.clip();backWall(w,cy-1.1,cy+1.1,cx-1.3,cx+1.3,0);g.fillStyle=dim(WORLD[w].dirt,.25);g.beginPath();g.ellipse(cx,cy+1.05,1.4,.45,0,0,TAU);g.fill();
    const n=(i+w)%D.floor.length,m=(i*2+1)%D.floor.length,q=i%D.hang.length;put(A1.deco.floor[n],cx-1.05,cy-.42,1.12,1.12);put(A1.deco.floor[m],cx+.12,cy-.18,.86,.86);put(A1.deco.hang[q],cx-.1,cy-.98,1.05,1.05);g.restore();glow(cx-.2,cy,2,(D.floor[n].g||D.hang[q].g||[0,0,0,MOOD[w].gleam])[3],.95)}
  for(let i=0;i<12;i++){const s=i%2,x=s?6.35+hash(i,w,60)*2.5:.1+hash(i,w,60)*2.5,y=hash(i,w,61)*h,k=hash(i,w,62);if([0,1,2].some(j=>Math.hypot(((j+w)%2?7.5:1.5)-x,1.35+j*2.4-y)<1.5))continue;g.save();g.translate(x,y);g.scale(.6,.6);oreLump(-.5,-.5,k<.7?1:2,w);g.restore()}
  for(const f of FINDS)if(G.found[f.id]&&f.d>=a&&f.d<b){const fy=(f.d-a)/(b-a)*STR+.3,s=f.d%20?1:0,x=s?6.1:2.2;box(g,INK,x-.04,fy-.04,.76,.76,.14);box(g,'#f4dfa4',x+.02,fy+.02,.64,.64,.11);put(picture(f.pic),x+.05,fy+.05,.58,.58);glow(x+.34,fy+.34,1,'#ffe9b0',.9)}
  const s=tr('w'+w);g.font=`.56px ${HEAD()}`;const W=g.measureText(s).width+.7;for(const q of[4.5-W/2+.3,4.5+W/2-.3])line(g,INK,.05,[q,0],[q,.5]);box(g,INK,4.5-W/2-.07,.38,W+.14,.94,.14);box(g,wood2,4.5-W/2,.45,W,.8,.1);box(g,lit(wood2,.35),4.5-W/2,.45,W,.14,.08);g.fillStyle='#2a150c';g.textAlign='center';g.fillText(s,4.5,1.06);glow(4.5,.95,2.8,'#ffe0a0',1)}
function strata(){
  let y=townH();const wn=WN();
  for(let w=0;w<=wn;w++){const full=w<wn,a=w?GATES[w-1]:0,h=full?STR:1.5+STR*Math.min(1,(G.d-a)/(GATES[w]-a)),y1=y+h;
    if(seen(y-1,y1+1)){const L=layer(`st${w}|${lang}|${foundN(G)}`,VW,STR+1.5,()=>stratumStill(w));g.drawImage(L.c,0,0,L.c.width,Math.round(h*S),0,y,VW,Math.round(h*S)/S);for(const q of L.li)if(q[1]<h)LIGHTS.push([q[0],q[1]+y,q[2],q[3],q[4],0]);
      box(g,INK,0,y1-.05,VW,.1,0);line(g,'#e0c68a',.06,[5.2,y],[5.2,y1]);life(w,0,Math.max(y,cam),VW,Math.min(y1,cam+vh),.5)}
    y=y1}
}
// повітря світу: світляки, піщинки, сніг, жарини
function life(w,x0,y0,x1,y1,k=1){if(PARTS.length>150||y1-y0<1)return;if(Math.random()>.16*k*(w===0?.6:1))return;const x=x0+Math.random()*(x1-x0),y=y0+Math.random()*(y1-y0),c=MOOD[w].gleam;
  PARTS.push(w===0?{x,y,vx:(Math.random()-.5)*.3,vy:-.1-Math.random()*.2,l:3+Math.random()*2,c,z:.035,f:0,e:1,wob:1}:w===1?{x,y:y0,vx:.05,vy:1.2,l:3,c,z:.022,f:.25,e:.5}:w===2?{x,y,vx:(Math.random()-.5)*.25,vy:.35,l:3.6,c,z:.03+Math.random()*.02,f:0,e:.6,wob:1}:{x,y:y1,vx:(Math.random()-.5)*.5,vy:-1-Math.random(),l:2.6,c:Math.random()<.5?'#ff8a3a':'#ffd06a',z:.03+Math.random()*.02,f:-.1,e:1,wob:1})}

/* ---- вибій ---- */
const NX=6,GX=1.5,CH=6;                                        // шість клітинок ряду від x=1.5; полотно шахти 6 рядів
const order=r=>{const a=[0,1,2,3,4,5];for(let i=5;i>0;i--){const j=Math.floor(hash(r,i,9)*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cellKind=(r,c)=>{const h=hash(c,r,21+G.exp);return h<.2?1:h<.225?2:h<.255?3:0}; // 1 руда, 2 самоцвіт, 3 кістка
function oreLump(x,y,k,w){if(k===1){for(const[a,b,z]of[[.28,.34,.18],[.62,.26,.14],[.52,.62,.22],[.24,.72,.13]]){oval(g,INK,x+a,y+b,z+.04,z*.85+.04);oval(g,'#b8741c',x+a,y+b,z,z*.85);oval(g,'#f4b02e',x+a-z*.08,y+b-z*.1,z*.84,z*.7);oval(g,'#ffe27a',x+a-z*.25,y+b-z*.28,z*.48,z*.32);oval(g,'#fffbe0',x+a-z*.34,y+b-z*.36,z*.16,z*.12)}}
  else if(k===2)put(artOf(w).gem,x+.02,y+.02,.96,.96);else if(k===3){line(g,INK,.17,[x+.25,y+.65],[x+.72,y+.38]);line(g,'#f8ecd0',.1,[x+.25,y+.65],[x+.72,y+.38]);for(const[a,b]of[[.2,.62],[.26,.72],[.7,.3],[.78,.4]])oval(g,'#f8ecd0',x+a,y+b,.08,.08)}}
// шматок викопаної шахти: ряди idx*CH … +CH
function shaftStill(w,idx){
  const r0=idx*CH,A1=artOf(w),D=DECO[w];backWall(w,0,CH+.1,.8,8.2,r0);
  for(let n=Math.floor((r0-4)/7);n<=(r0+CH)/7;n++){if(n<0)continue;const y=n*7+3-r0,h=hash(n,w,31);
    if(n%2===0){g.globalAlpha=.72;put(A1.markFor(Math.floor(h*8),Math.floor(h*37)%4),2.5,y-1.5,4,3);g.globalAlpha=1}
    else{ // ніша з життям цього світу
      const cx=h<.5?3.1:5.9,q=Math.floor(h*97)%D.floor.length,d=D.floor[q];g.save();g.beginPath();g.moveTo(cx-1,y+1.1);g.lineTo(cx-1,y-.3);g.quadraticCurveTo(cx-1,y-1.3,cx,y-1.3);g.quadraticCurveTo(cx+1,y-1.3,cx+1,y-.3);g.lineTo(cx+1,y+1.1);g.closePath();g.lineWidth=.34;g.strokeStyle=dim(WORLD[w].brick,.15);g.stroke();g.lineWidth=.1;g.strokeStyle=INK;g.stroke();g.clip();g.fillStyle=dim(WORLD[w].bg,.55);g.fillRect(cx-1.2,y-1.5,2.4,2.8);put(A1.deco.hang[Math.floor(h*53)%D.hang.length],cx-.5,y-1.3,1,1);put(d&&A1.deco.floor[q],cx-.78,y-.5,1.56,1.56);g.restore();box(g,INK,cx-1.3,y+1.04,2.6,.24,.05);box(g,dim(WORLD[w].brick,.05),cx-1.24,y+1.09,2.48,.14,.03);glow(cx,y+.1,2.3,(d.g||[0,0,0,MOOD[w].gleam])[3],1)}}
  wall(w,0,0,CH+.1,1.55,r0);wall(w,1,0,CH+.1,7.45,r0);
  for(let r=r0-1;r<=r0+CH;r++){const h=hash(r,w,55);if(h<.2&&r>0){const s=h<.1,n=Math.floor(h*1e3)%D.hang.length,d=D.hang[n],x=s?1.35:6.6,yy=r-r0;put(A1.deco.hang[n],x,yy);if(d.g)glow(x+.5,yy+.5,d.g[2]*1.8,d.g[3])}
    // руда й самоцвіти в бічних стінах
    for(const s of[0,1]){const q=hash(r,s,77+w);if(q<.24){const x=s?7.75+q*1.6:.05+q*2.2;g.save();g.translate(x,r-r0+.1);g.scale(.72,.72);oreLump(0,0,q<.05?2:1,w);g.restore();if(q<.05)glow(x+.36,r-r0+.46,1,'#5ff0f0',.8)}}}
  for(let n=Math.floor((r0-2)/4.5);n*4.5+1.5<r0+CH+.5;n++){if(n<0)continue;const y=n*4.5+1.5-r0;timber(y,1.55,7.45)}}
// порода під ногами: ряди idx*4 … +4 на всю ширину
function soilStill(w,idx){
  const r0=idx*4;g.fillStyle=pat(w,'earth',0,-(r0%24));g.fillRect(-.5,0,VW+1,4.1);
  for(let r=r0-1;r<=r0+4;r++)for(let c=-1;c<NX+2;c++){const k=cellKind(r,c);if(k){g.save();if(k<3){g.globalAlpha=.3;oval(g,'#0c0714',GX+c+.5,r-r0+.52,.62,.56);g.globalAlpha=1}oreLump(GX+c,r-r0,k,w);g.restore();if(r<r0||r>=r0+4)continue;if(k===2)glow(GX+c+.5,r-r0+.5,1.2,'#5ff0f0',1);if(k===1)glow(GX+c+.5,r-r0+.5,.9,'#ffc24a',.55)}}
  for(let i=0;i<3;i++){const h=hash(i,idx,91),y=hash(i,idx,92)*4;if(w===3)line(g,'#ff7a2a',.05,[h*9,y],[h*9+.5,y+.3],[h*9+.9,y+.1]);if(w===2){g.globalAlpha=.5;line(g,'#dff6ff',.035,[h*9,y],[h*9+.4,y+.5]);g.globalAlpha=1}}}
const rate=()=>{const gate=atGate(G)>=0;return gate?0:Math.min(1.15,.2+.055*Math.log2(1+speedAt(G)))*(V.hold?1.6:1)*(DIR.k===1?1.5:DIR.k===2?.8:1)};
function digTick(dt){
  V.acc+=oreAt(G)/60*dt*(V.hold?TUNE.hold:1)*(DIR.k===2?3:DIR.k===1?.5:1);
  V.rp+=rate()*dt;const o=order(V.row),n=Math.min(NX,Math.floor(V.rp*NX+1e-6));
  while(V.done<n&&V.done<NX){breakCell(o[V.done]);V.done++}
  if(V.rp>=1){V.rp=0;V.done=0;V.row++;V.rowsBroken++;V.drop=1}
  V.drop=Math.max(0,(V.drop||0)-dt*2.6);V.scroll=V.row-ease(V.drop);for(const f of V.hits)f.t-=dt*5;V.hits=V.hits.filter(f=>f.t>0)}
V.done=0;V.drop=0;const POP=[];
function breakCell(c){const w=WN(),k=cellKind(V.row,c),fy=digY()+faceY(),x=GX+c+.5,y=fy+.4;if(fy<cam-1||fy>cam+vh)return;
  const W=WORLD[w];V.hits.push({c,t:1});for(let i=0;i<(PARTS.length>120?4:12);i++)PARTS.push({x:x+(Math.random()-.5)*.8,y:y+(Math.random()-.5)*.5,vx:(Math.random()-.5)*4.4,vy:-1.6-Math.random()*3.4,l:.5+Math.random()*.5,c:[lit(W.dirt,.1),lit(W.dirt,.35),W.brick][i%3],z:.05+Math.random()*.1,f:11,sq:1});
  for(let i=0;i<3;i++)PARTS.push({x:x+(Math.random()-.5),y:y-.1,vx:(Math.random()-.5)*.8,vy:-.4,l:.9,c:lit(W.dirt,.5),z:.32,f:-.2,a:.3});
  if(k===1){for(let i=0;i<5;i++)fly(x,y,'ore',i*.05);spark(x,y,'#ffe27a',7,3.4);if(V.acc>0&&POP.length<5){POP.push({x,y:y-.5,s:'+'+num(V.acc),t:0});V.acc=0}}if(k===2){fly(x,y,'gem',0);spark(x,y,'#9ffcff',12,4)}SFX(k?'ore':'crack',k)}
const FLY=[];const fly=(x,y,k,d)=>{if(FLY.length<40)FLY.push({x:x+(Math.random()-.5)*.6,y,k,t:-d})};
const menN=()=>Math.min(5,1+Math.ceil(G.lv.crew/2));
const SPOT=[3,0,5,1,4];
function dig(){
  const y0=digY(),fy=faceY(),w=WN(),A1=artOf(w),gate=atGate(G);OY=0;
  at(0,y0,()=>{
    const F=fy,off=V.scroll-F,yR=F+V.row-V.scroll;              // екранний y ряду r = r-off
    const shaft=(ya,yb)=>{for(let i=Math.floor((ya+off)/CH);i*CH-off<yb;i++)stamp(layer(`sh${w}|${i}`,VW,CH+.06,()=>shaftStill(w,i)),0,i*CH-off)};
    g.save();g.beginPath();g.rect(0,-.1,VW,yR+.1+(gate<0?0:.1));g.clip();shaft(-.1,yR);g.restore();
    const o=order(V.row),broken=new Set(o.slice(0,V.done)),cur=o[V.done],cf=(V.rp*NX)%1;
    // промені від ліхтарів на балках
    for(let n=Math.floor((off-1)/4.5);n*4.5+1.5-off<F-1.5;n++){const yy=n*4.5+1.5-off;if(n<0||yy<-1.2)continue;at(n%2?2.6:6.4,yy+.1,()=>hangLamp(0,.45,3.6,'#ffbf5a',n))}
    // мотузка з корзиною
    line(g,INK,.09,[4.5,-.1],[4.5,yR-.2]);line(g,'#e0c68a',.05,[4.5,-.1],[4.5,yR-.2]);V.basket=(V.basket+.0032*(V.hold?1.7:1))%1;const by=V.basket<.5?lerp(F-1.1,-2,ease(V.basket*2)):lerp(-2,F-1.1,ease(V.basket*2-1)),fl=V.basket<.5;stamp(layer('bk'+fl,1,1,()=>{if(fl){oval(g,INK,.5,.32,.42,.24);oval(g,'#d8922a',.5,.32,.36,.19);oval(g,'#ffd45e',.44,.26,.22,.09)}box(g,INK,.07,.3,.86,.64,.09);box(g,wood,.13,.36,.74,.52,.06);box(g,wood2,.13,.36,.74,.13,.05);line(g,wood3,.05,[.15,.66],[.85,.66])}),4,by-.3);
    if(gate<0){
      for(let i=Math.floor(V.row/4);i*4-off<vh;i++){const L=layer(`so${w}|${G.exp}|${i}`,VW,4.06,()=>soilStill(w,i)),y=i*4-off;if(y>=yR-.01)stamp(L,0,y);else{const cut=yR-y;g.save();g.beginPath();g.rect(0,yR,VW,4.06-cut);g.clip();stamp({...L,li:L.li.filter(q=>q[1]>cut)},0,y);g.restore()}}
      // виламані клітинки: крізь них видно стіну шахти
      if(broken.size){const P=new Path2D;for(const c of broken)P.rect(GX+c-(broken.has(c-1)?.05:0),yR-.02,1+(broken.has(c+1)?.05:0),1.02+.05*sin(c*3+V.row*2));g.save();g.clip(P);shaft(yR,yR+1.1);g.fillStyle='#0a061833';g.fillRect(0,yR,VW,1.1);g.restore()}
      // нерівний верх породи
      const T=[[GX-.35,yR]];let last=0;for(let c=0;c<NX;c++){const d=broken.has(c)?1:0,x=GX+c;T.push([x+(c?.0:0),yR+last]);T.push([x,yR+d+.05*sin(c*3+V.row*2)*(d?1:.6)]);T.push([x+.5,yR+d+.05*cos(c*9+V.row*5)]);last=d}T.push([GX+NX,yR+last],[GX+NX,yR],[GX+NX+.35,yR]);
      const edge=(c,wd,dy)=>{g.strokeStyle=c;g.lineWidth=wd;g.lineJoin='round';g.beginPath();T.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x,y+dy));g.stroke()};edge('#0c071440',.34,.06);edge(INK,.1,0);edge(lit(WORLD[w].dirt,.5),.045,.075);
      if(cur!==undefined&&cf>.05){const x=GX+cur,n=2+Math.floor(cf*4);for(let i=0;i<n;i++){const a=i*1.7+V.row;line(g,INK,.05+.04*cf,[x+.5,yR],[x+.5+.3*cos(a),yR+.35],[x+.5+.42*cos(a+.5),yR+.45+.5*cf*hash(i,V.row)])}}
      for(const f of V.hits){g.globalAlpha=f.t*.7;box(g,'#fff6d0',GX+f.c+.03,yR+.02,.94,.96,.1)}g.globalAlpha=1;
      for(let c=0;c<NX;c++)if(!broken.has(c)&&hash(c,V.row,4)<.45)put(A1.tuft[c%4],GX+c,yR-.31,1,.4);
      // руда підморгує
      const q=clock*.7,r=V.row+1+Math.floor(q)%2,c=Math.floor(hash(Math.floor(q),3,8)*NX);if(cellKind(r,c)===1||cellKind(r,c)===2)star(GX+c+.4,r-off+.35,sin((q%1)*Math.PI)*.3)}
    else gateArt(gate,F);
    // люди
    const n=menN();for(let i=0;i<n;i++){const m=V.men[i]??={y:F,ph:i*1.9,hit:0},c=SPOT[i],side=gate>=0,down=!side&&broken.has(c),ty=yR+(down?1:0);m.y+=(ty-m.y)*.2;const x=side?(i%2?7-.42*(i>>1):2+.42*(i>>1)):GX+c+.5+(i%2?.12:-.12),y=side?F+.02:m.y+.03,dir=side?(i%2?1:-1):c>2?-1:1,sp=(side?2.6:5.2)*(V.hold?1.5:1)*(1+i*.04),cy=clock*sp+m.ph,s=sin(cy);
      man(x,y,1.72,dir,'dig',cy,i,'pick',i>0||w>0);glow(x+dir*.28,y-1.42,.7,'#fff2c0',.55);glow(x+dir*.2,y-1.4,3.1,'#ffeeb0',.7,dir*(1.05+.16*s));
      const k=Math.floor((cy+1.57)/TAU);if(k!==m.hit&&s<-.7){m.hit=k;const hx=side?(i%2?7.6:1.4):x+dir*.95;if(cam>y0-vh*.6){SFX('hit',i);spark(hx,(side?F-.7:m.y-.05)+y0,i%3?'#fff0b0':lit(WORLD[w].dirt,.5),V.hold?5:3,3.4);if(V.hold&&i===0&&!G.opt.calm)V.shake=.12}}}
    glow(4.5,F-1,6.4,'#ffcb7a',.8);glow(4.5,F+1.8,4.4,'#ffb060',.55);
    if(V.glint){const q=V.glint;star(q.x,q.y,.42+.16*sin(clock*6));put(q.gem?A1.gem:layer('nug',1,1,()=>oreLump(0,0,1,0)).c,q.x-.36,q.y-.36,.72,.72);glow(q.x,q.y,1.5,q.gem?'#7ff6ff':'#ffd45e',1)}
    life(w,1.6,0,7.4,F,1);
    if(V.bubble){const b=V.bubble,i=Math.min(b.i,n-1),m=V.men[i],c=SPOT[i],x=Math.max(2.5,Math.min(6.5,gate>=0?(i%2?7-.42*(i>>1):2+.42*(i>>1)):GX+c+.5));BUB={s:b.s,x,y:m.y-2.25+y0}}
  })}
let BUB=null;
function bubble(){if(!BUB)return;const{s,x}=BUB,yy=BUB.y;BUB=null;g.font=`.38px ${HAND()}`;const L=wrap(s,4.1),W=Math.max(...L.map(q=>g.measureText(q).width))+.56,h=L.length*.46+.32,X=Math.max(.2,Math.min(VW-.2-W,x-W/2));poly(g,INK,[x-.22,yy-.05],[x+.22,yy-.05],[x,yy+.44]);box(g,INK,X-.06,yy-h-.06,W+.12,h+.12,.24);box(g,'#fffaea',X,yy-h,W,h,.2);poly(g,'#fffaea',[x-.14,yy-.06],[x+.14,yy-.06],[x,yy+.29]);g.fillStyle=INK;g.textAlign='left';L.forEach((q,j)=>g.fillText(q,X+.28,yy-h+.49+j*.46))}
const star=(x,y,z)=>{if(z<=.02)return;g.fillStyle='#fffbe8';g.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU,r=i%2?z*.2:z;g[i?'lineTo':'moveTo'](x+cos(a)*r,y+sin(a)*r)}g.closePath();g.fill()};
const wrap=(s,W)=>{const o=[];let l='';for(const q of s.split(' ')){const n=l?l+' '+q:q;if(g.measureText(n).width>W&&l){o.push(l);l=q}else l=n}o.push(l);return o};
const GK=[{skin:'#8f7a58',top:'#7aa04f',belt:'#f0bc4a'},{skin:'#d8ae70',top:'#d08444',belt:'#3fa79a'},{skin:'#bfe0ff',top:'#5f9fe0',belt:'#f4fcff'},{skin:'#9a7080',top:'#7a3a50',belt:'#ff8a3c'}];
const guardArt=i=>layer('gd'+i,4.6,4.4,()=>{g.translate(2.3,.45);g.scale(3.5,3.5);const K=GK[i],P={...GUA,skin:K.skin,skin2:dim(K.skin,.4),top:K.top,top2:dim(K.top,.4),leg:dim(K.top,.1),leg2:dim(K.top,.5),belt:K.belt};const oc=clock;clock=0;figure({...pose('idle',0),uA:.35,fA:.6,uB:-.35,fB:-.1},P,'guard',1);clock=oc});
function gateArt(i,F){
  stamp(layer('gt'+i,VW,6,()=>{const c=WORLD[i].brick;g.fillStyle=pat(i,'mason');g.fillRect(-.5,0,VW+1,6);line(g,INK,.12,[-.5,.02],[VW+.5,.02]);box(g,INK,1.4,.22,6.2,3.3,.24);box(g,dim(brass,.3),1.5,.32,6,3.1,.2);box(g,brass,1.5,.32,6,.12,.1);
    for(const s of[0,1]){const x=s?4.55:1.7;box(g,INK,x,.47,2.75,2.78,.08);box(g,dim(c,.2),x+.07,.54,2.61,2.64,.06);box(g,lit(c,.12),x+.07,.54,2.61,.12,.05);g.save();g.translate(x+.37,.86);g.scale(2,2);g.lineWidth=.13;g.strokeStyle=INK;GLYPH[(i+s)%4](g);g.strokeStyle='#ffd45e';g.lineWidth=.07;GLYPH[(i+s)%4](g);g.restore();for(const[a,b]of[[.27,.25],[2.45,.25],[.27,2.5],[2.45,2.5]]){oval(g,INK,x+a,.47+b,.12,.12);oval(g,'#ffd45e',x+a-.01,.46+b,.075,.075)}}}),0,F);
  if(G.quest){const op=1-G.quest.left/G.quest.all;box(g,INK,2.2,F+1.45,4.6,.6,.24);box(g,'#4a3a3a',2.29,F+1.54,4.42,.42,.18);box(g,'#ffd45e',2.29,F+1.54,Math.max(.36,4.42*op),.42,.18);box(g,'#fff4b0',2.36,F+1.58,Math.max(.2,4.42*op-.16),.1,.05)}
  const b=sin(clock*1.3)*.05,L=guardArt(i);oval(g,'#0c071466',4.5,F-.02,1.1,.14);g.drawImage(L.c,4.5-2.3,F-3.82+b,L.w,L.h);glow(4.5,F-1.9,4,MOOD[i].gleam,1)}

/* ---- частинки, світло, кадр ---- */
function fx(dt){for(const q of PARTS){q.l-=dt;q.vy+=q.f*dt;q.x+=(q.vx+(q.wob?.35*sin(q.l*2.4+q.z*90):0))*dt;q.y+=q.vy*dt}PARTS=PARTS.filter(q=>q.l>0);
  for(const q of PARTS){if(q.e||q.y<cam-1||q.y>cam+vh+1)continue;g.globalAlpha=Math.min(1,q.l*3)*(q.a||1);if(q.sq){g.save();g.translate(q.x,q.y);g.rotate(q.l*9);g.fillStyle=INK;g.fillRect(-q.z-.03,-q.z-.03,q.z*2+.06,q.z*2+.06);g.fillStyle=q.c;g.fillRect(-q.z,-q.z,q.z*2,q.z*2);g.restore()}else if(q.a){const z=q.z*(2-q.l*.5)*1.7;g.drawImage(tint(q.c),q.x-z,q.y-z,z*2,z*2)}else if(!q.s)oval(g,q.c,q.x,q.y,q.z,q.z)}g.globalAlpha=1}
// те, що світиться саме, малюється поверх темряви
function fxLit(){for(const q of PARTS){if(!q.e&&!q.s||q.y<cam-1||q.y>cam+vh+1)continue;const a=Math.min(1,q.l*2)*(q.e||1),h=q.s?2.6:4;g.globalAlpha=a*(q.s?.22:.45);g.drawImage(tint(q.c),q.x-q.z*h,q.y-q.z*h,q.z*h*2,q.z*h*2);g.globalAlpha=a;oval(g,q.c,q.x,q.y,q.z,q.z)}g.globalAlpha=1}
// наступний шматок породи малюється заздалегідь, у спокійний кадр
function warm(){if(layMade||zone!=='dig'||atGate(G)>=0)return;const w=WN(),off=V.scroll-faceY(),i=Math.floor((V.row+1)/CH)+1,j=Math.floor((off+vh)/4)+1;if(!LAY.has(`sh${w}|${i}`))layer(`sh${w}|${i}`,VW,CH+.06,()=>shaftStill(w,i));else if(!LAY.has(`so${w}|${G.exp}|${j}`))layer(`so${w}|${G.exp}|${j}`,VW,4.06,()=>soilStill(w,j))}
const lc=document.createElement('canvas'),lk=lc.getContext('2d'),bc=document.createElement('canvas'),bk=bc.getContext('2d');
const soft=(f)=>{const c=document.createElement('canvas');c.width=c.height=128;f(c.getContext('2d'));return c};
const sprite=soft(k=>{const q=k.createRadialGradient(64,64,0,64,64,64);for(const[a,c]of[[0,'#ffff'],[.3,'#fffd'],[.6,'#fff7'],[.82,'#fff2'],[1,'#fff0']])q.addColorStop(a,c);k.fillStyle=q;k.fillRect(0,0,128,128)});
const beam=soft(k=>{for(let i=0;i<10;i++){const s=.05+i*.028,q=k.createRadialGradient(64,64,2,64,64,64);q.addColorStop(0,'#ffffff30');q.addColorStop(1,'#ffffff00');k.fillStyle=q;k.beginPath();k.moveTo(64,64);k.arc(64,64,64,Math.PI/2-s*2,Math.PI/2+s*2);k.fill()}}); // конус униз
const tints={},tint=c=>tints[c]??=stain(sprite,c),beams={},beamOf=c=>beams[c]??=stain(beam,c);
function lights(){
  if(cam+vh<=0){return}const z=10,W=VW*z,H=Math.ceil(vh*z);if(lc.width!==W||lc.height!==H){lc.width=bc.width=W;lc.height=bc.height=H}
  const w=WN(),zoneW=y=>{const T=townH();return y<T?-1:0};
  lk.setTransform(1,0,0,1,0,0);lk.globalCompositeOperation='source-over';lk.globalAlpha=1;
  // кольорова темрява: містечко тепле, глибина має колір свого світу
  const q=lk.createLinearGradient(0,0,0,H),dd=digY();for(let i=0;i<=6;i++){const y=cam+vh*i/6;let c='#fff6ea';if(y>.2){if(y<townH())c='#75628c';else if(y>=dd)c=MOOD[w].amb;else{const s=Math.min(w,Math.max(0,Math.floor((y-townH())/STR)));c=mix(MOOD[s].amb,'#8a80a8',.25)}}q.addColorStop(i/6,c)}
  lk.fillStyle=q;lk.fillRect(0,0,W,H);if(cam<0){lk.fillStyle='#fff';lk.fillRect(0,0,W,-cam*z);const u=lk.createLinearGradient(0,-cam*z,0,(-cam+2.2)*z);u.addColorStop(0,'#fff');u.addColorStop(1,'#fff0');lk.fillStyle=u;lk.fillRect(0,-cam*z,W,2.2*z);if(skyI()===0){lk.fillStyle='#9aa4d8';lk.fillRect(0,0,W,-cam*z)}}
  bk.setTransform(1,0,0,1,0,0);bk.globalCompositeOperation='source-over';bk.globalAlpha=1;bk.fillStyle='#000';bk.fillRect(0,0,W,H);
  lk.globalCompositeOperation=bk.globalCompositeOperation='lighter';lk.setTransform(z,0,0,z,0,-cam*z);bk.setTransform(z,0,0,z,0,-cam*z);
  for(const[x,y,r,c,a,cone]of LIGHTS){if(y+r*1.3<cam||y-r*1.3>cam+vh)continue;
    if(cone){for(const[k,s,al]of[[lk,beam,.9],[bk,beamOf(c),.34]]){k.save();k.translate(x,y);k.rotate(-cone);k.globalAlpha=al*a;k.drawImage(s,-r,-r,r*2,r*2);k.restore()}continue}
    const R=r*1.3;lk.globalAlpha=Math.min(1,a*.62);lk.drawImage(tint(lit(c,.62)),x-R,y-R,R*2,R*2);bk.globalAlpha=.15*a;bk.drawImage(tint(c),x-r*.9,y-r*.9,r*1.8,r*1.8)}
  lk.globalAlpha=bk.globalAlpha=1;
  g.save();g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=true;g.globalCompositeOperation='multiply';g.drawImage(lc,0,0,cv.width,cv.height);if(qual>.7){g.globalCompositeOperation='lighter';g.drawImage(bc,0,0,cv.width,cv.height)}g.restore()}
function draw(dt){
  LIGHTS=[];layMade=0;g.setTransform(S,0,0,S,0,0);const sh=V.shake>0&&!G.opt.calm?(Math.random()-.5)*V.shake*.3:0;g.fillStyle='#0a0610';g.fillRect(0,0,VW,vh);
  const cy=Math.round(cam*S)/S;g.translate(sh,-cy+sh);const T=townH(),D=digY();
  if(cam<0)surface();if(seen(0,T))town();if(seen(T,D))strata();if(seen(D-.1,D+vh))dig();
  fx(dt);lights();fxLit();bubble();
  for(const p of POP){p.t+=dt;const k=Math.min(1,p.t*6);g.globalAlpha=Math.max(0,Math.min(1,(1.1-p.t)*3));g.font=`${.5*k}px ${HAND()}`;g.textAlign='center';g.lineJoin='round';g.lineWidth=.16*k;g.strokeStyle=INK;const y=p.y-p.t*1.3;g.strokeText(p.s,p.x,y);g.fillStyle='#ffe27a';g.fillText(p.s,p.x,y)}g.globalAlpha=1;for(let i=POP.length-1;i>=0;i--)if(POP[i].t>1.1)POP.splice(i,1);
  g.setTransform(S,0,0,S,0,0);
  for(const q of FLY){q.t+=dt*1.5;if(q.t<0)continue;const t=Math.min(1,q.t),e=t*t,x=lerp(q.x,q.k==='ore'?.7:7.9,e),y=lerp(q.y-cam,.8,e)-sin(t*3.14)*1.2;if(q.k==='ore'){g.globalAlpha=.6;g.drawImage(tint('#ffcf4a'),x-.35,y-.35,.7,.7);g.globalAlpha=1;oval(g,INK,x,y,.16,.14);oval(g,'#ffcf4a',x,y,.12,.1);oval(g,'#fff6c0',x-.03,y-.03,.05,.035)}else{g.globalAlpha=.8;g.drawImage(tint('#6ff6ff'),x-.7,y-.7,1.4,1.4);g.globalAlpha=1;put(artOf(WN()).gem,x-.35,y-.35,.7,.7)}if(t>=1)q.dead=1}
  for(let i=FLY.length-1;i>=0;i--)if(FLY[i].dead){FLY.splice(i,1);bump()}
  g.drawImage(layer('vig',.05,3,()=>{const q=g.createLinearGradient(0,0,0,3);q.addColorStop(0,'#0a0618cc');q.addColorStop(1,'#0a061800');g.fillStyle=q;g.fillRect(0,0,1,3)}).c,0,0,VW,3);warm()}
