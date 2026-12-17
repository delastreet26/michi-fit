const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770},deviceScaleFactor:2});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html')+'#creador');await p.waitForTimeout(400);
await p.evaluate(()=>{localStorage.clear()});await p.reload();await p.waitForTimeout(400);
await p.click('#bEdit');await p.waitForTimeout(300);
await p.click('[data-s="w+"]');await p.click('[data-s="p+"]');
for(const [n,f] of [['a',null],['b','16']]){
  if(f){ for(let i=0;i<3;i++) await p.click('[data-s="w+"]'); for(let i=0;i<6;i++) await p.click('[data-s="h+"]'); await p.click('[data-s="p+"]'); }
  const r=await p.evaluate(()=>{const g=$('edGrid').getBoundingClientRect();return {w:ED.w,h:ED.h,top:Math.round(g.top),bottom:Math.round(g.bottom),vh:innerHeight,cell:$('edGrid').firstChild.offsetWidth}});
  console.log(n,JSON.stringify(r)); await p.screenshot({path:'scroll_'+n+'.png'});
}
console.log(errs);await b.close();})();
