// 8.0 : compteur à lampes. Tous les formats de nombre, rien ne se touche, boost, défi, autres pages. node t880.js [sauvegarde.json]
const {chromium}=require('playwright');const fs=require('fs');let ko=0;const ok=(n,c,d)=>{if(!c){ko++;console.log('KO ',n,JSON.stringify(d));}else console.log('ok ',n);};
(async()=>{const b=await chromium.launch();
for(const [w,h] of [[440,796],[412,860],[402,740],[390,844],[384,700],[375,667],[360,697],[320,568],[820,1180]]){const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true}),p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
 const E=x=>p.evaluate(c=>__E(c),x);if(process.argv[2]){const s=JSON.parse(fs.readFileSync(process.argv[2]));s.t=Date.now();s.gz=999;s.pnv=999;s.cr={};await p.addInitScript(x=>localStorage.setItem('chaudron-v2',x),JSON.stringify(s));}
 await p.goto('file:///tmp/test'+(process.argv[2]?'':'s')+'.html');await p.waitForTimeout(400);await p.evaluate(()=>document.getElementById('splash')?.remove());await p.waitForTimeout(1200);
 await E("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));S.uln=[];S.mute=true;try{dq.length=0;discHide()}catch(e){};setView('labo');0");
 /* lecture : ce que montrent les ampoules, point compris, doit être exactement le nombre */
 const LU="cpL.map(e=>e.textContent+(e.classList.contains('pt')?'.':'')).join('')",lu=()=>E(LU);/* lu dans le même instant que l’écriture : le jeu met le compteur à jour 7 fois par seconde */const mal=[];
 for(const n of ['0','7','15','999','1000','1234','98760','4.56e5','9.99e8','6.35e34','1.87e42','8.72e53','2.5e65','1.23e75','4.4e120','Infinity']){const [a,z,r]=JSON.parse(await E("cpTx(fmt("+n+"));JSON.stringify(["+LU+",fmt("+n+"),cpL.every(e=>{const g=document.createRange();g.selectNodeContents(e);const t=g.getBoundingClientRect(),q=e.getBoundingClientRect();return !e.textContent||(t.left>=q.left-1&&t.right<=q.right+1);})])"));if(a!==z)mal.push([n,a,z]);if(!r)mal.push([n,'déborde de son ampoule']);}
 ok(w+'×'+h+' : tous les nombres se lisent juste',!mal.length,mal);
 /* place : compteur, grade, « À faire », diamants, clé ; sans et avec boost */
 for(const bo of [0,1]){await E((bo?"S.boost=99;":"S.boost=0;")+"document.body.classList.add('u-grade');render();0");if(bo&&!process.argv[2])await E("setHT($('#rate'),'<span>999.9Dd /s</span><b>Boost ×1723.3</b>');rateFit();0");await p.waitForTimeout(120);
  const r=await p.evaluate(()=>{const q=s=>{const e=document.querySelector(s);if(!e||!e.offsetWidth)return null;return e.getBoundingClientRect();},hit=(a,z)=>a&&z&&Math.min(a.right,z.right)-Math.max(a.left,z.left)>1.5&&Math.min(a.bottom,z.bottom)-Math.max(a.top,z.top)>1.5,T=[],A={rate:q('#rate'),barre:q('#tbar')};[...document.querySelectorAll('#score i')].forEach((e,i)=>A['ampoule '+i]=e.getBoundingClientRect());const B={diamants:q('#chip'),grade:q('#grb'),points:q('.grpa'),cle:q('#gear'),faire:q('#tdb')};for(const a in A)for(const z in B)if(hit(A[a],B[z]))T.push(a+' / '+z);for(const a in A)if(A[a]&&(A[a].left<0||A[a].right>innerWidth))T.push(a+' hors écran');const s=q('#stage');if(A.rate.bottom>s.top+2)T.push('plaque sur la scène');return T;});
  ok(w+'×'+h+(bo?' avec boost':'')+' : rien ne se touche',!r.length,r);}
 /* le compteur suit le jeu, l’unité change, un coup critique ne casse rien */
 await E("S.boost=0;S.n=5e10;render();cpF(200);0");ok('suit le jeu',await E("S.n=S.n*3+5;render();"+LU+"===cpT&&cpT===scoreTx()"));ok('dit le nombre aux lecteurs d’écran',await E("score.getAttribute('aria-label')===cpT"));
 /* titre des chapitres : toujours à sa place (même nom évité de justesse) */
 ok('fenêtre des chapitres intacte',await p.evaluate(()=>document.querySelectorAll('#cpt').length===1&&!!document.querySelector('#cpt').closest('.ov')));
 /* défi en cours : sous le compteur, entier */
 const g=JSON.parse(await E("S.chl=0;chbVis=null;renderChb();JSON.stringify((()=>{const a=document.querySelector('#chb').getBoundingClientRect(),z=document.querySelector('#tbar').getBoundingClientRect(),h=document.querySelector('header').getBoundingClientRect();return {a:a.top>=z.bottom,b:a.bottom<=h.bottom+1,c:a.left>=0&&a.right<=innerWidth,h:a.height>8};})())"));ok('défi en cours : bien placé',g.a&&g.b&&g.c&&g.h,g);await E("S.chl=-1;chbVis=null;renderChb();0");
 for(const v of ['spells','renais','plus','gri']){await E("setView('"+v+"');0");await p.waitForTimeout(120);const t=await p.evaluate(()=>document.querySelector('#tbar').getBoundingClientRect().bottom-document.querySelector('main').getBoundingClientRect().top);if(t>4)ok('page '+v+' : le compteur ne la recouvre pas',false,t);}
 if(errs.length){ko++;console.log(errs);}await c.close();}
console.log('échecs',ko);console.log(ko?'!! échec':'[]');await b.close();})();
