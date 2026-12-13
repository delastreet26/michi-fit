# Montaje largo de la taberna: python3 largo.py [crf]
# 1) prepara los activos a la calidad final (bucle base de 118 s + planos de corte) con un fotograma clave cada segundo
# 2) coloca cortes en los cambios de sección de cada canción, con disolvencias de 1 s hechas aparte
# 3) une todo SIN recodificar (concat) y le pone el audio (canciones con fundido de 3 s). Resultado: dos partes.
import json, subprocess, os, sys, random, math
W = '/tmp/claude-0/s/770858390040/scratchpad/largo/'
S = '/tmp/claude-0/s/770858390040/scratchpad/'
P = '/home/user/michi-fit/rana/musica/salida/pistas/'
CRF = sys.argv[1] if len(sys.argv) > 1 else '36'
def sh(*a): subprocess.run(a, check=True)
def dur(f): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).decode())
COD = ['-c:v', 'libx264', '-preset', 'medium', '-crf', CRF, '-bf', '0', '-g', '24', '-keyint_min', '24', '-sc_threshold', '0', '-pix_fmt', 'yuv420p', '-r', '24', '-an']
def codificar(entrada, salida, den):
    sh('ffmpeg', '-v', 'error', '-y', '-i', entrada, '-vf', f'hqdn3d={den}', *COD, salida)

# ---- 1) activos ----
A = W + 'activos/'; os.makedirs(A, exist_ok=True)
if not os.path.exists(A + 'base.mp4'):
    lista = ''.join(f"file '{S}taberna/fijo_{k}.mp4'\n" for k in range(4)); open(W + 'f.txt', 'w').write(lista)
    sh('ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', W + 'f.txt', '-c', 'copy', W + 'base40.mp4')
    sh('ffmpeg', '-v', 'error', '-y', '-i', W + 'base40.mp4', '-i', W + 'base40.mp4', '-i', W + 'base40.mp4', '-filter_complex',
       '[0][1]xfade=transition=fade:duration=1:offset=39[a];[a][2]xfade=transition=fade:duration=1:offset=78,hqdn3d=4:4:9:9', *COD, A + 'base.mp4')
INS = {
    'ventana': S + 'montaje/l_ventana.mp4', 'barra': S + 'montaje/l_barra.mp4', 'perro': S + 'interior/s_perro.mp4', 'brazoFijo': S + 'interior/s_brazo.mp4',
    'retrato': S + 'interior/s_retrato.mp4', 'bar2': S + 'interior/s_bar2.mp4', 'gen1': S + 'interior/l_gen1.mp4', 'gen3': S + 'interior/l_gen3.mp4',
    'dj': S + 'interior/l_dj.mp4', 'cartasFijo': S + 'interior/s_cartas.mp4', 'slot': S + 'interior/l_slot.mp4', 'barman': S + 'interior/s_barman.mp4',
    'cartasGif': S + 'interior/l_cartas.mp4', 'humo': S + 'montaje/l_brazo.mp4', 'gen2': S + 'interior/l_gen2.mp4',
}
CALMA = ['ventana', 'barra', 'perro', 'retrato', 'bar2', 'brazoFijo', 'gen1', 'gen3']
VIVA = ['dj', 'cartasFijo', 'slot', 'barman', 'humo', 'cartasGif', 'gen2']
LON = {}
for k, f in INS.items():
    if not os.path.exists(A + k + '.mp4'): codificar(f, A + k + '.mp4', '6:5:10:10')
    LON[k] = int(dur(A + k + '.mp4') + .01)
LON['base'] = int(dur(A + 'base.mp4') + .01)

# ---- 2) plan ----
marc = json.load(open(W + 'marcas.json'))
archivo = lambda t: P + (t + ' (lluvia y vinilo).mp3' if t == 'Neon Nightcap' else t + ' (ambiente).mp3')
for c in marc: c['dur0'] = dur(archivo(c['titulo']))
NP = 3; objetivo = sum(c['dur0'] for c in marc) / NP; PARTES = [[]]; acum = 0
for c in marc:
    if acum + c['dur0'] / 2 > objetivo * len(PARTES) and len(PARTES) < NP: PARTES.append([])
    PARTES[-1].append(c); acum += c['dur0']
