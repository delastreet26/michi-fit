const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html')+'#creador');await p.waitForTimeout(500);
const bad=await p.evaluate(()=>{const out=[];LEVELS.forEach((l,i)=>{edFromDef(l);const d=edToDef();if(JSON.stringify(d.map)!==JSON.stringify(l.map)||JSON.stringify(d.fan||[])!==JSON.stringify(l.fan||[])||JSON.stringify(d.em||[])!==JSON.stringify(l.em||[]))out.push(i+1);});return out;});
console.log('roundtrip bad:',bad);
const tools=await p.evaluate(()=>ED_TOOLS.map(t=>t.c).join(''));console.log('tools',tools);
const r=await p.evaluate(()=>{const x=edAnalyze(LEVELS[99],250000);return [x.sols,x.path&&x.path.length];});console.log('editor solver on 100:',r);
console.log(errs);await b.close();})();
