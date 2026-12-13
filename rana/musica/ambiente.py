# python3 ambiente.py entrada.mp3 salida.mp3 [--lluvia=10-50,90-140 | --lluvia=none] [trueno_s ...]
# --gramofono: suena como un disco de 78 rpm (banda estrecha, oscilación de velocidad, siseo y chasquidos fuertes).
# La lluvia entra y sale con fundidos de 6 s por tramo; sin la opción, suena de principio a fin.
# Capa de ambiente para la taberna: lluvia lejana (tras el cristal), clic de vinilo por vuelta (33 rpm),
# caída de aguja al inicio y truenos graves muy bajos. Todo muy por debajo de la música.
import sys, subprocess, numpy as np
from scipy.signal import butter, sosfilt
SR = 44100
ent, sal = sys.argv[1], sys.argv[2]
opc = [a for a in sys.argv[3:] if a.startswith('--')]
truenos = [float(x) for x in sys.argv[3:] if not x.startswith('--')]
tramos = None
gramofono = '--gramofono' in opc
for o in opc:
    if o.startswith('--lluvia='):
        v = o.split('=')[1]
        tramos = [] if v == 'none' else [tuple(map(float, p.split('-'))) for p in v.split(',')]
raw = subprocess.run(['ffmpeg','-v','error','-i',ent,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
m = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
n = len(m); t = np.arange(n) / SR
rng = np.random.RandomState(7)
def bp(x, lo, hi, o=2):
    return sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2):
    return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
if gramofono:
    # banda estrecha 220–4200 Hz, mono, algo de saturación y oscilación lenta de velocidad (wow ≈ 0,5 Hz y flutter ≈ 6 Hz)
    mono = bp(m.mean(1), 220, 4200, 2)
    mono = np.tanh(mono * 1.6) / 1.6
    idx = np.arange(n) + (.0035 * SR / (2 * np.pi * .5)) * np.sin(2 * np.pi * .5 * t) + (.0008 * SR / (2 * np.pi * 6)) * np.sin(2 * np.pi * 6.3 * t)
    mono = np.interp(idx, np.arange(n), mono)
    m = np.stack([mono, mono], 1).astype(np.float32)
rms = float(np.sqrt((m ** 2).mean()))
# lluvia: ruido filtrado, estéreo, con ondulación lenta; apagada (tras el cristal)
llu = np.stack([bp(rng.randn(n), 900, 5200), bp(rng.randn(n), 900, 5200)], 1)
llu *= (.8 + .2 * np.sin(t * .35) + .1 * np.sin(t * 1.1))[:, None]
llu = llu / llu.std() * rms * .055
# envolvente: tramos con fundidos de 6 s (por defecto, toda la canción con 6 s de entrada y 8 de salida)
if tramos is None: tramos = [(0, t[-1])]
env = np.zeros(n)
for a, b in tramos:
    f = 6.0
    env = np.maximum(env, np.clip((t - a) / f, 0, 1) * np.clip((b - t) / f, 0, 1))
llu *= env[:, None]
# vinilo: surco constante muy bajo + un clic por vuelta (1,8 s)
vin = bp(rng.randn(n), 2500, 9000) * (.012 if gramofono else .004) * rms * 4
vin = np.stack([vin, np.roll(vin, 90)], 1)
clic = np.zeros(n)
for k in np.arange(2.5, t[-1], 60 / (78 if gramofono else 33.33)):
    i = int(k * SR); L = int(.012 * SR)
    if i + L < n: clic[i:i + L] += rng.randn(L) * np.exp(-np.arange(L) / (.002 * SR)) * rms * (.2 if gramofono else .09)
clic = np.stack([clic, clic], 1)
# aguja: soplo de surco que cae al inicio
ag = np.zeros(n); L = int(2.2 * SR)
ag[:L] = bp(rng.randn(L), 200, 4000) * np.hanning(L * 2)[:L] * rms * .22
ag[int(.35 * SR):int(.35 * SR) + 900] += rng.randn(900) * np.exp(-np.arange(900) / 180) * rms * .5   # golpecito
ag = np.stack([ag, ag], 1)
# truenos: rumor grave con subida lenta y caída larga, un poco desplazado entre canales
tru = np.zeros((n, 2))
for s in truenos:
    L = int(7 * SR); i = int(s * SR)
    if i + L > n: continue
    e = np.concatenate([np.linspace(0, 1, int(1.5 * SR)) ** 2, np.exp(-np.arange(L - int(1.5 * SR)) / (2.2 * SR))])
    r = lp(rng.randn(L), 140) * 1.0 + lp(rng.randn(L), 420) * .35
    r *= e * (1 + .4 * np.sin(np.arange(L) / SR * 9)) ; r = r / np.abs(r).max() * rms * .42
    tru[i:i + L, 0] += r; tru[i:i + L, 1] += np.roll(r, 300)
out = m + llu + vin + clic + ag + tru
pico = np.abs(out).max()
if pico > .95: out *= .95 / pico
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(SR),'-i','-','-c:a','libmp3lame','-q:a','2',sal], input=out.astype(np.float32).tobytes())
print('ok', round(rms, 3), 'trueno(s):', truenos)
