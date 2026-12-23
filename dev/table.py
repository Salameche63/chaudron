# Fond des pages (hors labo) : la table d'alchimiste, une image SVG fixe rangée dans la variable CSS --tbl du master.
# python3 dev/table.py            -> écrit /tmp/table.svg pour la regarder
# python3 dev/table.py --ecrire   -> remplace --tbl dans dev/master.txt
import os,re,sys
import random
random.seed(7)
o=[]
A=o.append
A("<rect width='440' height='956' fill='#1d0f0a'/>")
# mur de planches
A("<linearGradient id='w' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#24130c'/><stop offset='1' stop-color='#4a2a17'/></linearGradient><linearGradient id='t' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#7d4c26'/><stop offset='.25' stop-color='#5b3419'/><stop offset='1' stop-color='#2c170b'/></linearGradient><radialGradient id='g'><stop offset='0' stop-color='#ffc565' stop-opacity='.55'/><stop offset='.45' stop-color='#ff9c3a' stop-opacity='.2'/><stop offset='1' stop-color='#ff9c3a' stop-opacity='0'/></radialGradient>")
A("<rect width='440' height='226' fill='url(#w)'/>")
for x in range(-10,450,55):
    A(f"<path d='M{x} 0V226' stroke='#150a05' stroke-width='2.4'/><path d='M{x+3} 0V226' stroke='#6b4122' stroke-width='1' opacity='.4'/>")
    for k in range(3):
        y=random.randint(8,210);xx=x+random.randint(12,44)
        A(f"<path d='M{xx} {y}q{random.randint(-3,3)} 14 0 {random.randint(24,44)}' stroke='#150a05' stroke-width='1' fill='none' opacity='.5'/>")
# herbes séchées pendues au plafond
def herbe(x,n,c,l):
    A(f"<path d='M{x} -4V{n}' stroke='#a07a48' stroke-width='1.6'/>")
    for i in range(7):
        a=(i-3)*l*.17
        A(f"<path d='M{x} {n}Q{x+a*.5:.0f} {n+l*.5:.0f} {x+a:.0f} {n+l}' stroke='{c}' stroke-width='3.4' stroke-linecap='round' fill='none'/>")
        A(f"<circle cx='{x+a:.0f}' cy='{n+l}' r='2.6' fill='{c}'/>")
    A(f"<path d='M{x-4} {n+1}h8' stroke='#c9a060' stroke-width='3.4' stroke-linecap='round'/>")
A("<g opacity='.42'>")
herbe(326,3,'#8a7a3c',30);herbe(344,8,'#8a5f7c',34)
A("</g>")
# étagère et bocaux, derrière la plaque et les onglets
A("<path d='M0 214H440V226H0Z' fill='#6b4020'/><path d='M0 215H440' stroke='#a87040' stroke-width='1.4'/>")
def bocal(x,c,h=44,w=30):
    y=214
    A(f"<path d='M{x-w/2} {y-h+8}q0-6 5-8h{w-10}q5 2 5 8V{y-3}q0 3-3 3h-{w-6}q-3 0-3-3Z' fill='#cfe2ee' fill-opacity='.14' stroke='#dcecf6' stroke-opacity='.5' stroke-width='1.6'/><path d='M{x-w/2+2.5} {y-h*.55}h{w-5}V{y-2.5}h-{w-5}Z' fill='{c}' opacity='.75'/><path d='M{x-w/2+4} {y-h-6}h{w-8}v7h-{w-8}Z' fill='#b07a40' stroke='#2a1408' stroke-width='1.2'/><path d='M{x-w/2+5} {y-h+10}v{h*.45:.0f}' stroke='#fff' stroke-width='2' stroke-linecap='round' opacity='.35'/>")
def fio(x,c):
    y=214
    A(f"<path d='M{x-4} {y-46}v15l-11 24q-1 7 5 7h20q6 0 5-7l-11-24v-15Z' fill='#cfe2ee' fill-opacity='.14' stroke='#dcecf6' stroke-opacity='.5' stroke-width='1.6'/><path d='M{x-9} {y-19}h18l5 12q0 5-3 5h-22q-3 0-3-5Z' fill='{c}' opacity='.8'/><path d='M{x-4.5} {y-52}h9v7h-9Z' fill='#b07a40' stroke='#2a1408' stroke-width='1.2'/>")
