#!/usr/bin/env python3
"""Courrier du jeu (7.0) : lettres et codes cadeaux, rangés dans `courrier.json` à la racine du dépôt.
Le jeu lit ce fichier (même adresse que lui, aucun service extérieur). Il suffit de commit/push : pas de nouvelle version à publier.

  python3 dev/courrier.py liste
  python3 dev/courrier.py lettre "Titre" "Texte (\\n = à la ligne)" [--cadeau h=2,pl=10] [--jours 30] [--debut AAAA-MM-JJ] [--pour id_joueur] [--beta]
  python3 dev/courrier.py code NOEL2026 "Titre" [--texte "..."] [--cadeau ro=3,oe=1] [--jours 30] [--debut AAAA-MM-JJ] [--beta]
  python3 dev/courrier.py retire <identifiant de lettre | CODE>

Cadeaux (chacun a un plafond dans le jeu, voir CRG dans le master) :
  h  heures de production (24)   pl perles du monde du joueur (150)      oe œufs (5)       it objets du sac (12)   tk tickets de mini-jeux (10)
  ro tours de roue (10)          ec éclats (10 parts) pa points d’alchimie (100)                ch 1 familier chromatique
  p0 à p5 perles d'une rareté précise (depuis le 22/12/2026 au soir) : communes (150), rares (150), épiques (100), légendaires (60), mythiques (40), divines (30)
Le dépôt est public : ne jamais y écrire un code en clair (seule son empreinte est enregistrée), ni d’information personnelle.
--beta : visible seulement sur la bêta."""
import argparse,datetime,hashlib,json,os,re,sys,unicodedata
F=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'courrier.json')
MAX=dict(h=24,pl=150,oe=5,it=12,tk=10,ro=10,ec=10,pa=100,ch=1,p0=150,p1=150,p2=100,p3=60,p4=40,p5=30)
def lire():
    try:return json.load(open(F,encoding='utf8'))
    except FileNotFoundError:return {'lettres':[],'codes':[]}
def ecrire(j):open(F,'w',encoding='utf8').write(json.dumps(j,ensure_ascii=False,indent=1)+'\n')
def sha(t):return hashlib.sha256(('mijote:'+t).encode()).hexdigest()
def norm(t):return re.sub(r'[^A-Za-z0-9]','',unicodedata.normalize('NFD',t)).upper()
def cadeau(t):
    g={}
    for x in filter(None,(t or '').split(',')):
        k,v=x.split('=');v=int(v)
        if k not in MAX or not 0<v<=MAX[k]:sys.exit(f'Cadeau refusé : {x} (plafonds : {MAX})')
        g[k]=v
    return g
def main():
    a=argparse.ArgumentParser(description=__doc__,formatter_class=argparse.RawDescriptionHelpFormatter);s=a.add_subparsers(dest='c',required=True);s.add_parser('liste')
    l=s.add_parser('lettre');l.add_argument('titre');l.add_argument('texte');l.add_argument('--pour',action='append')
    c=s.add_parser('code');c.add_argument('code');c.add_argument('titre');c.add_argument('--texte',default='')
    for p in (l,c):p.add_argument('--cadeau');p.add_argument('--jours',type=int,default=30);p.add_argument('--debut');p.add_argument('--beta',action='store_true')
    s.add_parser('retire').add_argument('quoi');o=a.parse_args();j=lire()
    if o.c=='liste':
        for x in j['lettres']:print('lettre',x['id'],x['d'],'→',x.get('fin','sans fin'),x['t'],x.get('g') or '','(bêta)' if x.get('b') else '')
        for x in j['codes']:print('code  ',x['h'][:12]+'…',x['d'],'→',x.get('fin','sans fin'),x['t'],x.get('g') or '','(bêta)' if x.get('b') else '')
        return
    if o.c=='retire':
        h=sha(norm(o.quoi));n=len(j['lettres'])+len(j['codes'])
        j['lettres']=[x for x in j['lettres'] if x['id']!=o.quoi];j['codes']=[x for x in j['codes'] if x['h']!=h]
        if n==len(j['lettres'])+len(j['codes']):sys.exit('Rien trouvé à retirer.')
        ecrire(j);print('Retiré.');return
    d=datetime.date.fromisoformat(o.debut) if o.debut else datetime.date.today();x={'d':str(d)}
    if o.jours>0:x['fin']=str(d+datetime.timedelta(days=o.jours))
    x['t']=o.titre;x['x']=o.texte.replace('\\n','\n');g=cadeau(o.cadeau)
    if g:x['g']=g
    if o.beta:x['b']=1
    if o.c=='lettre':
        base=str(d)+'-'+(re.sub('-+','-',re.sub('[^a-z0-9]','-',unicodedata.normalize('NFD',o.titre).encode('ascii','ignore').decode().lower())).strip('-')[:22] or 'lettre');i=base;n=2
        while any(y['id']==i for y in j['lettres']):i=f'{base}-{n}';n+=1
        x={'id':i,**x}
        if o.pour:x['a']=[sha('id:'+p)[:16] for p in o.pour]
        j['lettres'].insert(0,x);print('Lettre ajoutée :',i)
    else:
        k=norm(o.code)
        if not 4<=len(k)<=40:sys.exit('Un code fait de 4 à 40 lettres ou chiffres.')
        if any(y['h']==sha(k) for y in j['codes']):sys.exit('Ce code existe déjà.')
        j['codes'].insert(0,{'h':sha(k),**x});print('Code ajouté :',k)
    ecrire(j)
if __name__=='__main__':main()
