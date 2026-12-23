const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:400,height:760}});
const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+process.cwd()+'/test.html#creador'); await pg.waitForTimeout(700);
for(const [i,f] of [[42,'fanA.png'],[45,'fanB.png'],[43,'fanC.png']]){
 await pg.evaluate(i=>{closeModal();startLevel(i);closeModal&&closeModal();},i); await pg.waitForTimeout(900);
 await pg.screenshot({path:f});}
console.log(errs); await b.close();})();
