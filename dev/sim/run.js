const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
const file=process.argv[2]||'/tmp/sim.html',cfg=JSON.parse(process.argv[3]||'{}'),save=process.argv[4];
const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__off=0;const _D=Date,_dn=_D.now.bind(_D);const now=()=>_dn()+window.__off;
  class D2 extends _D{constructor(...a){if(a.length===0)super(now());else super(...a);}static now(){return now();}}
  window.Date=D2;const _pn=performance.now.bind(performance);performance.now=()=>_pn()+window.__off;window.__ns=1;});
await p.goto('file://'+file);
await p.evaluate(s=>{localStorage.clear();if(s)localStorage.setItem('chaudron-sim',s);},save?fs.readFileSync(save,'utf8'):null);
await p.reload();await p.waitForTimeout(1000);
await p.evaluate(()=>{window.__ns=1;window.__sim=1;document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));});
const t0=Date.now();
const D=cfg.days||1;
for(let d=0;d<D;d++){const L=await p.evaluate(c=>window.__simRun(c),Object.assign({},cfg,{days:1,t0:d*86400}));
L.forEach(l=>console.log(String(l[0]).padStart(7),l[1]));}
console.log('wall',((Date.now()-t0)/1000).toFixed(1)+'s',errs.slice(0,5));
if(process.argv[5]){const st=await p.evaluate(()=>JSON.stringify(window.__S()));fs.writeFileSync(process.argv[5],st);}
await b.close();})();
