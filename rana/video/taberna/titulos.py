# Añade el rótulo «NOW PLAYING · título» al empezar cada canción. Recodifica solo los 10 s de cada inicio; el resto se copia.
# python3 titulos.py   (usa tracklist.json y las partes ya montadas)
import json, subprocess, os, sys
W = '/tmp/claude-0/s/770858390040/scratchpad/largo/'
F = '/mnt/skills/examples/canvas-design/canvas-fonts/'
def sh(*a): subprocess.run(a, check=True)
COD = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '31', '-bf', '0', '-g', '24', '-keyint_min', '24', '-sc_threshold', '0', '-pix_fmt', 'yuv420p', '-r', '24', '-an']
def filtro(txtfile, a):
    b = a + 6.0
    alfa = f"if(lt(t,{a}),0,if(lt(t,{a+.8}),(t-{a})/.8,if(lt(t,{b}),1,if(lt(t,{b+.8}),1-(t-{b})/.8,0))))"
    x = 'x=72'
    return (
      f"drawtext=fontfile={F}GeistMono-Bold.ttf:textfile={txtfile}:fontsize=60:fontcolor=0xff3fd8@0.35:borderw=9:bordercolor=0xff3fd8@0.22:{x}:y=h-150:alpha='{alfa}',"
      f"drawtext=fontfile={F}GeistMono-Bold.ttf:textfile={txtfile}:fontsize=60:fontcolor=0xfff2fb:borderw=2:bordercolor=0x120018@0.7:{x}:y=h-150:alpha='{alfa}',"
      f"drawtext=fontfile={F}DMMono-Regular.ttf:text='NOW PLAYING':fontsize=26:fontcolor=0x59e8ff:borderw=1:bordercolor=0x001018@0.7:{x}:y=h-196:alpha='{alfa}'")
tl = json.load(open(W + 'tracklist.json'))
solo = sys.argv[1:]  # opcional: partes a procesar
for n in sorted({p for p, _, _ in tl}):
    if solo and str(n) not in solo: continue
    base = W + f'Taberna Neon - Parte {n}.mp4'
    pv = W + f'pv{n}.mp4'
    sh('ffmpeg', '-v', 'error', '-y', '-i', base, '-an', '-c', 'copy', pv)
    lista = []; prev = 0
    for k, (p, tit, ini) in enumerate([x for x in tl if x[0] == n]):
        w0 = int(ini); a = ini - w0 + 1.0
        tf = W + f'tit_{n}_{k}.txt'; open(tf, 'w', encoding='utf-8').write(tit)
        out = W + f'win_{n}_{k}.mp4'
        sh('ffmpeg', '-v', 'error', '-y', '-ss', str(w0), '-t', '10', '-i', pv, '-vf', filtro(tf, a), *COD, out)
        if w0 > prev: lista.append((pv, prev, w0))
        lista.append((out, None, None)); prev = w0 + 10
    lista.append((pv, prev, None))
    with open(W + f'tt{n}.txt', 'w') as fh:
        for f, a_, b_ in lista:
            fh.write(f"file '{f}'\n")
            if a_ is not None: fh.write(f'inpoint {a_}\n')
            if b_ is not None: fh.write(f'outpoint {b_}\n')
    sh('ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', W + f'tt{n}.txt', '-i', W + f'parte{n}.m4a', '-c', 'copy', '-shortest', '-movflags', '+faststart', W + f'Taberna Neon - Parte {n} v2.mp4')
    print('parte', n, 'ok', os.path.getsize(W + f'Taberna Neon - Parte {n} v2.mp4') // 1000000, 'MB')
