
// LOGIC START
const LEVELS = [
  {"name": "Primer paso", "tip": "Desliza para moverte. Pisa todas las baldosas y baja.", "map": ["S..", "##.", "E.."], "par": 30},
  {"name": "Rodeo", "tip": "Las baldosas se hunden al salir de ellas. No te encierres.", "map": ["S...", "....", ".E.."], "par": 30},
  {"name": "El destello", "tip": "¿Ves un destello en la pared? Las gemas son opcionales.", "map": ["...#", "S..#", "..$$", "...E"], "par": 30},
  {"name": "Dos pisadas", "tip": "La baldosa con dos marcas aguanta dos pisadas.", "map": ["ES.##", ".X.##", "..2..", "##.X.", "##..."], "par": 30},
  {"name": "La encrucijada", "tip": "Cuatro caminos y un solo cruce.", "map": [".S...", ".X.X.", ".#2..", ".X.X.", "...E."], "par": 30},
  {"name": "Columnas", "tip": "Rodea los pilares sin dejarte ninguna baldosa.", "map": ["S.X..", "..X..", ".....", "..X..", "..X.E"], "par": 30},
  {"name": "Dirección única", "tip": "Las flechas solo se cruzan en su sentido.", "map": ["...S", "..>.", "E...", "...."], "par": 30},
  {"name": "Contracorriente", "tip": "Dos flechas que se miran. ¿Por cuál empiezas?", "map": ["..S..", ".>...", ".....", "...<.", "....E"], "par": 30},
  {"name": "Doble sentido", "tip": "Una baldosa doble pegada a una flecha.", "map": [".E...", "..2>.", ".....", ".X...", "...S."], "par": 30},
  {"name": "Jefe de oficinas", "tip": "Dos pasadizos y una salida al lado. El orden lo es todo.", "map": ["...$$", ".X...", "E.2>.", "S..X.", "$$..."], "par": 30},
  {"name": "Pista de hielo", "tip": "El hielo te hace resbalar hasta la primera baldosa que no es hielo.", "map": ["SE.#", "....", ".===", "...."], "par": 30},
  {"name": "Una más allá", "tip": "Mira bien dónde termina el hielo antes de pisarlo.", "map": ["....", ".==.", "#...", "#.SE"], "par": 30},
  {"name": "Cruce helado", "tip": "Por dónde entras en la cruz decide dónde sales.", "map": [".=..E", ".=...", "====S", ".=...", ".=..#"], "par": 30},
  {"name": "Ida y vuelta", "tip": "El hielo no se rompe: puedes cruzarlo tantas veces como quieras.", "map": ["S#...", "=....", "====.", "E...."], "par": 30},
  {"name": "Bloque y llama", "tip": "Empuja el bloque contra el fuego para apagarlo.", "map": ["....E", ".==F.", "...I.", "...S#"], "par": 30},
  {"name": "Carambola", "tip": "Lanza un bloque contra el otro: el que choca se para y el otro sale disparado.", "map": [".I.IF", ".....", ".....", "#.SE."], "par": 30},
  {"name": "Patinaje", "tip": "Los bloques también resbalan sobre el hielo.", "map": [".....", ".I..S", ".=..#", ".=.#E", ".=.F."], "par": 30},
  {"name": "Tres en fila", "tip": "Tres bloques en fila. ¿Por cuál empiezas?", "map": ["..S....", ".I.I.IF", "...#.E."], "par": 30},
  {"name": "Escarcha", "tip": "Algo brilla entre el hielo.", "map": ["S..E.", ".==$.", "...$#", ".===.", "....."], "par": 30},
  {"name": "Cámara frigorífica", "tip": "Cruz de hielo, dos bloques y una llama.", "map": ["#=.$EF", "===$.I", ".=....", "..S.I.", "......"], "par": 30},
  {"name":"La llave","tip":"Primero el cofre, después el candado.","map":[".....","C#E..",".##L.","....S"],"par":35},
  {"name":"El archivo","tip":"Cofre, candado, doble y un pasadizo escondido.","map":["..C..","....S","E..2.","$$XL.","###.."],"par":40},
  {"name":"Charco","tip":"Rellena el agua con el hielo para crear una baldosa.","map":["~.I..",".E##.","...#.","...S."],"par":35},
  {"name":"Compuertas","tip":"Las rejas se abren al pisar el interruptor rojo.","map":[".....","..E#.",".G##.","oG##.","S...."],"par":40},
  {"name":"Cámara acorazada","tip":"Interruptor, cofre y candado. El orden importa.","map":["G.#$E","...$.",".L..G",".o..C","...S."],"par":40},
  {"name": "Corriente", "tip": "Un rayo corta el paso. Camina contra la palanca para apagarlo.", "map": ["...Z", "....", "..#.", ".EKS"], "em": ["L0"], "par": 40},
  {"name": "Cortocircuito", "tip": "Dos rayos y una palanca: cuando uno se apaga, el otro se enciende.", "map": ["#...E", "S...Z", "..K..", "Z...."], "em": ["L1", "R0"], "par": 40},
  {"name":"Pasillo doble","tip":"Dos baldosas dobles juntas. ¿Cómo pasas dos veces por cada una?","map":[".22..","..S..","#XX..",".E...","....."],"par":45},
  {"name": "Hielo eléctrico", "tip": "Este rayo no se apaga. Pero un bloque de hielo lo corta.", "map": ["#..E.", ".IS..", ".....", "Z...."], "em": ["R2"], "par": 40},
  {"name":"Inundación","tip":"El cofre está lejos y el agua en medio.","map":[".....","I$$E.","~#..S",".L...",".....","..C.."],"par":50},
  {"name":"Calderas","tip":"Fuego, rejas y una baldosa doble.","map":["##F...","$$I2..","EG..S.","G.....","o....."],"par":50},
  {"name": "Generador", "tip": "Un rayo que se apaga, otro que no, y un charco.", "map": ["KS~..", ".I...", ".....", ".....", "ZE.#Z"], "em": ["R0", "U2"], "par": 40},
  {"name":"Dos bloques","tip":"Dos hielos, dos fuegos, un solo camino.","map":["FI..$#",".F..$#","...SX#",".I...E","......"],"par":45},
  {"name":"Doble llave","tip":"Dos cofres, dos candados. Cualquier llave abre cualquier candado.","map":["..C.$#","C2.S$#","....##","....##",".LEL##"],"par":40},
  {"name":"Esclusas","tip":"Dos charcos y dos compuertas.","map":["....GE",".S.I.~",".I...G","......","~...o."],"par":55},
  {"name": "Alta tensión", "tip": "Cuenta las veces que cambias la palanca.", "map": [".....", "....E", "..KS.", ".....", "#Z..Z"], "em": ["U1", "U0"], "par": 40},
  {"name":"Deshielo","tip":"Un hielo apaga, el otro construye.","map":["F..I..","......","EX....","##S...","#$.2I.","#$..~."],"par":55},
  {"name": "Sala de control", "tip": "Rayos, fuego y un bloque de hielo en la misma sala.", "map": ["X...Z", ".F#..", "EI.K.", "S....", "....Z"], "em": ["L1", "U0"], "par": 40},
  {"name":"El almacén","tip":"Planea el hielo antes de abrir el cofre.","map":["####EF","####$.","L.S#$.",".2C#..",".I...I","..~..."],"par":45},
  {"name": "Laberinto vivo", "tip": "Tres rayos. La línea de puntos te dice cuáles vienen.", "map": ["Z...Z#", "..K...", ".#..#.", ".#....", "SE...Z"], "em": ["R0", "D1", "L1"], "par": 40},
  {"name": "El fondo", "tip": "La última planta. Fuego, hielo y dos rayos.", "map": ["ZF.S.", ".....", "EI...", "Z.#K.", "#...."], "em": ["R1", "R0"], "par": 40}
];
// LOGIC CORE
const DIRS=[[0,-1],[1,0],[0,1],[-1,0]];
const T={VOID:0,FLOOR:1,FIRE:2,LOCK:3,CHEST:4,SWITCH:5,GATE:6,EXIT:7,PILLAR:8,WATER:9,LEVER:10,ELEC:11,SECRET:12,ARROW:13,EMIT:14,ICEFLOOR:15};
const REQ=new Set([T.FLOOR,T.FIRE,T.LOCK,T.CHEST,T.SWITCH,T.GATE,T.ARROW]);
const ARROWS={'^':0,'>':1,'v':2,'<':3};
function parseLevel(def){
  const rows=def.map, H=rows.length, W=Math.max(...rows.map(r=>r.length));
  const type=new Uint8Array(W*H), r=new Uint8Array(W*H), grp=new Uint8Array(W*H), adir=new Int8Array(W*H).fill(-1), ice=[], em=[];
  let start=-1, exit=-1, gemsTotal=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const ch=rows[y][x]||'#', i=y*W+x;
    switch(ch){
      case '.': type[i]=T.FLOOR; r[i]=1; break;
      case '2': type[i]=T.FLOOR; r[i]=2; break;
      case 'S': type[i]=T.FLOOR; r[i]=0; start=i; break;
      case 'E': type[i]=T.EXIT; exit=i; break;
      case 'I': type[i]=T.FLOOR; r[i]=1; ice.push(i); break;
      case 'F': type[i]=T.FIRE; r[i]=1; break;
      case 'L': type[i]=T.LOCK; r[i]=1; break;
      case 'C': type[i]=T.CHEST; r[i]=1; break;
      case 'o': type[i]=T.SWITCH; r[i]=1; break;
      case 'G': type[i]=T.GATE; r[i]=1; break;
      case 'X': type[i]=T.PILLAR; break;
      case '~': type[i]=T.WATER; break;
      case 'K': type[i]=T.LEVER; break;
      case 'Z': type[i]=T.EMIT; em.push(i); break;
      case '=': type[i]=T.ICEFLOOR; break;
      case '$': type[i]=T.SECRET; r[i]=1; gemsTotal++; break;
      case '^': case '>': case 'v': case '<': type[i]=T.ARROW; r[i]=1; adir[i]=ARROWS[ch]; break;
    }
  }
  // emitters: def.em lists "<dir><group>" for each Z in reading order (dir URDL, group 0/1 = lever side, 2 = always on)
  const ems=em.map((i,k)=>{const c=(def.em||[])[k]||'R2';return {i,d:'URDL'.indexOf(c[0]),g:+c[1]};});
  return {W,H,start,exit,grp,adir,ems,gemsTotal,def,init:{p:start,type,r,ice,keys:0,sw:false,ph:0,gems:0,win:false}};
}
function cloneState(s){return {p:s.p,type:s.type.slice(),r:s.r.slice(),ice:s.ice.slice(),keys:s.keys,sw:s.sw,ph:s.ph,gems:s.gems,win:s.win,dead:s.dead};}
// a tile covered by a resting ice block doesn't need to be stepped
function remaining(s){let n=0;for(let i=0;i<s.r.length;i++) if(s.r[i]>0&&REQ.has(s.type[i])&&s.ice.indexOf(i)<0) n++; return n;}
// beams: each emitter shoots a ray until a pillar, lever, emitter, gate, lock, chest, ice block or the edge
const BEAM_STOP=new Set([T.PILLAR,T.LEVER,T.EMIT,T.GATE,T.LOCK,T.CHEST]);
function beams(L,s,all){
  const out=[];
  for(const e of L.ems){
    const on=e.g===2||e.g===s.ph; if(!on&&!all) continue;
    const cells=[]; let x=e.i%L.W, y=(e.i/L.W)|0;
    for(;;){x+=DIRS[e.d][0]; y+=DIRS[e.d][1];
      if(x<0||y<0||x>=L.W||y>=L.H) break;
      const i=y*L.W+x; if(BEAM_STOP.has(s.type[i])||s.ice.indexOf(i)>=0) break; cells.push(i);}
    out.push({i:e.i,d:e.d,g:e.g,on,cells});
  }
  return out;
}
function zapped(L,s,i){if(!L.ems.length) return false; for(const b of beams(L,s)) if(b.cells.indexOf(i)>=0) return true; return false;}
function canEnter(L,s,i){
  const t=s.type[i];
  if(t===T.EXIT) return remaining(s)===0;
  if(t===T.ICEFLOOR) return true;
  if(t===T.FLOOR||t===T.CHEST||t===T.SWITCH||t===T.SECRET||t===T.ARROW) return s.r[i]>0;
  if(t===T.LOCK) return s.keys>0;
  return false;
}
// returns {s,ev} or null. When blocked for a reason worth explaining, sets tryMove.why
function tryMove(L,s,d){
  tryMove.why='';
  if(s.win||s.dead) return null;
  const x=s.p%L.W, y=(s.p/L.W)|0, dx=DIRS[d][0], dy=DIRS[d][1];
  const nx=x+dx, ny=y+dy;
  if(nx<0||ny<0||nx>=L.W||ny>=L.H) return null;
  if(s.type[s.p]===T.ARROW&&L.adir[s.p]!==d){tryMove.why='arrowOut';return null;}
  let ni=ny*L.W+nx; const n=cloneState(s), ev=[];
  if(n.type[ni]===T.ARROW&&n.r[ni]>0&&L.adir[ni]!==d&&n.ice.indexOf(ni)<0){tryMove.why='arrowIn';return null;}
  if(n.type[ni]===T.LEVER){
    n.ph=1-n.ph;
    if(zapped(L,n,n.p)){tryMove.why='zap';return null;}
    ev.push({k:'lever',i:ni}); return {s:n,ev};
  }
  const k=n.ice.indexOf(ni);
  if(k>=0){
    const moved=slideIce(L,n,k,dx,dy,ev);
    if(!moved){tryMove.why='ice';return null;}
    if(n.ice[k]===ni){ // our block stayed put but knocked another one away
      if(zapped(L,n,n.p)){tryMove.why='zap';return null;}
      return {s:n,ev};
    }
  }
  if(!canEnter(L,n,ni)){
    const t=n.type[ni];
    tryMove.why=t===T.EXIT?'exit':t===T.LOCK?'lock':t===T.GATE?'gate':t===T.FIRE?'fire':t===T.WATER?'water':'';
    return null;
  }
  if(zapped(L,n,ni)){tryMove.why='beam';return null;}
  if(n.type[ni]===T.ICEFLOOR){
    // slide across the ice until the first non-ice tile; a hole there means a fall
    let c=ni;
    for(;;){
      const cx=c%L.W+dx, cy=((c/L.W)|0)+dy;
      if(cx<0||cy<0||cx>=L.W||cy>=L.H) break;
      const ti=cy*L.W+cx, tt=n.type[ti];
      if(n.ice.indexOf(ti)>=0||zapped(L,n,ti)) break;
      if(tt===T.ICEFLOOR){c=ti;continue;}
      if(tt===T.VOID||(n.r[ti]===0&&(tt===T.FLOOR||tt===T.SWITCH||tt===T.ARROW||tt===T.SECRET))){
        ev.push({k:'step',from:s.p,to:ti}); ev.push({k:'fall',i:ti}); n.p=ti; n.dead=true; return {s:n,ev};}
      if(canEnter(L,n,ti)&&!(tt===T.ARROW&&L.adir[ti]!==d)){c=ti;}
      break;
    }
    if(n.type[c]===T.ICEFLOOR){ev.push({k:'step',from:s.p,to:c});n.p=c;return {s:n,ev};}
    ni=c;
  }
  const t=n.type[ni];
  ev.push({k:'step',from:s.p,to:ni});
  if(t===T.EXIT){n.p=ni;n.win=true;ev.push({k:'win',i:ni});return {s:n,ev};}
  if(t===T.LOCK){n.keys--;n.type[ni]=T.FLOOR;ev.push({k:'unlock',i:ni});}
  n.r[ni]--;
  if(t===T.CHEST){n.keys++;n.type[ni]=T.FLOOR;ev.push({k:'key',i:ni});}
  if(t===T.SECRET){n.gems++;ev.push({k:'gem',i:ni});}
  if(t===T.SWITCH&&!n.sw){
    n.sw=true;
    for(let j=0;j<n.type.length;j++) if(n.type[j]===T.GATE){n.type[j]=T.FLOOR;ev.push({k:'gate',i:j});}
    ev.push({k:'switch',i:ni});
  }
  n.p=ni;
  return {s:n,ev};
}
// slides ice block k; a sliding block that hits another stops there and the other one shoots on (chains).
// returns true if anything moved
function slideIce(L,n,k,dx,dy,ev){
  const from=n.ice[k]; let c=from, end='', hit=false;
  for(;;){
    const cx=c%L.W+dx, cy=((c/L.W)|0)+dy;
    if(cx<0||cy<0||cx>=L.W||cy>=L.H) break;
    const ti=cy*L.W+cx, k2=n.ice.indexOf(ti);
    // only a block that is already sliding passes its momentum on; blocks that touch don't move
    if(k2>=0){ if(c!==from) hit=slideIce(L,n,k2,dx,dy,ev); break; }
    const tt=n.type[ti];
    if(tt===T.FIRE){c=ti;end='melt';break;}
    if(tt===T.WATER){c=ti;end='sink';break;}
    if(tt===T.ICEFLOOR||((tt===T.FLOOR||tt===T.SWITCH||tt===T.ARROW)&&n.r[ti]>0)){c=ti;continue;}
    break;
  }
  if(c===from) return hit;
  if(end==='melt'){n.ice[k]=-1;n.type[c]=T.FLOOR;ev.push({k:'melt',ice:k,from,to:c});}
  else if(end==='sink'){n.ice[k]=-1;n.type[c]=T.FLOOR;n.r[c]=1;ev.push({k:'sink',ice:k,from,to:c});}
  else{n.ice[k]=c;ev.push({k:'slide',ice:k,from,to:c});}
  return true;
}
function hasMove(L,s){for(let d=0;d<4;d++) if(tryMove(L,s,d)) return true; return false;}
// LOGIC END

