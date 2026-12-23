const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(400);
const r=await p.evaluate(()=>{closeModal();const out=[];
 edFromDef({name:'t',map:['S.B.#..','..Uru.E']});out.push(edCheck());
 edFromDef({name:'t',map:['S.B...','.Uru.E']});out.push(edCheck());
 edFromDef(LEVELS[136]);out.push(edCheck(), JSON.stringify(edToDef().map)===JSON.stringify(LEVELS[136].map));return out;});
console.log(r,errs);await b.close();})();
