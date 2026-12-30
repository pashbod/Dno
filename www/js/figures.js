'use strict';
// Скелетна анімація і мальовані персонажі з чорнильним контуром

/* кути суглобів: 0 = вниз, плюс = вперед */
const KEYS=['lean','y','tA','kA','tB','kB','uA','fA','uB','fB'];
function pose(st,c){
  const s=sin(c),q=cos(c);
  switch(st){
  case'run':return{lean:.3,y:-.025*Math.abs(q),tA:.12+.85*s,kA:.12+.85*s-.25-1.15*Math.max(0,q),tB:.12-.85*s,kB:.12-.85*s-.25-1.15*Math.max(0,-q),uA:-.85*s+.1,fA:-.85*s+1.35,uB:.85*s+.1,fB:.85*s+1.35};
  case'leap':return{lean:.42,y:-.07,tA:1.25,kA:.95,tB:-.75,kB:-1.35,uA:1.9,fA:2.3,uB:-1.1,fB:-.5};
  case'climb':return{lean:.08,y:0,tA:.75+.45*s,kA:-.25+.35*s,tB:.75-.45*s,kB:-.25-.35*s,uA:2.55-.45*s,fA:2.9-.25*s,uB:2.55+.45*s,fB:2.9+.25*s};
  case'hang':return{lean:-.05+.1*s,y:.04,tA:.2+.3*s,kA:-.25+.2*s,tB:-.05-.3*s,kB:-.45-.2*s,uA:2.7+.35*s,fA:3.05,uB:2.7-.35*s,fB:3.05};
  case'drop':return{lean:.06,y:-.02,tA:.7,kA:-.2,tB:.25,kB:-.75,uA:2.1,fA:2.7,uB:-2,fB:-2.6};
  case'push':return{lean:.6,y:.03,tA:.5+.4*s,kA:.1+.3*s,tB:-.5-.4*s,kB:-.75-.2*s,uA:1.35,fA:1.6,uB:1.25,fB:1.55};
  case'dig':return{lean:.28+.16*s,y:.02,tA:.45,kA:-.05,tB:-.35,kB:-.5,uA:1.6+.85*s,fA:2+1*s,uB:1.4+.85*s,fB:1.85+1*s};
  case'shamble':return{lean:.14,y:0,tA:.35*s,kA:.35*s-.12,tB:-.35*s,kB:-.35*s-.12,uA:1.45+.1*s,fA:1.6,uB:1.3-.1*s,fB:1.5};
  case'sprawl':return{lean:.2,y:.1,tA:.5,kA:-.5,tB:-.2,kB:-1,uA:2,fA:2.5,uB:-1,fB:-1.4};
  case'lope':return{lean:.95,y:.13,tA:.5+.7*s,kA:-.4+.5*s,tB:.3-.7*s,kB:-.6-.5*s,uA:.25-.7*s,fA:.5-.6*s,uB:.25+.7*s,fB:.5+.6*s};
  default:{const b=sin(clock*2.4);return{lean:.03+.01*b,y:.006*b,tA:.12,kA:.03,tB:-.12,kB:-.17,uA:.55,fA:1.75+.05*b,uB:-.15+.03*b,fB:.15}}}
}
const blend=(o,to,dt,rate)=>{const a=1-Math.exp(-dt*rate);for(const k of KEYS)o[k]=o[k]===undefined?to[k]:o[k]+(to[k]-o[k])*a};
const HERO={skin:'#eeb188',skin2:'#b06f4e',top:'#efe6cf',top2:'#b9a98c',vest:'#2f5f62',coat:'#c07a34',leg:'#7c5436',leg2:'#573823',boot:'#3b2216',belt:'#6a3a1c',hair:'#4a2616',hat:'#a86f32'},
 MUM={skin:'#ddd2ac',skin2:'#93875f',top:'#d6caa2',top2:'#94885f',leg:'#cbbf96',leg2:'#867a55',boot:'#b0a47c',belt:'#94885f'},
 GUA={skin:'#8f93a3',skin2:'#565a6a',top:'#7b7f90',top2:'#4b4f5e',leg:'#7a7e8f',leg2:'#4a4e5c',boot:'#5b5f6e',belt:'#e0a52e'},
 APE={skin:'#8a5230',skin2:'#56301a',top:'#8a5230',top2:'#56301a',leg:'#7c4929',leg2:'#4e2b17',boot:'#d8a77c',belt:'#8a5230'};
