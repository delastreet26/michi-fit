import subprocess, sys
U='/root/.claude/uploads/6a5974d6-458d-50f4-8e10-dcb48831fbd2/'
def lento(out, f, vueltas=2, factor=2.0, X=1.0):
    # solo hacia delante: cámara lenta con interpolación (a 640x360), luego 1080p, grano y viñeta;
    # el final de cada vuelta se disuelve con el principio de la siguiente (sin invertir el humo)
    D=3*factor
    n=vueltas
    fc=f"[0:v]setpts={factor}*PTS,minterpolate=fps=24:mi_mode=mci:mc_mode=aobmc:vsbmc=1,scale=1920:1080:flags=lanczos,format=yuv420p,split={n}"
    fc+=''.join(f'[s{i}]' for i in range(n))+';'
    cur='[s0]'; acc=D
    for i in range(1,n):
        fc+=f"{cur}[s{i}]xfade=transition=fade:duration={X}:offset={acc-X:.3f}[x{i}];"; cur=f'[x{i}]'; acc=acc-X+D
    fc+=f"{cur}noise=alls=7:allf=t,vignette=PI/4.5,format=yuv420p[o]"
    subprocess.run(['ffmpeg','-v','error','-y','-i',U+f,'-filter_complex',fc,'-map','[o]','-r','24','-c:v','libx264','-crf','20','-pix_fmt','yuv420p',out],check=True)
    return acc
if __name__=='__main__':
    print(lento(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv)>3 else 2))
