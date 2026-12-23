const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(400);
await p.click('#bEdit');await p.waitForTimeout(300);
// 4x3 level: S . . / . I . / . . E  -> set size
const clickTool=async c=>p.click(`#edPal button[data-c="${c}"]`);
const cell=async(x,y)=>p.click(`.edCell[data-x="${x}"][data-y="${y}"]`);
for(let k=0;k<1;k++){await p.click('.edSize [data-s="w-"]');await p.click('.edSize [data-s="h-"]');await p.click('.edSize [data-s="h-"]');}
await clickTool('S');await cell(0,0);await clickTool('E');await cell(3,2);await clickTool('Z');await cell(0,1);
await p.fill('#edName','Prueba taller');
await p.screenshot({path:'ed1.png'});
await p.click('#edSolve');await p.waitForTimeout(800);console.log('solve:',await p.textContent('#edMsg'));
// remove the beam (set to floor) and solve again
await clickTool('.');await cell(0,1);await p.click('#edSolve');await p.waitForTimeout(800);console.log('solve2:',await p.textContent('#edMsg'));
const path=await p.evaluate(()=>ED.lastPath);console.log('path',path);
await p.click('#edPlay');await p.waitForTimeout(400);
console.log('game visible',await p.isVisible('#gameScreen'),await p.textContent('#lvName'),await p.textContent('#bMap'));
for(const ch of path){await p.keyboard.press({'↑':'ArrowUp','→':'ArrowRight','↓':'ArrowDown','←':'ArrowLeft'}[ch]);await p.waitForTimeout(260);}
await p.waitForTimeout(1500);console.log('modal:',(await p.textContent('#card')).slice(0,80));
await p.screenshot({path:'ed2.png'});
await p.click('[data-a="edit"]');await p.waitForTimeout(300);console.log('back in editor',await p.isVisible('#editScreen'));
await p.evaluate(()=>{navigator.clipboard.writeText=t=>{window._copied=t;return Promise.resolve();};});
await p.click('#edCopy');await p.waitForTimeout(200);console.log('copied',await p.evaluate(()=>window._copied));
// open level 23 and check it round-trips
await p.click('#edLoad');await p.fill('#edLoadIn','54');await p.click('[data-a="open"]');await p.waitForTimeout(300);
const rt=await p.evaluate(()=>JSON.stringify(edToDef().map)===JSON.stringify(LEVELS[53].map)&&JSON.stringify(edToDef().em||[])===JSON.stringify(LEVELS[53].em||[])&&JSON.stringify(edToDef().fan||[])===JSON.stringify(LEVELS[53].fan||[]));
console.log('roundtrip 54',rt,await p.textContent('#edMsg'));
await p.screenshot({path:'ed3.png'});
// round trip all levels
const all=await p.evaluate(()=>{const bad=[];LEVELS.forEach((l,i)=>{edFromDef(l);const d=edToDef();if(JSON.stringify(d.map)!==JSON.stringify(l.map)||JSON.stringify(d.em||[])!==JSON.stringify(l.em||[])||JSON.stringify(d.fan||[])!==JSON.stringify(l.fan||[]))bad.push(i+1);});return bad;});
console.log('roundtrip bad',all);
console.log('errors',errs);await b.close();})();
