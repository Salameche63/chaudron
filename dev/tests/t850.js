// 8.0 : la pièce du labo (fenêtre ronde, réchaud, décorations des 7 mondes). Rien ne se touche, sur 7 écrans. node t850.js [sauvegarde.json]
const {chromium}=require('playwright');const fs=require('fs');let ko=0;const ok=(n,c,d)=>{if(!c){ko++;console.log('KO ',n,JSON.stringify(d));}else console.log('ok ',n);};
(async()=>{const b=await chromium.launch();
for(const [w,h] of [[440,956],[393,852],[390,664],[360,697],[384,700],[320,568],[820,1180]]){const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true}),p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
 const E=x=>p.evaluate(c=>__E(c),x);if(process.argv[2]){const s=JSON.parse(fs.readFileSync(process.argv[2]));s.t=Date.now();s.gz=999;s.pnv=999;s.cr={};await p.addInitScript(x=>localStorage.setItem('chaudron-v2',x),JSON.stringify(s));}
 await p.goto('file:///tmp/test'+(process.argv[2]?'':'s')+'.html');await p.waitForTimeout(400);await p.evaluate(()=>document.getElementById('splash')?.remove());await p.waitForTimeout(1500);
 await E("document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));S.uln=[];S.mute=true;try{dq.length=0;discHide()}catch(e){};setView('labo');0");
 for(const k of w===440?[0,1,2,3,4,5,6]:[4]){await E('S.sel.bg='+k+';setBG('+k+');0');await p.waitForTimeout(350);
  const r=await p.evaluate(()=>{const q=(s,r=document)=>[...r.querySelectorAll(s)].filter(e=>e.offsetHeight||e.getBoundingClientRect().width>1).map(e=>e.getBoundingClientRect()),T=[],hit=(a,z)=>Math.min(a.right,z.right)-Math.max(a.left,z.left)>1&&Math.min(a.bottom,z.bottom)-Math.max(a.top,z.top)>1;
   const win=q('#win')[0],bt=q('.scol>button').concat(q('.scol .fzc')),deco=q('#scene .rme,#scene .rmc,#scene .rms'),fio=q('.spb.on .fsv'),pot=q('#pot svg.body')[0],st=q('#stage')[0],cx=win.left+win.width/2,cy=win.top+win.height/2,R=win.width/2;
   for(const z of bt){const dx=Math.max(z.left-cx,0,cx-z.right),dy=Math.max(z.top-cy,0,cy-z.bottom);if(Math.hypot(dx,dy)<R-3)T.push('fenêtre / bouton '+Math.round(R-Math.hypot(dx,dy)));for(const d of deco)if(hit(z,d))T.push('décoration / bouton');}
   for(const f of fio){if(hit(f,{left:pot.left,right:pot.right,top:pot.top,bottom:pot.top+pot.height*.94}))T.push('fiole / chaudron');for(const d of deco)if(hit(f,d))T.push('fiole / décoration');}
   if(win.left<st.left-2||win.right>st.right+2)T.push('fenêtre hors de la scène');if(R<pot.width*(innerHeight<690?.46:.54))T.push('fenêtre trop petite');
   const y=pot.top+pot.height*.29,v=y-win.top;if(v<win.width*.28)T.push('on ne voit pas assez le monde '+Math.round(v));
   const bad=[...document.querySelectorAll('#scene svg,#win svg')].filter(e=>/NaN|undefined/.test(e.innerHTML)).length;if(bad)T.push('dessin cassé');if(document.querySelector('.fire,.logs,.tg'))T.push('il reste du feu');
   const cv=document.querySelector('.fnv>#bg');if(!cv||!cv.width)T.push('particules absentes de la fenêtre');return T;});
  ok(w+'×'+h+' monde '+(k+1)+' : tout a sa place',!r.length,r);}
 if(w===440){await E("S.boost=30;render();0");await p.waitForTimeout(900);ok('le turbo pousse l’aiguille du réchaud',await p.evaluate(()=>{const m=getComputedStyle(document.querySelector('.chn')).transform.match(/-?[\d.]+/g).map(Number);return Math.atan2(m[1],m[0])*180/Math.PI>40;}));
  if(await E("S.pe.length>0"))ok('mêmes supports en bois dans tous les mondes',await E("(()=>{setBG(4);petKey='';renderPets();const a=$('#pets').innerHTML;setBG(1);petKey='';renderPets();return a===$('#pets').innerHTML;})()"));}
 if(errs.length){ko++;console.log(errs);}await c.close();}
console.log('échecs',ko);console.log(ko?'!! échec':'[]');await b.close();})();
