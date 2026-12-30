'use strict';
// Спільні дрібниці для малювання. Фактури, фігури й рельєфи прийшли з «Кривослова»
const $=i=>document.getElementById(i),cv=$('c');let g=cv.getContext('2d');
const sin=Math.sin,cos=Math.cos;
const save={world:0,opt:{}};                 // art.js бере звідси лише номер світу
let clock=0,phase=1;
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;
