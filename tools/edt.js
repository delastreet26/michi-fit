const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(600);
await p.evaluate(()=>{save.creator=true;save.seen=MECH.map(m=>m.k);persist();renderMap();openEditor();edFromDef(LEVELS[175]);});await p.waitForTimeout(300);
await p.click('#edSolve');
await p.waitForFunction(()=>!document.getElementById('edMore')&&!document.getElementById('edReport').hidden,null,{timeout:120000});
console.log('R1',await p.evaluate(()=>document.getElementById('edReport').innerText));
await p.evaluate(()=>document.getElementById('edReport').scrollIntoView());await p.screenshot({path:'e_rep.png'});
// decorative piece: add a pillar on an unused cell of level 1
await p.evaluate(()=>{edFromDef({name:'Prueba',map:['S..X','##.#','E...']});});
await p.click('#edSolve');
await p.waitForFunction(()=>!document.getElementById('edMore')&&!document.getElementById('edReport').hidden,null,{timeout:60000});
console.log('R2',await p.evaluate(()=>document.getElementById('edReport').innerText));
// undo / redo
const u=await p.evaluate(()=>{ const before=JSON.stringify(ED.cells); edPaint(1,0,true); const mid=JSON.stringify(ED.cells); document.getElementById('edUndo').click(); const back=JSON.stringify(ED.cells); document.getElementById('edRedo').click(); return [before===back, mid===JSON.stringify(ED.cells)]; });
console.log('undo/redo',u);
// categories
await p.evaluate(()=>{ document.querySelector('#edCats [data-cat="vias"]').click(); });await p.waitForTimeout(200);await p.evaluate(()=>window.scrollTo(0,0));
await p.screenshot({path:'e_cats.png'});
// watch solution of level 176
await p.evaluate(()=>{edFromDef(LEVELS[175]);});await p.click('#edWatch');await p.waitForTimeout(9000);
console.log('watch', await p.evaluate(()=>({win:S.win,moves,title:document.getElementById('card').innerText.slice(0,40)})));
console.log(errs);await b.close();})();
