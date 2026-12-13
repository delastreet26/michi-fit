import sys, numpy as np, subprocess
from PIL import Image
from scipy.ndimage import gaussian_filter, zoom
SRC='/root/.claude/uploads/6a5974d6-458d-50f4-8e10-dcb48831fbd2/d1821c1e-image.jpg'
img=np.asarray(Image.open(SRC).convert('RGB')).astype(np.float32)/255
H,W,_=img.shape
mx=img.max(2); mn=img.min(2); sat=(mx-mn)/(mx+1e-4)
R,G,B=img[...,0],img[...,1],img[...,2]
calido=(R>G)&(G>B*.9)&(R-B>.2)
neon=((sat>.45)&(mx>.8)&~calido).astype(np.float32)
neon=gaussian_filter(neon,.8)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
# charcos: parte baja, zonas oscuras con color
charco=((yy>520)&(sat>.25)&(mx>.35)).astype(np.float32); charco=gaussian_filter(charco,2)
rng=np.random.RandomState(4)
# regiones de neon por zonas -> fase propia (rejilla grande)
fase=gaussian_filter(rng.rand(H//60+1,W//60+1),.7); fase=zoom(fase,(60,60),order=1)[:H,:W]*6.28
# gotas de lluvia
N=260; gx=rng.rand(N)*W; gy=rng.rand(N)*H; gv=rng.uniform(700,1100,N); gl=rng.uniform(10,24,N)
# vapor: fuentes
VAP=[(250,670),(1150,650),(400,390),(1100,330)]
def ruido(t,seed,sc):
    r=np.random.RandomState(seed).rand(H//sc+2,W//sc+2).astype(np.float32)
    return zoom(r,(sc,sc),order=1)[:H,:W]
FOG=[ruido(0,1,90),ruido(0,2,60)]
def frame(t):
    o=img.copy()
    # neon: pulso lento + titileo ocasional por zona
    p=.88+.12*np.sin(t*2.1+fase)
    tit=np.where(np.sin(t*.9+fase*3)>.97,.55,1.0)
    gain=(p*tit)[...,None]
    base=gaussian_filter(img*neon[...,None],[6,6,0])
    o=o*(1+(gain-1)*neon[...,None]*1.2)
    o+=base*(.55+.2*np.sin(t*1.7+fase[...,None]))*(gain)
    # farolillos
    for cx,cy in [(108,268),(328,322),(1062,314),(1276,255)]:
        f=.8+.2*np.sin(t*7+cx)+.1*np.sin(t*13+cy)
        m=np.exp(-(((xx-cx)/70)**2+((yy-cy)/70)**2))
        o+=m[...,None]*np.array([.35,.14,.02])*f
    # charcos: brillo que ondula
    rip=np.sin(xx/9+t*2.2+np.sin(yy/13+t)*2)*.5+.5
    o+=charco[...,None]*(rip[...,None]*.12)*img
    # vapor
    for k,(sx,sy) in enumerate(VAP):
        n=ruido(0,10+k,28)
        d=(yy-sy)
        alt=np.clip(-d,0,170)
        cen=sx+np.sin(t*.8+yy/25+k)*12+(-d)*.12
        m=np.exp(-((xx-cen)/(14+alt*.35))**2)*(d<0)*(alt<170)*(1-alt/170)
        m*=np.clip(.35+ruido(0,20+k,20)[(yy.astype(int)+int(t*30))%H,xx.astype(int)]*1.0,0,1)
        o=o*(1-m[...,None]*.38)+m[...,None]*.38*np.array([.75,.7,.85])
    # humo del cigarro (boca ~ (690,166))
    for i in range(3):
        ph=(t*.45+i/3)%1; sy=166-ph*140; sx=690+np.sin(ph*6+i)*14+ph*25
        r=8+ph*22
        m=np.exp(-(((xx-sx)/r)**2+((yy-sy)/(r*1.4))**2))*(1-ph)*.5
        o=o*(1-m[...,None])+m[...,None]*np.array([.85,.85,.95])
    # brasa
    b=.6+.4*np.sin(t*3)
    o+=np.exp(-(((xx-684)/5)**2+((yy-168)/5)**2))[...,None]*np.array([1,.35,.1])*b*.8
    # lluvia
    L=np.zeros((H,W),np.float32)
    ys=(gy+gv*t)%H
    for x,y,l in zip(gx,ys,gl):
        x0=int(x); y0=int(y)
        L[y0:min(H,y0+int(l)),x0:x0+1]=1
    L=gaussian_filter(L,.6)
    o=o+L[...,None]*np.array([.35,.4,.55])*.5
    # parpadeo de luz general leve + grano + viñeta
    o*=1+.015*np.sin(t*5)
    o+=(np.random.rand(H,W,1).astype(np.float32)-.5)*.025
    v=1-.25*(((xx/W-.5)**2+(yy/H-.5)**2)*2)
    o*=v[...,None]
    return np.clip(o,0,1)
out=sys.argv[1]; dur=float(sys.argv[2]); fps=24
if out.endswith('.png'):
    Image.fromarray((frame(dur)*255).astype(np.uint8)).save(out); sys.exit()
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080','-r',str(fps),'-i','-','-c:v','libx264','-crf','17','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
for n in range(int(dur*fps)):
    f=(frame(n/fps)*255).astype(np.uint8)
    p.stdin.write(np.asarray(Image.fromarray(f).resize((1920,1080),Image.LANCZOS)).tobytes())
p.stdin.close(); p.wait()