bocal(26,'#7a4a9a',52,34);fio(64,'#3f9a6a');bocal(100,'#c0702a',38,28);bocal(338,'#4a8a4a',40,30);fio(376,'#b8405e');bocal(412,'#c89a3a',54,34)
# la table
A("<path d='M0 226H440V956H0Z' fill='url(#t)'/><path d='M0 227H440' stroke='#c08850' stroke-width='2'/>")
for y in (300,392,500,622,760,880):
    A(f"<path d='M0 {y}H440' stroke='#1c0d05' stroke-width='2.6'/><path d='M0 {y+2.4}H440' stroke='#8a5a30' stroke-width='1' opacity='.4'/>")
for i in range(26):
    y=random.randint(236,940);x=random.choice([random.randint(-20,30),random.randint(380,430)])
    A(f"<path d='M{x} {y}q{random.randint(16,34)} {random.randint(-4,4)} {random.randint(40,70)} 0' stroke='#1c0d05' stroke-width='1.1' fill='none' opacity='.45'/>")
A("<ellipse cx='220' cy='590' rx='330' ry='420' fill='url(#g)' opacity='.35'/>")
# deux bougies
for x,h in ((20,30),(421,24)):
    A(f"<circle cx='{x}' cy='{186-h}' r='92' fill='url(#g)'/>")
svg="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 440 956' preserveAspectRatio='xMidYMin slice'>"+''.join(o)+"</svg>"
u=svg.replace('%','%25').replace('#','%23').replace('<','%3C').replace('>','%3E')
open('/tmp/table.svg','w').write(svg)
if '--ecrire' in sys.argv:
    p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'master.txt');m=open(p,encoding='utf8').read()
    m,n=re.subn(r'--tbl:url\("data:image/svg\+xml,[^"]*"\)',lambda _:'--tbl:url("data:image/svg+xml,'+u+'")',m);assert n==1,n
    open(p,'w',encoding='utf8').write(m)
print(len(u),'caractères')
# --mur : planches verticales du labo (tuile 220×300) ; --sol : dalles de pierre (tuile 184×56)
random.seed(11)
q=["<svg xmlns='http://www.w3.org/2000/svg' width='220' height='300'><rect width='220' height='300' fill='#4e2e1a'/>"]
for i,c in enumerate(('#4a2b18','#553320','#472916','#50301c')):
    x=i*55
    q.append(f"<rect x='{x}' width='55' height='300' fill='{c}'/><path d='M{x+1} 0V300' stroke='#1a0c06' stroke-width='2.4'/><path d='M{x+3.6} 0V300' stroke='#8a5a34' stroke-width='1' opacity='.4'/>")
    for k in range(4):
        y=random.randint(8,240);xx=x+random.randint(12,46)
        q.append(f"<path d='M{xx} {y}q{random.randint(-4,4)} 18 0 {random.randint(28,52)}' stroke='#1a0c06' fill='none' opacity='.4'/>")
    y=random.randint(40,250);q.append(f"<ellipse cx='{x+random.randint(18,40)}' cy='{y}' rx='3.4' ry='5.4' fill='#2a150a' opacity='.5'/>")
q.append("</svg>")
o=["<svg xmlns='http://www.w3.org/2000/svg' width='184' height='56'><rect width='184' height='56' fill='#1f130c'/>"]
for r_,(y,dx) in enumerate(((0,0),(28,-46))):
    for k in range(3):
        c=('#6e5640','#7a6048','#665039','#745b44')[(k+r_*2)%4]
        o.append(f"<rect x='{dx+k*92+1.2}' y='{y+1.2}' width='89.6' height='25.6' rx='4' fill='{c}'/><path d='M{dx+k*92+7} {y+3.6}h76' stroke='#b89878' stroke-width='1.3' opacity='.4' stroke-linecap='round'/>")
o.append("</svg>")
enc=lambda t:t.replace('%','%25').replace('#','%23').replace('<','%3C').replace('>','%3E')
if '--ecrire' in sys.argv:
    m=open(p,encoding='utf8').read()
    for nom,t in (('mur',q),('sol',o)):
        m,n=re.subn(r'--'+nom+r':url\("data:image/svg\+xml,[^"]*"\)',lambda _:'--'+nom+':url("data:image/svg+xml,'+enc(''.join(t))+'")',m);assert n==1,(nom,n)
    open(p,'w',encoding='utf8').write(m)
