'use strict';
// Обличчя ідолів
const IDOLS=[{col:'#f2b632'},{col:'#58c08a'},{col:'#a9a4ad'},{col:'#ffcf4a'}];
function idolFace(k,t,o){ // обличчя в полі 1×1; o: talk 0..1, blink, look
  const open=o.talk||0,bl=o.blink?0:1,lx=o.look||0,I=(p,c,sh=.34)=>{k.lineJoin=k.lineCap='round';k.strokeStyle=INK;k.lineWidth=.04;k.stroke(p);k.fillStyle=dim(c,sh);k.fill(p);k.save();k.clip(p);k.translate(-.03,-.03);k.fillStyle=c;k.fill(p);k.restore()},P=(...q)=>{const p=new Path2D;smooth(p,q,true);return p},C=(x,y,a,b=a)=>{const p=new Path2D;p.ellipse(x,y,a,b,0,0,TAU);return p};
  if(t===0){ // хитра довга маска
    for(const s of[-1,1]){I(C(.5+s*.36,.52,.05,.07),'#d9902a');I(C(.5+s*.36,.66,.035),'#58d0c8')}
    I(P([.5,.03],[.68,.09],[.84,.02],[.82,.36],[.76,.62],[.62,.9],[.5,.97],[.38,.9],[.24,.62],[.18,.36],[.16,.02],[.32,.09]),'#f2b632');
    line(k,INK,.022,[.34,.16],[.5,.24,.66,.16]);line(k,INK,.022,[.38,.1],[.5,.16,.62,.1]);oval(k,INK,.5,.13,.045,.045);oval(k,'#ff5a3c',.5,.13,.028,.028);
    for(const s of[-1,1]){line(k,INK,.045,[.5+s*.08,.36],[.5+s*.18,.27,.5+s*.29,.27+s*.03]);poly(k,INK,[.5+s*.07,.42],[.5+s*.27,.34],[.5+s*.25,.44],[.5+s*.13,.47]);if(bl){poly(k,'#fff3c0',[.5+s*.1,.42],[.5+s*.245,.365],[.5+s*.235,.43],[.5+s*.14,.45]);oval(k,INK,.5+s*.175+lx*.04,.415,.022,.03)}line(k,INK,.018,[.5+s*.2,.56],[.5+s*.25,.62,.5+s*.19,.68])}
    I(P([.47,.4],[.54,.4],[.6,.6],[.55,.655],[.45,.645],[.44,.58]),'#ffcf5a');
    k.save();k.beginPath();k.moveTo(.31,.7);k.quadraticCurveTo(.5,.79+open*.02,.71,.65);k.quadraticCurveTo(.62,.83+open*.1,.5,.84+open*.1);k.quadraticCurveTo(.36,.82+open*.06,.31,.7);k.fillStyle=INK;k.fill();k.clip();for(let i=0;i<7;i++)poly(k,'#fff6d8',[.33+i*.055,.68],[.38+i*.055,.68],[.36+i*.055,.79]);k.restore();
  }else if(t===1){ // переляканий нефритовий
    const j=o.still?0:sin(clock*38)*.006;k.save();k.translate(j,0);for(const s of[-1,1])I(P([.5+s*.16,.14],[.5+s*.3,-.0],[.5+s*.33,.2]),'#3f9a6c');
    I(P([.5,.09],[.78,.18],[.92,.46],[.84,.76],[.66,.93],[.5,.95],[.34,.93],[.16,.76],[.08,.46],[.22,.18]),'#58c08a');for(let i=0;i<3;i++)line(k,INK,.02,[.36+i*.02,.17+i*.05],[.5,.13+i*.05,.64-i*.02,.17+i*.05]);
    for(const s of[-1,1]){const x=.5+s*.2;I(C(x,.45,.17,bl?.185:.03),'#fff9e6',.12);if(bl){oval(k,INK,x+lx*.07+j*2,.46,.05,.055);oval(k,'#fff',x+lx*.07-.015,.44,.016,.016)}line(k,INK,.035,[.5+s*.36,.25],[.5+s*.22,.16,.5+s*.1,.24]);oval(k,'#ff9a8a88',.5+s*.29,.69,.06,.035)}
    k.fillStyle=INK;k.beginPath();if(open>.1)k.ellipse(.5,.78,.09+open*.03,.03+open*.08,0,0,TAU);else{k.moveTo(.36,.77);for(let i=0;i<5;i++)k.quadraticCurveTo(.39+i*.056,.77+(i%2?.05:-.05),.42+i*.056,.77);k.lineWidth=.035;k.strokeStyle=INK;k.stroke()}k.fill();if(open>.1)oval(k,'#c8504a',.5,.81+open*.03,.05,.02+open*.02);k.restore();
  }else if(t===2){ // кам'яний буркун
    I(P([.2,.1],[.5,.05],[.8,.1],[.92,.34],[.9,.7],[.78,.93],[.5,.96],[.22,.93],[.1,.7],[.08,.34]),'#a9a4ad');I(P([.13,.16],[.5,.08],[.87,.16],[.89,.27],[.5,.2],[.11,.27]),'#e0a52e');for(let i=0;i<5;i++)oval(k,INK,.24+i*.13,.185-Math.sin(i/4*3.14)*.04,.02,.02);
    for(const s of[-1,1]){I(P([.5+s*.05,.42],[.5+s*.34,.27],[.5+s*.38,.36],[.5+s*.08,.5]),'#7f7a84');oval(k,INK,.5+s*.21,.47,.09,bl?.055:.02);if(bl){oval(k,'#ffb03a',.5+s*.2+lx*.03,.475,.045,.036);oval(k,INK,.5+s*.2+lx*.03,.475,.018,.026)}line(k,INK,.018,[.5+s*.14,.57],[.5+s*.24,.59,.5+s*.31,.54])}
    I(P([.42,.46],[.58,.46],[.65,.63],[.5,.68],[.35,.63]),'#b9b4bd');k.fillStyle=INK;k.beginPath();k.roundRect(.24,.74,.52,.075+open*.09,.03);k.fill();for(const s of[-1,1])I(P([.5+s*.16,.83+open*.07],[.5+s*.25,.83+open*.07],[.5+s*.21,.64]),'#fff1cf');line(k,INK,.018,[.3,.89],[.5,.92,.7,.89]);line(k,INK,.02,[.8,.34],[.74,.5],[.83,.62]);oval(k,'#6fa04a',.2,.86,.07,.035);
  }else{ // двоє в одному
    for(const s of[-1,1]){const c=s<0?'#ffcf4a':'#463a5a';I(P([.5+s*.1,.16],[.5+s*.3,-.02],[.5+s*.47,.12],[.5+s*.41,.18],[.5+s*.3,.16],[.5+s*.26,.3]),c);I(C(.5+s*.45,.17,.045),'#ff5a4a')}
    const F=P([.5,.1],[.76,.18],[.86,.45],[.78,.76],[.5,.95],[.22,.76],[.14,.45],[.24,.18]);I(F,'#ffcf4a');k.save();k.clip(F);k.fillStyle='#2f2642';k.fillRect(.5,0,.6,1);k.fillStyle='#463a5a';k.beginPath();k.ellipse(.6,.42,.2,.36,0,0,TAU);k.fill();k.restore();line(k,INK,.025,[.5,.1],[.47,.3],[.53,.5],[.48,.7],[.5,.95]);
    oval(k,INK,.33,.42,.075,bl?.075:.02);if(bl){oval(k,'#fff',.33,.42,.052,.052);oval(k,INK,.34+lx*.02,.42,.022,.03)}line(k,INK,.03,[.22,.32],[.33,.24,.43,.33]);poly(k,INK,[.57,.35],[.78,.42],[.72,.49],[.58,.46]);if(bl)poly(k,'#ff6a5a',[.6,.385],[.74,.43],[.7,.46],[.61,.44]);poly(k,'#ff6a5a',[.67,.52],[.7,.62],[.64,.62]);
    k.strokeStyle='#1a1024';k.lineWidth=.045;k.lineCap='round';k.beginPath();k.moveTo(.27,.64);k.quadraticCurveTo(.36,.8+open*.08,.5,.76);k.stroke();k.strokeStyle='#ff6a5a';k.lineWidth=.03;k.beginPath();k.moveTo(.51,.76);k.quadraticCurveTo(.64,.66-open*.04,.73,.76);k.stroke();oval(k,'#ff8a6a99',.27,.58,.045,.03);
  }
}
