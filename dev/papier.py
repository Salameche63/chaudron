#!/usr/bin/env python3
"""Vieux papier du grimoire (7.2) : fabrique les images de papier et les range dans le master, entre /*PAPIER*/ et /*FIN PAPIER*/.
  python3 dev/papier.py            → aperçus dans /tmp/w/pap
  python3 dev/papier.py --ecrire   → écrit aussi dans dev/master.txt (ne pas retoucher le résultat à la main)
Images (WebP) : le grain, qui se répète sans raccord, et les bords usés, découpés en 9 morceaux (border-image)."""
import base64,os,sys
import numpy as np,cv2
R=os.path.dirname(os.path.abspath(__file__));O='/tmp/w/pap/';os.makedirs(O,exist_ok=True)
rng=np.random.default_rng(1886)
def bruit(n,p,lo=1,hi=1e9,h=None):
    """bruit doux qui se répète sans raccord (spectre 1/f^p)"""
    h=h or n;f=np.hypot(np.fft.fftfreq(h)[:,None]*h,np.fft.fftfreq(n)[None]*n);f[0,0]=1
    a=np.fft.fft2(rng.standard_normal((h,n)))*np.where((f>=lo)&(f<=hi),f**-p,0);a[0,0]=0;a=np.fft.ifft2(a).real
    return (a/a.std()).astype(np.float32)
def melange(im,c,k):return im+(np.array(c,np.float32)[::-1]-im)*np.clip(k,0,1)[...,None]
def ecrit(nom,im,q):
    ok,b=cv2.imencode('.webp',im,[cv2.IMWRITE_WEBP_QUALITY,q]);b=b.tobytes();open(O+nom+'.webp','wb').write(b);cv2.imwrite(O+nom+'.png',im);print(nom,im.shape,round(len(b)/1024,1),'Ko');return 'url(data:image/webp;base64,'+base64.b64encode(b).decode()+')'
BASE=np.array([146,190,214],np.float32)# B,V,R du papier : #d6be92
def grain(n=920):
    im=np.ones((n,n,3),np.float32)*BASE
    im=melange(im,(160,112,58),.115*np.clip(bruit(n,1.7,1,20)+.35,0,3))     # grandes auréoles
    im=melange(im,(240,222,180),.13*np.clip(bruit(n,1.5,2,30),0,3))         # parties plus claires
    im*=(1+.016*bruit(n,.7,20,300))[...,None]                                # grain
    fib=np.zeros((n,n),np.float32)                                           # fibres
    for _ in range(420):
        x,y=rng.uniform(0,n,2);a=rng.normal(0,.5)+(np.pi/2 if rng.random()<.25 else 0);l=rng.uniform(14,60);t=np.linspace(0,1,8);c=rng.normal(0,5)
        P=np.stack([x+l*t*np.cos(a)-c*np.sin(a)*t*(1-t)*4,y+l*t*np.sin(a)+c*np.cos(a)*t*(1-t)*4],1);v=rng.uniform(.15,.5)*(1 if rng.random()<.6 else -1)
        for dx in(-n,0,n):
            for dy in(-n,0,n):
                q=((P+[dx,dy])*16).astype(np.int32)
                if (q.max(0)>0).all() and (q.min(0)<n*16).all():
                    m=np.zeros((n,n),np.uint8);cv2.polylines(m,[q],False,255,1,cv2.LINE_AA,4);fib+=v*m/255
    im=melange(im,(110,70,30),np.clip(fib,0,1)*.3);im=melange(im,(250,236,200),np.clip(-fib,0,1)*.35)
    Y,X=np.mgrid[0:n,0:n].astype(np.float32);nz=bruit(n,1.2,12,140)          # rousseurs
    for _ in range(64):
        x,y=rng.uniform(0,n,2);r=rng.uniform(1.8,7) if rng.random()<.85 else rng.uniform(9,20);dx=(X-x+n/2)%n-n/2;dy=(Y-y+n/2)%n-n/2
        im=melange(im,(120,66,24),np.clip(1.25-np.hypot(dx,dy)/r*(1+.16*nz),0,1)**1.2*rng.uniform(.14,.4))
    return np.clip(im,0,255).astype(np.uint8)