/* =====================================================================
   Pixel renderer
   ===================================================================== */
const CELL=16, PADX=4, PADT=10, PADB=4;
const BIOMES=[
  {name:'OFICINAS',  stage:'#1d1636', top:'#ffd98a',hi:'#fff1c9',side:'#c98a4a',sideD:'#7d4f25',crack:'#b07a3f',pressed:'#e3b26a',dbl:'#ffb84d'},
  {name:'CÁMARAS FRÍAS', stage:'#0f2234', top:'#c7cfdf',hi:'#eef2fa',side:'#7b86a3',sideD:'#4a5470',crack:'#7f8aa6',pressed:'#a7b1c7',dbl:'#ffc56b'},
  {name:'ALMACÉN', stage:'#1b1a12', top:'#d9cfa8',hi:'#f6f0d8',side:'#8f7f4e',sideD:'#584b28',crack:'#9a8a58',pressed:'#bdb18a',dbl:'#ff9f5a'},
  {name:'EL NÚCLEO', stage:'#1e1030', top:'#d8c8ff',hi:'#f6f1ff',side:'#7c63c9',sideD:'#46368a',crack:'#7a64c4',pressed:'#b3a0ee',dbl:'#a98cff'},
];
const GROUP=['#4be3ff','#ffb03b','#ff4d6a'];
const off=document.createElement('canvas'); let o=off.getContext('2d');
function P(x,y,w,h,c){o.fillStyle=c;o.fillRect(x|0,y|0,w,h);}
function spr(x,y,rows,pal,flip){
  for(let j=0;j<rows.length;j++){const row=rows[j];for(let i=0;i<row.length;i++){const ch=row[i];if(ch==='.')continue;
    P(x+(flip?row.length-1-i:i),y+j,1,1,pal[ch]);}}
}
const SPR={
  flame:["...r....","...rr...","..rro...","..roor..",".rooyr..",".royyor.",".royyor.","..ryyr..","...rr..."],
  chest:[".dddddddd.","dbbbbbbbbd","dbbbbbbbbd","ddddggdddd","dbbbggbbbd","dbbbbbbbbd","dbbbbbbbbd",".dddddddd."],
  lock:["..kkkk..",".k....k.",".k....k.","kkkkkkkk","kggggggk","kggkkggk","kggkkggk","kggggggk","kkkkkkkk"],
  gem:["...w...","..wpp..",".wpppP.","wppppPP",".pppPP.","..pPP..","...P..."],
  arrow:["kkkkk",".kkk.","..k.."],
};
let B=BIOMES[0];
function slab(x,y,top,hi,side,sideD){
  P(x+1,y+1,14,11,top); P(x+1,y+1,14,1,hi); P(x+1,y+2,1,10,hi);
  P(x+1,y+12,14,2,side); P(x+1,y+14,14,1,sideD);
}
function cracks(x,y,c,heavy){
  P(x+4,y+3,1,1,c);P(x+5,y+4,1,1,c);P(x+6,y+5,1,1,c);P(x+7,y+5,2,1,c);P(x+9,y+6,1,1,c);P(x+6,y+6,1,2,c);
  if(heavy){P(x+10,y+3,1,2,c);P(x+11,y+8,1,1,c);P(x+12,y+9,1,1,c);P(x+4,y+9,2,1,c);P(x+3,y+10,1,1,c);}
}
function drawPlayer(x,y,face,t,blink){
  const oc='#e8764f', h='#ffa784', d='#b0502f', k='#1b1328', w='#fff6ea', cheek='#ff8f9c';
  const glow=Math.floor(t/350)%2? '#ffd75e':'#fff3b0';
  P(x+7,y+0,2,2,glow); P(x+8,y+2,1,2,d);
  P(x+4,y+4,8,1,oc); P(x+3,y+5,10,7,oc); P(x+4,y+12,8,1,oc);
  P(x+4,y+5,3,1,h); P(x+4,y+6,1,2,h);
  P(x+12,y+6,1,5,d); P(x+4,y+12,8,1,d); P(x+11,y+11,1,1,d);
  const ex=[0,1,0,-1][face], ey=face===2?1:0;
  if(blink){P(x+5+ex,y+8+ey,2,1,k);P(x+9+ex,y+8+ey,2,1,k);}
  else{P(x+5+ex,y+7+ey,2,2,k);P(x+9+ex,y+7+ey,2,2,k);P(x+5+ex,y+7+ey,1,1,w);P(x+9+ex,y+7+ey,1,1,w);}
  P(x+4,y+10,1,1,cheek);P(x+11,y+10,1,1,cheek);
  P(x+4,y+13,2,1,d);P(x+10,y+13,2,1,d);
}
function drawIce(x,y){
  // a raised, translucent cube: shadow, front face, top face, outline and glints
  o.globalAlpha=.35; P(x+2,y+13,13,2,'#06121c'); o.globalAlpha=1;
  P(x+1,y-5,14,19,'#1d5a80');                     // outline
  P(x+2,y+4,12,9,'#5fb8e6'); P(x+2,y+10,12,3,'#3f93c4'); // front face
  P(x+2,y-4,12,8,'#d4f5ff'); P(x+3,y-3,10,6,'#b7eafc'); // top face
  P(x+2,y-4,12,1,'#ffffff'); P(x+2,y-4,1,8,'#ffffff');  // top rim light
  P(x+2,y+4,12,1,'#eafbff');                      // edge between faces
  P(x+4,y-2,3,1,'#ffffff'); P(x+4,y-1,1,1,'#ffffff');   // top glint
  P(x+4,y+6,1,4,'#bfefff'); P(x+5,y+6,1,2,'#bfefff'); P(x+11,y+7,1,3,'#8fd6f5'); // front glints
  P(x+13,y+5,1,8,'#2f7fae');                      // right side shade
}
function drawIceFloor(x,y,t,i){
  P(x+1,y+1,14,13,'#7fd3f5'); P(x+1,y+1,14,1,'#e6fbff'); P(x+1,y+13,14,1,'#3d97c7'); P(x+1,y+14,14,1,'#2a6f99');
  P(x+2,y+2,12,10,'#a6e6fb');
  for(const [ox,oy,l] of [[3,9,4],[8,5,5],[10,10,3]]) for(let k=0;k<l;k++) P(x+ox+k,y+oy-k,1,1,'#ffffff');
  const f=(Math.floor(t/150)+i*7)%30; if(f<3) P(x+4+((i*5)%8),y+3+((i*3)%6),1,1,'#ffffff');
}
function drawExit(x,y,t,open){
  if(open){
    const c=Math.floor(t/200)%2?'#ffd75e':'#e8764f';
    P(x+1,y+1,14,14,c); P(x+2,y+2,12,12,'#07050d');
    spr(x+5,y+6+(Math.floor(t/250)%2),SPR.arrow,{k:'#ffd75e'});
  }else{
    slab(x,y,'#7a5536','#9b7049','#4b321d','#2e1f12');
    P(x+3,y+3,10,1,'#4b321d');P(x+3,y+10,10,1,'#4b321d');
    for(let k=0;k<7;k++){P(x+4+k,y+4+k,1,1,'#4b321d');P(x+11-k,y+4+k,1,1,'#4b321d');}
  }
}
function drawLever(x,y,ph){
  P(x+4,y+11,8,3,'#4a4563'); P(x+4,y+11,8,1,'#6c6687');
  for(let k=0;k<6;k++){const sx=ph===0? x+8-Math.floor(k/2): x+7+Math.floor(k/2); P(sx,y+10-k,1,1,'#c9c3e0');}
  const kx=ph===0? x+4: x+9; P(kx,y+2,3,3,GROUP[ph]); P(kx,y+2,1,1,'#ffffff');
}
function drawEmitter(x,y,d,g,on,t){
  const c=GROUP[g];
  P(x+2,y-3,12,16,'#3a3552'); P(x+2,y-3,12,3,'#6f6892'); P(x+2,y-3,12,1,'#9a93bd');
  P(x+3,y,1,12,'#544d73'); P(x+13,y,1,12,'#221e35'); P(x+2,y+13,12,1,'#15121f');
  // lens on the side it fires to
  const lc=on?c:'#2a2640', L2=on?'#ffffff':'#3a3552';
  const pos=[[6,-3,4,2],[12,3,2,5],[6,10,4,3],[2,3,2,5]][d];
  P(x+pos[0],y+pos[1],pos[2],pos[3],lc);
  if(on&&Math.floor(t/140)%2) P(x+pos[0]+(pos[2]>2?1:0),y+pos[1]+(pos[3]>2?1:0),1,1,L2);
  // group dot on top
  P(x+7,y+3,2,2,on?c:'#5a5478');
}
function drawBeam(b,t){
  const c=GROUP[b.g], horiz=b.d===1||b.d===3;
  if(!b.on){ // faint dotted preview
    o.globalAlpha=.45;
    for(const i of b.cells){const X=(i%L.W)*CELL, Y=((i/L.W)|0)*CELL;
      for(let k=1;k<16;k+=4){ if(horiz) P(X+k,Y+7,2,1,c); else P(X+7,Y+k,1,2,c);} }
    o.globalAlpha=1; return;
  }
  for(const i of b.cells){const X=(i%L.W)*CELL, Y=((i/L.W)|0)*CELL;
    o.globalAlpha=.35; if(horiz) P(X,Y+4,16,7,c); else P(X+4,Y,8,16,c); o.globalAlpha=1;
    if(horiz){P(X,Y+6,16,3,c); P(X,Y+7,16,1,'#ffffff');} else {P(X+6,Y,3,16,c); P(X+7,Y,1,16,'#ffffff');}
    // crackle
    const f=Math.floor(t/70+i*7)%16;
    if(horiz){P(X+f,Y+5,1,1,'#ffffff');P(X+((f+7)%16),Y+9,1,1,c);} else {P(X+5,Y+f,1,1,'#ffffff');P(X+9,Y+((f+7)%16),1,1,c);}
  }
  // sparks where it hits
  const last=b.cells.length?b.cells[b.cells.length-1]:b.i, X=(last%L.W)*CELL+8+DIRS[b.d][0]*8, Y=((last/L.W)|0)*CELL+7+DIRS[b.d][1]*8;
  if(b.cells.length) for(let k=0;k<3;k++){const a=(t/60+k*2.1); P(X+Math.round(Math.cos(a)*2),Y+Math.round(Math.sin(a*1.3)*2),1,1,k?c:'#ffffff');}
}
function drawWater(x,y,t,i){
  P(x,y+1,16,14,'#2457c9'); P(x,y+1,16,2,'#3b74e6');
  const f=Math.floor(t/280);
  for(let k=0;k<3;k++){P(x+((k*6+f+i*3)%13)+1,y+5+k*3,3,1,'#7fb1ff');}
}
function drawPillar(x,y){
  P(x+2,y-6,12,20,'#4b4468'); P(x+2,y-6,12,4,'#8d86b3'); P(x+2,y-6,12,1,'#b3adda');
  P(x+3,y-2,2,15,'#6c6590'); P(x+12,y-2,1,15,'#2f2a46'); P(x+2,y+13,12,1,'#221e35');
}
function drawSwitch(x,y,pressed){
  P(x+4,y+6,8,4,'#3a2a2a');
  if(pressed){P(x+5,y+7,6,2,'#5ef2a0');}
  else{P(x+5,y+4,6,4,'#ff4d5e');P(x+5,y+4,6,1,'#ff9aa5');}
}
function drawGate(x,y){
  slab(x,y,'#2b2540','#3d3658','#1a1528','#0f0c19');
  for(const k of [4,7,10]) P(x+k,y+2,2,9,'#8d86ab');
  P(x+3,y+5,10,1,'#8d86ab');
}
function drawSecret(x,y,t,i,revealed){
  if(!revealed){
    const f=(Math.floor(t/120)+i*13)%28;
    if(f<2){P(x+7,y+6,1,1,'#ffffff');if(f===1){P(x+6,y+6,3,1,'#d7fff3');P(x+7,y+5,1,3,'#d7fff3');}}
    return;
  }
  slab(x,y,'#3a3058','#4f4475','#251e3c','#151124');
  cracks(x,y,'#251e3c',false);
}
function drawArrow(x,y,d,col){
  // 7x7 chevron arrow centred on the tile face, drawn for "up" then rotated by index
  const pts=[[3,0],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[4,2],[5,2],[0,3],[1,3],[2,3],[3,3],[4,3],[5,3],[6,3],[2,4],[3,4],[4,4],[2,5],[3,5],[4,5],[2,6],[3,6],[4,6]];
  for(const [px,py] of pts){let qx=px,qy=py;
    if(d===1){qx=6-py;qy=px;} else if(d===2){qx=px;qy=6-py;} else if(d===3){qx=py;qy=px;}
    P(x+4+qx,y+3+qy,1,1,col);}
}
function drawGem(x,y,t){spr(x+5,y+3+(Math.floor(t/300)%2),SPR.gem,{w:'#ffffff',p:'#5ef2c5',P:'#1f9e80'});}

