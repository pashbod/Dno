'use strict';
// Фактури породи, рельєфи, предмети й намальовані заздалегідь зали

let S=48,vh=16,A={},artKey='';const chunks={clear(){}};
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*S));c.height=Math.max(1,Math.ceil(h*S));const k=c.getContext('2d');k.scale(S,S);f(k,c);return c};
const rr=(k,x,y,w,h,r)=>{k.beginPath();k.roundRect(x,y,w,h,r)};
const stain=(src,col)=>{const c=document.createElement('canvas');c.width=src.width;c.height=src.height;const k=c.getContext('2d');k.drawImage(src,0,0);k.globalCompositeOperation='source-in';k.fillStyle=col;k.fillRect(0,0,c.width,c.height);return c};
// чорнильний контур навколо будь-якого малюнка
const inked=(w,h,f,t=.026)=>{const a=mk(w,h,f),b=stain(a,INK);return mk(w,h,k=>{k.setTransform(1,0,0,1,0,0);for(let i=0;i<14;i++){const q=i/14*TAU;k.drawImage(b,Math.cos(q)*t*S,Math.sin(q)*t*S)}k.drawImage(a,0,0)})};
const hash=(x,y,n=0)=>{let h=Math.imul(x*374761+n*668265,2654435761)^Math.imul(y*1274126+n*97,1597334677);h=Math.imul(h^h>>>15,2246822519);return((h^h>>>13)>>>0)/4294967296};
// цупке штрихування пером
const hatch=(k,x,y,w,h,n,a,c,al)=>{k.save();k.globalAlpha=al;k.strokeStyle=c;k.lineCap='round';for(let i=0;i<n;i++){const t=(i+.5)/n,X=x+w*t,l=h*(.55+.45*Math.sin(t*3.1)+.12*Math.sin(i*5.3));k.lineWidth=.011+.008*Math.sin(i*2.7+1);k.beginPath();k.moveTo(X,y);k.lineTo(X+Math.sin(a)*l,y+Math.cos(a)*l);k.stroke()}k.restore()};

function carved(L,col,gl){ // рельєф: виїмка в плиті, вицвіла фарба, інкрустовані очі
  const W=4,H=3,mask=mk(W,H,k=>{k.fillStyle=k.strokeStyle='#fff';L.body(k);k.globalCompositeOperation='destination-out';L.cut(k)});
  const R=rng(L.body.toString().length),eyes=mk(W,H,k=>L.eyes(k)),lo=stain(mask,'#0a0610'),hi=stain(mask,'#fff0d0');
  const paint=mk(W,H,(k,c)=>{const q=k.createLinearGradient(0,0,0,3);q.addColorStop(0,lit(col,.3));q.addColorStop(1,dim(col,.12));k.fillStyle=q;k.fillRect(0,0,W,H);
    for(let i=0;i<150;i++){k.globalAlpha=.1+R()*.18;k.fillStyle=R()<.5?lit(col,.55):dim(col,.5);k.beginPath();k.ellipse(R()*W,R()*H,.02+R()*.14,.015+R()*.05,R()*3,0,TAU);k.fill()}k.globalAlpha=1;
    k.globalCompositeOperation='destination-out';for(let i=0;i<34;i++){k.globalAlpha=.3+R()*.5;const cx=R()*W,cy=R()*H,z=.02+R()*.08;blob(k,[...Array(6)].map((_,j)=>{const a=j/6*TAU,q=z*(.6+R()*.8);return[cx+Math.cos(a)*q*1.5,cy+Math.sin(a)*q]}))}k.globalAlpha=1;
    k.globalCompositeOperation='destination-in';k.setTransform(1,0,0,1,0,0);k.drawImage(mask,0,0)});
  return mk(W,H,k=>{const o=.032*S;k.setTransform(1,0,0,1,0,0);k.globalAlpha=.9;k.drawImage(lo,-o,-o);k.globalAlpha=.55;k.drawImage(hi,o,o*1.1);k.globalAlpha=1;k.drawImage(stain(mask,dim(col,.55)),0,0);k.drawImage(paint,0,0);
    const e=stain(eyes,INK);for(let i=0;i<10;i++)k.drawImage(e,Math.cos(i*.63)*o,Math.sin(i*.63)*o);k.drawImage(stain(eyes,gl),0,0)});
}

