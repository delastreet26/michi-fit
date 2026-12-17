const {chromium}=require('playwright');
const want=process.argv[2], lv=+process.argv[3];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(500);
await p.evaluate(l=>{closeModal();startLevel(l);},lv);await p.waitForTimeout(400);
for(let k=0;k<6;k++){ const t=await p.evaluate(()=>{const m=document.getElementById('modal');return m.hidden?null:1;}); if(!t)break; await p.click('#card [data-a=ok]'); await p.waitForTimeout(300);}
const path=await p.evaluate(w=>{const L=LEVELS_P?LEVELS_P:null;return null;},want).catch(()=>null);
const res=await p.evaluate(w=>{ const LL=L; let fr=[[S,[]]],seen=new Set();
  for(let g=0;g<12;g++){const nx=[];for(const [s,pa] of fr)for(let d=0;d<4;d++){const r=tryMove(LL,s,d);if(!r)continue;
    const ok=w==='sburn'?r.ev.some(e=>e.k==='burn'&&e.slide):w==='sbeam'?r.ev.some(e=>e.k==='shock'&&e.slide):w==='burn'?r.ev.some(e=>e.k==='burn'):w==='beam'?r.ev.some(e=>e.k==='shock'&&e.walk):r.ev.some(e=>e.k==='fall')&&r.ev.some(e=>e.k==='step'&&e.via);
    if(ok) return pa.concat(d); if(r.s.dead||r.s.win)continue; const k=JSON.stringify([r.s.p,Array.from(r.s.r),Array.from(r.s.type),r.s.ice,r.s.ph,r.s.fp]); if(seen.has(k))continue; seen.add(k); nx.push([r.s,pa.concat(d)]);} fr=nx;} return null;},want);
console.log(want,lv,'path',res); if(!res){await b.close();return;}
const K=['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'];
for(let i=0;i<res.length;i++){ await p.keyboard.press(K[res[i]]); await p.waitForTimeout(i<res.length-1?450:0);}
for(const ms of [250,300,350]){ await p.waitForTimeout(ms); await p.screenshot({path:`death_${want}_${ms}.png`});}
await p.waitForTimeout(900); console.log('modal:',await p.evaluate(()=>document.querySelector('#card')?.innerText.slice(0,120)+' | hidden='+document.getElementById('modal').hidden));
// test undo from death modal
await p.click('#card [data-a=undo]'); await p.waitForTimeout(400);
console.log('after undo dead=',await p.evaluate(()=>S.dead),'over=',await p.evaluate(()=>over));
console.log(errs);await b.close();})();
