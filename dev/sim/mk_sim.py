import sys,os
src=sys.argv[1] if len(sys.argv)>1 else os.path.join(os.path.dirname(__file__),'..','master.txt')
out=sys.argv[2] if len(sys.argv)>2 else '/tmp/sim.html'
s=open(src).read()
a="setInterval(()=>{\n  const now=performance.now(),dt=Math.min((now-last)/1000,1);last=now;"
assert s.count(a)==1
s=s.replace(a,"setInterval(()=>{if(window.__sim)return;\n  const now=performance.now(),dt=Math.min((now-last)/1000,1);last=now;")
s=s.replace("if(!document.hidden&&view==='labo')spawnGold();","if(!document.hidden&&view==='labo'&&!window.__sim)spawnGold();")
k="/* ---------- Démarrage ---------- */"
assert s.count(k)==1
s=s.replace(k,open(os.path.join(os.path.dirname(__file__),'inject.js')).read()+"\nwindow.__E=(c)=>eval(c);window.__S=()=>S;\n"+k)
s=s.replace('const KEY=\'chaudron-v2\',','const KEY=\'chaudron-sim\',')
import json
if len(sys.argv)>3:
    for a,b in json.load(open(sys.argv[3])):
        assert s.count(a)>=1,a
        s=s.replace(a,b)
open(out,'w').write(s)
print('ok')
