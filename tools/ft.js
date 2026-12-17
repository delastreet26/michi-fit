const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(500);
for(const i of [20,130,139,149]){await p.evaluate(i=>{closeModal();startLevel(i);closeModal&&closeModal();},i);await p.waitForTimeout(300);
const r=await p.evaluate(()=>new Promise(res=>{const ts=[];let last=performance.now();function f(){const n=performance.now();ts.push(n-last);last=n;if(ts.length<120)requestAnimationFrame(f);else res(ts);}requestAnimationFrame(f);}));
r.sort((a,b)=>a-b);console.log(i+1,'median',r[60].toFixed(1),'max',r[119].toFixed(1));}
await b.close();})();
