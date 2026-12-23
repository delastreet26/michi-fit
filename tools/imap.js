const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({...devices['iPhone SE'],deviceScaleFactor:1});const p=await ctx.newPage();
await p.goto('http://localhost:8765/index.html');await p.waitForTimeout(1200);await p.screenshot({path:'i_map.png'});await b.close();})();
