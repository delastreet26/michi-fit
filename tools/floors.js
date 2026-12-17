// per-floor diagnosis: for each entry cell, which exits (hatch or E-cell) are reachable after covering the floor
const sk=JSON.parse(process.argv[2]); const W=sk[0].length;
const fl=[];let cur=[];for(const r of sk){if(r[0]==='-'){fl.push(cur);cur=[];}else cur.push(r);}fl.push(cur);
function exits(f,ex,ey,last){const H=f.length;const cap=[];let need=0;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=f[y][x];const k=c==='2'?2:(c==='.'||c==='S'||c==='E')?1:0;cap.push(k);need+=k;}
 const res=new Map();const D=[[1,0],[-1,0],[0,1],[0,-1]];
 function dfs(x,y,left){ if(left===0){ if(last){res.set('end@'+x+','+y,(res.get('end@'+x+','+y)||0)+1);} else for(const[dx,dy]of D){const u=x+dx,v=y+dy;if(u>=0&&v>=0&&u<W&&v<H&&f[v][u]==='T'){const k=u+','+v;res.set(k,(res.get(k)||0)+1);}} return;}
  for(const[dx,dy]of D){const u=x+dx,v=y+dy;if(u<0||v<0||u>=W||v>=H)continue;const i=v*W+u;if(cap[i]>0){cap[i]--;dfs(u,v,left-1);cap[i]++;}}}
 const i=ey*W+ex; if(cap[i]===0) return null; cap[i]--; dfs(ex,ey,need-1); cap[i]++; return res;}
fl.forEach((f,k)=>{console.log('Floor',k,JSON.stringify(f));
 for(let y=0;y<f.length;y++)for(let x=0;x<W;x++){ if(k>0){ const ab=fl[k-1]; if(!(ab[y]&&ab[y][x]==='T')) continue;}
  const r=exits(f,x,y,k===fl.length-1); if(r&&r.size) console.log('  in',x+','+y,'->',JSON.stringify([...r]));}});
