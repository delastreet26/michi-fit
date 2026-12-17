// fast upper-floor solver: grid with '.', '#', 'X', 'T'(ice hatch = first arg coords), 'P' player hatch, 'I' ice
// counts paths: start anywhere '.', must push ice into ice-hatch, cover all floor, end stepping on P
function solve(g){const H=g.length,W=g[0].length;const D=[[0,-1],[1,0],[0,1],[-1,0]];
 let ice0=-1,cells=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=g[y][x];if(c==='I'){ice0=y*W+x;}if(c==='.'||c==='I')cells.push(y*W+x);}
 const at=(x,y)=>x<0||y<0||x>=W||y>=H?'#':g[y][x];const need=cells.length;const res={};
 function dfs(p,vis,cnt,ice,s){ // p current
  for(const[dx,dy]of D){const x=p%W+dx,y=(p/W|0)+dy;const c=at(x,y);const q=y*W+x;
   if(c==='P'){ if(cnt===need&&ice===-2){res[s]=(res[s]||0)+1;} continue;}
   if(c!=='.'&&c!=='I')continue; if(vis.has(q))continue;
   let nice=ice;
   if(q===ice){ // push
     let cx=x,cy=y,fell=false,moved=false;
     for(;;){const nx=cx+dx,ny=cy+dy;const nc=at(nx,ny);const ni=ny*W+nx;
       if(nc==='T'){fell=true;break;} if((nc==='.'||nc==='I')&&!vis.has(ni)&&ni!==p){cx=nx;cy=ny;moved=true;continue;} break;}
     if(fell) nice=-2; else if(moved) nice=cy*W+cx; else continue;
   }
   vis.add(q);dfs(q,vis,cnt+1,nice,s);vis.delete(q);}}
 for(const s of cells){ if(s===ice0) continue; dfs(s,new Set([s]),1,ice0,s%W+','+(s/W|0)); }
 return res;}
module.exports={solve};
if(require.main===module){console.log(JSON.stringify(solve(JSON.parse(process.argv[2]))));}
