# Taberna cyberpunk-steampunk: la ilustración original animada SOLO con código (v2, más movimiento).
#   python3 anima2.py video.mp4 12      → vídeo de 12 s     |     python3 anima2.py foto.png 7.5   → un fotograma
import sys, math, subprocess, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
SRC = '/root/.claude/uploads/6a5974d6-458d-50f4-8e10-dcb48831fbd2/542c6035-image.png'
img = np.asarray(Image.open(SRC).convert('RGB')).astype(np.float32) / 255
H, W, _ = img.shape
mx, mn = img.max(2), img.min(2); sat = (mx - mn) / (mx + 1e-4); lum = img.mean(2)
r, g, b = img[..., 0], img[..., 1], img[..., 2]
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
def rect(x0, y0, x1, y1):
    m = np.zeros((H, W), np.float32); m[y0:y1, x0:x1] = 1; return m
BPM = 76; BEAT = 60 / BPM
# ── neones ──────────────────────────────────────────────────────────────────────
neon = (sat > .35) & (mx > .62)
SIGNS = {'bar': (rect(120, 10, 360, 120), 2.1, .35), 'copa': (rect(395, 10, 500, 130), 1.4, .22),
         'sake': (rect(1350, 262, 1450, 370), 1.7, .28), 'planeta': (rect(1485, 235, 1620, 345), 1.1, .25)}
masks, glows = {}, {}
for k, (rc, _, _) in SIGNS.items():
    m = gaussian_filter(rc * neon.astype(np.float32), .8); masks[k] = m; glows[k] = gaussian_filter(img * m[..., None], 14) * 1.6