/* =====================================================================
   Save / daily unlock
   ===================================================================== */
const STORE='torre-baldosas-v2';
const today=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/864e5);};
let save={firstDay:today(),done:{},streak:0,lastWinDay:null,creator:false,sound:true,music:true,seen:[]};
try{const raw=localStorage.getItem(STORE); if(raw) save=Object.assign(save,JSON.parse(raw));}catch(e){}
// old saves used the floor number as key: move them to the level name
{const d=save.done,nd={};for(const k in d){ if(/^\d+$/.test(k)){const l=LEVELS[+k]; if(l&&!nd[l.name]) nd[l.name]=d[k];} else nd[k]=d[k]; } save.done=nd;}
function persist(){try{localStorage.setItem(STORE,JSON.stringify(save));}catch(e){}}
persist();
const FREE_START=3;
const NO_DAY_LIMIT=true; // modo pruebas: sin límite diario
function openByDay(){return (save.creator||NO_DAY_LIMIT)?LEVELS.length:Math.min(LEVELS.length,today()-save.firstDay+FREE_START);}
// progress is keyed by level name, so inserting new floors never shifts it
const lvKey=i=>LEVELS[i].name;
const doneOf=i=>save.done[lvKey(i)];
function isOpen(i){return i<openByDay()&&(i===0||!!doneOf(i-1)||save.creator);}
function msToMidnight(){const d=new Date(),m=new Date(d);m.setHours(24,0,0,0);return m-d;}
function fmtHMS(ms){const s=Math.max(0,Math.floor(ms/1000));return String(Math.floor(s/3600)).padStart(2,'0')+':'+String(Math.floor(s/60)%60).padStart(2,'0')+':'+String(s%60).padStart(2,'0');}
function streakNow(){ if(save.lastWinDay==null) return 0; return today()-save.lastWinDay<=1?save.streak:0; }
const floorLabel=i=>'-'+(i+1);
const biomeOf=i=>BIOMES[Math.min(BIOMES.length-1,Math.floor(i/10))];

