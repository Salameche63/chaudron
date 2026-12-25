#!/usr/bin/env python3
"""Outils de construction de « Ça mijote ! ».
Source unique : dev/master.txt (le jeu complet, un seul fichier HTML).
  python3 dev/build.py check    -> vérifie la syntaxe JS du master (node --check)
  python3 dev/build.py test     -> fabrique /tmp/test.html et /tmp/testw.html pour les tests Playwright
  python3 dev/build.py beta     -> écrit beta/index.html (sauvegarde séparée 'chaudron-beta', partie de test injectée)
  python3 dev/build.py release  -> écrit index.html (jeu officiel) + incrémente le cache du service worker
                                   ⚠ seulement quand l'utilisateur a dit « passe en officiel »
"""
import re,sys,os,subprocess,shutil
D=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(D)
M=os.path.join(D,'master.txt')
def master():return open(M,encoding='utf8').read()
def check(s=None):
    s=s or master();js=max(re.findall(r'<script>(.*?)</script>',s,re.S),key=len)
    open('/tmp/x.js','w').write(js);r=subprocess.run(['node','--check','/tmp/x.js']);
    if r.returncode:sys.exit('ERREUR de syntaxe JS')
    # deux éléments fixes avec le même id : le jeu ne trouve que le premier, l'autre casse en silence
    h=re.sub(r'<(script|style)\b.*?</\1>','',s,flags=re.S);n={}
    for k in re.findall(r'\sid="([^"]+)"',h):n[k]=n.get(k,0)+1
    d=[k for k,v in n.items() if v>1]
    if d:sys.exit('ERREUR : id en double dans la page : '+', '.join(d))
    print('syntaxe OK')
def test():
    s=master();i=s.find("/* ---------- Démarrage ---------- */");assert i>0
    s=s[:i]+"window.__S=()=>S;window.__E=(c)=>eval(c);\n"+s[i:]
    open('/tmp/testw.html','w').write(s)  # sans cale : teste la remise à zéro 1.0
    shim="<script>try{const k='chaudron-v2',r=JSON.parse(localStorage.getItem(k)||'null');if(r&&!r.w1){r.w1=1;localStorage.setItem(k,JSON.stringify(r));}}catch(e){}</script>\n"
    assert s.count('<script>\n(()=>{')==1
    open('/tmp/test.html','w').write(s.replace('<script>\n(()=>{',shim+'<script>\n(()=>{'))
    s2=open('/tmp/test.html').read().replace("location.protocol!=='https:'",'false');open('/tmp/tests.html','w').write(s2)
    print('/tmp/test.html, /tmp/testw.html, /tmp/tests.html prêts')
def icones(d,mf):
    # icônes de dev/icones (fabriquées par dev/icone.js) : la bêta a les siennes, celles du jeu officiel ne changent qu'avec « release »
    for f in sorted(os.listdir(os.path.join(D,'icones'))):
        if f.endswith('.png') or (mf and f.endswith('.webmanifest')):shutil.copyfile(os.path.join(D,'icones',f),os.path.join(d,f))
def sw(d,p,n,mf):
    # dev/sw.js -> sw.js (officiel) ou beta/sw.js : chacun son nom de copie, pour ne jamais effacer celle de l'autre
    w=open(os.path.join(D,'sw.js'),encoding='utf8').read()
    for a,b in [("const P = 'chaudron-v', CACHE = P + '0';","const P = '%s', CACHE = P + '%s';"%(p,n)),("'./manifest.webmanifest'","'%s'"%mf)]:
        assert w.count(a)==1,a;w=w.replace(a,b)
    open(os.path.join(d,'sw.js'),'w',encoding='utf8').write(w)
def beta():
    # beta/?nouveau : une partie toute neuve, rangée à part ; la partie de la bêta et celle du jeu officiel ne bougent pas
    s=master();check(s)
    for a,b in [('<title>','<title>[BETA] '),('href="manifest.webmanifest"','href="../manifest.webmanifest"'),("const KEY='chaudron-v2',","const KEY=/[?&]nouveau\\b/.test(location.search)?'chaudron-beta-nouveau':'chaudron-beta',"),("fetch('saves/'+t.toLowerCase()","fetch('../saves/'+t.toLowerCase()"),("const CRF='courrier.json'","const CRF='../courrier.json'")]:
        assert s.count(a)==1,a;s=s.replace(a,b)
    s=s.replace('<script>\n(()=>{',open(os.path.join(D,'beta_inject.html'),encoding='utf8').read()+'<script>\n(()=>{')
    open(os.path.join(R,'beta','index.html'),'w',encoding='utf8').write(s);icones(os.path.join(R,'beta'),False);sw(os.path.join(R,'beta'),'chaudron-beta-',re.search(r'const VER=(\d+)',s).group(1),'../manifest.webmanifest');print('beta/index.html écrit')
def release():
    s=master();check(s);open(os.path.join(R,'index.html'),'w',encoding='utf8').write(s);icones(R,True)
    w=open(os.path.join(R,'sw.js'),encoding='utf8').read();m=re.search(r"chaudron-v(\d+)'|CACHE = P \+ '(\d+)'",w);n=int(m.group(1) or m.group(2))
    sw(R,'chaudron-v',n+1,'./manifest.webmanifest');print('index.html écrit, cache chaudron-v%d -> chaudron-v%d'%(n,n+1))
{'check':check,'test':test,'beta':beta,'release':release}[sys.argv[1] if len(sys.argv)>1 else 'check']()