const OUTL=.044;
// заливка з тінню: спершу темний тон, потім світлий, трохи зсунутий до світла
function ink(path,col,sh=.36,dx=.02,dy=-.016,lw=OUTL){g.lineJoin=g.lineCap='round';g.strokeStyle=INK;g.lineWidth=lw;g.stroke(path);g.fillStyle=sh?dim(col,sh):col;g.fill(path);if(sh){g.save();g.clip(path);g.translate(dx,dy);g.fillStyle=col;g.fill(path);g.restore()}}
const seg=(q,a,l)=>[q[0]+sin(a)*l,q[1]+cos(a)*l];
function limbPath(q,w){ // кінцівка змінної товщини одним контуром
  const P=new Path2D;q.forEach((a,i)=>{P.moveTo(a[0]+w[i]/2,a[1]);P.arc(a[0],a[1],w[i]/2,0,TAU);const b=q[i+1];if(!b)return;const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,u=w[i]/2,v=w[i+1]/2;P.moveTo(a[0]+nx*u,a[1]+ny*u);P.lineTo(a[0]-nx*u,a[1]-ny*u);P.lineTo(b[0]-nx*v,b[1]-ny*v);P.lineTo(b[0]+nx*v,b[1]+ny*v);P.closePath()});return P}
const shape=(...q)=>{const P=new Path2D;smooth(P,q,true);return P};
const strokeInk=(w,...q)=>line(g,INK,w,...q);
function figure(o,P,kind,fat=1,hat='hat'){ // фігура зростом в одну клітинку; повертає кисті, шию і голову
  const hip=[0,.575+o.y],L=o.lean,sh=[hip[0]+sin(L)*.26,hip[1]-cos(L)*.26],up=[sin(L),-cos(L)],rt=[cos(L),sin(L)],at2=(a,b)=>[hip[0]+rt[0]*a+up[0]*b,hip[1]+rt[1]*a+up[1]*b],hd=[sh[0]+up[0]*.125+.012,sh[1]+up[1]*.125];
  const flap=sin(clock*9)*.018;
  const leg=(t,s,c,b)=>{const m=seg(hip,t,.2),e=seg(m,s,.19);ink(limbPath([hip,m,e],[.125*fat,.098*fat,.07*fat]),c);const k=seg(m,s,.11),f=s+1.5,toe=seg(e,f,.085*fat),heel=seg(e,f,-.022);
    ink(limbPath([k,e],[.098*fat,.082*fat]),b,.3);ink(limbPath([heel,toe],[.076*fat,.058*fat]),b,.3);if(kind==='hero')g.strokeStyle=lit(b,.3),g.lineWidth=.016,g.beginPath(),g.moveTo(k[0]-cos(s)*.04,k[1]+sin(s)*.04),g.lineTo(k[0]+cos(s)*.04,k[1]-sin(s)*.04),g.stroke()};
  const arm=(u,f,c,sk,glove)=>{const s0=at2(kind==='hero'?.012:0,.235),m=seg(s0,u,.135),e=seg(m,f,.125);ink(limbPath([s0,m,e],[.084*fat,.07*fat,.056*fat]),c);if(kind==='hero'){const k=seg(m,f,.05);ink(limbPath([k,e],[.052,.046]),sk,.25)}const h=seg(e,f,.018);ink(limbPath([h,seg(h,f,.022)],[.062*fat,.05*fat]),glove||sk,.25);return h};
  if(kind==='hero')return hero();if(kind==='mummy')return mummy();if(kind==='guard')return guard();return ape();

  function hero(){
    const hB=arm(o.uB,o.fB,P.top2,P.skin2);
    // поли куртки розлітаються від руху
    const fl=clampv(Math.abs(o.tA-o.tB)*.09+L*.12,0,.2),tail=(s,z)=>shape(at2(-.075,.06),at2(.03,.05),[hip[0]+.02*s,hip[1]+.13],[hip[0]-.08-fl*z,hip[1]+.21-fl*.3+flap],[hip[0]-.15-fl*z*1.1,hip[1]+.12-fl*.4+flap*1.4]);
    ink(tail(1,1.25),dim(P.coat||P.top2,.3));leg(o.tB,o.kB,P.leg2,dim(P.boot,.25));leg(o.tA,o.kA,P.leg,P.boot);
    ink(shape(at2(-.085,-.03),at2(-.098,.12),at2(-.075,.265),at2(.01,.295),at2(.075,.26),at2(.092,.13),at2(.08,-.03),at2(0,-.05)),P.top);
    ink(shape(at2(-.1,-.03),at2(-.108,.12),at2(-.08,.265),at2(-.028,.29),at2(-.012,.15),at2(-.03,-.045)),P.coat||P.top2);ink(tail(.4,.9),P.coat||P.top2);
    ink(shape(at2(.088,-.03),at2(.097,.13),at2(.07,.255),at2(.036,.2),at2(.04,.06),at2(.03,-.045)),P.vest||P.top2,.3);
    ink(limbPath([at2(-.088,-.012),at2(.084,-.012)],[.042,.042]),P.belt,.2);ink(shape(at2(.022,-.034),at2(.066,-.034),at2(.066,.012),at2(.022,.012)),'#ffd166',.3,.01,-.008,.026);
    strokeInk(.05,at2(.055,.25),at2(-.09,.02));line(g,'#7a4422',.026,at2(.055,.25),at2(-.09,.02));
    ink(shape(at2(-.15,-.09),at2(-.158,.02),at2(-.06,.03),at2(-.052,-.09)),'#9a5f2c',.35);line(g,INK,.016,at2(-.155,-.02),at2(-.1,-.045),at2(-.056,-.02));oval(g,'#ffd166',...at2(-.1,-.045),.011,.011);
    ink(limbPath([at2(0,.25),hd],[.055,.05]),P.skin2,0);
    // голова у профіль: ніс, брова, око, пасмо
    const H=(a,b)=>[hd[0]+a*cos(L*.35)-b*sin(L*.35),hd[1]+a*sin(L*.35)+b*cos(L*.35)];
    if(hat!=='hood')ink(shape(H(-.082,-.05),H(-.095,.02),H(-.075,.085),H(-.02,.07),H(-.01,-.04)),P.hair||'#4a2616',.4);
    ink(shape(H(-.05,-.075),H(.045,-.07),H(.072,-.025),H(.1,.012),H(.076,.024),H(.07,.06),H(.03,.092),H(-.03,.07),H(-.052,.01)),P.skin,.24,.018,-.012);
    oval(g,'#fffaf0',...H(.046,-.012),.02,.022);oval(g,INK,...H(.052,-.011),.0115,.015);line(g,INK,.016,H(.024,-.045),H(.07,-.046));line(g,INK,.012,H(.052,.048),H(.072,.043));oval(g,P.skin2,...H(-.034,.016),.015,.022);
    headgear(H);
    return{hA:arm(o.uA,o.fA,P.top,P.skin,'#7a4a28'),hB,sh,hd};
  }
  function headgear(H){
    if(hat==='hat'){const c=P.hat||'#a86f32';ink(shape(H(-.085,-.055),H(-.07,-.135),H(-.02,-.155),H(.012,-.14),H(.05,-.15),H(.075,-.11),H(.082,-.055)),c);ink(shape(H(-.088,-.05),H(-.08,-.085),H(.08,-.085),H(.086,-.05)),dim(c,.6),0,0,0,.02);ink(shape(H(-.175,-.032),H(-.1,-.062),H(0,-.07),H(.1,-.064),H(.185,-.05),H(.12,-.03),H(0,-.036),H(-.1,-.026)),lit(c,.08));poly(g,INK,H(-.075,-.075),H(-.1,-.19),H(-.05,-.08));poly(g,'#e8483a',H(-.077,-.082),H(-.096,-.178),H(-.058,-.086))}
    if(hat==='turban'){for(const[a,b,w,c,t]of[[0,-.05,.108,'#d9cba6',-.1],[-.008,-.085,.1,'#fff4d6',-.22],[-.018,-.118,.07,'#e6d9b8',-.1]]){const q=H(a,b),E=new Path2D;E.ellipse(q[0],q[1],w,.036,t,0,TAU);ink(E,c,.28)}const q=H(.062,-.075),E=new Path2D;E.arc(q[0],q[1],.022,0,TAU);ink(E,'#ff5a3c',.3,.01,-.01,.026);poly(g,INK,H(.055,-.09),H(.03,-.2),H(.085,-.1));poly(g,'#7fd0ff',H(.06,-.095),H(.038,-.18),H(.078,-.1))}
    if(hat==='hood'){ink(shape(H(.085,-.06),H(.02,-.13),H(-.07,-.13),H(-.125,-.04),H(-.12,.08),H(-.05,.13),H(.03,.105),H(-.012,.05),H(.01,-.04)),'#4b4166');ink(shape(H(-.02,.022),H(.09,.018),H(.082,.075),H(.02,.1),H(-.03,.07)),'#2d2742',.3)}
    if(hat==='crown'){const E=new Path2D;E.moveTo(...H(-.09,-.035));for(let i=0;i<7;i++)E.lineTo(...H(-.1+i*.034,i%2?-.105-.09*Math.sin(i/6*Math.PI):-.06));E.lineTo(...H(.09,-.035));E.closePath();ink(E,'#ffc93c');ink(limbPath([H(-.088,-.045),H(.086,-.052)],[.038,.034]),'#e0531f',.25,.01,-.01,.026);oval(g,'#7dfff0',...H(.05,-.052),.014,.014)}
    if(hat==='flame')for(const[z,c]of[[1,'#ff5a24'],[.66,'#ffa53a'],[.36,'#fff0b0']]){const w=sin(clock*14)*.02,E=new Path2D;E.moveTo(...H(-.09*z,-.03));E.quadraticCurveTo(...H(-.15*z,-.13*z),...H(-.05+w,-.06-.18*z));E.quadraticCurveTo(...H(.02,-.12*z-.03),...H(.06*z+w*.5,-.05-.12*z));E.quadraticCurveTo(...H(.11*z,-.06),...H(.078*z,-.04));E.closePath();if(z===1){g.strokeStyle=INK;g.lineWidth=OUTL;g.stroke(E)}g.fillStyle=c;g.fill(E)}
  }
  function mummy(){
    const rag=(q,a,l,s)=>{const e=[q[0]+sin(a)*l+sin(clock*5+s)*.03,q[1]+cos(a)*l];strokeInk(.058,q,[q[0]+(e[0]-q[0])*.3+.03,(q[1]+e[1])/2,...e]);line(g,P.top2,.032,q,[q[0]+(e[0]-q[0])*.3+.03,(q[1]+e[1])/2,...e])};
    const wrap=(a,b,n)=>{for(let i=0;i<n;i++){const t=(i+.5)/n,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;line(g,INK,.013,[x-.05*fat,y+.012],[x,y-.012,x+.05*fat,y-.014])}};
    const hB=arm(o.uB,o.fB,P.top2,P.skin2);rag(at2(-.08,.02),-.7,.22,1);leg(o.tB,o.kB,P.leg2,P.leg2);leg(o.tA,o.kA,P.leg,P.boot);
    const T=shape(at2(-.1,-.04),at2(-.125,.14),at2(-.09,.285),at2(.02,.3),at2(.09,.24),at2(.085,.08),at2(.07,-.04));ink(T,P.top);g.save();g.clip(T);for(let i=0;i<7;i++)line(g,INK,.014,at2(-.14,-.02+i*.05),at2(0,.03+i*.045),at2(.12,-.03+i*.055));oval(g,INK,...at2(.03,.12),.032,.045);for(let i=0;i<3;i++)line(g,'#c9b98a',.013,at2(.006,.09+i*.03),at2(.056,.095+i*.03));g.restore();
    rag(at2(.05,-.03),.2,.17,3);
    const h=shape([hd[0]-.09,hd[1]-.03],[hd[0]-.05,hd[1]-.115],[hd[0]+.04,hd[1]-.11],[hd[0]+.088,hd[1]-.03],[hd[0]+.08,hd[1]+.06],[hd[0]+.02,hd[1]+.095],[hd[0]-.06,hd[1]+.075]);ink(h,P.skin);g.save();g.clip(h);for(let i=0;i<5;i++)line(g,INK,.014,[hd[0]-.1,hd[1]-.09+i*.045],[hd[0],hd[1]-.115+i*.046,hd[0]+.1,hd[1]-.1+i*.045]);g.restore();oval(g,INK,hd[0]+.045,hd[1]-.012,.04,.03);oval(g,'#a8ffb8',hd[0]+.052,hd[1]-.012,.017,.017);strokeInk(.02,[hd[0]+.03,hd[1]+.048],[hd[0]+.075,hd[1]+.042]);
    rag([hd[0]-.07,hd[1]-.02],-1.1,.2,5);const hA=arm(o.uA,o.fA,P.top,P.skin);wrap(sh,hA,5);rag(hA,.1,.13,7);return{hA,hB,sh,hd};
  }
  function guard(){
    const hB=arm(o.uB,o.fB,P.top2,P.skin2);leg(o.tB,o.kB,P.leg2,P.boot);leg(o.tA,o.kA,P.leg,P.boot);
    const T=shape(at2(-.1,-.05),at2(-.16,.12),at2(-.17,.27),at2(0,.31),at2(.16,.26),at2(.15,.1),at2(.09,-.05));ink(T,P.top);line(g,INK,.02,at2(-.03,.29),at2(-.05,.18),at2(.01,.1),at2(-.02,0));line(g,phase===2?'#ff7a2f':dim(P.top,.4),.011,at2(-.03,.29),at2(-.05,.18),at2(.01,.1),at2(-.02,0));
    ink(limbPath([at2(-.11,-.02),at2(.1,-.02)],[.06,.06]),P.belt,.35);for(const a of[-.07,0,.06])ink(shape(at2(a-.035,-.05),at2(a+.035,-.05),at2(a,-.15)),P.belt,.35,.012,-.01,.026);
    const S=new Path2D;S.arc(...at2(-.15,.24),.075,0,TAU);ink(S,P.skin);
    const m=shape([hd[0]-.115,hd[1]-.12],[hd[0]-.02,hd[1]-.145],[hd[0]+.095,hd[1]-.12],[hd[0]+.115,hd[1]-.01],[hd[0]+.08,hd[1]+.09],[hd[0],hd[1]+.12],[hd[0]-.08,hd[1]+.08],[hd[0]-.12,hd[1]-.01]);
    for(const s of[-1,1])ink(shape([hd[0]+s*.07,hd[1]-.1],[hd[0]+s*.2,hd[1]-.13],[hd[0]+s*.21,hd[1]-.25],[hd[0]+s*.12,hd[1]-.17]),'#f0dca8');
    ink(m,'#e8ab30');ink(shape([hd[0]-.02,hd[1]-.03],[hd[0]+.045,hd[1]-.03],[hd[0]+.055,hd[1]+.04],[hd[0]+.012,hd[1]+.05]),'#c98a22',.3,.01,-.01,.02);
    for(const x of[-.055,.066]){poly(g,INK,[hd[0]+x-.045,hd[1]-.055],[hd[0]+x+.04,hd[1]-.035],[hd[0]+x+.03,hd[1]],[hd[0]+x-.035,hd[1]-.008]);poly(g,phase===2?'#ffb050':'#5a3a18',[hd[0]+x-.026,hd[1]-.036],[hd[0]+x+.024,hd[1]-.026],[hd[0]+x+.016,hd[1]-.01],[hd[0]+x-.022,hd[1]-.014])}
    poly(g,INK,[hd[0]-.05,hd[1]+.065],[hd[0]+.07,hd[1]+.06],[hd[0]+.05,hd[1]+.095],[hd[0]-.03,hd[1]+.098]);for(let i=0;i<4;i++)poly(g,'#fff0c8',[hd[0]-.036+i*.027,hd[1]+.068],[hd[0]-.014+i*.027,hd[1]+.066],[hd[0]-.025+i*.027,hd[1]+.09]);
    const hA=arm(o.uA,o.fA,P.top,P.skin);const Q=new Path2D;Q.arc(...at2(.1,.25),.08,0,TAU);ink(Q,P.skin);return{hA,hB,sh,hd};
  }
  function ape(){
    const T0=[at2(-.05,0),[-.28,hip[1]+.02,-.27,hip[1]-.18],[-.27,hip[1]-.34,-.4+.03*sin(clock*5),hip[1]-.3]];strokeInk(.075,...T0);line(g,P.skin2,.042,...T0);
    const hB=arm(o.uB,o.fB,P.top2,P.skin2);leg(o.tB,o.kB,P.leg2,dim(P.boot,.3));leg(o.tA,o.kA,P.leg,P.boot);
    ink(shape(at2(-.1,-.03),at2(-.13,.12),at2(-.08,.27),at2(.05,.29),at2(.1,.15),at2(.08,-.02)),P.top);ink(shape(at2(.03,0),at2(.02,.14),at2(.06,.22),at2(.09,.13),at2(.075,.01)),'#c98f62',.2,.01,0,.014);
    const h=hd,E=(x,y,a,b,c,s=.3)=>{const q=new Path2D;q.ellipse(h[0]+x,h[1]+y,a,b,0,0,TAU);ink(q,c,s)};E(-.095,-.02,.05,.055,P.skin);oval(g,'#d8a77c',h[0]-.092,h[1]-.02,.026,.03);E(-.005,-.025,.115,.11,P.skin);
    ink(shape([h[0]-.02,h[1]-.08],[h[0]+.05,h[1]-.095],[h[0]+.1,h[1]-.05],[h[0]+.15,h[1]+.02],[h[0]+.12,h[1]+.08],[h[0]+.03,h[1]+.085],[h[0]-.01,h[1]+.03]),'#e0b088',.24,.016,-.012,.03);
    for(const x of[.03,.09]){oval(g,'#fff',h[0]+x,h[1]-.035,.024,.03);oval(g,INK,h[0]+x+.007,h[1]-.032,.012,.016)}line(g,INK,.02,[h[0]-.005,h[1]-.082],[h[0]+.05,h[1]-.066]);line(g,INK,.02,[h[0]+.075,h[1]-.068],[h[0]+.115,h[1]-.074]);line(g,INK,.018,[h[0]+.03,h[1]+.046],[h[0]+.08,h[1]+.075,h[0]+.135,h[1]+.036]);poly(g,'#fff',[h[0]+.06,h[1]+.056],[h[0]+.085,h[1]+.055],[h[0]+.074,h[1]+.078]);oval(g,INK,h[0]+.138,h[1]+.008,.011,.008);
    for(const x of[-.05,-.02,.01])line(g,INK,.026,[h[0]+x,h[1]-.125],[h[0]+x-.03,h[1]-.17]);
    return{hA:arm(o.uA,o.fA,P.top,P.skin),hB,sh,hd};
  }
}
const clampv=(v,a,b)=>Math.max(a,Math.min(b,v));
function batFig(awake,fl){ // кажан у клітинці, центр (0,0)
  const c='#5b3d74';
  for(const s of[-1,1]){const E=new Path2D;E.moveTo(0,-.04);if(awake){E.quadraticCurveTo(s*.16,-.2-.24*fl,s*.27,-.12-.3*fl);E.lineTo(s*.29,-.18-.3*fl);E.quadraticCurveTo(s*.48,-.06-.14*fl,s*.52,.1+.1*fl);E.quadraticCurveTo(s*.42,.04+.04*fl,s*.36,.16+.02*fl);E.quadraticCurveTo(s*.27,.06,s*.2,.18-.04*fl);E.quadraticCurveTo(s*.13,.08,0,.16)}else{E.quadraticCurveTo(s*.2,-.1,s*.15,.12);E.quadraticCurveTo(s*.12,.3,0,.32)}E.closePath();ink(E,c,.3,.01*s,-.02);
    if(awake){g.save();g.clip(E);line(g,INK,.018,[s*.27,-.12-.3*fl],[s*.3,.02-.1*fl,s*.36,.16]);line(g,INK,.018,[s*.27,-.12-.3*fl],[s*.2,0,s*.2,.18]);g.restore()}}
  ink(shape([-.09,-.06],[0,-.11],[.09,-.06],[.09,.1],[0,.2],[-.09,.1]),lit(c,.12));for(const s of[-1,1])ink(shape([s*.02,-.08],[s*.1,-.24],[s*.11,-.04]),c,.3,.01,-.01,.03);
  for(const s of[-1,1]){oval(g,INK,s*.04,-.02,.032,.03);oval(g,awake?'#ffd166':'#2a1c30',s*.04,-.02,.019,awake?.019:.006)}poly(g,'#fff',[-.028,.04],[-.008,.04],[-.018,.08]);poly(g,'#fff',[.028,.04],[.008,.04],[.018,.08]);
}
