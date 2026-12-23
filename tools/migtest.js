const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+process.cwd()+'/test.html');
await pg.evaluate(()=>{localStorage.setItem('torre-baldosas-v2',JSON.stringify({firstDay:0,done:{0:{stars:3,best:6,gems:0},1:{stars:2,best:11,gems:0}},streak:1,seen:['move']}));});
await pg.reload(); await pg.waitForTimeout(400);
console.log(await pg.evaluate(()=>JSON.stringify({keys:Object.keys(save.done),open2:isOpen(2),open3:isOpen(3)})),errs);await b.close();})();
