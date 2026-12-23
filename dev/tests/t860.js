// 8.0 : les chaudrons en vraie matière. 20 skins + 4 allures de départ : dessins complets, légers, visibles partout. node t860.js [sauvegarde.json]
const {chromium}=require('playwright');const fs=require('fs');let ko=0;const ok=(n,c,d)=>{if(!c){ko++;console.log('KO ',n,JSON.stringify(d));}else console.log('ok ',n);};
(async()=>{const b=await chromium.launch();
for(const [w,h] of [[440,956],[360,697]]){const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true}),p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
 const E=x=>p.evaluate(c=>__E(c),x);if(process.argv[2]){const s=JSON.parse(fs.readFileSync(process.argv[2]));s.t=Date.now();s.gz=999;s.pnv=999;s.cr={};await p.addInitScript(x=>localStorage.setItem('chaudron-v2',x),JSON.stringify(s));}
 await p.goto('file:///tmp/test'+(process.argv[2]?'':'s')+'.html');await p.waitForTimeout(400);await p.evaluate(()=>document.getElementById('splash')?.remove());await p.waitForTimeout(1500);
 await E("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));S.uln=[];S.mute=true;try{dq.length=0;discHide()}catch(e){};setView('labo');0");
 ok('un dessin par skin',await E("ART.length===SKINS.length&&ART.dep.length===4"));
 /* chaque dessin : aucun trou dans les nombres, dégradés tous définis en commun, peu de morceaux */
 const D=await E("JSON.stringify([...Array(ART.length+4)].map((_,i)=>{const a=i<ART.length?ART[i]:ART.dep[i-ART.length],t=a.back+a.front,d=document.createElement('div');d.innerHTML='<svg>'+t+'</svg>';const ids=[...new Set([...t.matchAll(/url\\(#([\\w-]+)\\)/g)].map(m=>m[1]))];return {i,vide:t.length<3000,trou:/NaN|undefined|Infinity|null/.test(t),perdu:ids.filter(x=>!document.querySelector('#cvd #'+x)),n:d.querySelectorAll('*').length,liq:/^#[0-9a-f]{6}$/i.test(a.liq)};}))").then(JSON.parse);
 ok('dessins complets',D.every(x=>!x.vide&&!x.trou&&x.liq),D.filter(x=>x.vide||x.trou||!x.liq));ok('dégradés tous définis',D.every(x=>!x.perdu.length),D.filter(x=>x.perdu.length));ok('dessins légers (160 morceaux au plus)',D.every(x=>x.n<=160),D.filter(x=>x.n>160).map(x=>[x.i,x.n]));
 ok('dessin identique à chaque fois',await E("ART[6].back===ART[6].back&&ART[6].back.length>5000"));
 /* au labo : équipé, posé, breuvage visible au milieu du bord */
 const bad=[];for(let i=0;i<D.length-4;i++){await E('S.sk['+i+']=1;S.skin='+i+';applyTier();render();0');const r=await p.evaluate(()=>{const q=s=>document.querySelector(s).getBoundingClientRect(),a=q('#pa'),l=q('#liq'),pt=q('#pot'),st=q('#stage');return {vis:a.width>60&&a.height>60,liq:l.width>60&&l.left>a.left&&l.right<a.right,haut:a.top>=st.top-2,pied:Math.abs(a.bottom-pt.bottom)<pt.height*.08};});if(!r.vis||!r.liq||!r.haut||!r.pied)bad.push([i,r]);}
 ok('les 20 au labo : visibles, breuvage dans le bord, rien ne sort en haut',!bad.length,bad);
 ok('départ : quatre allures selon le palier',await E("(()=>{S.skin=-1;const t0=tier,L=[0,2,4,6].map(t=>{tier=t;artKey=-9;setArt();return $('#pa').innerHTML;});tier=t0;artKey=-9;applyTier();return new Set(L).size===4&&L.every(x=>x.length>3000);})()"));
 ok('le ventre ne se redessine pas : calque à part',await p.evaluate(()=>{const L=[...document.querySelectorAll('#pb>svg')];return L.length===3&&L.every(s=>getComputedStyle(s).willChange==='transform')&&L[0].contains(document.querySelector('#pa'))&&L[1].contains(document.querySelector('#liq'))&&L[2].contains(document.querySelector('#pf'));}));
 /* un vrai appui au milieu du chaudron compte bien */
 await E("S.skin=6;applyTier();0");const cd=await c.newCDPSession(p),q=await p.evaluate(()=>{const r=document.querySelector('#pot').getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height*.62};}),t0=await E('S.st.taps');for(let k=0;k<3;k++){await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[q]});await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(90);}ok('le chaudron répond au doigt',await E('S.st.taps')>=t0+3);
 /* collection */
 await E("SKINS.forEach((s,i)=>S.sk[i]=1);S.uln=[];document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));goTo('gri',2);0");await p.waitForTimeout(700);
 ok('collection : tous dessinés',await p.evaluate(()=>{const L=[...document.querySelectorAll('#skgrid .pv>svg')];return L.length===20&&L.every(s=>{const r=s.getBoundingClientRect();return r.width>80&&s.querySelectorAll('*').length>30;});}));
 if(errs.length){ko++;console.log(errs);}await c.close();}
console.log('échecs',ko);console.log(ko?'!! échec':'[]');await b.close();})();
