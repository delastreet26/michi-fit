const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:400,height:800}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(500);
await p.mouse.click(200,400);await p.waitForTimeout(400);
console.log('map screen hidden?',await p.evaluate(()=>document.getElementById('mapScreen').hidden),'song',await p.evaluate(()=>MUS.song),'on',await p.evaluate(()=>MUS.on));
for(const i of [41,46,51,56,61,66]){ const r=await p.evaluate(i=>{ if(typeof startLevel==='function'){startLevel(i);} else return 'nofn'; return MUS.song;},i-1).catch(e=>'err '+e.message); console.log(i,r); }
await p.evaluate(()=>show('map')); console.log('back to map',await p.evaluate(()=>MUS.song+' '+MUS.on));
console.log('errors',errs);await b.close();})();
