'use strict';
// Кольори, декорації та краєвиди восьми світів

/* ---- вісім світів: кольори, повітря, світло ---- */
const WORLD=[
{brick:'#66806a',dirt:'#82543a',bg:'#3c5148',deco:'#86cc4c',sky:['#f58a5b','#ffe3a0'],hill:'#2f6b46',ground:'#4f9440',mote:'#d6ff8a',air:[.12,.1],amb:[.05,.06,.05],rock:'#99a0ad'},
{brick:'#c9914f',dirt:'#aa6835',bg:'#6b4148',deco:'#f7d78f',sky:['#e2566b','#ffd27a'],hill:'#c9804a',ground:'#e0a95c',mote:'#ffe0a0',air:[1.4,.1],amb:[.07,.05,.05],rock:'#c2a384'},
{brick:'#7ba3c9',dirt:'#56718f',bg:'#374a78',deco:'#f4fcff',sky:['#1c2f66','#7fd8d0'],hill:'#a9cbe6',ground:'#e4f3fb',mote:'#ffffff',air:[.2,.7],amb:[.05,.07,.12],rock:'#a9bfd6'},
{brick:'#79535f',dirt:'#5c3a3e',bg:'#4c2638',deco:'#ff8a3c',sky:['#5a1f3a','#ff7a45'],hill:'#3a1a2a',ground:'#54303a',mote:'#ffb060',air:[.15,-.6],amb:[.09,.04,.05],rock:'#8a7079'},
{brick:'#4f9a98',dirt:'#3f6478',bg:'#1f5a72',deco:'#ff8fa0',sky:['#5fe0e0','#0f5a86'],hill:'#11486b',ground:'#d9c48a',mote:'#c8fbff',air:[.08,-.55],amb:[.04,.13,.17],rock:'#8fa9ac'},
{brick:'#6d5a94',dirt:'#54406b',bg:'#3a2c5c',deco:'#58e0c0',sky:['#24164a','#a04fa8'],hill:'#3b2468',ground:'#4a3a7a',mote:'#8affea',air:[.1,-.18],amb:[.06,.05,.1],rock:'#8d82ad'},
{brick:'#e4dccb',dirt:'#b58f78',bg:'#8fa9cc',deco:'#ffffff',sky:['#4f9fe8','#ffe9d0'],hill:'#ffffff',ground:'#fdf6ea',mote:'#fff6c8',air:[.7,.12],amb:[.42,.42,.48],rock:'#d3cbc0'},
{brick:'#a5713f',dirt:'#5e5350',bg:'#3d4a50',deco:'#d99a45',sky:['#3b4a5c','#e8a15a'],hill:'#2b343d',ground:'#594a3e',mote:'#ffd9a0',air:[.1,-.3],amb:[.07,.055,.04],rock:'#9a8f86'}];
const cog=(k,c,x,y,q,n,hole)=>{k.fillStyle=c;k.beginPath();for(let i=0;i<n*4;i++){const a=i/(n*4)*6.2832,z=(i%4<2)?q:q*.8;k[i?'lineTo':'moveTo'](x+Math.cos(a)*z,y+Math.sin(a)*z)}k.closePath();if(hole){k.moveTo(x+q*.32,y);k.arc(x,y,q*.32,0,6.2832,true)}k.fill()};
const chain=(k,c,x,y0,y1)=>{for(let y=y0,i=0;y<y1;y+=.075,i++){k.strokeStyle=c;k.lineWidth=.02;k.beginPath();k.ellipse(x,y+.04,i%2?.012:.03,.045,0,0,7);k.stroke()}};
/* кожна декорація: як малювати і де вона світиться [x,y,радіус,колір] */
const DECO=[
{hang:[ // джунглі
 {f:k=>{for(const[x,l]of[[.3,.85],[.55,.6],[.75,.95]]){line(k,'#3f7a35',.03,[x,0],[x+.09,l*.5,x,l]);for(let i=1;i<7;i++){const s=i%2?1:-1;oval(k,i%3?'#5fa83c':'#8fd14f',x+.05+s*.055,l*i/7,.06,.03,s*.6)}}}},
 {f:k=>{line(k,'#3f7a35',.025,[.5,0],[.42,.3,.5,.5]);for(let i=0;i<6;i++){const a=i/6*6.28;oval(k,'#ff5f8a',.5+Math.cos(a)*.085,.58+Math.sin(a)*.085,.075,.045,a)}oval(k,'#ffe066',.5,.58,.05,.05)}}],
 floor:[
 {f:k=>{for(let i=-3;i<4;i++){const x=.5+i*.14,y=.45+Math.abs(i)*.09;line(k,i%2?'#4d9438':'#74bd45',.035,[.5,1],[.5+i*.05,.55,x,y]);for(let j=1;j<4;j++)oval(k,'#74bd45',.5+(x-.5)*j/3.4,1-(1-y)*j/3.4-.05,.05,.022,i*.4)}}},
 {f:k=>{for(const[x,h,c]of[[.3,.55,'#ff6a4d'],[.55,.4,'#ffd24a'],[.75,.62,'#ff6a4d']]){line(k,'#4d9438',.028,[x,1],[x+.03,.8,x,h]);for(let i=0;i<5;i++){const a=i/5*6.28;oval(k,c,x+Math.cos(a)*.055,h+Math.sin(a)*.055,.05,.035,a)}oval(k,'#fff3b0',x,h,.032,.032)}}},
 {f:k=>{k.fillStyle='#7f9484';k.beginPath();k.roundRect(.18,.42,.64,.6,[.25,.2,0,0]);k.fill();k.fillStyle='#97ad9b';k.fillRect(.22,.55,.56,.07);poly(k,'#5c7062',[.45,.62],[.55,.62],[.58,.82],[.42,.82]);oval(k,'#38463d',.34,.68,.07,.045);oval(k,'#38463d',.66,.68,.07,.045);k.fillStyle='#38463d';k.fillRect(.33,.88,.34,.05);oval(k,'#86cc4c',.3,.43,.14,.06);oval(k,'#6db33c',.62,.42,.1,.05)}}]},
{hang:[ // піски
 {f:k=>{chain(k,'#d9a441',.5,0,.42);poly(k,'#b87425',[.38,.46],[.62,.46],[.56,.4],[.44,.4]);k.fillStyle='#ffcf6a';k.fillRect(.41,.46,.18,.2);k.strokeStyle='#8a4f16';k.lineWidth=.025;for(const x of[.4,.5,.6]){k.beginPath();k.moveTo(x,.46);k.lineTo(x,.66);k.stroke()}poly(k,'#b87425',[.38,.66],[.62,.66],[.5,.76])},g:[.5,.56,.9,'#ffb040']},
 {f:k=>{k.fillStyle='#8a4f16';k.fillRect(.1,.02,.8,.045);poly(k,'#b8323a',[.18,.05],[.82,.05],[.8,.8],[.66,.66],[.5,.9],[.36,.7],[.2,.84]);poly(k,'#8f2430',[.18,.05],[.28,.05],[.28,.76],[.2,.84]);k.fillStyle='#ffc93c';k.fillRect(.18,.14,.64,.04);k.beginPath();k.arc(.5,.4,.11,0,7);k.fill();for(let i=0;i<8;i++){const a=i/8*6.28;line(k,'#ffc93c',.025,[.5+Math.cos(a)*.14,.4+Math.sin(a)*.14],[.5+Math.cos(a)*.19,.4+Math.sin(a)*.19])}}}],
 floor:[
 {f:k=>{const jar=(x,z,c)=>{k.fillStyle=c;k.beginPath();k.moveTo(x-.06*z,1-.62*z);k.lineTo(x+.06*z,1-.62*z);k.quadraticCurveTo(x+.24*z,1-.4*z,x+.09*z,1);k.lineTo(x-.09*z,1);k.quadraticCurveTo(x-.24*z,1-.4*z,x-.06*z,1-.62*z);k.fill();k.fillRect(x-.09*z,1-.68*z,.18*z,.07*z);line(k,'#fff0c8',.025,[x-.14*z,1-.38*z],[x-.07*z,1-.33*z],[x,1-.38*z],[x+.07*z,1-.33*z],[x+.14*z,1-.38*z])};jar(.36,1,'#c4622d');jar(.7,.68,'#3f8f8a')}},
 {f:k=>{oval(k,'#efe3c4',.42,.8,.16,.14);k.fillStyle='#efe3c4';k.fillRect(.34,.86,.17,.11);oval(k,'#3a2430',.37,.81,.04,.045);oval(k,'#3a2430',.49,.81,.04,.045);line(k,'#e0d2ae',.05,[.62,.95],[.86,.86]);line(k,'#efe3c4',.05,[.64,.85],[.88,.96])}},
 {f:k=>{poly(k,'#d9a45e',[.36,1],[.42,.2],[.58,.2],[.64,1]);poly(k,'#a8703a',[.52,.2],[.58,.2],[.64,1],[.53,1]);poly(k,'#ffd98a',[.42,.2],[.5,.04],[.58,.2]);k.fillStyle='#7a4a24';for(const[y,w]of[[.32,.07],[.44,.05],[.56,.09],[.7,.06],[.82,.1]])k.fillRect(.45-w/4,y,w,.04)}}]},
{hang:[ // лід
 {f:k=>{for(const[x,l,z]of[[.12,.35,.07],[.3,.72,.1],[.52,.45,.08],[.7,.9,.1],[.9,.4,.07]]){poly(k,'#bfe6fa',[x-z,0],[x+z,0],[x,l]);poly(k,'#f2fcff',[x-z,0],[x-z*.2,0],[x,l*.8])}}},
 {f:k=>{for(const[x,l]of[[.25,.3],[.45,.5],[.62,.25],[.8,.42]])poly(k,'#9fd2f0',[x-.08,0],[x+.08,0],[x,l]);oval(k,'#f4fcff',.5,.02,.5,.06)}}],
 floor:[
 {f:k=>{for(const[x,h,w,t]of[[.3,.45,.08,-.12],[.5,.8,.11,.02],[.7,.55,.09,.14]]){const a=x+t;poly(k,'#7fd0f5',[x-w,1],[a-w*.9,1-h*.75],[a,1-h],[a+w*.9,1-h*.7],[x+w,1]);poly(k,'#dff8ff',[x-w,1],[a-w*.9,1-h*.75],[a,1-h],[x-w*.1,1])}},g:[.5,.6,.95,'#6fd0ff']},
 {f:k=>{oval(k,'#dcefff',.5,1,.48,.2);oval(k,'#ffffff',.4,.97,.3,.14);oval(k,'#ffffff',.72,1,.2,.1)}},
 {f:k=>{line(k,'#b8c8da',.07,[.5,.95],[.56,.38]);line(k,'#f4fcff',.025,[.49,.93],[.55,.4]);line(k,'#8a6a3a',.05,[.42,.36],[.7,.41]);line(k,'#6b4a2a',.055,[.565,.34],[.59,.16]);oval(k,'#5fb8f0',.595,.13,.045,.045);oval(k,'#f4fcff',.48,1,.34,.12)}}]},
{hang:[ // вулкан
 {f:k=>{chain(k,'#8a7884',.5,0,.7);line(k,'#a3909c',.05,[.5,.72],[.5,.82],[.62,.98,.66,.78])}},
 {f:k=>{poly(k,'#3c2230',[.2,0],[.8,0],[.62,.3],[.52,.7],[.42,.34]);poly(k,'#5c3646',[.2,0],[.45,0],[.5,.6],[.42,.34]);poly(k,'#ff7a2f',[.47,.42],[.56,.42],[.52,.72]);oval(k,'#ffd166',.52,.74,.035,.05)},g:[.52,.68,.7,'#ff6a20']}],
 floor:[
 {f:k=>{for(const[a,b,c]of[[.18,.5,.34],[.36,.18,.55],[.58,.42,.74],[.72,.62,.9]]){poly(k,'#2a1826',[a,1],[(a+c)/2+.02,b],[c,1]);poly(k,'#7a5568',[a,1],[(a+c)/2+.02,b],[(a+c)/2,1])}}},
 {f:k=>{poly(k,'#4a2d38',[.12,1],[.3,.74],[.7,.74],[.88,1]);oval(k,'#ff8a2f',.5,.75,.19,.06);oval(k,'#ffe08a',.5,.75,.11,.03);line(k,'#ff7a2f',.03,[.36,.82],[.3,.9],[.34,1]);line(k,'#ff7a2f',.03,[.62,.82],[.7,.92],[.66,1])},g:[.5,.66,1,'#ff6a20']},
 {f:k=>{line(k,'#8a7884',.05,[.34,1],[.46,.62]);line(k,'#8a7884',.05,[.66,1],[.54,.62]);poly(k,'#6b5560',[.24,.46],[.76,.46],[.64,.64],[.36,.64]);for(const[x,h,c]of[[.38,.26,'#ff6a2a'],[.52,.1,'#ff8a2f'],[.64,.28,'#ff6a2a'],[.5,.28,'#ffe08a']])poly(k,c,[x-.09,.46],[x,h],[x+.09,.46])},g:[.5,.34,1.3,'#ff8a30']}]},
{hang:[ // затонулий
 {f:k=>{for(const[x,l,c]of[[.25,.8,'#2f8f6a'],[.45,.55,'#49b88a'],[.7,.92,'#2f8f6a']])line(k,c,.06,[x,0],[x+.1,l*.3,x,l*.55],[x-.09,l*.8,x+.02,l])}},
 {f:k=>{k.fillStyle='#ff9fd0';k.beginPath();k.arc(.5,.42,.19,3.14,0);k.quadraticCurveTo(.5,.52,.31,.42);k.fill();oval(k,'#ffd6ee',.44,.33,.05,.03,-.5);for(const x of[.38,.46,.54,.62])line(k,'#ffb8dc',.022,[x,.46],[x+.05,.6,x,.7],[x-.05,.8,x+.01,.9])},g:[.5,.42,1,'#ff7ac0'],sway:1}],
 floor:[
 {f:k=>{const br=(x,y,a,l,n)=>{const X=x+Math.sin(a)*l,Y=y-Math.cos(a)*l;line(k,n>1?'#e8577a':'#ff8fa0',.03*n+.02,[x,y],[X,Y]);if(n>0){br(X,Y,a-.5,l*.75,n-1);br(X,Y,a+.45,l*.72,n-1)}};br(.5,1,0,.28,3)}},
 {f:k=>{for(const[x,h,w]of[[.28,.42,.09],[.5,.68,.11],[.72,.5,.095]]){k.fillStyle='#e8a13a';k.beginPath();k.roundRect(x-w,1-h,w*2,h,[.05,.05,0,0]);k.fill();k.fillStyle='#ffc96a';k.fillRect(x-w*.8,1-h+.04,w*.5,h-.04);oval(k,'#7a4316',x,1-h+.02,w*.8,.035)}}},
 {f:k=>{line(k,'#9fb4b8',.07,[.5,.3],[.5,.92]);line(k,'#9fb4b8',.06,[.3,.42],[.7,.42]);line(k,'#9fb4b8',.07,[.2,.7],[.26,.95,.5,.94],[.74,.95,.8,.7]);k.strokeStyle='#9fb4b8';k.lineWidth=.045;k.beginPath();k.arc(.5,.22,.07,0,7);k.stroke();oval(k,'#49b88a',.36,.96,.16,.06)}}]},
{hang:[ // грибниця
 {f:k=>{for(const[x,l]of[[.15,.5],[.32,.85],[.5,.6],[.66,.95],[.85,.45]]){line(k,'#3f8f8a',.014,[x,0],[x,l]);for(let y=.15;y<l;y+=.16)oval(k,'#8affea',x,y,.02,.028);oval(k,'#d8fff6',x,l,.032,.045)}},g:[.5,.6,1.1,'#30d8c0']},
 {f:k=>{oval(k,'#7a5cb0',.35,.05,.25,.13);oval(k,'#9a78d8',.68,.04,.2,.1);line(k,'#54406b',.03,[.35,.1],[.38,.4,.34,.6]);line(k,'#54406b',.03,[.62,.1],[.6,.3,.64,.42])}}],
 floor:[
 {f:k=>{poly(k,'#d8cdf0',[.42,1],[.46,.45],[.56,.45],[.6,1]);k.fillStyle='#22b8a8';k.beginPath();k.moveTo(.1,.5);k.quadraticCurveTo(.5,-.12,.9,.5);k.quadraticCurveTo(.5,.62,.1,.5);k.fill();k.fillStyle='#5ff0dc';k.beginPath();k.moveTo(.16,.47);k.quadraticCurveTo(.4,.02,.6,.2);k.quadraticCurveTo(.35,.25,.16,.47);k.fill();for(const[x,y,z]of[[.4,.32,.05],[.62,.36,.06],[.76,.46,.035]])oval(k,'#d8fff6',x,y,z,z*.7)},g:[.5,.4,1.35,'#28e0c8']},
 {f:k=>{for(const[x,h,w]of[[.24,.4,.13],[.5,.62,.17],[.76,.34,.12]]){line(k,'#cbbbe8',.06,[x,1],[x,1-h]);k.fillStyle='#d64fc0';k.beginPath();k.arc(x,1-h+.03,w,3.14,0);k.fill();k.fillStyle='#ff9fec';k.beginPath();k.arc(x-w*.25,1-h,w*.45,3.14,0);k.fill()}},g:[.5,.55,1,'#e050d0']},
 {f:k=>{oval(k,'#a48cd0',.38,.84,.2,.18);oval(k,'#c9b6ee',.33,.78,.1,.08);oval(k,'#8a70bc',.7,.9,.14,.12);oval(k,'#c9b6ee',.67,.86,.06,.04)}}]},
{hang:[ // небесний
 {f:k=>{chain(k,'#d9a441',.5,0,.4);k.fillStyle='#ffc93c';k.beginPath();k.arc(.5,.5,.15,0,3.14);k.fill();k.fillRect(.34,.46,.32,.05);poly(k,'#fff0b0',[.44,.46],[.5,.28],[.56,.46]);oval(k,'#a8741c',.5,.67,.03,.04)},g:[.5,.42,.8,'#ffd870']},
 {f:k=>{line(k,'#d9a441',.03,[.25,.14],[.75,.14]);line(k,'#d9a441',.015,[.5,0],[.5,.14]);for(const[x,l]of[[.3,.45],[.43,.62],[.57,.55],[.7,.4]]){line(k,'#e8d9b0',.01,[x,.14],[x,.24]);line(k,'#7fb8e8',.045,[x,.26],[x,l])}},sway:1}],
 floor:[
 {f:k=>{poly(k,'#fdf6ea',[.3,.66],[.7,.66],[.6,.95],[.4,.95]);poly(k,'#cdbfa8',[.55,.66],[.7,.66],[.6,.95],[.53,.95]);k.fillStyle='#e8b23c';k.fillRect(.27,.62,.46,.06);k.fillRect(.36,.94,.28,.06);for(const[x,y,z,c]of[[.38,.5,.14,'#5fae6a'],[.62,.5,.14,'#5fae6a'],[.5,.38,.17,'#7fcf7a']])oval(k,c,x,y,z,z);for(const[x,y]of[[.4,.42],[.55,.32],[.62,.5],[.48,.52]])oval(k,'#ff9fb8',x,y,.035,.035)}},
 {f:k=>{k.fillStyle='#f6eee0';k.fillRect(.34,.28,.32,.66);k.fillStyle='#cdbfa8';for(const x of[.42,.5,.58])k.fillRect(x,.3,.025,.62);poly(k,'#f6eee0',[.34,.3],[.4,.16],[.5,.24],[.6,.12],[.66,.3]);k.fillStyle='#e8b23c';k.fillRect(.28,.92,.44,.08)}},
 {f:k=>{for(const[x,y,z]of[[.22,.92,.14],[.42,.84,.19],[.64,.88,.17],[.82,.95,.11]])oval(k,'#ffffff',x,y,z*1.15,z)}}]},
{hang:[ // механізми
 {f:k=>{line(k,'#c8862f',.03,[.5,0],[.5,.62]);oval(k,'#e8b04a',.5,.72,.14,.14);oval(k,'#fff0b8',.45,.67,.04,.04);k.strokeStyle='#8a5418';k.lineWidth=.025;k.beginPath();k.arc(.5,.72,.09,0,7);k.stroke()},sway:3},
 {f:k=>{line(k,'#2a2f33',.03,[.5,0],[.56,.2,.5,.4]);k.fillStyle='#8a6a3a';k.fillRect(.44,.38,.12,.08);oval(k,'#ffe9a0',.5,.55,.09,.11);line(k,'#ff9a30',.02,[.46,.52],[.5,.6],[.54,.52])},g:[.5,.55,1,'#ffb850']}],
 floor:[
 {f:k=>{cog(k,'#8a5a2a',.34,.72,.28,9,1);cog(k,'#d99a45',.7,.82,.18,8,1);cog(k,'#6d7478',.56,.93,.11,7,1)}},
 {f:k=>{line(k,'#7d8a90',.13,[.3,1],[.3,.5],[.3,.36,.45,.36],[.62,.36]);line(k,'#a9b8be',.03,[.27,1],[.27,.5]);k.fillStyle='#d99a45';k.fillRect(.2,.7,.2,.07);k.fillRect(.6,.27,.08,.18);cog(k,'#c2402f',.3,.55,.1,6,1)},steam:[.72,.36]},
 {f:k=>{k.fillStyle='#5a4636';k.beginPath();k.roundRect(.2,.42,.6,.58,.06);k.fill();oval(k,'#d99a45',.5,.62,.17,.17);oval(k,'#fff3d8',.5,.62,.13,.13);line(k,'#b8322a',.025,[.5,.62],[.58,.54]);k.fillStyle='#d99a45';for(const x of[.28,.44,.6])k.fillRect(x,.86,.1,.05);line(k,'#7d8a90',.05,[.72,.42],[.8,.18]);oval(k,'#e8402f',.81,.16,.05,.05)}}]}];