def bords(n=660,s=66):
    """cadre de feuille : bord irrégulier, bruni, ombre dessous ; le milieu de chaque côté se répète sans raccord"""
    p=n-2*s
    def cote(a):# profil périodique d'un côté : ondulations, dents et quelques accrocs
        t=np.arange(p)/p*2*np.pi;f=np.zeros(p)
        for k in range(1,70):f+=rng.normal()*k**-.85*np.cos(k*t+rng.uniform(0,6.28))
        f=f/f.std()*3.2
        for _ in range(3):
            c=rng.uniform(.12,.88)*p;w=rng.uniform(9,20);d=np.abs(np.arange(p)-c);f+=np.clip(1-d/w,0,1)**1.3*rng.uniform(6,11)
        return np.clip(f-f[0],-5,15)
    prof=[cote(i) for i in range(4)];Y,X=np.mgrid[0:n,0:n].astype(np.float32);u=np.arange(n)
    def dep(f):# prolonge le profil dans les coins, avec un bruit nul au raccord
        g=np.zeros(n);g[s:n-s]=f;z=np.cumsum(rng.normal(size=s));z-=np.linspace(z[0],z[-1],s);g[:s]=z/max(1e-6,np.abs(z).max())*4;z=np.cumsum(rng.normal(size=s));z-=np.linspace(z[0],z[-1],s);g[n-s:]=z/max(1e-6,np.abs(z).max())*4;return g.astype(np.float32)
    H,B,G,D=[dep(f) for f in prof];m=17
    dh=Y-m-H[None];db=(n-1-Y)-m-B[None];dg=X-m-G[:,None];dd=(n-1-X)-m-D[:,None]
    r=30.;ax=np.minimum(dg,dd);ay=np.minimum(dh,db);qx=np.maximum(r-ax,0);qy=np.maximum(r-ay,0);d=np.where((ax<r)&(ay<r),r-np.hypot(qx,qy),np.minimum(ax,ay))
    a=np.clip(d+.5,0,1)
    im=np.ones((n,n,3),np.float32)*BASE;nz=bruit(n,1.3,3,60)
    # le grain doit se répéter comme les bords : on n'utilise que le bruit des coins
    w=np.clip(np.minimum(np.minimum(X-s,n-s-X),np.minimum(Y-s,n-s-Y))*-1/20,0,1);cx=(np.clip(np.minimum(X,n-1-X),0,s)<s-1)&(np.clip(np.minimum(Y,n-1-Y),0,s)<s-1);nz=np.where(cx,nz*np.minimum(1,np.minimum(s-np.minimum(X,n-1-X),s-np.minimum(Y,n-1-Y))/14),0)
    im=melange(im,(128,80,34),np.clip(1-d/(46+7*nz),0,1)**1.5*.62)            # bord bruni
    im=melange(im,(70,36,12),np.clip(1-d/(9+3*nz),0,1)**1.1*.62)              # liseré brûlé
    im=melange(im,(252,238,204),np.clip(1-np.abs(d-3)/2.2,0,1)*.16)           # épaisseur du papier
    omb=cv2.GaussianBlur(a.astype(np.float32),(0,0),6);omb=np.roll(omb,5,0);om=np.clip(omb*.62,0,1)*np.clip(np.minimum(np.minimum(X,n-1-X),np.minimum(Y,n-1-Y))/7,0,1)
    pr=np.minimum(np.minimum(X,n-1-X),np.minimum(Y,n-1-Y));k=np.clip((64-pr)/27,0,1);a=a*k*k*(3-2*k)*(pr<66)+a*0 # se fond dans le grain, posé dessous à partir de 11 px
    A=a+om*(1-a)*(k>=1);C=im*(a/np.maximum(A,1e-4))[...,None]+np.array([26,8,14],np.float32)*(1-a/np.maximum(A,1e-4))[...,None]
    out=np.dstack([np.clip(C,0,255),np.clip(A,0,1)*255]).astype(np.uint8);out[s+2:n-s-2,s+2:n-s-2]=0;return out
def etiquette(n=240,s=54):
    """étiquette d'apothicaire : coins creusés, double filet imprimé, papier bruni au bord ; les côtés sont droits (étirés sans défaut)"""
    k=4;N=n*k;Y,X=np.mgrid[0:N,0:N].astype(np.float32);X=(X+.5)/k;Y=(Y+.5)/k;x=np.minimum(X,n-X);y=np.minimum(Y,n-Y);m=4.;R=20.
    def bord(e,rr):return np.minimum(np.minimum(x-m-e,y-m-e),np.hypot(x-m,y-m)-rr)       # distance au bord, creusé d'un quart de cercle à chaque coin
    d=bord(0,R);a=np.clip(d*k+.5,0,1);f1=bord(6.5,R+6.5);f2=bord(12.5,R+12.5)
    im=np.ones((N,N,3),np.float32)*BASE;nz=np.zeros((N,N),np.float32)
    im=melange(im,(150,98,46),np.clip(1-d/22,0,1)**1.4*.5);im=melange(im,(92,52,20),np.clip(1-d/4,0,1)*.6)
    t1=np.clip(1.9-np.abs(f1),0,1);t2=np.clip(1.1-np.abs(f2),0,1);im=melange(im,(74,40,16),t1*.9);im=melange(im,(74,40,16),t2*.8)
    pr=np.minimum(x,y);fo=np.clip((50-pr)/22,0,1);fo=fo*fo*(3-2*fo);al=a*np.maximum(fo,np.maximum(t1*.9,t2*.8)*(pr<50))
    omb=cv2.GaussianBlur(a,(0,0),2.6*k);omb=np.roll(omb,int(2.4*k),0);om=np.clip(omb*.7,0,1)*(1-a)
    A=al+om*(1-al);C=im*(al/np.maximum(A,1e-4))[...,None]+np.array([22,8,12],np.float32)*(1-al/np.maximum(A,1e-4))[...,None]
    out=np.dstack([C,A*255]);out=cv2.resize(out,(n,n),interpolation=cv2.INTER_AREA);out=np.clip(out,0,255).astype(np.uint8);out[s:n-s,s:n-s]=0;return out
G=ecrit('grain',grain(),66);B=ecrit('bords',bords(),70);E=ecrit('etiquette',etiquette(),82)
if '--ecrire' in sys.argv:
    p=R+'/master.txt';s=open(p,encoding='utf8').read();i=s.index('/*PAPIER*/')+len('/*PAPIER*/');j=s.index('/*FIN PAPIER*/')
    s=s[:i]+':root{--pap:'+G+';--bor:'+B+';--eti:'+E+'}'+s[j:];open(p,'w',encoding='utf8').write(s);print('écrit dans le master')
