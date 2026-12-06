# Mapa de forma de una canción: energía, bandas, brillo, % percusivo, tonalidad por ventanas y cambios de sección.
# Sirve para estudiar CÓMO crece una pieza (qué capas entran y cuándo), nunca para copiar sus notas.
#   pip install numpy scipy librosa matplotlib
#   ffmpeg -i cancion.mp3 -ac 1 -ar 22050 mono.wav && python3 analiza_forma.py mono.wav mapa.png
import sys
import numpy as np, librosa, matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
y, sr = librosa.load(sys.argv[1], sr=22050, mono=True)
dur = len(y)/sr
hop = 512
tempo, beats = librosa.beat.beat_track(y=y, sr=sr, hop_length=hop)
tempo = float(np.atleast_1d(tempo)[0])
print(f'duracion {dur:.1f}s  tempo estimado {tempo:.1f} bpm')
# energia por segundo
S = np.abs(librosa.stft(y, n_fft=2048, hop_length=hop))
freqs = librosa.fft_frequencies(sr=sr, n_fft=2048)
times = librosa.frames_to_time(np.arange(S.shape[1]), sr=sr, hop_length=hop)
bandas = {'graves <150':(20,150),'bajo-medios 150-500':(150,500),'medios 0.5-2k':(500,2000),'agudos 2-5k':(2000,5000),'brillo >5k':(5000,11000)}
sec = np.arange(0, int(dur))
def por_seg(x):
    return np.array([x[(times>=s)&(times<s+1)].mean() for s in sec])
rms = librosa.feature.rms(S=S)[0]
rms_db = 20*np.log10(por_seg(rms)+1e-9)
B = {}
for n,(a,b) in bandas.items():
    m = (freqs>=a)&(freqs<b); B[n] = por_seg(S[m].sum(axis=0))
# percusivo vs armonico
H, P = librosa.decompose.hpss(S)
perc = por_seg(P.sum(axis=0)); arm = por_seg(H.sum(axis=0))
ratio = perc/(perc+arm+1e-9)
onset_env = librosa.onset.onset_strength(S=librosa.amplitude_to_db(S), sr=sr, hop_length=hop)
dens = por_seg(onset_env)
cen = por_seg(librosa.feature.spectral_centroid(S=S, sr=sr)[0])
# tonalidad por ventanas de 12 s (macro)
chroma = librosa.feature.chroma_cqt(y=y, sr=sr, hop_length=hop)
maj = np.array([6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88]); mnr = np.array([6.33,2.68,3.52,5.38,2.60,3.53,2.54,4.75,3.98,2.69,3.34,3.17])
nombres = ['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B']
def tono(c):
    best=(-9,None)
    for k in range(12):
        for perfil,mod in ((maj,'mayor'),(mnr,'menor')):
            r = np.corrcoef(np.roll(perfil,k), c)[0,1]
            if r>best[0]: best=(r,f'{nombres[k]} {mod}')
    return best
ct = librosa.frames_to_time(np.arange(chroma.shape[1]), sr=sr, hop_length=hop)
print('\nTonalidad aproximada por ventanas de 12 s:')
for t0 in range(0,int(dur),12):
    m=(ct>=t0)&(ct<t0+12)
    if m.sum()<10: continue
    r,n=tono(chroma[:,m].mean(axis=1)); print(f'  {t0:3d}-{min(t0+12,int(dur)):3d}s  {n}  (r={r:.2f})')
# secciones
feat = np.vstack([librosa.feature.mfcc(S=librosa.power_to_db(librosa.feature.melspectrogram(S=S**2, sr=sr)), n_mfcc=13), chroma])
feat = librosa.util.normalize(feat, axis=1)
bounds = librosa.segment.agglomerative(feat, 8)
bt = librosa.frames_to_time(bounds, sr=sr, hop_length=hop)
print('\nCambios de seccion (s):', ', '.join(f'{t:.0f}' for t in bt))
# resumen por tramos de 10 s
print('\nTramo   volumen  perc%  densidad  brillo  | graves bajomed medios agudos brillo (relativo al maximo)')
mx = {n:B[n].max() for n in B}
for t0 in range(0,int(dur),10):
    sl=slice(t0,min(t0+10,len(sec)))
    print(f'{t0:3d}-{t0+10:3d}  {rms_db[sl].mean():6.1f}  {100*ratio[sl].mean():4.0f}   {dens[sl].mean():6.2f}  {cen[sl].mean():6.0f}  | '+'  '.join(f'{B[n][sl].mean()/mx[n]:5.2f}' for n in B))
# grafica
fig,ax=plt.subplots(4,1,figsize=(13,10),sharex=True)
ax[0].plot(sec,rms_db,color='#2a7'); ax[0].set_ylabel('volumen (dB)'); ax[0].set_title('Mapa de energia')
for n in B: ax[1].plot(sec, B[n]/mx[n], label=n)
ax[1].legend(fontsize=7,ncol=5); ax[1].set_ylabel('bandas (rel.)')
ax[2].plot(sec,ratio*100,color='#c55'); ax[2].set_ylabel('% percusivo'); ax[2].plot(sec,dens/dens.max()*50,color='#555',alpha=.6)
ax[3].plot(sec,cen,color='#55c'); ax[3].set_ylabel('brillo (Hz)'); ax[3].set_xlabel('segundos')
for a in ax:
    for t in bt: a.axvline(t,color='k',alpha=.25,ls='--')
plt.tight_layout(); plt.savefig(sys.argv[2] if len(sys.argv)>2 else 'mapa.png',dpi=80)