print(len(enc(''.join(q))),len(enc(''.join(o))),'caractères (mur, sol)')
# menu du bas : --chv petit chevalet, --cho le même éclairé (onglet ouvert), --tab dessus de table vu de haut
def chevalet(on):
    K="#2d1506";f,p0,p1=("#f2c063","#fffbe6","#ffe2a0") if on else ("#b97f45","#f3e4bd","#d3b679")
    j=lambda d,w=5.4:f"<path d='{d}' stroke='{K}' stroke-width='{w+3}' stroke-linecap='round'/><path d='{d}' stroke='#a56a36' stroke-width='{w}' stroke-linecap='round'/>"
    h=lambda d:f"<path d='{d}' stroke='#e0ac6c' stroke-width='1.3' stroke-linecap='round' opacity='.8'/>"
    return ("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 84 80'><radialGradient id='p' cx='.5' cy='.42' r='.72'><stop offset='0' stop-color='"+p0+"'/><stop offset='1' stop-color='"+p1+"'/></radialGradient><linearGradient id='b' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#dba468'/><stop offset='.3' stop-color='#a86c38'/><stop offset='1' stop-color='#6e4120'/></linearGradient>"
     # ombres sur la table
     "<g fill='#120601' opacity='.42'><ellipse cx='45' cy='75.500' rx='34' ry='3.400'/><ellipse cx='17' cy='76' rx='7' ry='2.400'/><ellipse cx='69' cy='76' rx='7' ry='2.400'/></g>"
     # pied arrière, puis les deux pieds avant
     "<path d='M42 10V66' stroke='#2d1506' stroke-width='6.500' stroke-linecap='round'/><path d='M42 10V66' stroke='#5c3719' stroke-width='3.600' stroke-linecap='round'/>"
     +j('M37 6L18 74')+j('M47 6L66 74')+h('M35.500 8L17 73.500')+h('M45.500 8L64.500 73.500')
     +f"<rect x='34' y='1.500' width='16' height='7' rx='3' fill='url(#b)' stroke='{K}' stroke-width='1.700'/>"
     # tableau : cadre, feuille
     +f"<rect x='15' y='7.500' width='54' height='43.500' rx='4' fill='{f}' stroke='{K}' stroke-width='1.900'/><path d='M18 9.700H66' stroke='#fff0c8' stroke-width='1.200' stroke-linecap='round' opacity='.7'/><rect x='18.700' y='11.200' width='46.600' height='37' rx='2' fill='url(#p)' stroke='{K}' stroke-width='1.100'/>"
     +f"<path d='M20 45.500q8-2.500 14 0M50 13.500q7 2 13 .4' stroke='#8a5a24' stroke-width='.9' fill='none' opacity='.35'/>"
     # tablette qui porte le tableau
     +f"<rect x='9.500' y='49.500' width='65' height='6.500' rx='2.400' fill='url(#b)' stroke='{K}' stroke-width='1.800'/><path d='M12.500 51.500H71.500' stroke='#ffe0b0' stroke-width='1.100' stroke-linecap='round' opacity='.75'/></svg>")
tab=["<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 440 40' preserveAspectRatio='none'><linearGradient id='t' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#6a4122'/><stop offset='1' stop-color='#a56d3c'/></linearGradient><rect width='440' height='40' fill='url(#t)'/>"]
for i in range(-7,8):
    tab.append(f"<path d='M{220+i*38} 0L{220+i*58} 40' stroke='#2d1506' stroke-width='1.500' opacity='.55'/><path d='M{221.5+i*38} 0L{221.8+i*58} 40' stroke='#e0ac6c' stroke-width='.8' opacity='.4'/>")
random.seed(5)
for i in range(16):
    a=random.uniform(-6,6);y=random.randint(4,24);l=random.randint(8,14);X=lambda v:220+a*(38+20*v/40)
    tab.append(f"<path d='M{X(y):.0f} {y}L{X(y+l):.0f} {y+l}' stroke='#3a1c0a' stroke-width='1' opacity='.35'/>")
tab.append("</svg>")
if '--ecrire' in sys.argv:
    m=open(p,encoding='utf8').read()
    for nom,t in (('chv',chevalet(0)),('cho',chevalet(1)),('tab',''.join(tab))):
        m,n=re.subn(r'--'+nom+r':url\("data:image/svg\+xml,[^"]*"\)',lambda _:'--'+nom+':url("data:image/svg+xml,'+enc(t)+'")',m);assert n==1,(nom,n)
    open(p,'w',encoding='utf8').write(m)
print(len(enc(chevalet(0))),len(enc(''.join(tab))),'caractères (chevalet, dessus de table)')