function art(){
  const w=WORLD[save.world],key=S+'|'+save.world;if(key===artKey)return;artKey=key;const R=rng(9),r=(a,b)=>a+R()*(b-a);A={};chunks.clear();
  // порода: одна велика фактура 6×6, тому візерунок не повторюється щокроку
  A.earth=mk(6,6,k=>{k.fillStyle=w.dirt;k.fillRect(0,0,6,6);const wrap=(x,y,f)=>{for(const a of[-6,0,6])for(const b of[-6,0,6])if(x+a>-1.2&&x+a<7.2&&y+b>-1.2&&y+b<7.2){k.save();k.translate(x+a,y+b);f();k.restore()}};
    for(let i=0;i<90;i++){const x=r(0,6),y=r(0,6),a=r(.2,.8),b=r(.08,.26),t=r(-.4,.4),c=R()<.5?lit(w.dirt,.13):dim(w.dirt,.26),al=r(.2,.5);wrap(x,y,()=>{k.globalAlpha=al;k.rotate(t);k.fillStyle=c;k.beginPath();k.ellipse(0,0,a,b,0,0,TAU);k.fill()})}
    k.globalAlpha=1;
    for(let i=0;i<46;i++){const x=r(0,6),y=r(0,6),z=r(.05,.17),t=r(0,3),q=[...Array(7)].map((_,j)=>{const a=j/7*TAU,l=z*r(.75,1.15);return[Math.cos(a)*l*1.25,Math.sin(a)*l*.85]}),c=mix(w.dirt,w.brick,r(.2,.75));wrap(x,y,()=>{k.rotate(t);k.lineWidth=.03;k.strokeStyle=INK;k.beginPath();smooth(k,q,true);k.stroke();k.fillStyle=dim(c,.3);k.fill();k.save();k.clip();k.rotate(-t);k.translate(-z*.16,-z*.26);k.rotate(t);k.fillStyle=lit(c,.2);k.beginPath();smooth(k,q,true);k.fill();k.restore();if(z>.1){k.rotate(-t);hatch(k,-z*.2,z*.1,z,z*.5,5,.5,INK,.5)}})}
    for(let i=0;i<26;i++){const x=r(0,6),y=r(0,6),n=3+(R()*4|0),a=r(-.5,.5);wrap(x,y,()=>hatch(k,0,0,n*.055,r(.1,.24),n,a+.5,INK,.32))}
    for(let i=0;i<9;i++){const x=r(0,6),y=r(0,6),t=r(-.8,.8),o=i%3;wrap(x,y,()=>{k.rotate(t);k.globalAlpha=.75;if(o===0){line(k,INK,.09,[0,0],[.34,0]);line(k,lit(w.dirt,.6),.055,[0,0],[.34,0]);for(const a of[0,.34]){oval(k,INK,a,-.03,.06,.06);oval(k,INK,a,.03,.06,.06);oval(k,lit(w.dirt,.6),a,-.03,.042,.042);oval(k,lit(w.dirt,.6),a,.03,.042,.042)}}else if(o===1){k.strokeStyle=lit(w.dirt,.4);k.lineWidth=.028;k.beginPath();for(let a=0;a<14;a+=.3){const l=.012*a;k[a?'lineTo':'moveTo'](Math.cos(a)*l,Math.sin(a)*l)}k.stroke()}else{line(k,dim(w.dirt,.5),.045,[0,0],[.25,.1,.5,-.05],[.7,-.12,.9,.08]);line(k,dim(w.dirt,.5),.03,[.4,0],[.5,.16,.62,.2])}})}k.globalAlpha=1});
  // мурування: великі камені різного розміру, поле 8×8
  A.mason=mk(8,8,k=>{k.fillStyle=dim(w.brick,.8);k.fillRect(0,0,8,8);const stone=(x,y,W,H)=>{const c=mix(w.brick,R()<.5?w.dirt:w.bg,r(0,.22)),j=()=>r(-.025,.025),a=.035,q=[[x+a+j(),y+a+j()],[x+W-a+j(),y+a+j()],[x+W-a+j(),y+H-a+j()],[x+a+j(),y+H-a+j()]];
      k.beginPath();const z=.07;q.forEach((p,i)=>{const n=q[(i+1)%4],l=Math.hypot(n[0]-p[0],n[1]-p[1]),u=[(n[0]-p[0])/l*z,(n[1]-p[1])/l*z];k[i?'lineTo':'moveTo'](p[0]+u[0],p[1]+u[1]);k.lineTo(n[0]-u[0],n[1]-u[1]);const m=q[(i+2)%4],l2=Math.hypot(m[0]-n[0],m[1]-n[1]);k.quadraticCurveTo(n[0],n[1],n[0]+(m[0]-n[0])/l2*z,n[1]+(m[1]-n[1])/l2*z)});k.closePath();
      k.strokeStyle=INK;k.lineWidth=.05;k.stroke();k.fillStyle=dim(c,.34);k.fill();k.save();k.clip();k.fillStyle=c;k.fillRect(x-.06,y-.07,W,H);k.fillStyle=lit(c,.28);k.fillRect(x,y,W,.085);k.fillRect(x,y,.06,H);
      for(let i=0;i<W*H*7;i++){k.globalAlpha=.3;k.fillStyle=R()<.5?lit(c,.3):dim(c,.4);k.beginPath();k.ellipse(r(x,x+W),r(y,y+H),r(.02,.09),r(.01,.035),r(-.5,.5),0,TAU);k.fill()}k.globalAlpha=1;hatch(k,x+W*.45,y+H*.62,W*.5,H*.32,Math.round(W*9),.55,INK,.42);
      if(R()<.4){k.strokeStyle=INK;k.lineWidth=.022;k.beginPath();let a=r(x+.15,x+W-.15),b=y;k.moveTo(a,b);for(let i=0;i<4;i++){a+=r(-.1,.1);b+=H*.17;k.lineTo(a,b)}k.stroke()}
      if(save.world===7)for(const[a,b]of[[.13,.13],[W-.13,.13],[.13,H-.13],[W-.13,H-.13]]){oval(k,INK,x+a,y+b,.055,.055);oval(k,lit(c,.4),x+a-.008,y+b-.01,.035,.035)}
      if(save.world===6&&R()<.5){k.strokeStyle='#d9a441';k.lineWidth=.03;k.beginPath();k.moveTo(x,y+r(0,H));k.bezierCurveTo(x+W*.3,y+r(0,H),x+W*.6,y+r(0,H),x+W,y+r(0,H));k.stroke()}
      if(save.world===3&&R()<.3){line(k,'#ff6a20',.05,[x+W*.2,y],[x+W*.35,y+H*.5],[x+W*.25,y+H]);line(k,'#ffd166',.018,[x+W*.2,y],[x+W*.35,y+H*.5],[x+W*.25,y+H])}
      if(W*H>.9&&R()<.35&&save.world!==7){k.strokeStyle=INK;k.globalAlpha=.6;k.lineWidth=.045;k.save();k.translate(x+W/2-.25,y+H/2-.25);k.scale(.5,.5);GLYPH[R()*4|0](k);k.restore();k.globalAlpha=1}
      k.restore()};
    for(let y=0;y<8;y++){let x=0;while(x<8){const W=Math.min(8-x,[.5,1,1,1.5][R()*4|0]);if(R()<.35){stone(x,y,W,.5);stone(x,y+.5,W,.5)}else stone(x,y,W,1);x+=W}}});
  // задня стіна: тиха, щоб передній план читався
  A.wall=mk(8,8,k=>{const b=dim(w.bg,save.world===6?.12:.36);k.fillStyle=dim(b,.45);k.fillRect(0,0,8,8);for(let y=0;y<8;y++){let x=0,o=y%2?-.5:0;for(x=o;x<8;x+=1.5){const c=dim(b,r(.02,.16)),W=1.5;rr(k,x+.025,y+.025,W-.05,.95,.08);k.fillStyle=c;k.fill();k.fillStyle=lit(c,.1);k.globalAlpha=.6;k.fillRect(x+.08,y+.04,W-.2,.025);k.globalAlpha=1;hatch(k,x+W*.55,y+.62,W*.4,.3,9,.55,INK,.24)}}
    for(const[a,b2]of[[0,0],[4,4]]){k.save();k.translate(a,b2);k.globalAlpha=.5;RELIEF[save.world](k,b);k.restore()}
    for(let i=0;i<14;i++){const x=r(0,7),y=r(0,7);k.globalAlpha=.3;line(k,INK,.02,[x,y],[x+r(.1,.4),y+.3],[x+r(-.1,.5),y+r(.6,1)])}k.globalAlpha=1});
  const D=DECO[save.world];A.deco={hang:D.hang.map(d=>inked(1,1,k=>d.f(k),.02)),floor:D.floor.map(d=>inked(1,1,k=>d.f(k),.02))};
  A.cog=mk(3,3,k=>{cog(k,INK,1.5,1.5,1.49,14,1);cog(k,dim(w.bg,.1),1.5,1.5,1.43,14,1);k.strokeStyle=lit(w.bg,.2);k.lineWidth=.06;k.beginPath();k.arc(1.5,1.5,.9,0,7);k.stroke();for(let i=0;i<6;i++){const a=i/6*TAU;oval(k,INK,1.5+Math.cos(a)*.72,1.5+Math.sin(a)*.72,.11,.11)}});
  // трава, пісок, сніг, жар на краях
  A.tuft=[0,1,2,3].map(()=>inked(1,.4,k=>{const y=.4,sw=save.world;
    if(sw===0||sw===4)for(let i=0;i<11;i++){const x=.05+i*.09+r(-.03,.03),h=r(.09,.24),t=r(-.07,.09),c=sw?['#2f8f6a','#4fc08e','#7fe0b0'][i%3]:['#4d9438','#7cc244','#a9dc5c'][i%3];k.fillStyle=c;k.beginPath();k.moveTo(x-.028,y);k.quadraticCurveTo(x-.01+t*.3,y-h*.6,x+t,y-h);k.quadraticCurveTo(x+.03+t*.4,y-h*.5,x+.028,y);k.fill()}
    else if(sw===7){k.fillStyle=dim(w.deco,.15);k.fillRect(0,y-.1,1,.1);k.fillStyle=lit(w.deco,.3);k.fillRect(0,y-.1,1,.028);for(const x of[.15,.5,.85])oval(k,dim(w.deco,.55),x,y-.045,.024,.024)}
    else if(sw===3){for(let i=0;i<5;i++)oval(k,i%2?'#ff7a2f':'#ffc050',.1+i*.2+r(-.05,.05),y-.02,r(.05,.12),r(.02,.045))}
    else{for(let i=0;i<6;i++)oval(k,i%2?w.deco:dim(w.deco,.1),i*.18+.05,y,r(.12,.2),r(.06,.12));for(let i=0;i<4;i++)oval(k,lit(w.deco,.5),i*.26+.1,y-.05,.07,.022)}},.02));
  A.rock=inked(1,1,k=>{const c=w.rock,q=[[.5,.05],[.74,.1],[.92,.32],[.95,.58],[.82,.83],[.56,.95],[.28,.9],[.08,.7],[.05,.42],[.2,.16]];k.beginPath();smooth(k,q,true);k.fillStyle=dim(c,.42);k.fill();k.clip();k.fillStyle=c;k.beginPath();k.ellipse(.42,.4,.46,.42,0,0,TAU);k.fill();k.fillStyle=lit(c,.38);k.beginPath();k.ellipse(.36,.28,.26,.17,-.3,0,TAU);k.fill();line(k,INK,.032,[.62,.06],[.56,.26],[.7,.4],[.64,.56]);line(k,INK,.026,[.7,.4],[.92,.46]);line(k,INK,.026,[.12,.6],[.3,.66],[.34,.84]);hatch(k,.42,.68,.46,.22,10,.5,INK,.65);hatch(k,.72,.48,.2,.2,5,.5,INK,.5);for(const[x,y]of[[.24,.46],[.46,.54],[.5,.18]]){oval(k,dim(c,.55),x,y,.045,.03);oval(k,lit(c,.5),x+.01,y+.022,.03,.01)}},.034);
  A.gem=inked(1,1,k=>{const f=(c,...q)=>poly(k,c,...q);f('#0b5a6b',[.24,.38],[.36,.22],[.64,.22],[.76,.38],[.5,.8]);f('#d8fffc',[.27,.38],[.37,.24],[.45,.38]);f('#7df0f0',[.37,.24],[.63,.24],[.55,.38],[.45,.38]);f('#2fc4d2',[.63,.24],[.73,.38],[.55,.38]);f('#7ff3f2',[.27,.4],[.44,.4],[.49,.75]);f('#33cfda',[.45,.4],[.55,.4],[.5,.77]);f('#12809a',[.56,.4],[.73,.4],[.51,.75]);line(k,'#fff',.02,[.31,.34],[.37,.27])},.034);
  A.gemHalo=mk(1,1,k=>{k.globalAlpha=.8;blob(k,[[.5,.08],[.8,.2],[.92,.46],[.72,.84],[.44,.92],[.16,.74],[.1,.4],[.24,.16]])});A.gemHalo=stain(A.gemHalo,dim(w.dirt,.62));
  const gold=(k,y0,y1)=>{const q=k.createLinearGradient(.25,y0,.75,y1);q.addColorStop(0,'#fff0b0');q.addColorStop(.4,'#f2b632');q.addColorStop(1,'#9c4f12');return q};
  A.cup=inked(1,1,k=>{k.strokeStyle='#c9851f';k.lineWidth=.055;for(const x of[.26,.74]){k.beginPath();k.arc(x,.34,.1,0,7);k.stroke()}k.fillStyle=gold(k,.15,.9);k.beginPath();k.moveTo(.26,.16);k.lineTo(.74,.16);k.quadraticCurveTo(.74,.56,.54,.6);k.lineTo(.55,.78);k.lineTo(.7,.9);k.lineTo(.3,.9);k.lineTo(.45,.78);k.lineTo(.46,.6);k.quadraticCurveTo(.26,.56,.26,.16);k.fill();line(k,INK,.02,[.28,.24],[.72,.24]);line(k,INK,.02,[.32,.46],[.5,.52,.68,.46]);oval(k,INK,.5,.36,.075,.075);oval(k,'#ff4b3a',.5,.36,.055,.055);oval(k,'#ffb0a0',.485,.34,.018,.018);line(k,'#fff6d8',.03,[.34,.2],[.35,.4]);hatch(k,.54,.48,.16,.1,5,.4,INK,.6)},.034);
  A.shrine=inked(1,1,k=>{const c=w.brick;poly(k,dim(c,.25),[.16,1],[.24,.87],[.76,.87],[.84,1]);poly(k,c,[.38,.87],[.42,.56],[.58,.56],[.62,.87]);poly(k,dim(c,.4),[.52,.56],[.58,.56],[.62,.87],[.52,.87]);line(k,INK,.022,[.4,.7],[.6,.7]);poly(k,lit(c,.22),[.14,.4],[.86,.4],[.7,.58],[.3,.58]);poly(k,dim(c,.3),[.6,.42],[.86,.4],[.7,.58],[.55,.58]);k.fillStyle='#e8b23c';k.fillRect(.12,.36,.76,.055);for(let i=0;i<4;i++)poly(k,INK,[.26+i*.13,.44],[.34+i*.13,.44],[.3+i*.13,.51])},.03);
  const door=(fake)=>mk(1,1,k=>{k.fillStyle=dim(w.brick,.5);k.fillRect(0,0,1,1);k.fillStyle=INK;rr(k,.02,.0,.96,1.02,[.46,.46,0,0]);k.fill();k.fillStyle='#d99a2c';rr(k,.06,.04,.88,1,[.43,.43,0,0]);k.fill();k.fillStyle='#ffd873';rr(k,.06,.04,.8,.9,[.43,.4,0,0]);k.globalAlpha=.6;k.fill();k.globalAlpha=1;k.fillStyle=INK;rr(k,.145,.13,.71,.9,[.35,.35,0,0]);k.fill();for(let i=0;i<4;i++){k.fillStyle=['#7a4422','#8a5029','#6e3c1d','#7a4422'][i];k.save();rr(k,.17,.155,.66,.87,[.33,.33,0,0]);k.clip();k.fillRect(.175+i*.165,.1,.15,1);hatch(k,.19+i*.165,.3,.1,.5,3,0,INK,.5);k.restore()}k.fillStyle=INK;for(const y of[.38,.76]){k.fillRect(.17,y-.05,.66,.1)}k.fillStyle='#b5762a';for(const y of[.38,.76]){k.fillRect(.17,y-.03,.66,.06);for(const x of[.24,.42,.6,.76])oval(k,'#ffe08a',x,y,.018,.018)}const x=fake?.3:.7;oval(k,INK,x,.58,.055,.055);oval(k,'#ffd166',x,.58,.036,.036)});
  A.door=door(false);A.fake=door(true); // у підробки ручка з іншого боку
  A.spike=inked(1,1,k=>{for(let i=0;i<4;i++){const x=.125+i*.25,h=[.1,.2,.06,.16][i];poly(k,'#5d6474',[x-.09,1],[x,h],[x+.09,1]);poly(k,'#dfe5ef',[x-.09,1],[x,h],[x-.005,1]);oval(k,'#8a2a22',x,h+.09,.018,.05)}},.024);
  A.crumb=inked(1,1,k=>{const c=w.brick;for(const[a,b,W,H,t]of[[.02,.02,.34,.2,.06],[.52,.03,.42,.17,-.05],[.04,.8,.4,.18,-.04],[.52,.78,.44,.2,.07],[.02,.32,.14,.3,0],[.85,.34,.13,.34,.04]]){k.save();k.translate(a+W/2,b+H/2);k.rotate(t);k.fillStyle=dim(c,.12);rr(k,-W/2,-H/2,W,H,.05);k.fill();k.fillStyle=lit(c,.2);k.fillRect(-W/2+.02,-H/2+.02,W-.05,.035);k.restore()}},.024);
  A.col=inked(1.5,8,k=>{const c=mix(w.brick,'#e8dcc0',.3);k.fillStyle=dim(c,.3);k.fillRect(.15,7.5,1.2,.5);k.fillRect(.1,.25,1.3,.4);k.fillStyle=c;k.fillRect(.1,.2,1.3,.22);k.fillRect(.15,7.45,1.2,.2);for(let i=0;i<4;i++){k.fillStyle=i%2?c:dim(c,.22);k.fillRect(.3+i*.225,.65,.23,6.8)}k.fillStyle=dim(c,.5);k.fillRect(1.05,.65,.15,6.8);for(let y=2;y<7;y+=1.7)line(k,INK,.035,[.3,y],[1.2,y+.03]);k.fillStyle='#e0a636';k.fillRect(.3,1,.9,.14);k.fillRect(.3,6.9,.9,.14);hatch(k,.75,3,.45,.8,7,.4,INK,.5);line(k,INK,.03,[.5,4.4],[.62,4.9],[.5,5.3],[.7,5.8])},.035);
  A.fissure=mk(1,1,k=>{for(const[c,z,d]of[[INK,.075,0],[lit(w.brick,.45),.022,.05]])line(k,c,z,[.42+d,.02],[.55+d,.2],[.36+d,.42],[.58+d,.6],[.45+d,.98]);line(k,INK,.045,[.36,.42],[.16,.5],[.08,.66]);line(k,INK,.045,[.58,.6],[.82,.54],[.92,.4]);line(k,INK,.035,[.55,.2],[.74,.14])});
  A.plank=inked(1,1,k=>{for(const[y,c]of[[.02,'#a5713f'],[.2,'#8a5a30']]){k.fillStyle=c;k.fillRect(0,y,1,.17);k.fillStyle='#c99455';k.fillRect(0,y,1,.035)}line(k,'#e8d3a0',.05,[.1,0],[.1,.4]);line(k,'#e8d3a0',.05,[.9,0],[.9,.4]);oval(k,INK,.3,.1,.03,.03);oval(k,INK,.7,.1,.03,.03)},.025);
  A.gate=inked(1,1,k=>{for(let i=0;i<4;i++){const q=k.createLinearGradient(i*.25+.05,0,i*.25+.2,0);q.addColorStop(0,'#ffe9a0');q.addColorStop(.4,'#d9962a');q.addColorStop(1,'#7a3f0e');k.fillStyle=q;k.fillRect(i*.25+.06,0,.13,1);poly(k,'#ffd166',[i*.25+.02,.5],[i*.25+.125,.36],[i*.25+.23,.5],[i*.25+.125,.64])}k.fillStyle='#b0701c';k.fillRect(0,.14,1,.08);k.fillRect(0,.8,1,.08)},.024);
  A.plate=[0,1].map(on=>inked(1,1,k=>{const c=on?'#2f7a5a':mix(w.brick,'#5b4a55',.55);k.fillStyle=dim(c,.5);rr(k,.05,.07,.9,.88,.12);k.fill();k.fillStyle=c;rr(k,.05,on?.09:.03,.9,.84,.12);k.fill();k.strokeStyle=lit(c,.35);k.lineWidth=.03;rr(k,.12,on?.16:.1,.76,.7,.08);k.stroke()},.024));
  A.glyph=GLYPH.map(f=>['#ffe3a0','#8affc4'].map(c=>mk(1,1,k=>{k.lineCap=k.lineJoin='round';k.save();k.translate(-.02,-.025);k.strokeStyle='#0a0610';f(k);k.restore();k.strokeStyle=c;f(k)})));
  A.markFor=(m,h)=>A['m'+m+'_'+h]??=carved(LAND[m][1],HUE[h],GLOW[h]);
  A.markBig=(m,h)=>A['M'+m+'_'+h]??=(()=>{S*=2;try{return carved(LAND[m][1],HUE[h],GLOW[h])}finally{S/=2}})();
  A.eyesFor=(m,h)=>A['e'+m+'_'+h]??=stain(mk(4,3,k=>LAND[m][1].eyes(k)),GLOW[h]);
  A.idol=IDOLS.map((_,i)=>inked(1,1,k=>{poly(k,'#7a4212',[.2,.98],[.28,.84],[.72,.84],[.8,.98]);k.save();k.translate(.5,.44);k.scale(.86,.86);k.translate(-.5,-.5);idolFace(k,i,{});k.restore()},.03));
}


// фактури кожного світу малюються один раз і чекають свого шару
let ARTS={},artS=0;
function artOf(w){if(artS!==S){ARTS={};artS=S}if(!ARTS[w]){save.world=w;artKey='';art();const a=ARTS[w]=A;a.pat={};for(const[k,n]of[['earth',6],['mason',8],['wall',8]])a.pat[k]=[a[k],n]}return ARTS[w]}
// заливка фактурою, прив'язана до клітинок сцени
function pat(w,k,ox=0,oy=0){const[im,n]=artOf(w).pat[k],q=(im._p??=g.createPattern(im,'repeat')),z=n/im.width;q.setTransform(new DOMMatrix([z,0,0,z,ox,oy]));return q}
const put=(im,x,y,w=1,h=1)=>g.drawImage(im,x,y,w,h);
