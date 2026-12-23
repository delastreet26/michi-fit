const {chromium,devices}=require('playwright');
const sols={0:'RRRDDLLL',5:'LLURRRDRUULUULLDRDLLU',9:'RUULURUULDLULDDRDDRLDLUULUU',11:'UULUULDDDDRUUURURULLLURRRRRDLDRDDDD'};
(async()=>{
  const b=await chromium.launch(); const ctx=await b.newContext({...devices['Pixel 7']});
  const pg=await ctx.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(e.message)); pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await pg.goto('file://'+process.cwd()+'/test.html'); await pg.waitForTimeout(800);
  await pg.screenshot({path:'s_menu.png'});
  await pg.evaluate(()=>{save.unlocked=12;});
  for(const [lv,sol] of Object.entries(sols)){
    await pg.evaluate(l=>{closeMenu();document.getElementById('msg').hidden=true;loadLevel(+l);paused=false;},lv);
    await pg.waitForTimeout(200);
    for(const [k,c] of [...sol].entries()){
      // swipe via touch for level 5, keyboard otherwise
      if(lv==='5'){ const d={U:[0,-80],D:[0,80],L:[-80,0],R:[80,0]}[c];
        await pg.evaluate(([dx,dy])=>{const o={pointerId:1,bubbles:true,clientX:200,clientY:400};window.dispatchEvent(new PointerEvent('pointerdown',o));window.dispatchEvent(new PointerEvent('pointerup',{...o,clientX:200+dx,clientY:400+dy}));},d);
      } else await pg.keyboard.press({U:'ArrowUp',D:'ArrowDown',L:'ArrowLeft',R:'ArrowRight'}[c]);
      await pg.waitForTimeout(c&&k%7===3?60:190);
      if(lv==='11'&&k===17) await pg.screenshot({path:'s_l12.png'});
    }
    await pg.waitForTimeout(1300);
    const r=await pg.evaluate(()=>({win:S.win,over,msg:document.getElementById('msgTitle').textContent,hidden:document.getElementById('msg').hidden}));
    console.log('level',+lv+1,JSON.stringify(r));
    if(lv==='5') await pg.screenshot({path:'s_win.png'});
  }
  console.log('errors',errs);
  await b.close();
})();
