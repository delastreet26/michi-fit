const fs=require('fs');
const {parseLevel,tryMove}=require('./core.js');
const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
const LEVELS=eval(html.match(/const LEVELS = (\[[\s\S]*?\]);\n\/\/ LOGIC CORE/)[1]);
const key=s=>s.p+'|'+s.keys+'|'+s.ph+'|'+s.gems+'|'+s.ice.join(',')+'|'+(s.fp?s.fp.join(',')+JSON.stringify(s.fu):'')+'|'+Buffer.from(s.r).toString('latin1')+Buffer.from(s.type).toString('latin1');
function solve(map){const L=parseLevel(Array.isArray(map)?{map}:map);let fr=[[L.init,'']];const seen=new Set([key(L.init)]);
  while(fr.length){const nx=[];for(const [s,p] of fr)for(let d=0;d<4;d++){const r=tryMove(L,s,d);if(!r||r.s.dead)continue;const k=key(r.s);if(seen.has(k))continue;seen.add(k);
    if(r.s.win){if(r.s.gems===L.gemsTotal)return p+'URDL'[d];continue;}nx.push([r.s,p+'URDL'[d]]);}fr=nx;}return null;}
const sols=LEVELS.map((l,i)=>i>=(+process.env.FROM||1)-1?solve(l):null);
const {chromium,devices}=require('playwright');
(async()=>{
  fs.writeFileSync('test.html','<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body>'+html+'</body></html>');
  const b=await chromium.launch(); const ctx=await b.newContext({...devices['Pixel 7']}); const pg=await ctx.newPage();
  const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await pg.goto('file://'+process.cwd()+'/test.html#creador'); await pg.waitForTimeout(700);
  const shots={12:'p_13.png',15:'p_16.png',19:'p_20.png'};
  for(let i=(+process.env.FROM||1)-1;i<LEVELS.length;i++){
    await pg.evaluate(i=>{closeModal();startLevel(i);},i);
    await pg.waitForTimeout(120);
    while(await pg.isVisible('#modal')){await pg.click('#card button');await pg.waitForTimeout(80);}
    if(shots[i]){ await pg.waitForTimeout(200); await pg.screenshot({path:shots[i]}); }
    const sol=sols[i];
    for(const c of sol){await pg.keyboard.press({U:'ArrowUp',D:'ArrowDown',L:'ArrowLeft',R:'ArrowRight'}[c]); await pg.waitForTimeout(60); await pg.waitForFunction(()=>!anim&&!Object.keys(iceAnim).length,null,{timeout:3000}).catch(()=>{});}
    await pg.waitForTimeout(1500);
    const r=await pg.evaluate(()=>({win:S.win,gems:S.gems,tot:L.gemsTotal,title:document.querySelector('#card h2')?.textContent,stars:save.done[cur]?.stars}));
    console.log(i+1, r.win?'GANA':'FALLA', 'gemas',r.gems+'/'+r.tot,'estrellas',r.stars, r.title);
    if(i===LEVELS.length-1) await pg.screenshot({path:'p_win.png'});
  }
  // share text
  const txt=await pg.evaluate(()=>shareText(3,42));
  console.log(txt);
  // map in normal mode (fresh player)
  await pg.evaluate(()=>{localStorage.clear();});
  await pg.goto('file://'+process.cwd()+'/test.html'); await pg.waitForTimeout(800); await pg.screenshot({path:'p_map.png'});
  console.log('errors',errs); await b.close();
})();