/* =====================================================================
   Screens
   ===================================================================== */
const $=id=>document.getElementById(id);
function show(id){$('mapScreen').hidden=id!=='map';$('gameScreen').hidden=id!=='game'; if(id!=='game') MUS.stop(true);}

function miniSprite(c,fn){const old=o;o=c.getContext('2d');o.clearRect(0,0,c.width,c.height);fn();o=old;}
miniSprite($('logoSprite'),()=>drawPlayer(0,1,2,0,false));

let creatorTaps=0;
$('logoTitle').addEventListener('click',()=>{ if(++creatorTaps>=5){creatorTaps=0;save.creator=!save.creator;persist();renderMap();toast(save.creator?'Modo creador: todas las plantas abiertas':'Modo creador desactivado');}});

function renderMap(){
  let stars=0,gems=0; LEVELS.forEach((_,i)=>{const d=doneOf(i); if(d){stars+=d.stars||0;gems+=d.gems||0;}});
  $('cStars').textContent=stars; $('cGems').textContent=gems; $('cStreak').textContent=streakNow();
  const tin=$('towerIn'); [...tin.querySelectorAll('.band')].forEach(n=>n.remove());
  const X=[50,22,50,78];
  const openN=openByDay(); let curIdx=-1;
  for(let i=0;i<LEVELS.length;i++) if(isOpen(i)&&!doneOf(i)){curIdx=i;break;}
  let band=null;
  for(let i=0;i<LEVELS.length;i++){
    if(i%10===0){band=document.createElement('div');band.className='band';
      const bl=document.createElement('div');bl.className='bandLbl';
      bl.textContent=biomeOf(i).name+' · '+floorLabel(i)+' A '+floorLabel(Math.min(LEVELS.length,i+10)-1);
      band.appendChild(bl); tin.appendChild(band);}
    const row=document.createElement('div'); row.className='row';
    const b=document.createElement('button'); b.type='button'; b.className='node';
    b.style.left=X[i%4]+'%';
    const d=doneOf(i), open=isOpen(i);
    b.innerHTML='<span>'+floorLabel(i)+'</span>';
    if(d){b.classList.add('done');const st=document.createElement('span');st.className='st';st.textContent='★'.repeat(d.stars)+'☆'.repeat(3-d.stars);b.appendChild(st);}
    if(i===curIdx) b.classList.add('cur');
    if(!open){
      b.classList.add('locked'); b.disabled=true; b.innerHTML='<span>🔒</span>';
      if(i>=openN){const w=document.createElement('span'); w.className='when'; const days=i-openN+1; w.textContent=days===1?'mañana':'en '+days+' días'; b.appendChild(w);}
    }
    b.setAttribute('aria-label','Planta '+floorLabel(i)+(open?'':' (cerrada)'));
    if(open) b.onclick=()=>startLevel(i);
    if(i===curIdx){
      const c=document.createElement('canvas');c.width=c.height=16;c.className='me';miniSprite(c,()=>drawPlayer(0,1,2,0,false));b.appendChild(c);
    }
    row.appendChild(b); band.appendChild(row);
  }
  requestAnimationFrame(drawPath);
  updateFoot();
  const target=tin.querySelector('.node.cur')||[...tin.querySelectorAll('.node.done')].pop();
  if(target) setTimeout(()=>{const tw=$('tower'),r=target.getBoundingClientRect(),r0=tw.getBoundingClientRect();tw.scrollTop+=r.top-r0.top-tw.clientHeight/2+33;},30);
}
function drawPath(){
  const tin=$('towerIn'), svg=$('pathSvg'), r0=tin.getBoundingClientRect();
  const pts=[...tin.querySelectorAll('.node')].map(n=>{const r=n.getBoundingClientRect();return [Math.round(r.left+r.width/2-r0.left),Math.round(r.top+r.height/2-r0.top)];});
  svg.setAttribute('viewBox','0 0 '+Math.round(r0.width)+' '+Math.round(r0.height));
  svg.style.height=Math.round(r0.height)+'px';
  svg.innerHTML='<polyline points="'+pts.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="#3a2f63" stroke-width="6" stroke-dasharray="2 12" stroke-linecap="round"/>';
}
function updateFoot(){
  const n=openByDay();
  const allDone=LEVELS.every((_,i)=>doneOf(i));
  let txt;
  if(save.creator) txt='Modo creador activo · todas las plantas abiertas';
  else if(n>=LEVELS.length) txt=allDone?'¡Has llegado al fondo de la torre! Pronto, más plantas.':'Todas las plantas están abiertas';
  else txt='Nueva planta cada día · la siguiente se abre en <b>'+fmtHMS(msToMidnight())+'</b>';
  $('mapFoot').innerHTML=txt;
}
setInterval(()=>{ if(!$('mapScreen').hidden) updateFoot(); const el=document.getElementById('nextCountdown'); if(el) el.textContent=fmtHMS(msToMidnight()); },1000);

/* =====================================================================
   Game state
   ===================================================================== */
const cv=$('cv'), ctx=cv.getContext('2d');
let L=null, S=null, hist=[], cur=0, moves=0, undos=0, attempts=0, attemptsLevel=-1;
let started=false, elapsed=0, lastT=0, playing=false, over=false;
let anim=null, iceAnim={}, crumbles=[], parts=[], flashes=[], queue=[], falling=null, shake=0, facing=2, revealed=new Set(), tipTimer=0;

