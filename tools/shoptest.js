const {chromium}=require('playwright');const g=require('./sols_gems.json');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:780}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(800);
// fake progress: 10 levels done with 1 gem each
await p.evaluate(()=>{ for(let i=0;i<10;i++) save.done[lvKey(i)]={stars:3,gems:1}; save.creator=true; persist(); renderMap(); });
console.log('chip',await p.textContent('#cGems'));
await p.evaluate(()=>openSkin());await p.waitForTimeout(300);
// move top row back once (last item = Cuernos de reno, shop 3)
await p.click('.skinRow[data-p="top"] [data-d="-1"]');await p.waitForTimeout(400);
console.log('buy btn',await p.textContent('#skinBuy'),'wallet',await p.textContent('#skinWallet'));
await p.screenshot({path:'shop1.png'});
await p.click('#skinBuy');await p.waitForTimeout(400);
console.log('after',await p.evaluate(()=>[save.spent,save.bought,gemWallet()]),'hidden',await p.isHidden('#skinBuy'));
await p.click('[data-a="ok"]');await p.waitForTimeout(300);
console.log('skin',await p.evaluate(()=>JSON.stringify(save.skin)),'chip',await p.textContent('#cGems'));
// save code round trip
console.log('roundtrip',await p.evaluate(async()=>{const c=await exportSave(); const sp=save.spent,bo=save.bought.slice(); save.spent=0; save.bought=[]; await importSave(c); return [save.spent===sp, JSON.stringify(save.bought)===JSON.stringify(bo)];}));
await p.evaluate(()=>{ save.seen=MECH.map(m=>m.k).filter(k=>k!=='g'); persist(); });
// play level 67 gem route
const sol=g['Frenos de un uso'];
await p.evaluate(()=>startLevel(66));await p.waitForTimeout(1500);await p.screenshot({path:'gemintro.png'});await p.click('#card button',{force:true});await p.waitForTimeout(800);await p.screenshot({path:'gem67a.png'});
const keys={U:'ArrowUp',R:'ArrowRight',D:'ArrowDown',L:'ArrowLeft'};
for(const ch of sol){await p.keyboard.press(keys[ch]);await p.waitForTimeout(450);}
await p.waitForTimeout(1500);await p.screenshot({path:'gem67b.png'});
console.log('modal',(await p.textContent('#card')).slice(0,200));
console.log('errs',errs);await b.close();})();
