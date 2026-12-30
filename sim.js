// Бот грає справжнім кодом економіки: node sim.js
global.FINDS=[];const E=require('./www/js/econ.js');
function play(sess,days=30,log=true){const S=E.newGame(0);let t=0;const reach={},rises=[],nights=[];let first=0,act=0,calm=0,lastBuy=0,drought=0;
 for(let day=0;day<days;day++)for(const[h,len]of sess){const st=(day*24+h-sess[0][0])*60;if(st>t){const g=E.offline(S,st*6e4);if(st-t>400)nights.push(Math.round(g.m));t=st}lastBuy=act;
  for(let e=t+len;t<e;){E.step(S,.05,1.35);t+=.05;act+=.05;S.last=t*6e4;
   for(;;){const k=E.bestBuy(S);if(!k||!E.canBuy(k,S))break;const gi=E.atGate(S);if(gi>=0&&!S.quest&&E.cost(k,S)>E.QUEST[gi].ore*.3)break;E.buy(k,S);if(!first)first=Math.round(act*60);drought=Math.max(drought,act-lastBuy);lastBuy=act}
   if(E.atGate(S)>=0)E.startQuest(S);
   E.GATES.forEach((g,i)=>{if(S.d>=g&&!reach[i+1])reach[i+1]=[+(t/1440).toFixed(2),Math.round(act)]});
   if(S.d>=E.GATES[E.LAST])return{reach,rises,first,nights,act:Math.round(act),drought:+drought.toFixed(1),lv:S.lv,mult:+S.mult.toFixed(2)}}
  const w=E.worldAt(S.d),need=(E.GATES[w]-S.d)/E.speedAt(S)/.6;if(E.canRise(S)&&need>1000&&E.atGate(S)<0){rises.push([+(t/1440).toFixed(1),Math.round(S.d),+E.idolGain(S).toFixed(2)]);E.rise(S)}}
 return{reach,rises,first,nights,act,drought,lv:S.lv,d:S.d,mult:S.mult}}
const ST={'1x10':[[9,10]],'3x7':[[9,7],[14,7],[21,7]],'5x8':[[9,8],[12,8],[15,8],[18,8],[22,8]]};
if(require.main===module)for(const n in ST)console.log(n,JSON.stringify(play(ST[n])));
module.exports={play,ST,E};