function startLevel(i){
  closeModal();
  if(attemptsLevel!==i){attemptsLevel=i;attempts=0;} attempts++;
  cur=i; L=parseLevel(LEVELS[i]); B=biomeOf(i); MUS.start(BIOMES.indexOf(B),cur%10);
  document.documentElement.style.setProperty('--stage',B.stage);
  S=cloneState(L.init); hist=[]; moves=0; undos=0;
  started=false; elapsed=0; over=false; anim=null; iceAnim={}; crumbles=[]; parts=[]; flashes=[]; queue=[]; falling=null; facing=2;
  revealed=new Set(); reveal();
  $('badge').textContent=floorLabel(i);
  $('biomeLbl').textContent='PLANTA '+floorLabel(i)+' · '+B.name;
  $('lvName').textContent=LEVELS[i].name;
  setTip(LEVELS[i].tip||'');
  show('game'); layout(); hud();
  playing=true;
  const intro=newMechanic(i);
  if(intro) showIntro(intro);
}
function reveal(){
  const x=S.p%L.W,y=(S.p/L.W)|0;
  for(const [dx,dy] of DIRS){const nx=x+dx,ny=y+dy;if(nx>=0&&ny>=0&&nx<L.W&&ny<L.H)revealed.add(ny*L.W+nx);}
}
function hud(){
  $('left').textContent=remaining(S);
  $('gems').textContent=S.gems+'/'+L.gemsTotal; $('gemChip').hidden=L.gemsTotal===0;
  $('keys').textContent=S.keys; $('keyChip').hidden=!LEVELS[cur].map.some(r=>r.includes('C'));
  $('moveCount').textContent='👣 '+moves;
  $('bUndo').disabled=hist.length===0||over;
}
function fmt(sec){sec=Math.floor(sec);return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');}
let baseTip='';
function setTip(s,warn){
  if(!warn) baseTip=s;
  $('tip').textContent=s; $('tip').classList.toggle('warn',!!warn);
  clearTimeout(tipTimer);
  if(warn) tipTimer=setTimeout(()=>{$('tip').textContent=baseTip;$('tip').classList.remove('warn');},2600);
}
const WHY={zap:'El rayo te alcanzaría. Muévete antes de usar la palanca.',beam:'Hay un rayo. Apágalo con la palanca o córtalo con un bloque de hielo.',
  exit:'La trampilla se abre cuando hayas pisado todas las baldosas.',lock:'Necesitas una llave. Búscala en un cofre.',
gate:'Compuerta cerrada. Pisa el interruptor rojo.',
  fire:'Hay fuego. Empuja un bloque de hielo hasta él.',arrowIn:'Las flechas solo se cruzan en su dirección.',arrowOut:'Desde una flecha solo puedes seguir hacia donde apunta.',water:'Agua. Empuja un bloque de hielo dentro para cruzar.',ice:'El hielo no puede resbalar hacia ahí.'};

function act(d){
  if(over||!playing||falling||!$('modal').hidden) return;
  if(anim){if(!queue.length)queue.push(d);return;}
  const res=tryMove(L,S,d);
  facing=d;
  if(!res){shake=3;sfx('bump'); if(WHY[tryMove.why]) setTip(WHY[tryMove.why],true); queue=[]; return;}
  hist.push(S); if(hist.length>500) hist.shift();
  const prev=S; S=res.s; moves++;
  started=true;
  playEvents(prev,res.ev);
  reveal(); hud();
}
function undo(){
  if(!hist.length||over||falling) return;
  S=hist.pop(); moves=Math.max(0,moves-1); undos++; anim=null; iceAnim={}; crumbles=[]; queue=[];
  sfx('undo'); hud();
}
function restart(){ startLevel(cur); sfx('undo'); }

/* input */
let p0=null;
window.addEventListener('pointerdown',e=>{
  audioInit();
  if($('gameScreen').hidden||!$('modal').hidden) return;
  if(e.target.closest&&e.target.closest('button')) return;
  p0={x:e.clientX,y:e.clientY,id:e.pointerId,used:false};
});
// one swipe = one step. The step fires once the finger has travelled far enough;
// the rest of that gesture is ignored until the finger is lifted.
function swipe(e,final){
  if(!p0||p0.id!==e.pointerId||p0.used) return;
  const dx=e.clientX-p0.x, dy=e.clientY-p0.y, adx=Math.abs(dx), ady=Math.abs(dy), ad=Math.max(adx,ady);
  if(ad<(final?22:30)) return;
  if(Math.min(adx,ady)>ad*0.8) return; // too diagonal to tell
  p0.used=true;
  act(adx>ady?(dx>0?1:3):(dy>0?2:0));
}
window.addEventListener('pointermove',e=>swipe(e,false));
window.addEventListener('pointerup',e=>{swipe(e,true);p0=null;});
window.addEventListener('pointercancel',()=>{p0=null;});
window.addEventListener('keydown',e=>{
  if($('gameScreen').hidden||!$('modal').hidden) return;
  const m={ArrowUp:0,KeyW:0,ArrowRight:1,KeyD:1,ArrowDown:2,KeyS:2,ArrowLeft:3,KeyA:3};
  if(e.code in m){e.preventDefault();audioInit();act(m[e.code]);}
  else if(e.code==='KeyZ'||e.code==='Backspace'){e.preventDefault();undo();}
  else if(e.code==='KeyR') restart();
});
$('bUndo').onclick=undo;
// two toggles: music and sound effects, each on its own
function sndLabel(){
  $('bMusic').classList.toggle('off',!save.music); $('bMusic').setAttribute('aria-pressed',save.music);
  $('bSfx').classList.toggle('off',!save.sound); $('bSfx').textContent=save.sound?'🔊':'🔇'; $('bSfx').setAttribute('aria-pressed',save.sound);
}
$('bMusic').onclick=()=>{ audioInit(); save.music=!save.music;
  if(save.music) MUS.start(BIOMES.indexOf(B),cur%10); else MUS.stop();
  toast(save.music?'Música activada':'Música desactivada'); persist(); sndLabel(); };
$('bSfx').onclick=()=>{ audioInit(); save.sound=!save.sound; toast(save.sound?'Efectos activados':'Efectos desactivados'); persist(); sndLabel(); };
sndLabel(); };
sndLabel();
$('bRestart').onclick=restart;
$('bMap').onclick=()=>{playing=false;show('map');renderMap();};

/* events → effects */
const now=()=>performance.now();
const cxy=i=>[i%L.W,(i/L.W)|0];
function playEvents(prev,ev){
  const t=now();
  for(const e of ev){
    if(e.k==='step'){
      const [fx,fy]=cxy(e.from),[tx2,ty2]=cxy(e.to), dist=Math.abs(fx-tx2)+Math.abs(fy-ty2);
      anim={from:e.from,to:e.to,t0:t,dur:dist>1?120+dist*85:115,slide:dist>1};
      if(S.r[e.from]===0&&S.type[e.from]!==T.ICEFLOOR) crumbles.push({i:e.from,t0:t+50});
      if(dist>1) sfx('ice');
      sfx('step');
    }
    if(e.k==='slide'||e.k==='melt'||e.k==='sink'){
      const [ax,ay]=cxy(e.from),[bx,by]=cxy(e.to), dur=70+(Math.abs(ax-bx)+Math.abs(ay-by))*55;
      iceAnim[e.ice]={from:e.from,to:e.to,t0:t,dur,end:e.k};
      sfx('ice');
      if(e.k==='melt') setTimeout(()=>{burst(e.to,['#ffffff','#d9f6ff'],16,true);sfx('fizz');},dur);
      if(e.k==='sink') setTimeout(()=>{burst(e.to,['#7fb1ff','#ffffff'],14,false);sfx('splash');},dur);
    }
    if(e.k==='key'){burst(e.i,['#ffd75e','#fff3b0'],14);sfx('key');}
    if(e.k==='unlock'){burst(e.i,['#ffd75e','#c9c3e0'],10);sfx('unlock');}
    if(e.k==='gem'){burst(e.i,['#5ef2c5','#ffffff'],22);sfx('gem');shake=2;}
    if(e.k==='gate') flashes.push({i:e.i,t0:t});
    if(e.k==='switch'){sfx('switch');shake=5;}
    if(e.k==='lever'){sfx('lever');shake=3;burst(e.i,[GROUP[S.ph],'#ffffff'],10);}
    if(e.k==='win'){falling={t0:t+120};sfx('fall');}
    if(e.k==='fall'){falling={t0:t+(anim?anim.dur:0),dead:true};setTimeout(()=>sfx('fall'),anim?anim.dur:0);}
  }
  if(!S.win&&remaining(S)===0&&remaining(prev)>0){flashes.push({i:L.exit,t0:t});sfx('open');setTip('¡Trampilla abierta! Ve hacia ella.',true);}
  if(!S.win&&!S.dead&&!hasMove(L,S)){
    setTimeout(()=>{ if(over||S.win||hasMove(L,S)||$('gameScreen').hidden) return;
      sfx('fail'); try{navigator.vibrate&&navigator.vibrate(60);}catch(e){}
      modal(`<h2>Sin salida</h2><p class="sub">No puedes moverte. Deshaz el último paso o empieza la planta de nuevo.</p>
        <div class="btnrow"><button type="button" data-a="undo">↶ Atrás</button><button type="button" class="primary" data-a="restart">Reiniciar</button></div>`,
        {undo:()=>undo(),restart:()=>restart()});
    },450);
  }
}
function burst(i,cols,n,steam){
  const [x,y]=cxy(i);
  for(let k=0;k<n;k++){
    const a=Math.random()*Math.PI*2, sp=.4+Math.random()*1.3;
    parts.push({x:PADX+x*CELL+8,y:PADT+y*CELL+7,vx:Math.cos(a)*sp,vy:steam?-Math.abs(Math.sin(a))*sp-.3:Math.sin(a)*sp-.6,life:1,c:cols[k%cols.length]});
  }
}

/* win / fail */
function loseFall(){
  over=true; playing=false;
  sfx('fail'); try{navigator.vibrate&&navigator.vibrate(80);}catch(e){}
  modal(`<h2>¡Al vacío!</h2><p class="sub">Resbalaste por el hielo hasta un agujero. Al salir del hielo siempre acabas una baldosa más allá.</p>
    <div class="btnrow"><button type="button" class="primary" data-a="restart">Reiniciar</button></div>`,{restart:()=>restart()});
}
function winLevel(){
  over=true; playing=false; MUS.stop(true);
  const s2=undos===0, s3=L.gemsTotal?S.gems===L.gemsTotal:attempts===1;
  const stars=1+(s2?1:0)+(s3?1:0);
  const prev=doneOf(cur), first=!prev;
  save.done[lvKey(cur)]={stars:Math.max(prev?prev.stars:0,stars),best:prev&&prev.best!=null?Math.min(prev.best,moves):moves,gems:Math.max(prev?prev.gems||0:0,S.gems)};
  const d=today();
  if(save.lastWinDay!==d){save.streak=(save.lastWinDay===d-1?save.streak:0)+1;save.lastWinDay=d;}
  persist();
  sfx('win');
  const next=cur+1, hasNext=next<LEVELS.length, nextOpen=hasNext&&isOpen(next);
  const share=shareText(stars);
  const rows=[
    ['Superar la planta',true],
    ['Sin usar «Atrás»',s2],
    [L.gemsTotal?'Todas las gemas ('+S.gems+'/'+L.gemsTotal+')':'A la primera, sin reiniciar',s3],
  ];
  let nextBtn='';
  if(hasNext&&nextOpen) nextBtn=`<button type="button" class="primary" data-a="next">Bajar a la ${floorLabel(next)} ▼</button>`;
  else if(hasNext) nextBtn=`<button type="button" disabled>Siguiente en <span id="nextCountdown">${fmtHMS(msToMidnight())}</span></button>`;
  const st=streakNow();
  modal(`<h2>Planta ${floorLabel(cur)} superada</h2>
    <div class="stars" id="starRow"><span>⭐</span><span>⭐</span><span>⭐</span></div>
    <div class="starlist">${rows.map(r=>`<span class="${r[1]?'ok':'no'}">${r[1]?'★':'☆'}</span><span>${r[0]}</span>`).join('')}</div>
    <p class="sub">${moves} pasos · 🔥 racha de ${st} ${st===1?'día':'días'}${first?'':' · mejor: '+doneOf(cur).best+' pasos'}</p>
    <div class="btnrow"><button type="button" class="gold" data-a="share">Compartir</button>${nextBtn}</div>
    <div class="btnrow"><button type="button" data-a="retry">Repetir</button><button type="button" data-a="map">Mapa</button></div>
    ${!hasNext?'<p class="sub">Has llegado al fondo de la torre. Vuelve pronto: habrá más plantas.</p>':''}`,
    {share:()=>doShare(share),next:()=>startLevel(next),retry:()=>startLevel(cur),map:()=>{show('map');renderMap();}});
  [...document.querySelectorAll('#starRow span')].forEach((el,k)=>{ if(k<stars) setTimeout(()=>{el.classList.add('on');sfx('star'+k);},250+k*280); });
}
function timeOut(){
  over=true; playing=false; sfx('fail'); try{navigator.vibrate&&navigator.vibrate([60,40,60]);}catch(e){}
  modal(`<h2>Se acabó el tiempo</h2><p class="sub">Las baldosas vuelven a su sitio. Busca una ruta más rápida.</p>
    <div class="btnrow"><button type="button" data-a="map">Mapa</button><button type="button" class="primary" data-a="retry">Reintentar</button></div>`,
    {map:()=>{show('map');renderMap();},retry:()=>restart()});
}

