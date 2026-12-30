'use strict';
// Звук: стукіт кайл у лад музиці, тиха музика свого світу
let ac=null,noise=null,sfxBus,musBus,mus,nextT=0,beat=0,lead=4;const SFXT={};
function wake(){if(ac){if(ac.state==='suspended')ac.resume();return}try{ac=new(window.AudioContext||webkitAudioContext)();noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  sfxBus=ac.createGain();musBus=ac.createGain();sfxBus.connect(ac.destination);musBus.connect(ac.destination);volumes();const m=ac.createGain(),e=ac.createDelay(1),fb=ac.createGain(),lp=ac.createBiquadFilter();m.gain.value=.5;e.delayTime.value=.36;fb.gain.value=.42;lp.type='lowpass';lp.frequency.value=1700;m.connect(musBus);m.connect(e);e.connect(lp).connect(fb).connect(e);lp.connect(musBus);mus=m;nextT=ac.currentTime+.1;setInterval(musicTick,60)}catch(e){ac=null}}
function volumes(){if(!ac)return;sfxBus.gain.value=G.opt.sfx*1.1;musBus.gain.value=G.opt.music*1.4}
function tone(f,f2,d,type='sine',v=.05,del=0){if(!ac)return;const o=ac.createOscillator(),a=ac.createGain(),t=ac.currentTime+del;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(sfxBus);o.start(t);o.stop(t+d)}
function thud(f,d,v,type='lowpass',q=1){if(!ac)return;const s=ac.createBufferSource(),b=ac.createBiquadFilter(),a=ac.createGain(),t=ac.currentTime;s.buffer=noise;b.type=type;b.frequency.value=f;b.Q.value=q;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(a).connect(sfxBus);s.start(t,Math.random()*.4,d)}
const SCALE=[[0,2,3,7,9],[0,1,4,5,7,8],[0,2,7,9,11],[0,1,3,6,7]];
const ROOT=[110,98,123,87],noteOf=i=>{const w=WN(),s=SCALE[w];return ROOT[w]*2**((s[((i%s.length)+s.length)%s.length]+12*Math.floor(i/s.length))/12)};
function SFX(k,i=0){if(!ac||ac.state!=='running')return;const now=performance.now(),gap={hit:70,crack:60,ore:60,clang:120}[k]||0;if(gap&&now-(SFXT[k]||0)<gap)return;SFXT[k]=now;const far=cam<digY()-vh*.4;
  if(k==='hit'){if(far)return;const f=noteOf(15+(i*2+(V.rowsBroken%3))%6);thud(2600+Math.random()*900,.035,.1,'bandpass',3);tone(f,f*.98,.16,'triangle',.028);thud(260,.07,.12)}
  if(k==='crack'&&!far){thud(520,.16,.3);thud(1500,.06,.08,'bandpass',1)}
  if(k==='ore'&&!far){thud(500,.12,.22);const f=noteOf(20+(Math.random()*4|0));tone(f,f,.22,'triangle',.05);tone(f*1.5,f*1.5,.26,'sine',.03,.05)}
  if(k==='clang'){if(cam>townH()||cam+vh<0)return;const f=noteOf(17);tone(f*2,f*1.98,.3,'square',.012);tone(f*3.1,f*3,.22,'sine',.02)}
  if(k==='buy'){const f=noteOf(12+Math.min(6,i));tone(f,f,.12,'triangle',.07);tone(f*1.5,f*1.5,.2,'triangle',.06,.06)}
  if(k==='no')tone(150,120,.12,'triangle',.06);
  if(k==='tap')thud(1800,.03,.08,'bandpass',2);
  if(k==='find')[10,12,14,17].forEach((n,j)=>tone(noteOf(n),noteOf(n),.7,'triangle',.06,j*.13));
  if(k==='gate'){thud(120,1.2,.6);[5,9,12,14,19].forEach((n,j)=>tone(noteOf(n),noteOf(n),1.2,'triangle',.06,.25+j*.16))}
  if(k==='rise')for(let j=0;j<12;j++)tone(noteOf(5+j),noteOf(5+j),.4,'triangle',.05,j*.07);
  if(k==='knock')[0,.32,.64,1.7,2.02,2.34].forEach(t=>setTimeout(()=>{thud(170,.2,.9);tone(70,48,.22,'sine',.25)},t*1000))}
const buzz=n=>{if(G.opt.buzz&&navigator.vibrate)try{navigator.vibrate(n)}catch(e){}};
function pluck(f,t,v,dur=1.5){const o=ac.createOscillator(),a=ac.createGain();o.type='triangle';o.frequency.value=f;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v,t+.006);a.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(a).connect(mus);o.start(t);o.stop(t+dur)}
function pad(f,t,dur,v){const b=ac.createBiquadFilter(),a=ac.createGain();b.type='lowpass';b.frequency.setValueAtTime(170,t);b.frequency.linearRampToValueAtTime(480,t+dur*.5);b.frequency.linearRampToValueAtTime(170,t+dur);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v,t+dur*.35);a.gain.linearRampToValueAtTime(0,t+dur);for(const d of[-.4,.4]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=f+d;o.connect(b);o.start(t);o.stop(t+dur)}b.connect(a).connect(mus)}
function musicTick(){if(!ac||ac.state!=='running'||document.hidden)return;if(nextT<ac.currentTime-.5)nextT=ac.currentTime+.05;
  while(nextT<ac.currentTime+.15){const t=nextT,r=ROOT[WN()];if(beat%32===0)pad(r/2,t,10,.08);if(beat%32===16)pad(noteOf(2)/2,t,9,.045);if(Math.random()<(beat%4===0?.5:.14)){lead=Math.max(2,Math.min(12,lead+(Math.random()*5|0)-2));pluck(noteOf(lead),t,.04+Math.random()*.025)}beat++;nextT+=.31}}
