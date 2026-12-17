const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html')+'#creador');await p.waitForTimeout(400);
await p.evaluate(()=>{localStorage.clear()});await p.reload();await p.waitForTimeout(400);
await p.click('#bEdit');await p.waitForTimeout(300);
const tool=c=>p.click(`#edPal button[data-c="${c}"]`), cell=(x,y)=>p.click(`.edCell[data-x="${x}"][data-y="${y}"]`);
await p.click('[data-s="h-"]');await p.click('[data-s="h-"]');await p.click('[data-s="w-"]');await p.click('[data-s="w-"]'); // 3x3
await p.click('[data-s="p+"]');
console.log('pisos',await p.textContent('#edP'),'h',await p.evaluate(()=>ED.h),await p.textContent('#edMsg'));
// S . T / . . . / . . . ; below: floor, E at (0,6)
await tool('S');await cell(0,0);await tool('T');await cell(2,0);await tool('E');await cell(0,6);
await tool('.');await cell(1,3); // tapping separator does nothing
console.log('map',JSON.stringify(await p.evaluate(()=>edToDef().map)));
await p.click('#edSolve');await p.waitForTimeout(1000);console.log('solve',await p.textContent('#edMsg'));
await p.screenshot({path:'sep1.png'});
await p.click('[data-s="p-"]');console.log(await p.textContent('#edMsg'),await p.textContent('#edP'));
await p.click('[data-s="p-"]');console.log(await p.textContent('#edMsg'),await p.textContent('#edP'),await p.evaluate(()=>ED.h));
await p.click('[data-s="p+"]');await p.click('[data-s="p+"]');await p.click('[data-s="p+"]');console.log(await p.textContent('#edMsg'),await p.textContent('#edP'));
// round-trip a 2-floor level (64)
await p.click('#edLoad');await p.fill('#edLoadIn','64');await p.click('#card button.primary');await p.waitForTimeout(200);
console.log('64 pisos',await p.textContent('#edP'),await p.evaluate(()=>JSON.stringify(edToDef().map)===JSON.stringify(LEVELS[63].map)));
console.log('errors',errs);await b.close();})();