/* share */
function shareText(stars){
  const g=[];
  for(let y=0;y<L.H;y++){let row='';for(let x=0;x<L.W;x++){const i=y*L.W+x,ty=L.init.type[i];
    row+= i===L.exit?'🚪': ty===T.SECRET?(S.r[i]===0?'💎':'⬛'): ty===T.VOID?'⬛': ty===T.PILLAR?'⬜': ty===T.LEVER?'🕹': ty===T.WATER?'🟦': ty===T.FIRE?'🔥': ty===T.EMIT?'⚡': ty===T.ICEFLOOR?'🧊': ty===T.ARROW?['⬆️','➡️','⬇️','⬅️'][L.adir[i]]:'🟧';}
    g.push(row);}
  const st=streakNow();
  return `Torre de Baldosas · Planta ${floorLabel(cur)}\n${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}  👣 ${moves}${L.gemsTotal?'  💎 '+S.gems+'/'+L.gemsTotal:''}\n${g.join('\n')}\n🔥 Racha: ${st} ${st===1?'día':'días'}`;
}
function doShare(text){
  const fallback=()=>{
    const card=$('card'); if(card.querySelector('textarea')) return;
    const ta=document.createElement('textarea'); ta.className='share'; ta.readOnly=true; ta.value=text;
    card.appendChild(ta); ta.focus(); ta.select();
    toast('Selecciona el texto y cópialo');
  };
  try{ navigator.clipboard.writeText(text).then(()=>toast('Resultado copiado. ¡Pégalo en tu chat!'),fallback); }catch(e){fallback();}
}

/* modal + toast */
function modal(html,actions){
  $('card').innerHTML=html; $('modal').hidden=false;
  $('card').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ const a=b.dataset.a; if(a!=='share') closeModal(); actions[a]&&actions[a](); });
}
function closeModal(){$('modal').hidden=true;}
let toastT=0;
function toast(s){const t=$('toast');t.textContent=s;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,2400);}

/* mechanic intros: shown the first time a level contains something new */
const MECH=[
  {k:'move',test:()=>true,title:'Pisa todas las baldosas',text:'Desliza el dedo para moverte. Cada baldosa se hunde cuando sales de ella. Cuando las hayas pisado todas, se abre la trampilla.',icon:()=>{slab(0,0,B.top,B.hi,B.side,B.sideD);drawPlayer(0,-2,2,0,false);}},
  {k:'$',test:m=>m.includes('$'),title:'Gemas escondidas',text:'Algunos huecos oscuros esconden una gema: fíjate en los destellos. No es obligatorio cogerlas, pero dan la tercera estrella.',icon:()=>{drawSecret(0,0,0,0,true);drawGem(0,0,0);}},
  {k:'2',test:m=>m.includes('2'),title:'Baldosa doble',text:'Aguanta dos pisadas. Tienes que pasar por ella dos veces.',icon:()=>{slab(0,0,B.dbl,B.hi,B.side,B.sideD);P(5,6,2,2,B.sideD);P(9,6,2,2,B.sideD);}},
  {k:'arrow',test:m=>/[\^<>v]/.test(m),title:'Flechas',text:'Una baldosa con flecha solo se cruza en esa dirección: entras y sales hacia donde apunta.',icon:()=>{slab(0,0,B.top,B.hi,B.side,B.sideD);drawArrow(0,0,1,'#e8764f');}},
  {k:'X',test:m=>m.includes('X'),title:'Pilares',text:'No se pueden pisar ni atravesar. El hielo también choca contra ellos.',icon:()=>drawPillar(0,4)},
  {k:'C',test:m=>m.includes('C'),title:'Cofres y candados',text:'Pisa el cofre para coger una llave. Con ella abres una baldosa con candado.',icon:()=>{slab(0,0,'#a9a3bf','#d6d1e6','#6c6687','#4a4563');spr(4,2,SPR.lock,{k:'#2b2540',g:'#ffd75e'});}},
  {k:'=',test:m=>m.includes('='),title:'Suelo de hielo',text:'Al pisarlo resbalas hasta la primera baldosa que no es hielo. El hielo no se rompe ni hace falta pisarlo, y puedes cruzarlo las veces que quieras. Cuidado: si al final hay un agujero, te caes.',icon:()=>drawIceFloor(0,0,0,0)},
  {k:'I2',test:m=>(m.match(/I/g)||[]).length>=2,title:'Choque de bloques',text:'Si un bloque que va resbalando choca con otro, se para en seco y el otro sale disparado en la misma dirección. Dos bloques pegados no se pueden empujar: hace falta espacio para coger impulso.',icon:()=>drawIce(0,2)},
  {k:'F',test:m=>m.includes('F'),title:'Hielo y fuego',text:'Empuja el hielo caminando contra él: resbala hasta chocar. Si llega al fuego, lo apaga y esa baldosa se puede pisar.',icon:()=>drawIce(0,0)},
  {k:'~',test:m=>m.includes('~'),title:'Agua',text:'No se puede pisar. Empuja un bloque de hielo dentro y se convierte en una baldosa más.',icon:()=>drawWater(0,0,0,0)},
  {k:'o',test:m=>m.includes('o'),title:'Interruptor',text:'Písalo para abrir todas las compuertas enrejadas.',icon:()=>{slab(0,0,B.top,B.hi,B.side,B.sideD);drawSwitch(0,0,false);}},
  {k:'Z',test:m=>m.includes('Z'),title:'Rayos',text:'Los emisores lanzan un rayo que no se puede cruzar. Las baldosas de debajo también hay que pisarlas: apaga el rayo con la palanca o córtalo con un bloque de hielo. La línea de puntos te enseña dónde aparecerá.',icon:()=>{slab(0,0,B.top,B.hi,B.side,B.sideD);P(0,6,16,3,GROUP[0]);P(0,7,16,1,'#ffffff');}},
  {k:'K',test:m=>m.includes('K'),title:'Palanca',text:'Camina contra ella para cambiar qué rayos están encendidos: los azules o los naranjas. Nunca la uses si el rayo que se enciende te va a alcanzar.',icon:()=>drawLever(0,0,0)},
];
function newMechanic(i){
  const m=LEVELS[i].map.join('');
  for(const mc of MECH) if(!save.seen.includes(mc.k)&&mc.test(m,LEVELS[i])) return mc;
  return null;
}
function showIntro(mc){
  save.seen.push(mc.k); persist();
  playing=false;
  modal(`<canvas class="icon" id="introIcon" width="16" height="16"></canvas><h2>${mc.title}</h2><p>${mc.text}</p>
    <button type="button" class="primary" data-a="ok">¡Entendido!</button>`,{ok:()=>{playing=true;const nx=newMechanic(cur);if(nx)showIntro(nx);}});
  miniSprite($('introIcon'),mc.icon);
}

/* =====================================================================
   Render loop
   ===================================================================== */
