const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const p=await b.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(500);
await p.evaluate(()=>{closeModal();audioInit&&audioInit();save.music=true;});
// count oscillators started with a time in the past (burst)
await p.evaluate(()=>{window.late=0;window.n=0;const o=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(t){window.n++;if(t&&t<AC.currentTime-0.03)window.late++;return o.call(this,t);};});
for(const i of [130,135,140,145,149]){await p.evaluate(i=>{closeModal();startLevel(i);},i);await p.waitForTimeout(700);}
await p.evaluate(()=>{const t=performance.now();while(performance.now()-t<1200){}}); // 1.2 s stall
await p.waitForTimeout(800);
console.log(await p.evaluate(()=>({song:MUS.song,on:MUS.on,n,late,state:AC.state})),errs);await b.close();})();
