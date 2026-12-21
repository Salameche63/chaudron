// joue un cycle de plus à partir d'une partie terminée : node cycle.js sim.html sauvegarde.json jours pouvoir [sortie.json]
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [file,save,D,pw,out]=[process.argv[2],process.argv[3],+process.argv[4]||35,+(process.argv[5]||0),process.argv[6]];
const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
/* l’horloge simulée reprend là où la partie s’est arrêtée */
const off=JSON.parse(fs.readFileSync(save,'utf8')).sagT-Date.now();
await p.addInitScript(off=>{window.__off=off;const _D=Date,_dn=_D.now.bind(_D);const now=()=>_dn()+window.__off;class D2 extends _D{constructor(...a){if(a.length===0)super(now());else super(...a);}static now(){return now();}}window.Date=D2;const _pn=performance.now.bind(performance);performance.now=()=>_pn()+window.__off;window.__ns=1;},off);
await p.goto('file://'+file);await p.evaluate(s=>{localStorage.clear();localStorage.setItem('chaudron-sim',s);},fs.readFileSync(save,'utf8'));await p.reload();await p.waitForTimeout(1000);
await p.evaluate(()=>{window.__ns=1;window.__sim=1;document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));});
console.log('départ cycle',await p.evaluate(k=>window.__E('S.wo.done')?(window.__E('cyGo('+k+')'),window.__E("(S.cy+1)+' règles '+S.cm.join()")):'PAS TERMINÉ',pw));
const t0=Date.now();for(let d=0;d<D;d++){const L=await p.evaluate(c=>window.__simRun(c),{tps:4,sessions:[[12,12.75],[20,20.75]],days:1,t0:d*86400});L.forEach(l=>console.log(String(l[0]).padStart(7),l[1]));if(Date.now()-t0>560000)break;}
console.log('wall',((Date.now()-t0)/1000).toFixed(0)+'s',errs.slice(0,3));if(out)fs.writeFileSync(out,await p.evaluate(()=>JSON.stringify(window.__S())));await b.close();})();