let scale=1, bx=0, by=0, dpr=1;
function layout(){
  const r=$('stage').getBoundingClientRect();
  dpr=Math.min(window.devicePixelRatio||1,3);
  cv.width=Math.max(1,Math.round(r.width*dpr)); cv.height=Math.max(1,Math.round(r.height*dpr));
  if(!L) return;
  off.width=L.W*CELL+PADX*2; off.height=L.H*CELL+PADT+PADB;
  const pad=8*dpr;
  const s=Math.min((cv.width-pad*2)/off.width,(cv.height-pad*2)/off.height);
  scale=s>=2?Math.floor(s):s;
  bx=Math.round((cv.width-off.width*scale)/2); by=Math.round((cv.height-off.height*scale)/2);
}
window.addEventListener('resize',()=>{layout(); if(!$('mapScreen').hidden) drawPath();});
const ease=u=>u<0?0:u>1?1:1-Math.pow(1-u,3);
function frame(t){
  const dt=lastT?Math.min(.1,(t-lastT)/1000):0; lastT=t;
  if(!$('gameScreen').hidden&&L) draw(t);
  requestAnimationFrame(frame);
}
function draw(t){
  o.clearRect(0,0,off.width,off.height);
  o.save(); o.translate(PADX,PADT);
  const blink=(t%3800)<130;
  for(let y=0;y<L.H;y++){
    for(let x=0;x<L.W;x++){
      const i=y*L.W+x, X=x*CELL, Y=y*CELL, ty=S.type[i], r=S.r[i], here=S.p===i;
      if(ty===T.EXIT){drawExit(X,Y,t,remaining(S)===0);continue;}
      if(ty===T.PILLAR){drawPillar(X,Y);continue;}
      if(ty===T.WATER){drawWater(X,Y,t,i);continue;}
      if(ty===T.LEVER){drawLever(X,Y,S.ph);continue;}
      if(ty===T.EMIT) continue;
      if(ty===T.SECRET){ if(r>0){drawSecret(X,Y,t,i,revealed.has(i)); if(revealed.has(i)) drawGem(X,Y,t);} else if(here){slab(X,Y,'#2e2648','#3a3058','#1f1934','#110d1d');} continue;}
      if(ty===T.VOID) continue;
      if(ty===T.ICEFLOOR){drawIceFloor(X,Y,t,i);continue;}
      if(r===0&&!here) continue;
      if(ty===T.FIRE){slab(X,Y,'#5c1f2e','#7a2b3d','#341020','#1c0810');spr(X+4,Y+2,SPR.flame,{r:'#ff4d3d',o:'#ff9a3d',y:'#ffe07a'},Math.floor(t/160)%2===1);continue;}
      if(ty===T.GATE){drawGate(X,Y);continue;}
      if(ty===T.ARROW){ if(r===0){slab(X,Y,B.pressed,B.top,B.side,B.sideD);cracks(X,Y,B.crack,true);} else {slab(X,Y,B.top,B.hi,B.side,B.sideD);} drawArrow(X,Y,L.adir[i],r===0?B.crack:'#e8764f'); continue;}
      if(ty===T.LOCK){slab(X,Y,'#a9a3bf','#d6d1e6','#6c6687','#4a4563');spr(X+4,Y+2,SPR.lock,{k:'#2b2540',g:'#ffd75e'});continue;}
      if(r===0){slab(X,Y,B.pressed,B.top,B.side,B.sideD);cracks(X,Y,B.crack,true);if(ty===T.SWITCH)drawSwitch(X,Y,true);continue;}
      if(r===2){slab(X,Y,B.dbl,B.hi,B.side,B.sideD);P(X+5,Y+6,2,2,B.sideD);P(X+9,Y+6,2,2,B.sideD);}
      else{slab(X,Y,B.top,B.hi,B.side,B.sideD); if(L.init.r[i]===2) cracks(X,Y,B.crack,false);}
      if(ty===T.CHEST) spr(X+3,Y+3,SPR.chest,{d:'#5a2e14',b:'#9a5a2c',g:'#ffd75e'});
      if(ty===T.SWITCH) drawSwitch(X,Y,false);
    }
  }
  // crumbling pieces
  crumbles=crumbles.filter(c=>t-c.t0<380);
  for(const c of crumbles){
    const u=Math.max(0,(t-c.t0)/380), [x,y]=cxy(c.i), X=x*CELL, Y=y*CELL;
    o.globalAlpha=1-u;
    for(const [qx,qy,sx] of [[1,1,-1],[8,1,1],[1,7,-1],[8,7,1]]){
      const dy=Math.round(u*u*14+(qy>4?2:0)*u), dx=Math.round(sx*u*3);
      P(X+qx+dx,Y+qy+dy,7,6,B.pressed); P(X+qx+dx,Y+qy+dy+5,7,1,B.side);
    }
    o.globalAlpha=1;
  }
  // beams and emitters
  if(L.ems.length){ const bs=beams(L,S,true); bs.filter(b=>!b.on).forEach(b=>drawBeam(b,t)); bs.filter(b=>b.on).forEach(b=>drawBeam(b,t));
    for(const b of bs){const X=(b.i%L.W)*CELL, Y=((b.i/L.W)|0)*CELL; drawEmitter(X,Y,b.d,b.g,b.on,t);} }
  // ice
  S.ice.forEach((i,k)=>{
    const a=iceAnim[k];
    if(a){
      const u=ease((t-a.t0)/a.dur), [ax,ay]=cxy(a.from),[bx2,by2]=cxy(a.to);
      if(t-a.t0<a.dur){drawIce(Math.round((ax+(bx2-ax)*u)*CELL),Math.round((ay+(by2-ay)*u)*CELL));return;}
      if(a.end!=='slide'){const m=(t-a.t0-a.dur)/220; if(m<1){o.globalAlpha=1-m;drawIce(bx2*CELL,by2*CELL+Math.round(m*4));o.globalAlpha=1;} else delete iceAnim[k]; return;}
      delete iceAnim[k];
    }
    if(i>=0){const [x,y]=cxy(i);drawIce(x*CELL,y*CELL);}
  });
  // flashes
  flashes=flashes.filter(f=>t-f.t0<600);
  for(const f of flashes){const [x,y]=cxy(f.i);if(Math.floor((t-f.t0)/100)%2===0){o.strokeStyle='#ffd75e';o.lineWidth=1;o.strokeRect(x*CELL+.5,y*CELL+.5,15,15);}}
  // player
  let px,py,hop=0;
  if(anim){
    const u=Math.min(1,(t-anim.t0)/anim.dur), [ax,ay]=cxy(anim.from),[bx2,by2]=cxy(anim.to);
    if(anim.slide){
      // glide: no hop, steady speed with a soft stop, ice spray and speed lines behind the feet
      const e=u<.85?u/.85*.9:.9+.1*(1-Math.pow(1-(u-.85)/.15,2));
      px=(ax+(bx2-ax)*e)*CELL; py=(ay+(by2-ay)*e)*CELL; hop=0;
      const dx=Math.sign(bx2-ax), dy=Math.sign(by2-ay);
      if(u<.95&&Math.random()<.9) parts.push({x:px+8-dx*6+(Math.random()-.5)*6,y:py+12-dy*4,vx:-dx*(.3+Math.random()*.5)+(Math.random()-.5)*.3,vy:-dy*(.3+Math.random()*.4)-Math.random()*.4,life:.7,c:Math.random()<.5?'#ffffff':'#bfefff'});
      if(u<.9){ o.globalAlpha=.5;
        for(let k=1;k<=3;k++){ const lx=Math.round(px+8-dx*(6+k*4)), ly=Math.round(py+4-dy*(6+k*4));
          if(dx) P(lx,ly+2*k,3,1,'#e6fbff'); else P(lx-4+3*k,ly,1,3,'#e6fbff'); }
        o.globalAlpha=1; }
    }else{
      const e=ease(u); px=(ax+(bx2-ax)*e)*CELL; py=(ay+(by2-ay)*e)*CELL; hop=Math.round(Math.sin(u*Math.PI)*3);
    }
    if(u>=1){anim=null; if(queue.length) act(queue.shift());}
  }else{const [x,y]=cxy(S.p);px=x*CELL;py=y*CELL;}
  const bob=anim?0:(Math.floor(t/420)%2);
  if(falling){
    const u=Math.max(0,(t-falling.t0)/650);
    if(u<1){o.save();o.translate(Math.round(px)+8,Math.round(py)+6);o.rotate(u*5);o.scale(1-u,1-u);drawPlayer(-8,-8,facing,t,false);o.restore();}
    if(u>=1.2&&!over){ if(falling.dead) loseFall(); else winLevel(); }
  }else drawPlayer(Math.round(px),Math.round(py)-4-hop+bob,facing,t,blink);
  // particles
  parts=parts.filter(p=>p.life>0);
  for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.vy+=.06;p.life-=.03;o.globalAlpha=Math.max(0,p.life);P(Math.round(p.x),Math.round(p.y),1,1,p.c);}
  o.globalAlpha=1;
  o.restore();
  // blit, scaled with hard pixels
  ctx.setTransform(1,0,0,1,0,0);
  ctx.clearRect(0,0,cv.width,cv.height);
  ctx.imageSmoothingEnabled=false;
  let sx=0,sy=0; if(shake>0){sx=Math.round((Math.random()-.5)*shake*scale*.6);sy=Math.round((Math.random()-.5)*shake*scale*.6);shake*=.82;if(shake<.3)shake=0;}
  ctx.drawImage(off,bx+sx,by+sy,off.width*scale,off.height*scale);
}

/* =====================================================================
   Sound (tiny chiptune blips)
   ===================================================================== */
let AC=null;
function audioInit(){ if(AC){ if(AC.state==='suspended') AC.resume(); return; } try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){AC=null;} if(AC&&L&&!$('gameScreen').hidden&&!over) MUS.start(BIOMES.indexOf(B),cur%10); }
function tone(f,dur,type='square',vol=.05,f2=null,delay=0){
  if(!AC||!save.sound) return;
  const t=AC.currentTime+delay, os=AC.createOscillator(), g=AC.createGain();
  os.type=type; os.frequency.setValueAtTime(f,t); if(f2) os.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  os.connect(g).connect(AC.destination); os.start(t); os.stop(t+dur+.02);
}
/* =====================================================================
   Music: original 16-bit style songs, sequenced live with WebAudio.
   Each zone has its own song (modal, Celtic-flavoured: flute leads with
   vibrato and grace notes, harp arpeggios, 6/8 jigs, ostinato basses)
   plus an arrangement of the tower's main theme for its second half.
   Melodies are written in scale degrees (0 = tonic, 7 = octave up, negative = below),
   one token per 8th note; '-' holds the previous note, '_' is a rest, 'a.b' is a grace note a into b.
   ===================================================================== */
