const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:410,height:770}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'../torre/index.html'));await p.waitForTimeout(500);
await p.evaluate(()=>{save.done=save.done||{};for(let i=0;i<171;i++)save.done[i]={stars:3};});
for(const i of [168,169,170]){await p.evaluate(i=>{closeModal();audioInit&&audioInit();startLevel(i);},i);await p.waitForTimeout(400);
 console.log(i+1,await p.textContent('#biomeLbl'),await p.evaluate(()=>MUS.song));}
await p.evaluate(()=>closeModal());await p.screenshot({path:'z18.png'});
await p.evaluate(()=>{show('map');});await p.waitForTimeout(400);
console.log('bands',await p.evaluate(()=>[...document.querySelectorAll('.band')].map(b=>b.textContent.trim()).slice(-2)));
console.log(errs);await b.close();})();