SIGNALL = sum(v[0] for v in SIGNS.values())
cian = gaussian_filter(((b > .65) & (g > .55) & (r < .5) & (sat > .45)).astype(np.float32) * (SIGNALL == 0), .7)
cianGlow = gaussian_filter(img * cian[..., None], 9) * 1.4
mor = gaussian_filter(((r > .6) & (b > .5) & (g < .45) & (sat > .5)).astype(np.float32) * (SIGNALL == 0), .7)
ventana = rect(925, 90, 1290, 420)
tarro = gaussian_filter(((r > .85) & (g > .45) & (b < .35) & (rect(1500, 670, 1620, 800) > 0)).astype(np.float32), 1.5)
vig = np.clip(1 - .22 * (((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2), .7, 1)[..., None]
def disco(cx, cy, rad, col, a):
    return np.exp(-((xx - cx) ** 2 + (yy - cy) ** 2) / (rad * rad))[..., None] * np.array(col, np.float32) * a
# ── deformaciones locales (respirar, balanceos) ────────────────────────────────────
def borde(cw, ch, n=14, arriba=True):
    gy, gx = np.mgrid[0:ch, 0:cw].astype(np.float32)
    w = np.minimum(np.minimum(gx, cw - 1 - gx), ch - 1 - gy) / n
    if arriba: w = np.minimum(w, gy / n)
    return np.clip(w, 0, 1), gx, gy
def warp(out, box, fn, arriba=True, n=14):
    x0, y0, x1, y1 = box; cw, ch = x1 - x0, y1 - y0
    w, gx, gy = borde(cw, ch, n, arriba)
    dx, dy = fn(gx / cw, gy / ch, w)
    crop = out[y0:y1, x0:x1].copy()
    for c in range(3): out[y0:y1, x0:x1, c] = map_coordinates(crop[..., c], [gy - dy, gx - dx], order=1, mode='nearest')
# respiración solo en la piel del torso (el fondo no se mueve): se desplaza la máscara de piel y se rellena lo que deja al descubierto
from scipy.ndimage import distance_transform_edt
BX0, BY0, BX1, BY1 = 540, 320, 1040, 690
_c = img[BY0:BY1, BX0:BX1]; _r, _g, _b = _c[..., 0], _c[..., 1], _c[..., 2]
_skin = (_r > .5) & (_r > _g * 1.12) & (_g > _b * 1.05) & ((_r - _b) > .2) & (_c.max(2) > .42)
_ms = gaussian_filter(_skin.astype(np.float32), 1.0)
_idx = distance_transform_edt(_skin, return_indices=True)[1] if False else distance_transform_edt(_ms > .5, return_distances=True, return_indices=True)[1]
_rell = _c.copy(); _fm = _ms > .5; _src = _c[_idx[0], _idx[1]]   # color del vecino más cercano que NO es piel
_ind2 = distance_transform_edt(_ms > .5, return_indices=True)[1]
_nonskin_idx = distance_transform_edt(_ms > .5, return_indices=True)[1]
_rell[_fm] = _c[_nonskin_idx[0], _nonskin_idx[1]][_fm]
_gy, _gx = np.mgrid[0:BY1 - BY0, 0:BX1 - BX0].astype(np.float32)
_wy = np.clip((_gy - 20) / 70, 0, 1)
def pecho(o, t):
    dy = 5.0 * math.sin(t * 2.3) * _wy
    sh = np.stack([map_coordinates(_c[..., k], [_gy - dy, _gx], order=1, mode='nearest') for k in range(3)], -1)
    m2 = map_coordinates(_ms, [_gy - dy, _gx], order=1, mode='nearest')[..., None]
    base = _rell * (1 - _ms[..., None]) + _c * 0  # fondo relleno fuera de la piel
    base = np.where(_fm[..., None], _rell, _c)
    o[BY0:BY1, BX0:BX1] = base * (1 - m2) + sh * m2
def deformar(t):
    o = img.copy()
    s = lambda v, p=0: np.sin(t * v + p)
    pecho(o, t)
    warp(o, (560, 0, 800, 118), lambda u, v, w: (6 * s(.85) * v ** 1.2 * w, 0 * w), arriba=False, n=10)               # lámpara 1
    warp(o, (805, 40, 945, 175), lambda u, v, w: (4.5 * s(1.05, 1.2) * v ** 1.2 * w, 0 * w), arriba=False, n=10)      # lámpara 2
    warp(o, (1590, 258, 1655, 355), lambda u, v, w: (3.5 * s(1.3, .5) * v * w, 0 * w), arriba=False, n=8)             # farol dcha.
    warp(o, (1225, 105, 1345, 275), lambda u, v, w: (3.2 * s(.9, v * 5) * v * w, 0), arriba=False, n=12)             # planta
    bob = abs(math.sin(t * math.pi / BEAT)) ** 1.4
    warp(o, (1385, 45, 1510, 190), lambda u, v, w: (0 * w, -4.5 * bob * (1 - v) ** 1.6 * w), n=14)                    # DJ al ritmo
    return o
# ── humo exhalado: recortado del clip de Gemini (primer plano) y pegado sobre nuestro dibujo ────────────────
SEQ = np.load('/tmp/claude-0/s/770858390040/scratchpad/taberna/humo_gemini.npy').astype(np.float32)[4:]
SEQ[..., 3][:, 230:, :] = 0                                  # fuera la mano robótica que asoma por abajo en los primeros fotogramas
_hs = {}
def humo_sprite(i, esc):
    k = (i, round(esc * 20))
    if k not in _hs:
        q = SEQ[i]; pm = np.dstack([q[..., :3] * q[..., 3:4], q[..., 3]])
        w, h = int(295 * esc), int(310 * esc)
        _hs[k] = np.asarray(Image.fromarray((np.clip(pm, 0, 1) * 255).astype(np.uint8), 'RGBA').resize((w, h), Image.BILINEAR)).astype(np.float32) / 255
    return _hs[k]
CICLO, T_EXH, D_EXH, D_FUND = 14.0, 2.0, 5.6, 4.5
def humo_gemini(o, t):
    tc = t % CICLO
    if tc < T_EXH: return
    e = tc - T_EXH
    n = len(SEQ)
    if e < D_EXH: f = e / D_EXH * (n - 1); al = min(1, e / .5); drift = e * 4; esc = .8 + .05 * e / D_EXH
    else:
        f = n - 1; p = (e - D_EXH) / D_FUND
        if p >= 1: return
        al = 1 - p; drift = D_EXH * 4 + (e - D_EXH) * 9; esc = .85 + .35 * p
    i0 = int(f); i1 = min(n - 1, i0 + 1); fr = f - i0
    a = humo_sprite(i0, round(esc * 20) / 20) * (1 - fr) + humo_sprite(i1, round(esc * 20) / 20) * fr
    h, w = a.shape[:2]; ox = 812; oy = int(262 - 165 * round(esc * 20) / 20 - drift)
    xa, ya = ox, max(0, oy); xb, yb = min(W, ox + w), min(H, oy + h)
    if xb <= xa or yb <= ya: return
    sub = a[ya - oy:yb - oy, :xb - xa]; A = sub[..., 3:4] * .9 * al
    col = sub[..., :3] / np.maximum(sub[..., 3:4], 1e-3) * np.array([.94, .92, 1.0], np.float32)
    o[ya:yb, xa:xb] = o[ya:yb, xa:xb] * (1 - A) + np.clip(col, 0, 1) * A
# ── humo ─────────────────────────────────────────────────────────────────────────────
S = 48; sy, sx = np.mgrid[0:S, 0:S].astype(np.float32); puff = np.exp(-(((sx - S / 2) ** 2 + (sy - S / 2) ** 2) / (S * S / 9)))
_pc = {}
def sprite(w):
    if w not in _pc: _pc[w] = np.asarray(Image.fromarray((puff * 255).astype(np.uint8)).resize((w, w), Image.BILINEAR)).astype(np.float32) / 255
    return _pc[w]
def humo(t, ox, oy, nombre, esc=1.0, alf=.34, alt=42):
    lay = np.zeros((H, W), np.float32); n0 = int(t / .22) + 1
    for k in range(max(0, n0 - 28), n0):
        a = t - k * .22
        if a < 0 or a > 6: continue
        rs = np.random.RandomState(k * 7 + nombre)
        x = ox + math.sin(a * 1.1 + rs.rand() * 6) * (10 + a * 9) * esc + a * 6 * (rs.rand() - .2) * esc
        y = oy - a * alt; w = int(S * (.5 + a * .32) * esc); al = min(1, a * 1.5) * max(0, 1 - a / 6) * alf
        if w < 4: continue
        sp = sprite(w); x0, y0 = int(x - w / 2), int(y - w / 2)
        xa, ya, xb, yb = max(0, x0), max(0, y0), min(W, x0 + w), min(H, y0 + w)
        if xb > xa and yb > ya: lay[ya:yb, xa:xb] += sp[ya - y0:yb - y0, xa - x0:xb - x0] * al
    return np.clip(lay, 0, .7)
# ── niebla, polvo, tragaperras, vinilo ──────────────────────────────────────────────
rng = np.random.RandomState(3)
def ruido(h, w, sig):
    n = gaussian_filter(rng.rand(h, w).astype(np.float32), sig, mode='wrap'); return (n - n.min()) / (n.max() - n.min())
fogA = np.asarray(Image.fromarray((ruido(120, 340, 6) * 255).astype(np.uint8)).resize((W * 2, H), Image.BICUBIC)).astype(np.float32) / 255
fogB = np.asarray(Image.fromarray((ruido(110, 300, 5) * 255).astype(np.uint8)).resize((W * 2, H), Image.BICUBIC)).astype(np.float32) / 255
bandaN = np.clip(1 - np.abs(yy - 740) / 150, 0, 1) * (rect(0, 0, W, H) > 0)
polvo = [(rng.rand() * W, rng.rand() * H, rng.uniform(4, 12), rng.rand() * 6) for _ in range(70)]
celdas = [(1568 + i * 31, 382 + j * 36, 30, 34) for i in range(3) for j in range(2)]
ang = np.arctan2((yy - 493) / 17.0, (xx - 120) / 68.0); anillo = ((((xx - 120) / 68.0) ** 2 + ((yy - 493) / 17.0) ** 2) > .45) & ((((xx - 120) / 68.0) ** 2 + ((yy - 493) / 17.0) ** 2) < 1.15)
anillo = anillo.astype(np.float32) * (lum > .08)
luzV = np.zeros((H, W), bool); luzV[300:520, 920:1295] = True
luces_ciudad = ((r > .72) & (g > .45) & (b < .6) & (rect(925, 100, 1290, 420) > 0)).astype(np.float32)
luces_ciudad2 = ((r > .6) & (b > .5) & (g > .45) & (rect(1180, 230, 1260, 700) > 0) & (lum > .5)).astype(np.float32)
rng2 = np.random.RandomState(9); fase_c = rng2.rand(H, W).astype(np.float32) * 6.28
naves = [(rng2.rand() * 40, rng2.uniform(105, 330), rng2.uniform(16, 36), rng2.uniform(.6, 1.2), rng2.randint(0, 3)) for _ in range(6)]
COL = [((1, .3, .3), (.3, 1, .6)), ((1, .8, .2), (.4, .7, 1)), ((.8, .3, 1), (1, .5, .2))]
# ── easter egg: Pip pescando en el vaso de whisky de la barra (mismo sprite que la charca) ──────────────
from PIL import ImageDraw
PIPS = {}
for rp in (0, 1):
    for pk in (0, 1):
        a = np.array(Image.open(f'/tmp/claude-0/s/770858390040/scratchpad/taberna/pip_{rp}{pk}.png').convert('RGB'))
        a = a[25:53, 15:43]; al = ~((a[..., 0] == 255) & (a[..., 1] == 0) & (a[..., 2] == 255))
        rgba = np.dstack([a, (al * 255).astype(np.uint8)])
        PIPS[(rp, pk)] = Image.fromarray(rgba, 'RGBA').resize((42, 42), Image.NEAREST)
OX, OY = 200, 395                                      # esquina del recuadro donde se dibuja el easter egg (en la imagen de 1672 px)
def pip_pescando(o, t):
    resp = int(math.sin(t * 1.6) * .5 + .5 > .5); parp = int((t % 5.3) < .14)
    lay = Image.new('RGBA', (150, 115), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    lay.alpha_composite(PIPS[(resp, parp)], (225 - OX, 456 - OY))
    c = (t + 3) % 11; pica = 0 < c < 1.6
    tirón = (math.sin(c * 14) * 2.2 + 2) if pica else 0
    bob = math.sin(t * 2.1) * 1.2 + (4 if pica and c < 1.2 else 0)
    hand = (259 - OX, 484 - OY); tip = (292 - OX, 424 - OY + math.sin(t * 1.3) * .8 + tirón * .4)
    d.line([hand, tip], fill=(106, 66, 40, 255), width=3)
    bx, by = 293 - OX, 458 - OY + bob
    d.line([tip, (bx, by - 2)], fill=(235, 235, 235, 170), width=1)
    d.rectangle([bx - 3, by - 3, bx + 2, by - 1], fill=(255, 255, 255, 255)); d.rectangle([bx - 3, by, bx + 2, by + 2], fill=(224, 74, 58, 255))
    ph = (t * .45) % 1; rr = 3 + ph * 12
    d.ellipse([bx - rr, by + 4 - rr * .28, bx + rr, by + 4 + rr * .28], outline=(255, 255, 255, int(110 * (1 - ph))), width=1)
    if pica: 
        for k in range(3): rr = 4 + k * 4 + c * 6; d.ellipse([bx - rr, by + 4 - rr * .28, bx + rr, by + 4 + rr * .28], outline=(255, 255, 255, 130), width=1)
    L = np.asarray(lay).astype(np.float32) / 255; reg = o[OY:OY + 115, OX:OX + 150]
    o[OY:OY + 115, OX:OX + 150] = reg * (1 - L[..., 3:4]) + L[..., :3] * L[..., 3:4]
def fotograma(t):
    o = deformar(t)
    pip_pescando(o, t)
    # neones
    for i, (k, (_, vel, amp)) in enumerate(SIGNS.items()):
        p = 1 + amp * math.sin(t * vel + i * 1.7) * .5; fl = 1.0
        if k == 'bar': c = (t + 2) % 11; fl = .35 if (0 < c < .09 or .22 < c < .3) else 1.0
        if k == 'sake': c = (t + 5) % 14; fl = .5 if 0 < c < .12 else 1.0
        o += img * masks[k][..., None] * ((p - 1) + (fl - 1)) * .8 + glows[k] * (.28 * p * fl - .18)
    ph = np.sin(t * 1.6 + xx * .006 + yy * .004)[..., None]
    o += cianGlow * cian[..., None] * (.25 + .25 * ph) * 1.2 + img * cian[..., None] * .2 * ph + img * mor[..., None] * .16 * np.sin(t * 1.2 + xx * .005)[..., None]
    # luces de colores que pasean por el local
    for (cx, cy, rad, col, a) in [(400 + 520 * math.sin(t * .13), 330 + 90 * math.sin(t * .19), 420, (1, .2, .8), .07), (1200 + 420 * math.cos(t * .11), 520 + 110 * math.sin(t * .14), 460, (.1, .7, 1), .06)]:
        o += disco(cx, cy, rad, col, a) * (.3 + lum[..., None] * 1.3)
    # tarro con vela, lámparas, farol de pared, brasa del cigarrillo
    fl = .9 + .12 * math.sin(t * 13) + .08 * math.sin(t * 7.3 + 1) + .05 * rng.rand()
    o += img * tarro[..., None] * (fl - 1) * 1.4 + disco(1550, 740, 90, (1, .55, .2), .13 * fl)
    for (cx, cy, rad, ph0) in [(680 + 6 * math.sin(t * .85) * .5, 70, 150, 0), (872 + 4 * math.sin(t * 1.05 + 1.2), 125, 110, 1.3)]:
        o += disco(cx, cy, rad, (1, .6, .2), .1 + .04 * math.sin(t * .9 + ph0))
    o += disco(895, 285, 45, (1, .55, .2), .12 + .06 * math.sin(t * 5) * math.sin(t * 2.1)) + disco(395, 600, 60, (1, .55, .2), .1 + .05 * math.sin(t * 2.2))
    tcg = t % CICLO; brasa = .2 + .6 * (math.exp(-((tcg - 1.1) / .6) ** 2))
    o += disco(796, 273, 13, (1, .35, .1), brasa) + disco(796, 273, 40, (1, .3, .1), brasa * .15)
    # vinilo: reflejos que giran sobre el disco
    hv = (np.maximum(0, np.cos(ang - t * 3.2)) ** 8 + .6 * np.maximum(0, np.cos(ang - t * 3.2 + math.pi)) ** 8) * anillo
    o += hv[..., None] * np.array([.55, .55, .8], np.float32) * .55
    # altavoz del DJ al ritmo y tragaperras
    bom = max(0, math.cos(t * 2 * math.pi / BEAT)) ** 4
    o += img * rect(1550, 45, 1645, 155)[..., None] * bom * .25
    for (i, (x0, y0, cw, ch)) in enumerate(celdas):
        k = int(t * 2.6 + i * 1.7); v = .8 + .55 * np.random.RandomState(k * 13 + i).rand()
        o[y0:y0 + ch, x0:x0 + cw] *= v
    o[350:378, 1590:1655] *= .85 + .35 * (int(t * 3) % 2)
    # barra: brillo que se desliza por la madera
    px = 200 + ((t * 70) % 1500) - 150
    band = rect(200, 488, 1250, 512) * np.exp(-((xx - px) / 110.0) ** 2)
    o += img * band[..., None] * .5
    # ventana: ciudad que titila, rayos, reflector, lluvia, naves con estela
    tw = (.55 + .6 * np.sin(t * 2.2 + fase_c)) * luces_ciudad
    o += img * (tw * .6)[..., None] + disco(1100, 260, 1, (0, 0, 0), 0)
    o += img * (luces_ciudad2 * (.5 * np.sin(t * 1.7 + fase_c)))[..., None]
    c = (t - 7.5) % 19.0
    flash = (1.0 if c < .08 else 0) + (.7 if .18 < c < .26 else 0) + (.35 if .3 < c < .4 else 0) * (1 if t >= 7.5 else 0)
    if flash: o += img * (ventana * flash)[..., None] * np.array([.9, .8, 1.3], np.float32)
    ox_, oy_ = 1105, 430; aa = -math.pi / 2 + .45 * math.sin(t * .33)
    dang = np.arctan2(yy - oy_, xx - ox_); dist = np.hypot(xx - ox_, yy - oy_)
    beam = np.exp(-((((dang - aa + math.pi) % (2 * math.pi)) - math.pi) / .045) ** 2) * (dist < 340) * ventana * (1 - dist / 340)
    o += beam[..., None] * np.array([.5, .6, .9], np.float32) * .22
    ra = np.zeros((H, W), np.float32)
    for k in range(80):
        rs = np.random.RandomState(k + 100); x = 930 + rs.rand() * 350; v = 300 + rs.rand() * 220; y = (rs.rand() * 400 + t * v) % 340 + 90
        ra[int(y):int(y) + 11, int(x)] = .26
    o += ra[..., None] * ventana[..., None] * np.array([.7, .8, 1.0], np.float32)
    for (x0, y0, v, sc, cc) in naves:
        x = 925 + ((x0 * 9 + t * v) % 470) - 50; y = y0 + math.sin(t * .8 + x0) * 6
        if 928 < x < 1285:
            w_ = int(14 * sc); o[int(y):int(y) + 3, int(x) - w_ // 2:int(x) + w_ // 2] *= .15
            on = int(t * 3 + x0) % 2; c1, c2 = COL[cc]
            o[int(y) - 1:int(y) + 1, int(x) - w_ // 2:int(x) - w_ // 2 + 2] = c1 if on else np.array(c1) * .4
            o[int(y) - 1:int(y) + 1, int(x) + w_ // 2 - 2:int(x) + w_ // 2] = c2 if not on else np.array(c2) * .4
            for q in range(1, 18):                                   # estela
                xs = int(x - q * 4 * (1 if v > 0 else -1))
                if 928 < xs < 1285: o[int(y):int(y) + 2, xs:xs + 3] += np.array(c1, np.float32) * .35 * (1 - q / 18)
    # niebla baja, polvo en suspensión
    off = int(t * 14) % W; fa = fogA[:, off:off + W]; fb = fogB[:, (W - int(t * 8) % W):(W - int(t * 8) % W) + W]
    fogm = np.clip((fa * .6 + fb * .4 - .38) * 2.2, 0, 1) * bandaN
    o = o * (1 - fogm[..., None] * .16) + fogm[..., None] * np.array([.55, .35, .75], np.float32) * .16
    for (px0, py0, vel, ph0) in polvo:
        px_ = (px0 + math.sin(t * .5 + ph0) * 20 + t * 5) % W; py_ = (py0 - t * vel * .4 + math.sin(t * .8 + ph0) * 6) % H
        a = (.25 + .6 * max(0, math.sin(t * 1.4 + ph0 * 3))) * (.4 + lum[int(py_), int(px_)] * 1.5)
        o[int(py_):int(py_) + 2, int(px_):int(px_) + 2] += np.array([1, .85, .6], np.float32) * a * .5
    # humo del cigarrillo y vapor de los vasos
    hm = humo(t, 822, 268, 1) * .6
    o = o * (1 - hm[..., None] * .9) + hm[..., None] * np.array([.78, .76, .84], np.float32) * .9
    humo_gemini(o, t)
    for (vx_, vy_, nm) in [(320, 430, 5), (352, 470, 6)]:
        h2 = humo(t + nm, vx_, vy_, nm, esc=.4, alf=.4, alt=18); o = o * (1 - h2[..., None] * .8) + h2[..., None] * np.array([.9, .85, .8], np.float32) * .8
    # suelo mojado: ondulación y destellos
    y0f = 862; crop = o[y0f:H].copy(); fh, fw = crop.shape[:2]
    gy, gx = np.mgrid[0:fh, 0:fw].astype(np.float32); wv = (gy / fh) * 3.2
    for c in range(3): o[y0f:H, :, c] = map_coordinates(crop[..., c], [gy, gx + wv * np.sin(gy * .5 + t * 2.6 + gx * .018)], order=1, mode='nearest')
    br = (lum[y0f:H] > .3) * (np.sin(t * 3 + fase_c[y0f:H]) > .85)
    o[y0f:H] += br[..., None] * .22
    # cámara y acabado
    z = 1.015 + .03 * (1 - math.cos(t * 2 * math.pi / 40)); cw, ch = W / z, H / z
    cx = min(max(W / 2 + 18 * math.sin(t * 2 * math.pi / 55), cw / 2), W - cw / 2); cy = min(max(H / 2 + 10 * math.sin(t * 2 * math.pi / 70 + 1), ch / 2), H - ch / 2)
    im = Image.fromarray((np.clip(o * vig, 0, 1) * 255).astype(np.uint8)).resize((1920, 1080), Image.LANCZOS, box=(cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2))
    a = np.asarray(im).astype(np.float32) + rng.randn(1080, 1920, 1).astype(np.float32) * 3.2
    return np.clip(a, 0, 255).astype(np.uint8)
if __name__ == '__main__':
    out, val = sys.argv[1], float(sys.argv[2])
    if out.endswith('.png'): Image.fromarray(fotograma(val)).save(out); sys.exit()
    FPS = 24; pr = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1920x1080', '-r', str(FPS), '-i', '-',
        '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
    for f in range(int(val * FPS)): pr.stdin.write(fotograma(f / FPS).tobytes())
    pr.stdin.close(); pr.wait()