/* великі рельєфи на задній стіні, клітинка 4×4 */
const RELIEF=[
(k,c)=>{k.fillStyle=lit(c,.12);k.beginPath();k.roundRect(1.05,.9,1.9,2.1,.5);k.fill();k.fillStyle=dim(c,.4);for(const x of[1.6,2.4]){k.beginPath();k.arc(x,1.7,.26,0,7);k.fill()}k.fillRect(1.45,2.35,1.1,.22);poly(k,dim(c,.25),[1.9,1.8],[2.1,1.8],[2.25,2.2],[1.75,2.2]);for(const x of[.4,3.5])line(k,dim(c,.45),.09,[x,0],[x+.25,1.2,x-.05,2.2],[x-.2,3,x+.1,4])},
(k,c)=>{for(const x of[.25,3.05]){k.fillStyle=lit(c,.13);k.fillRect(x,0,.7,4);k.fillStyle=dim(c,.3);for(let y=.2;y<4;y+=.5){k.fillRect(x+.14,y,.12,.24);k.beginPath();k.arc(x+.48,y+.12,.09,0,7);k.fill()}}k.strokeStyle=lit(c,.2);k.lineWidth=.07;k.beginPath();k.arc(2,1.5,.62,0,7);k.stroke();for(let i=0;i<10;i++){const a=i/10*6.28;line(k,lit(c,.2),.06,[2+Math.cos(a)*.76,1.5+Math.sin(a)*.76],[2+Math.cos(a)*1,1.5+Math.sin(a)*1])}line(k,lit(c,.2),.06,[1.6,1.5],[2,1.2,2.4,1.5],[2,1.8,1.6,1.5])},
(k,c)=>{for(const x of[.5,2.4]){const q=k.createLinearGradient(0,.5,0,3.2);q.addColorStop(0,'#9ff0e0');q.addColorStop(.5,'#5a9ee0');q.addColorStop(1,dim(c,.2));k.globalAlpha=.55;k.fillStyle=q;k.beginPath();k.roundRect(x,.5,1.1,2.8,[.55,.55,0,0]);k.fill();k.globalAlpha=1;k.strokeStyle=lit(c,.3);k.lineWidth=.08;k.stroke();line(k,lit(c,.3),.05,[x+.55,.5],[x+.55,3.3]);line(k,lit(c,.3),.05,[x,1.7],[x+1.1,1.7])}},
(k,c)=>{for(const q of[[[.3,0],[.7,.8],[.4,1.6],[1,2.4],[.8,4]],[[2.6,0],[2.9,1],[2.4,1.9],[3,2.8],[2.7,4]],[[.4,1.6],[1.4,1.5],[2.4,1.9]]]){line(k,'#a83418',.09,...q);line(k,'#ff8a3c',.035,...q)}k.fillStyle=dim(c,.35);for(let i=0;i<3;i++)poly(k,dim(c,.3),[1.3+i*.45,2.6],[1.5+i*.45,2.3],[1.7+i*.45,2.6],[1.7+i*.45,3.6],[1.3+i*.45,3.6])},
(k,c)=>{for(const x of[.3,2.2]){k.fillStyle=lit(c,.14);k.beginPath();k.roundRect(x,.4,1.5,3.6,[.75,.75,0,0]);k.fill();k.fillStyle=dim(c,.3);k.beginPath();k.roundRect(x+.2,.62,1.1,3.4,[.55,.55,0,0]);k.fill()}k.globalAlpha=.16;for(let i=0;i<6;i++)line(k,'#c8ffff',.05,[0,.4+i*.65],[1,.1+i*.65,2,.4+i*.65],[3,.7+i*.65,4,.4+i*.65]);k.globalAlpha=1},
(k,c)=>{for(const[x,y,z,q]of[[1.1,1.5,.95,'#5a4a8c'],[3,2.2,.7,'#4c3d7a'],[2.1,3,.45,'#6a589c']]){k.fillStyle=dim(q,.15);k.fillRect(x-z*.14,y,z*.28,4-y);k.fillStyle=q;k.beginPath();k.arc(x,y,z,3.14,0);k.quadraticCurveTo(x,y+z*.3,x-z,y);k.fill();for(const[a,b,r]of[[-.4,-.4,.13],[.2,-.6,.1],[.5,-.25,.12]])oval(k,'#7f6cc0',x+a*z,y+b*z,r*z,r*z*.8)}},
(k,c)=>{for(const x of[.35,2.25]){k.save();k.beginPath();k.roundRect(x,.4,1.4,2.9,[.7,.7,0,0]);k.clip();const q=k.createLinearGradient(0,.4,0,3.3);q.addColorStop(0,'#5fb0f0');q.addColorStop(1,'#ffeeda');k.fillStyle=q;k.fillRect(x,.4,1.4,2.9);for(const[a,b,r]of[[.3,2.2,.32],[.7,2.4,.4],[1.1,2.15,.3],[.9,1.2,.16],[1.12,1.24,.12]])oval(k,'#ffffff',x+a,b,r*1.2,r*.7);k.restore();k.strokeStyle='#f8f0e2';k.lineWidth=.12;k.beginPath();k.roundRect(x,.4,1.4,2.9,[.7,.7,0,0]);k.stroke();k.strokeStyle='#e8b23c';k.lineWidth=.035;k.stroke()}},
(k,c)=>{line(k,lit(c,.16),.22,[0,.5],[4,.5]);line(k,dim(c,.25),.05,[0,.6],[4,.6]);line(k,lit(c,.12),.18,[3.5,.5],[3.5,4]);for(const x of[.6,1.8,3]){k.fillStyle=lit(c,.26);k.fillRect(x,.34,.14,.32)}k.strokeStyle=dim(c,.3);k.lineWidth=.04;k.strokeRect(.3,1,1.3,1.2);for(const[x,y]of[[.4,1.1],[1.5,1.1],[.4,2.1],[1.5,2.1]])oval(k,lit(c,.3),x,y,.045,.045)}];
/* краєвид перед входом */
const OUT=[
(b,w)=>{for(const[x,h]of[[-3.2,2.4],[-2,3],[-.7,2.2]]){line(g,'#5a3a22',.16,[x,0],[x+.12,-h/2,x,-h]);for(let i=0;i<6;i++){const a=-2.9+i*.55;line(g,i%2?'#3f8a45':'#5aa84c',.13,[x,-h],[x+Math.cos(a)*.6,-h+Math.sin(a)*.6-.1,x+Math.cos(a)*.95,-h+Math.sin(a)*.35+.25])}}},
()=>{for(const[x,z,c]of[[-2.6,1.7,'#d6935a'],[-.9,1.1,'#c27f4b']]){poly(g,c,[x-z,0],[x,-z*1.15],[x+z,0]);poly(g,dim(c,.3),[x,-z*1.15],[x+z,0],[x+z*.25,0])}},
()=>{g.globalAlpha=.55;for(const[y,c]of[[-5.2,'#7affc8'],[-4.6,'#8ab8ff']])line(g,c,.3,[-4,y],[-3,y-.7,-2,y],[-1,y+.6,0,y-.2]);g.globalAlpha=1;for(const[x,z]of[[-3,2],[-1.2,2.7]]){poly(g,'#7f9fca',[x-z*.8,0],[x,-z],[x+z*.8,0]);poly(g,'#f4fcff',[x-z*.28,-z*.65],[x,-z],[x+z*.28,-z*.65],[x+.08,-z*.55],[x-.1,-z*.5])}},
()=>{poly(g,'#2c1424',[-4.5,0],[-2.6,-2.8],[-1.9,-2.8],[0,0]);poly(g,'#ff7a2f',[-2.6,-2.8],[-1.9,-2.8],[-2.1,-1.9],[-1.9,-1.1],[-2.3,-1.7],[-2.5,-1.3]);for(const[x,y,z]of[[-2.2,-3.3,.35],[-1.8,-3.8,.5],[-1.2,-4.3,.65]])oval(g,'#6b3a4acc',x,y,z*1.3,z)},
()=>{g.globalAlpha=.18;for(const x of[-3.4,-2.1,-1])poly(g,'#ffffff',[x,-9],[x+.6,-9],[x+1.3,0],[x-.4,0]);g.globalAlpha=1;for(const[x,h]of[[-3.3,2.2],[-2.3,1.5],[-.8,2.6]])line(g,'#2fa07a',.16,[x,0],[x+.35,-h*.35,x,-h*.6],[x-.3,-h*.8,x+.1,-h]);const s=((clock*.35)%5)-4.6;for(const[y,q]of[[-3.6,1],[-4.4,.7]]){oval(g,'#ffb040',s*q,y,.26,.14);poly(g,'#ffb040',[s*q-.2,y],[s*q-.45,y-.15],[s*q-.45,y+.15]);oval(g,'#20303a',s*q+.14,y-.03,.03,.03)}},
()=>{for(const[x,h,z,c]of[[-3,2.6,1,'#b04fb8'],[-1.1,3.5,1.2,'#28b0a8'],[-2.1,1.4,.6,'#7a5cd0']]){line(g,'#cbbbe8',.2*z,[x,0],[x+.1,-h/2,x,-h]);g.fillStyle=c;g.beginPath();g.arc(x,-h,z,3.14,0);g.quadraticCurveTo(x,-h+z*.35,x-z,-h);g.fill();for(const[a,b,r]of[[-.45,-.35,.13],[.1,-.6,.15],[.5,-.3,.11]])oval(g,'#ffffffb0',x+a*z,-h+b*z,r*z,r*z*.8)}},
()=>{for(const[x,y,z,v]of[[-3,-3.6,.7,.2],[-1.2,-5,.5,.3],[-2.2,-1.5,.9,.12]]){const o=Math.sin(clock*v)*.5;for(const[a,b,r]of[[-.8,0,.5],[0,-.3,.75],[.8,0,.55],[.2,.15,.7]])oval(g,'#ffffff',x+o+a*z,y+b*z,r*z*1.1,r*z*.75)}poly(g,'#f2e8d8',[-2.9,-.9],[-.7,-.9],[-1.3,0],[-2.3,0]);for(const x of[-2.6,-2,-1.4,-1]){g.fillStyle='#fdf6ea';g.fillRect(x,-1.9,.16,1)}poly(g,'#e8b23c',[-2.9,-1.9],[-1.8,-2.6],[-.7,-1.9])},
()=>{for(const[x,h,W]of[[-4,2,.9],[-3,3.2,.8],[-2.1,2.3,1],[-1,3.8,.7]]){g.fillStyle='#26303a';g.fillRect(x,-h,W,h);g.fillStyle='#ffc060';for(let y=.35;y<h-.3;y+=.55)for(const a of[.2,.6])if((x*7+y*13+a*3)%2>.7)g.fillRect(x+W*a,-h+y,.14,.2)}g.save();g.translate(-2.6,-4.4);g.rotate(clock*.25);cog(g,'#6b5238',0,0,.8,12,1);g.restore()}];
