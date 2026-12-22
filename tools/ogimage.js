// genera torre/og.png (vista previa para redes: 1200x630) con un tablero real del juego
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:780}});
await p.goto('file://'+path.resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(800);
const N=+process.env.N||190;
const url=await p.evaluate((N)=>{save.creator=true;save.seen=MECH.map(m=>m.k);persist();startLevel(N-1);const sv=[S,anim,falling,ghosts,parts,crumbles,flashes];S=L.init;anim=null;falling=null;ghosts=[];parts=[];crumbles=[];flashes=[];draw(performance.now());const u=off.toDataURL();[S,anim,falling,ghosts,parts,crumbles,flashes]=sv;return [u,off.width,off.height,B.stage];},N);
const [img,w,h,stage]=url; const sc=Math.max(1,Math.floor(Math.min(500/w,470/h)));
const page=await b.newPage({viewport:{width:1200,height:630}});
await page.setContent(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Rubik:wght@500;700&display=swap">
<body style="margin:0;width:1200px;height:630px;background:linear-gradient(160deg,#1d1636,#0b0817);position:relative;overflow:hidden;font-family:Rubik,sans-serif;color:#f8f0e3">
<div style="position:absolute;left:70px;top:170px;font-family:'Press Start 2P';font-size:44px;line-height:1.25;white-space:nowrap;text-shadow:5px 5px 0 #a84a2e">THINGESTRUZ!</div>
<div style="position:absolute;left:74px;top:275px;font-size:34px;font-weight:700;color:#ffd75e;width:560px;line-height:1.25">Pisa todas las baldosas.<br>Baja por la torre.</div>
<div style="position:absolute;left:74px;top:395px;font-size:26px;font-weight:500;color:#a69fc8;width:560px">+190 plantas · hielo · rayos · viento · balsas</div>
<div style="position:absolute;right:70px;top:${(630-h*sc-28)/2}px;background:#0b0817;padding:14px"><div style="background:${stage};padding:6px"><img src="${img}" style="width:${w*sc}px;height:${h*sc}px;image-rendering:pixelated;display:block"></div></div></body>`);
await page.waitForTimeout(1200);
await page.screenshot({path:path.resolve(__dirname,'../torre/og.png')});console.log('ok',w,h,sc);await b.close();})();