const MUS=(()=>{
  const MAJ=[0,2,4,5,7,9,11], MIN=[0,2,3,5,7,8,10], DOR=[0,2,3,5,7,9,10], MIX=[0,2,4,5,7,9,10];
  const T=s=>s.trim().split(/\s+/);
  const D1=['kh','h','h','h','h','h','h','h'], D2=['kh','h','sh','h','kh','h','sh','h'], D3=['kH','H','sH','H','kH','H','sH','H'];
  const MAIN=T('4 4 7 4 5 4 2 - 3 3 2 3 4 - - - 4 4 7 4 5 4 2 0 1 2 3 1 0 - - - '+
               '5 5 4 5 7 - 5 - 4 4 2 4 5 - - - 3 3 2 3 4 2 0 2 1 1 2 3 4 - - -');
  const MAINCH=[0,0,3,4,0,5,4,0,3,3,0,0,3,0,4,4];
  const SONGS={
    // the tower's main theme, one arrangement per zone
    mainOfi:{tonic:60,scale:MAJ,bpm:132,meter:8,lead:MAIN,chords:MAINCH,chordLen:4,inst:{w:.25,v:.045},bass:'bounce',arp:'16',drums:D2},
    mainFri:{tonic:57,scale:MIN,bpm:112,meter:8,lead:MAIN,chords:MAINCH,chordLen:4,inst:{w:'tri',v:.09,echo:1,vib:1},bass:'bounce',arp:'harp',arpOct:24,drums:D1},
    mainAlm:{tonic:53,scale:MAJ,bpm:124,meter:8,lead:MAIN,chords:MAINCH,chordLen:4,inst:{w:.5,v:.035},bass:'bounce',arp:'16',drums:D2,swing:1},
    mainNuc:{tonic:62,scale:MIN,bpm:144,meter:8,lead:MAIN,chords:MAINCH,chordLen:4,inst:{w:.125,v:.04},bass:'bounce',arp:'16',drums:D3},
    // Oficinas · «Ventanal»: D mixolydian, lyrical, I–bVII–IV
    ventanal:{tonic:62,scale:MIX,bpm:104,meter:8,
      lead:T('4 - 5 4 2 - 0 2  1 - 0 -1 0 - - _  3 - 4 5 6 - 5 4  4 - - - - _ 2 4 '+
             '7 - 6 7 9 - 7 6  5 - 4 3 4 - - _  1 - 3 4 6 - 4 3  2 - 1 - 0 - - _'),
      chords:[0,6,3,0,0,3,6,0],chordLen:8,inst:{w:.25,v:.042,vib:1},bass:'bounce',arp:'harp',arpOct:12,
      drums:['k','h','s','h','k','h','s','h']},
    // Cámaras frías · «Aliento helado»: E dorian in 6/8, flute over harp, i–IV
    aliento:{tonic:64,scale:DOR,bpm8:200,meter:6,
      lead:T('0 - 2 4 - 5  5 - 4 3 - -  4 - 2 0 - 2  3 - - 5 - -  6 - 5.6 - 6 8  7 - 6 4 - 2  3 - 5 4 - 3  2 - 1 0 - -'),
      chords:[0,3,0,3,6,2,3,0],chordLen:6,inst:{w:'tri',v:.1,vib:1,echo:1},bass:'drone',arp:'harp',arpOct:12,
      drums:['t','_','_','t','_','_']},
    // Almacén · «Engranajes»: G mixolydian jig, I–bVII
    engranajes:{tonic:55,scale:MIX,bpm8:270,meter:6,
      lead:T('4 2 0 2 4 7  6 4 3 1 3 4  4 2 0 2 4 7  8 7 5 3 5 7  9 7 4 7 9 11  10 8 6 8 10 8  7 5 3 5 4 2  0 - 4 0 - _'),
      chords:[0,6,0,3,0,6,3,0],chordLen:6,inst:{w:.5,v:.034},bass:'arp6',arp:null,
      drums:['kh','h','h','th','h','h']},
    // El núcleo · «Pulso»: D minor, ostinato bass, i–bVI–bVII
    pulso:{tonic:62,scale:MIN,bpm:140,meter:8,
      lead:T('0 - 0 2 3 - 2 0  2 - 0 -2 0 - - _  1 - 1 3 4 - 3 1  0 - - _ 4 - 7 -  '+
             '7 - 7 9 10 - 9 7  9 - 7 5 7 - - _  8 - 8 10 11 - 10 8  7 - - - - - - _'),
      chords:[0,5,6,0,0,5,6,0],chordLen:8,inst:{w:.125,v:.04},bass:[0,0,4,0,0,4,7,4],arp:'16',
      drums:['kH','H','sH','H','kH','kH','sH','H']},
  };
  const ZONE_SONGS=[['ventanal','mainOfi'],['aliento','mainFri'],['engranajes','mainAlm'],['pulso','mainNuc']];
  let ac=null, bus=null, timer=0, z=null, zName='', step=0, nextT=0, on=false, waves={}, noise=null;
  const midi=(deg,sc,tonic)=>{const o=Math.floor(deg/7),d=((deg%7)+7)%7;return tonic+12*o+sc[d];};
  const hz=m=>440*Math.pow(2,(m-69)/12);
  function pulse(p){ if(waves[p]) return waves[p]; const n=32, re=new Float32Array(n), im=new Float32Array(n);
    for(let k=1;k<n;k++) re[k]=2/(k*Math.PI)*Math.sin(k*Math.PI*p); return waves[p]=ac.createPeriodicWave(re,im); }
  function note(f,t,dur,vol,w,vib){
    const o=ac.createOscillator(), g=ac.createGain();
    if(w==='tri') o.type='triangle'; else o.setPeriodicWave(pulse(w));
    o.frequency.setValueAtTime(f,t);
    if(vib&&dur>.3){ const l=ac.createOscillator(), lg=ac.createGain(); l.frequency.value=5.5;
      lg.gain.setValueAtTime(0,t); lg.gain.linearRampToValueAtTime(f*.008,t+Math.min(.35,dur*.6));
      l.connect(lg).connect(o.frequency); l.start(t); l.stop(t+dur+.02); }
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+.01);
    g.gain.setValueAtTime(vol,t+dur*.7); g.gain.linearRampToValueAtTime(0,t+dur);
    o.connect(g).connect(bus); o.start(t); o.stop(t+dur+.02);
  }
  function drum(kind,t,vol){
    if(kind==='k'||kind==='t'){ const o=ac.createOscillator(), g=ac.createGain(); o.type='sine';
      const f0=kind==='k'?140:180, f1=kind==='k'?45:80;
      o.frequency.setValueAtTime(f0,t); o.frequency.exponentialRampToValueAtTime(f1,t+.12);
      g.gain.setValueAtTime(vol*(kind==='k'?2.2:1.6),t); g.gain.exponentialRampToValueAtTime(.001,t+.16); o.connect(g).connect(bus); o.start(t); o.stop(t+.17); return; }
    if(!noise){ noise=ac.createBuffer(1,ac.sampleRate*.3,ac.sampleRate); const d=noise.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; }
    const s=ac.createBufferSource(), f=ac.createBiquadFilter(), g=ac.createGain(); s.buffer=noise;
    const hat=kind==='h'; f.type=hat?'highpass':'bandpass'; f.frequency.value=hat?7000:1800;
    const len=hat?.04:.12; g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.001,t+len);
    s.connect(f).connect(g).connect(bus); s.start(t); s.stop(t+len+.01);
  }
  function schedule(){
    const e=z.bpm8?60/z.bpm8:60/z.bpm/2, N=z.lead.length, M=z.meter;
    while(nextT<ac.currentTime+.2){
      const i=step%N, t=nextT, sw=z.swing&&(i%2)?e*.18:0, b=i%M;
      const root=z.chords[Math.floor(i/z.chordLen)%z.chords.length];
      // lead
      const tok=z.lead[i];
      if(tok!=='-'&&tok!=='_'){ let len=1; while(len<12&&z.lead[(i+len)%N]==='-') len++;
        const I=z.inst, parts=tok.split('.'), up=z.tonic+12;
        if(parts.length===2){ note(hz(midi(+parts[0],z.scale,up)),t+sw,e*.25,I.v,I.w,0); note(hz(midi(+parts[1],z.scale,up)),t+sw+e*.25,e*(len-.25)*.92,I.v,I.w,I.vib); }
        else{ const f=hz(midi(+tok,z.scale,up)); note(f,t+sw,e*len*.92,I.v,I.w,I.vib); if(I.echo) note(f,t+sw+e*1.5,e*len*.8,I.v*.33,I.w,0); } }
      // bass
      const bl=z.tonic-24;
      if(z.bass==='bounce') note(hz(midi(root,z.scale,bl)+((i%2)?12:0)),t+sw,e*.8,.10,'tri');
      else if(z.bass==='arp6') note(hz(midi(root+[0,4,7,4,0,4][b%6],z.scale,bl)),t,e*.8,.10,'tri');
      else if(z.bass==='drone'){ if(b===0){ note(hz(midi(root,z.scale,bl)),t,e*M*.95,.09,'tri'); note(hz(midi(root+4,z.scale,bl)),t,e*M*.95,.045,'tri'); } }
      else if(Array.isArray(z.bass)) note(hz(midi(root+z.bass[b%z.bass.length],z.scale,bl)),t,e*.75,.10,'tri');
      // harmony
      if(z.arp==='16'){ const tri=[root,root+2,root+4,root+7];
        for(let k=0;k<2;k++) note(hz(midi(tri[(i*2+k)%4],z.scale,z.tonic+(z.arpOct||12))),t+sw+k*e/2,e/2*.6,.014,.5,0); }
      else if(z.arp==='harp'){ const seq=[root,root+2,root+4,root+7,root+9,root+7];
        note(hz(midi(seq[b%6],z.scale,z.tonic+(z.arpOct||12)-12)),t+sw,e*1.6,.018,'tri',0); }
      // drums
      const dp=z.drums&&z.drums[b%z.drums.length];
      if(dp){ for(const c of dp){ if(c==='k') drum('k',t,.05); else if(c==='t') drum('t',t,.04); else if(c==='s') drum('s',t+sw,.05);
        else if(c==='h') drum('h',t+sw,.02); else if(c==='H'){ drum('h',t+sw,.025); drum('h',t+e/2,.015); } } }
      step++; nextT+=e;
    }
  }
  function start(zone,lvlInZone){
    if(!AC||!save.music) return;
    ac=AC; if(!bus){ bus=ac.createGain(); bus.gain.value=.55; bus.connect(ac.destination); }
    const list=ZONE_SONGS[Math.min(zone,ZONE_SONGS.length-1)], name=list[(lvlInZone||0)<5?0:1];
    if(on&&zName===name) return;
    stop(); z=SONGS[name]; zName=name; step=0; nextT=ac.currentTime+.08; on=true;
    bus.gain.cancelScheduledValues(ac.currentTime); bus.gain.setValueAtTime(.55,ac.currentTime);
    schedule(); timer=setInterval(schedule,40);
  }
  function stop(fade){
    if(!on) return; on=false; clearInterval(timer);
    if(bus&&ac){ const t=ac.currentTime; bus.gain.cancelScheduledValues(t); bus.gain.setValueAtTime(bus.gain.value,t); bus.gain.linearRampToValueAtTime(0,t+(fade?.6:.05)); }
  }
  return {start,stop,get on(){return on;},get song(){return zName;},SONGS};
})();
document.addEventListener('visibilitychange',()=>{ if(!AC) return; if(document.hidden) AC.suspend(); else AC.resume(); });

function sfx(k){
  switch(k){
    case 'step': tone(260+Math.random()*40,.05,'square',.04); break;
    case 'bump': tone(90,.08,'square',.05); break;
    case 'ice': tone(900,.22,'triangle',.05,450); break;
    case 'fizz': tone(1600,.3,'sawtooth',.02,300); break;
    case 'splash': tone(500,.25,'triangle',.06,120); break;
    case 'key': tone(880,.07,'square',.05); tone(1320,.12,'square',.05,null,.07); break;
    case 'unlock': tone(330,.06,'square',.05); tone(495,.1,'square',.05,null,.06); break;
    case 'gem': [988,1319,1976].forEach((f,i)=>tone(f,.09,'square',.045,null,i*.06)); break;
    case 'switch': tone(160,.12,'square',.07,80); break;
    case 'lever': tone(220,.05,'square',.06); tone(440,.08,'sawtooth',.03,null,.05); break;
    case 'open': [523,659,784].forEach((f,i)=>tone(f,.1,'square',.045,null,i*.07)); break;
    case 'fall': tone(700,.5,'square',.05,90); break;
    case 'win': [523,659,784,1046].forEach((f,i)=>tone(f,.12,'square',.04,null,i*.08)); break;
    case 'star0': tone(784,.12,'square',.05); break;
    case 'star1': tone(988,.12,'square',.05); break;
    case 'star2': tone(1319,.18,'square',.05); break;
    case 'fail': tone(300,.35,'sawtooth',.05,90); break;
    case 'undo': tone(400,.05,'triangle',.05,300); break;
  }
}

/* =====================================================================
   Boot
   ===================================================================== */
if(location.hash==='#creador'){save.creator=true;persist();}
show('map'); renderMap();
requestAnimationFrame(frame);
