# python3 still.py preset salida.mp4 segundos   (preset: perro | brazo)
# Anima una imagen fija con código: neones/LED que pulsan, farol, vapor, charcos, brillos y un lento acercamiento de cámara.
import sys, numpy as np, subprocess
from PIL import Image
from scipy.ndimage import gaussian_filter, zoom
U='/root/.claude/uploads/6a5974d6-458d-50f4-8e10-dcb48831fbd2/'
P={
 'perro':dict(src='7086e360-image.jpg', foco=(900,420), zoom=.06,
   luces=[(848,376,40,[.6,.12,.05]),(298,505,50,[.05,.25,.6]),(580,380,55,[.05,.25,.6])],   # ojo rojo, núcleos azules
   vapor=[(1015,520),(735,515)], charco_y=560, llama=[]),
 'brazo':dict(src='b3017376-image.jpg', foco=(760,400), zoom=.05,
   luces=[(1305,395,90,[.5,.25,.03]),(1105,440,60,[.35,.2,.05])],     # llama del farol y reflejo del whisky
   vapor=[], charco_y=470, llama=[(1305,395)]),

 'bar2':dict(src='1d029f66-image.jpg', foco=(672,378), zoom=.06,
   luces=[(210,50,70,[.5,.3,.05]),(548,60,70,[.5,.3,.05]),(700,75,60,[.5,.3,.05]),(1245,585,60,[.5,.15,.03]),(432,370,45,[.1,.25,.6])],
   vapor=[(590,170),(580,335),(1075,300)], lluvia=[(735,95,1010,440)], charco_y=600, llama=[]),
 'barman':dict(src='b0b3438e-image.jpg', foco=(672,378), zoom=.05,
   luces=[(610,185,28,[.1,.35,.7]),(737,198,28,[.1,.35,.7]),(1100,120,80,[.5,.3,.05])],
   vapor=[], lluvia=[], charco_y=9999, llama=[]),
 'cartas':dict(src='fa3dc4d2-image.jpg', foco=(672,400), zoom=.05,
   luces=[(690,115,90,[.5,.3,.05]),(70,140,40,[.45,.25,.05]),(1180,210,40,[.45,.25,.05])],
   vapor=[(870,615),(760,350)], lluvia=[(1175,40,1344,330)], charco_y=700, llama=[]),
 'retrato':dict(src='5e9b00d6-image.jpg', foco=(432,420), zoom=0, pan=((0,170),(0,520)),
   luces=[(160,110,80,[.5,.3,.05]),(750,235,60,[.5,.3,.05]),(690,722,14,[1,.4,.1])],
   vapor=[(692,712)], lluvia=[], charco_y=9999, llama=[]),
}[sys.argv[1]]
P.setdefault('lluvia',[])
img=np.asarray(Image.open(U+P['src']).convert('RGB')).astype(np.float32)/255
H,W,_=img.shape
mx=img.max(2); mn=img.min(2); sat=(mx-mn)/(mx+1e-4)
R,G,B=img[...,0],img[...,1],img[...,2]
calido=(R>G)&(G>B*.9)&(R-B>.2)
neon=gaussian_filter(((sat>.4)&(mx>.7)&~calido).astype(np.float32),.8)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
rng=np.random.RandomState(3)
fase=zoom(gaussian_filter(rng.rand(H//60+2,W//60+2),.7),(60,60),order=1)[:H,:W]*6.28
charco=((yy>P['charco_y'])&(sat>.2)&(mx>.3)).astype(np.float32); charco=gaussian_filter(charco,2)
def ruido(seed,sc):
    r=np.random.RandomState(seed).rand(H//sc+2,W//sc+2).astype(np.float32)
    return zoom(r,(sc,sc),order=1)[:H,:W]
def frame(t,dur):
    o=img.copy()
    g=(.9+.1*np.sin(t*2.0+fase))*np.where(np.sin(t*.8+fase*3)>.985,.6,1.0)
    o=o*(1+(g[...,None]-1)*neon[...,None]*1.2)
    glow=gaussian_filter(img*neon[...,None],[7,7,0])
    o+=glow*(.5+.2*np.sin(t*1.6+fase[...,None]))
    for cx,cy,r,col in P['luces']:
        f=.75+.25*np.sin(t*5.3+cx)+.12*np.sin(t*11+cy)
        m=np.exp(-(((xx-cx)/r)**2+((yy-cy)/r)**2))
        o+=m[...,None]*np.array(col)*f*.5
    for cx,cy in P['llama']:     # parpadeo de la llama
        m=np.exp(-(((xx-cx)/16)**2+((yy-cy)/26)**2))
        o+=m[...,None]*np.array([.5,.3,.05])*(.4+.4*np.sin(t*9+1)+.2*np.sin(t*17))
    rip=np.sin(xx/11+t*1.8+np.sin(yy/15+t)*2)*.5+.5
    o+=charco[...,None]*(rip[...,None]*.1)*img
    for k,(sx,sy) in enumerate(P['vapor']):
        d=yy-sy; alt=np.clip(-d,0,150)
        cen=sx+np.sin(t*.9+yy/22+k)*10+(-d)*.1
        m=np.exp(-((xx-cen)/(10+alt*.3))**2)*(d<0)*(alt<150)*(1-alt/150)
        m*=np.clip(.3+ruido(30+k,18)[(yy.astype(int)+int(t*26))%H,xx.astype(int)],0,1)
        o=o*(1-m[...,None]*.35)+m[...,None]*.35*np.array([.8,.78,.88])
    # polvo en el aire
    for i in range(18):
        px=(np.random.RandomState(i).rand()*W+t*8*(1+i%3))%W; py=(np.random.RandomState(i+99).rand()*H-t*5*(1+i%2))%H
        o+=np.exp(-(((xx-px)/2.2)**2+((yy-py)/2.2)**2))[...,None]*.18*(.5+.5*np.sin(t*2+i))
    for (a,b,c,d) in P['lluvia']:
        L=np.zeros((H,W),np.float32); r=np.random.RandomState(5)
        for k in range(70):
            gx=a+r.rand()*(c-a); gy=b+((r.rand()*(d-b)+(t*r.uniform(120,220)))%(d-b)); L[int(gy):int(min(d,gy+14)),int(gx)]=1
        L=gaussian_filter(L,.7); o+=L[...,None]*np.array([.35,.4,.6])*.45
    o*=1+.012*np.sin(t*4)
    o+=(np.random.rand(H,W,1).astype(np.float32)-.5)*.022
    o*=(1-.25*(((xx/W-.5)**2+(yy/H-.5)**2)*2))[...,None]
    im=Image.fromarray((np.clip(o,0,1)*255).astype(np.uint8))
    z=1+P['zoom']*t/dur; cw=W/z; ch=cw*9/16; fx,fy=P['foco']
    if 'pan' in P:
        (ax,ay),(bx,by)=P['pan']; u=t/dur; u=u*u*(3-2*u); x0=ax+(bx-ax)*u; y0=ay+(by-ay)*u
    else:
        ch=H/z if H*16/9>=W else ch; cw=ch*16/9
        x0=min(max(fx-cw/2,0),W-cw); y0=min(max(fy-ch/2,0),H-ch)
    return np.asarray(im.resize((1920,1080),Image.LANCZOS,box=(x0,y0,x0+cw,y0+ch)))
out=sys.argv[2]; dur=float(sys.argv[3]); fps=24
p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080','-r',str(fps),'-i','-','-c:v','libx264','-crf','18','-pix_fmt','yuv420p',out],stdin=subprocess.PIPE)
for n in range(int(dur*fps)): p.stdin.write(frame(n/fps,dur).tobytes())
p.stdin.close(); p.wait()
