const {measure}=require('./depth.js'); const {analyze}=require('./core.js');
for(const m of process.argv.slice(2)){ const d=JSON.parse(m); const a=analyze(d,2e6); console.log(JSON.stringify(d.map), a.states, a.solsAll, JSON.stringify(measure(d))); }
