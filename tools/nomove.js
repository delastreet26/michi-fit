const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(500);
for(const map of [['S..F','####','...E'],['S.=.','#..#','...E']]){
 await p.evaluate(m=>{closeModal();LEVELS.push({name:'zz'+m.join(),tip:'',map:m,par:9});startLevel(LEVELS.length-1);},map);await p.waitForTimeout(300);
 for(let k=0;k<6;k++){ if(await p.evaluate(()=>document.getElementById('modal').hidden)) break; await p.click('#card [data-a=ok]'); await p.waitForTimeout(200);}
 await p.keyboard.press('ArrowRight'); await p.waitForTimeout(400); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(1200);
 console.log(map.join('|'), await p.evaluate(()=>document.getElementById('modal').hidden?'sin modal':document.querySelector('#card h2').textContent));}
console.log(errs);await b.close();})();
