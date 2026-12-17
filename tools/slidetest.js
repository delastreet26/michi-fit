const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({...devices['Pixel 7']})).newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+process.cwd()+'/test.html#creador');await pg.waitForTimeout(400);
await pg.evaluate(()=>{closeModal();startLevel(13);});await pg.waitForTimeout(150);
while(await pg.isVisible('#modal')){await pg.click('#card button');await pg.waitForTimeout(80);}
let n=0;
for(const c of 'DRDLURULLDDLULD'){await pg.keyboard.press({U:'ArrowUp',D:'ArrowDown',L:'ArrowLeft',R:'ArrowRight'}[c]);
  await pg.waitForTimeout(160); if(await pg.evaluate(()=>anim&&anim.slide)&&n<2){await pg.screenshot({path:'slide'+(n++)+'.png',clip:{x:0,y:250,width:412,height:450}});}
  await pg.waitForFunction(()=>!anim,null,{timeout:3000}).catch(()=>{});}
console.log('shots',n,'win',await pg.evaluate(()=>S.win),errs);await b.close();})();
