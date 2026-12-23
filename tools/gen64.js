const W=4;const D=[[1,0],[-1,0],[0,1],[0,-1]];
function exits(f,ex,ey,last){const H=f.length;const cap=[];let need=0;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=f[y][x];const k=c==='2'?2:(c==='.')?1:0;cap.push(k);need+=k;}
 const res=new Map();
 function dfs(x,y,left){ if(left===0){ if(last){const k=x+','+y;res.set(k,(res.get(k)||0)+1);} else for(const[dx,dy]of D){const u=x+dx,v=y+dy;if(u>=0&&v>=0&&u<W&&v<H&&f[v][u]==='T'){const k=u+','+v;res.set(k,(res.get(k)||0)+1);}} return;}
  for(const[dx,dy]of D){const u=x+dx,v=y+dy;if(u<0||v<0||u>=W||v>=H)continue;const i=v*W+u;if(cap[i]>0){cap[i]--;dfs(u,v,left-1);cap[i]++;}}}
 const i=ey*W+ex; if(cap[i]===0) return new Map(); cap[i]--; dfs(ex,ey,need-1); cap[i]++; return res;}
const base=JSON.parse(process.argv[2]); // [F0,F1,F2]
const cells=f=>{const o=[];for(let y=0;y<f.length;y++)for(let x=0;x<W;x++)if(f[y][x]==='.')o.push([x,y]);return o;};
const put=(f,list)=>{const m=f.map(r=>r.split(''));for(const[x,y]of list)m[y][x]='T';return m.map(r=>r.join(''));};
const pairs=a=>{const o=[];for(let i=0;i<a.length;i++){o.push([a[i]]);for(let j=i+1;j<a.length;j++)o.push([a[i],a[j]]);}return o;};
const out=[];
for(const h0 of pairs(cells(base[0])).filter(p=>p.length===2)) for(const h1 of pairs(cells(base[1]))){
 const F0=put(base[0],h0),F1=put(base[1],h1),F2=base[2];
 // landing validity
 const land=(up,dn,x,y)=>{const c=dn[y][x];return c==='.'||c==='2'?'ok':c==='#'?'die':'rej';};
 for(const [sx,sy] of cells(F0)){ const m0=exits(F0,sx,sy,false); if(m0.size<2) continue; // both hatches must be real options
  let total=0,info=[];
  for(const [k0,n0] of m0){const [x,y]=k0.split(',').map(Number); if(land(F0,F1,x,y)!=='ok'){info.push(k0+':X');continue;}
   const m1=exits(F1,x,y,false); let sub=0;
   for(const [k1,n1] of m1){const [u,v]=k1.split(',').map(Number); if(land(F1,F2,u,v)!=='ok') continue; const m2=exits(F2,u,v,true); let c=0; for(const [,n2] of m2) c+=n2; sub+=n1*c;}
   info.push(k0+':'+m1.size+'/'+sub); total+=n0*sub;}
  const bad=info.filter(s=>/\/0$/.test(s)).length; if(total>=1&&total<=8&&bad>0) out.push([total,JSON.stringify([...F0,'----',...F1,'----',...F2]),sx+','+sy,info.join(' ')]);}}
out.sort((a,b)=>a[0]-b[0]); console.log('total',out.length); out.slice(0,+process.env.TOP||15).forEach(r=>console.log(r.join('  ')));
