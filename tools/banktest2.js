const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.addInitScript(()=>{ const store={}; let n=0;
  const snap=(id,v)=>({id,exists:v!==undefined,data:()=>v,metadata:{fromCache:false,hasPendingWrites:false}});
  const docRef=path=>({id:path.split('/').pop(),path,get:async()=>snap(path.split('/').pop(),store[path]),set:async d=>{store[path]=d},update:async d=>{store[path]=Object.assign({},store[path],d)},delete:async()=>{delete store[path]}});
  const coll=path=>{const q={_o:null,orderBy(f,d){q._o=[f,d];return q},limit(){return q},where(){return q},
    get:async()=>{let docs=Object.keys(store).filter(k=>k.startsWith(path+'/')).map(k=>snap(k.split('/').pop(),store[k]));if(q._o)docs.sort((a,b)=>(a.data()[q._o[0]]<b.data()[q._o[0]]?1:-1));return {docs,size:docs.length,empty:!docs.length}},
    doc:id=>docRef(path+'/'+(id||'x'+(++n))),add:async d=>{const r=docRef(path+'/d'+(++n));store[r.path]=d;return r}};return q;};
  window.__store=store; window.claude={use:async name=>name==='db'?{doc:docRef,collection:coll}:null};});
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(400);
console.log('edit hidden before creator:',await p.isHidden('#bEdit'));
for(let i=0;i<5;i++) await p.click('#logoTitle');
await p.waitForTimeout(200);console.log('edit visible in creator:',await p.isVisible('#bEdit'));
await p.click('#bEdit');await p.waitForTimeout(200);
await p.click('#edLoad');await p.click('[data-a="new"]');
const tool=c=>p.click(`#edPal button[data-c="${c}"]`), cell=(x,y)=>p.click(`.edCell[data-x="${x}"][data-y="${y}"]`);
await tool('S');await cell(0,0);await tool('E');await cell(4,4);await p.fill('#edName','Mi primer nivel');
await p.click('#edSolve');await p.waitForTimeout(1500);console.log('solve:',await p.textContent('#edMsg'));
await p.click('#edBankSave');await p.waitForTimeout(300);console.log('save1:',await p.textContent('#edMsg'));
await p.click('#edPlay');await p.waitForTimeout(300);
const path=await p.evaluate(()=>ED.lastPath);
for(const ch of path){await p.keyboard.press({'↑':'ArrowUp','→':'ArrowRight','↓':'ArrowDown','←':'ArrowLeft'}[ch]);await p.waitForTimeout(230);}
await p.waitForTimeout(1500);await p.click('[data-a="edit"]');await p.waitForTimeout(200);
await p.click('#edBankSave');await p.waitForTimeout(300);console.log('save2:',await p.textContent('#edMsg'));
console.log('store',JSON.stringify(await p.evaluate(()=>window.__store)));
await p.click('#edBank');await p.waitForTimeout(400);console.log('bank modal:',(await p.textContent('#card')).replace(/\s+/g,' ').slice(0,200));
await p.screenshot({path:'bank.png'});
await p.evaluate(()=>closeModal());await p.click('#edDup');await p.waitForTimeout(100);console.log('dup:',await p.inputValue('#edName'));
await p.click('#edBankSave');await p.waitForTimeout(300);console.log('save3:',await p.textContent('#edMsg'));
console.log('docs:',await p.evaluate(()=>Object.keys(window.__store).length));
console.log('errors',errs);await b.close();})();
