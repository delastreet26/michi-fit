const fs=require('fs'); const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
fs.writeFileSync('test.html','<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body>'+html+'</body></html>');
const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch(); const ctx=await b.newContext({...devices['Pixel 7']}); const pg=await ctx.newPage();
const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+process.cwd()+'/test.html#creador'); await pg.waitForTimeout(500);
await pg.evaluate(()=>{save.seen=['move','$','2','X','C','F','~','o','K'];startLevel(1);});  // 3x3 open floor
await pg.waitForTimeout(200);
async function swipe(dx,dy,steps){
  await pg.evaluate(([dx,dy,steps])=>{const o={pointerId:7,bubbles:true,clientX:200,clientY:450};
    window.dispatchEvent(new PointerEvent('pointerdown',o));
    for(let k=1;k<=steps;k++) window.dispatchEvent(new PointerEvent('pointermove',{...o,clientX:200+dx*k/steps,clientY:450+dy*k/steps}));
    window.dispatchEvent(new PointerEvent('pointerup',{...o,clientX:200+dx,clientY:450+dy}));},[dx,dy,steps]);
  await pg.waitForTimeout(250);
  return pg.evaluate(()=>moves);
}
console.log('long swipe right (260px, 40 moves) -> moves =',await swipe(260,0,40));
console.log('short swipe down (26px) -> moves =',await swipe(0,26,3));
console.log('tiny jitter (10px) -> moves =',await swipe(10,4,3));
console.log('diagonal (40,38) -> moves =',await swipe(40,38,5));
console.log('errors',errs); await b.close();})();