print([len(p) for p in PARTES], [round(sum(c['dur0'] for c in p)/60,1) for p in PARTES], flush=True)
XF = 3.0
tracklist = []
for n, canciones in enumerate(PARTES, 1):
    ps = f'parte{n}'
    # audio de la parte
    ent = []; fc = ''; prev = '[0:a]'
    for i, c in enumerate(canciones): ent += ['-i', archivo(c['titulo'])]; c['dur'] = dur(archivo(c['titulo']))
    for i in range(1, len(canciones)):
        fc += f'{prev}[{i}:a]acrossfade=d={XF}:c1=tri:c2=tri[a{i}];'; prev = f'[a{i}]'
    total_a = sum(c['dur'] for c in canciones) - XF * (len(canciones) - 1)
    fc += f'{prev}afade=t=out:st={total_a - 3:.2f}:d=3[sal]'
    sh('ffmpeg', '-v', 'error', '-y', *ent, '-filter_complex', fc, '-map', '[sal]', '-c:a', 'aac', '-b:a', '128k', W + ps + '.m4a')
    # inicio de cada canción en la parte
    ini = 0; cortes = []; ultimo = 0; rot = {'c': 0, 'v': 0}
    for ci, c in enumerate(canciones):
        c['ini'] = ini
        for m in c['marcas']:
            if m['s'] in ('intro', 'fin'): continue
            if m['s'] == 'A' and m is c['marcas'][1]: continue       # el primer A de cada tema se queda en la taberna entera
            ab = ini + m['t']
            if ab - ultimo >= 62 and ab <= total_a - 28:
                cortes.append((int(round(ab)) - 1, m['s'])); ultimo = ab
        ini += c['dur'] - XF
    # plan de segmentos
    seg = []; t = 0; off_base = 0; random.seed(n * 7 + 3)
    elegido = []; recientes = []
    for (tb, sec) in cortes:
        lista = CALMA if sec in ('interludio', 'puente', 'A') else VIVA
        opciones = [k for k in lista if k not in recientes[-5:]] or lista
        k = opciones[(rot['c' if lista is CALMA else 'v']) % len(opciones)]; rot['c' if lista is CALMA else 'v'] += 1; recientes.append(k)
        elegido.append((tb, k))
    # construye la secuencia: bases y planos con disolvencias
    L = LON['base']
    pos = 0   # tiempo de la línea de tiempo ya cubierto
    piezas = []   # (archivo, inpoint, outpoint)
    def base_win(largo):   # ventana de la base de `largo`+2 s, con arranque aleatorio
        mx = L - largo - 2; o = random.randint(0, max(0, mx)); return o
    o_next = 0 if True else None
    primero = True; cont = 0
    for idx, (tb, k) in enumerate(elegido):
        lar = tb - pos          # segundos de base antes de la disolvencia
        o = 0 if primero else o_next
        if o + lar + 1 > L: o = max(0, L - lar - 1)
        # cuerpo de la base: [o, o+lar) — la primera vez desde el segundo 0 de la base
        if primero:
            piezas.append((A + 'base.mp4', o, o + lar)); primero = False
        else:
            piezas.append((A + 'base.mp4', o, o + lar))
        # disolvencia base→plano: último segundo de base siguiente + primer segundo del plano
        t1 = W + f'tr_{ps}_{idx}a.mp4'
        sh('ffmpeg', '-v', 'error', '-y', '-ss', str(o + lar), '-t', '1', '-i', A + 'base.mp4', '-ss', '0', '-t', '1', '-i', A + k + '.mp4',
           '-filter_complex', '[0:v][1:v]xfade=transition=fade:duration=1:offset=0', *COD, t1)
        piezas.append((t1, None, None))
        li = LON[k]
        piezas.append((A + k + '.mp4', 1, li - 1))
        # disolvencia plano→base
        o2 = random.randint(0, 40)
        t2 = W + f'tr_{ps}_{idx}b.mp4'
        sh('ffmpeg', '-v', 'error', '-y', '-ss', str(li - 1), '-t', '1', '-i', A + k + '.mp4', '-ss', str(o2), '-t', '1', '-i', A + 'base.mp4',
           '-filter_complex', '[0:v][1:v]xfade=transition=fade:duration=1:offset=0', *COD, t2)
        piezas.append((t2, None, None))
        o_next = o2 + 1
        pos = tb + li
        cont += 1
    # base final hasta el final del audio (+ desvanecimiento a negro de 3 s en el último tramo)
    fin = int(math.ceil(total_a)) + 1
    lar = fin - pos
    if lar > L - 4: raise SystemExit(f'{ps}: tramo final de {lar}s no cabe en la base')
    o = o_next if o_next + lar + 1 <= L else 0
    piezas.append((A + 'base.mp4', o, o + lar - 3))
    tf = W + f'fade_{ps}.mp4'
    sh('ffmpeg', '-v', 'error', '-y', '-ss', str(o + lar - 3), '-t', '3', '-i', A + 'base.mp4', '-vf', 'fade=t=out:st=0:d=3', *COD, tf)
    piezas.append((tf, None, None))
    with open(W + ps + '.txt', 'w') as fh:
        for f, a, b in piezas:
            fh.write(f"file '{f}'\n")
            if a is not None: fh.write(f'inpoint {a}\noutpoint {b}\n')
    sh('ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', W + ps + '.txt', '-i', W + ps + '.m4a', '-c', 'copy', '-shortest', '-movflags', '+faststart', W + f'Taberna Neon - Parte {n}.mp4')
    print(ps, 'cortes', len(elegido), 'audio', round(total_a), 's', 'video', round(dur(W + f'Taberna Neon - Parte {n}.mp4')), 's', 'MB', os.path.getsize(W + f'Taberna Neon - Parte {n}.mp4') // 1000000)
    for c in canciones: tracklist.append((n, c['titulo'], c['ini']))
json.dump(tracklist, open(W + 'tracklist.json', 'w'))
