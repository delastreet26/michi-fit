// build test.html from index.html with a given LEVELS file (array literal)
const fs=require('fs');
let s=fs.readFileSync(require('path').resolve(__dirname,'../torre/index.html'),'utf8');
const lv=eval(fs.readFileSync(process.argv[2],'utf8')).map(l=>({par:60,...l}));
s=s.replace('const LEVELS = [];','const LEVELS = '+JSON.stringify(lv)+';');
fs.writeFileSync('test.html','<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body>'+s+'</body></html>');
