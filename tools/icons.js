const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(500);
const out=await p.evaluate(()=>{
  const spr=document.createElement('canvas'); spr.width=spr.height=16; miniSprite(spr,()=>drawPlayer(0,0,2,0,false,{top:0,mid:0,bot:0}));
  const make=(N,inner,round)=>{ const c=document.createElement('canvas'); c.width=c.height=N; const x=c.getContext('2d'); x.imageSmoothingEnabled=false;
    const g=x.createLinearGradient(0,0,0,N); g.addColorStop(0,'#3a2a6e'); g.addColorStop(1,'#140f26'); x.fillStyle=g; x.fillRect(0,0,N,N);
    // stars
    x.fillStyle='rgba(255,255,255,.55)'; [[.15,.18],[.82,.14],[.72,.3],[.22,.4],[.88,.55],[.1,.7]].forEach(([a,b2])=>x.fillRect(Math.round(a*N),Math.round(b2*N),Math.max(2,N/96|0),Math.max(2,N/96|0)));
    const S=Math.floor(N*inner/16); const ox=Math.round((N-16*S)/2), oy=Math.round((N-16*S)/2)-Math.round(S*0.5);
    // tile under the character
    const tw=12*S, tx=Math.round((N-tw)/2), ty=oy+13*S; x.fillStyle='#b9783e'; x.fillRect(tx,ty+S*1.5,tw,S*2); x.fillStyle='#ffd98a'; x.fillRect(tx,ty,tw,S*2); x.fillStyle='#fff1c9'; x.fillRect(tx,ty,tw,Math.max(1,S/2|0));
    x.drawImage(spr,ox,oy,16*S,16*S);
    return c.toDataURL('image/png'); };
  return {i512:make(512,.78),i192:make(192,.78),a180:make(180,.78),m512:make(512,.56),f32:make(32,.9)}; });
for(const [k,f] of [['i512','icon-512.png'],['i192','icon-192.png'],['a180','apple-touch-icon.png'],['m512','maskable-512.png'],['f32','favicon-32.png']])
  fs.writeFileSync(require('path').resolve(__dirname,'../torre/icons')+'/'+f,Buffer.from(out[k].split(',')[1],'base64'));
await b.close();})();
