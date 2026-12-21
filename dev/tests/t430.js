// pastilles du labo (super étoile, étoiles, combo) : jamais coupées, jamais sur les boutons des côtés
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const b=await chromium.launch();const raw=JSON.parse(fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../beta_seed.json'),'utf8')),sv=raw.s||raw;let bad=0;
for(const [w,h] of [[360,640],[360,697],[384,700],[440,894],[440,956]]){const p=await (await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...sv,pnv:999,v1:1,offP:0,t:Date.now(),chl:-1}));await p.reload();await p.waitForTimeout(1200);const E=c=>p.evaluate(c=>window.__E(c),c);
await E("document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));UL.forEach(u=>S.ul[u.k]=1);S.uln=[];ulApply();goTo('labo');0");
for(const [n,c] of [['super + 5 + combo','sst=12;combo=400;for(let k=0;k<5;k++){evs[k]=99;evc[k]=5;}'],['5 + combo ×5','sst=0;combo=5000;for(let k=0;k<5;k++){evs[k]=99;evc[k]=5;}'],['1 + combo','sst=0;combo=400;evs.fill(0);evs[4]=99;evc[4]=5;'],['super seule','sst=12;combo=0;for(let k=0;k<5;k++){evs[k]=99;evc[k]=5;}']]){
await E('evs.fill(0);'+c+'lastTap=performance.now();render();0');await p.waitForTimeout(120);await E(c+'lastTap=performance.now();render();0');
const r=await p.evaluate(()=>{const H=document.getElementById('hud').getBoundingClientRect(),P=[...document.querySelectorAll('#hud .hc')].map(x=>x.getBoundingClientRect()),S=[...document.querySelectorAll('.scol button,.scol>*')].filter(x=>x.offsetParent).map(x=>x.getBoundingClientRect());
return {coupe:P.some(q=>q.left<H.left-1||q.right>H.right+1||q.left<0||q.right>innerWidth),bouton:P.some(q=>S.some(s=>s.width&&q.left<s.right-1&&q.right>s.left+1&&q.top<s.bottom-1&&q.bottom>s.top+1)),t:document.getElementById('hud').innerText.replace(/\n/g,' '),l:Math.round(P[0].left)+'→'+Math.round(P[P.length-1].right)};});
if(r.coupe||r.bouton)bad++;console.log(w+'×'+h,n,JSON.stringify(r));if(n[0]==='s'&&n.includes('combo'))await p.screenshot({path:'/tmp/h_'+w+'_'+h+'.png',clip:{x:0,y:0,width:w,height:260}});}
if(errs.length)console.log(errs);await p.close();}
console.log('défauts',bad);console.log([]);await b.close();})();
