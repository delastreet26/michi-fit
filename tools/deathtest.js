const fs=require('fs');const {parseLevel,tryMove}=require('./core.js');
const html=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
const LEVELS=eval(html.match(/const LEVELS = (\[[\s\S]*?\]);\n\/\/ LOGIC CORE/)[1]);
const L=parseLevel(LEVELS[11]); let fr=[[L.init,'']], path=null;
for(let d=0;d<5&&!path;d++){const nx=[];for(const [s,p] of fr)for(let k=0;k<4;k++){const r=tryMove(L,s,k);if(!r)continue;if(r.s.dead){path=p+'URDL'[k];break;}nx.push([r.s,p+'URDL'[k]]);}fr=nx;}
console.log('death path',path);
const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await (await b.newContext({...devices['Pixel 7']})).newPage();
 const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.goto('file://'+process.cwd()+'/test.html#creador');await pg.waitForTimeout(500);
 await pg.evaluate(()=>{closeModal();startLevel(11);});await pg.waitForTimeout(150);
 while(await pg.isVisible('#modal')){await pg.click('#card button');await pg.waitForTimeout(80);}
 await pg.screenshot({path:'d_before.png'});
 for(const c of path){await pg.keyboard.press({U:'ArrowUp',D:'ArrowDown',L:'ArrowLeft',R:'ArrowRight'}[c]);await pg.waitForTimeout(450);}
 await pg.waitForTimeout(1500); await pg.screenshot({path:'d_after.png'});
 console.log('modal:',await pg.textContent('#card h2'),'errors',errs);await b.close();})();
