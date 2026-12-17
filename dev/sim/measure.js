const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const file=process.argv[2],save=process.argv[3],cs=JSON.parse(process.argv[4]),secs=+process.argv[5]||2400,tps=+process.argv[6]||4;
const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();
await p.addInitScript(()=>{window.__off=0;const _D=Date,_dn=_D.now.bind(_D);const now=()=>_dn()+window.__off;class D2 extends _D{constructor(...a){if(a.length===0)super(now());else super(...a);}static now(){return now();}}window.Date=D2;const _pn=performance.now.bind(performance);performance.now=()=>_pn()+window.__off;window.__ns=1;});
await p.goto('file://'+file);await p.evaluate(s=>{localStorage.clear();localStorage.setItem('chaudron-sim',s);},fs.readFileSync(save,'utf8'));
await p.reload();await p.waitForTimeout(800);await p.evaluate(()=>{window.__ns=1;window.__sim=1;document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));});
const r=await p.evaluate(a=>window.__simRun({measure:{cs:a.cs,secs:a.secs},tps:a.tps,rebMin:1e12,chlK:1e30,chlMax:1e12}),{cs,secs,tps});
const w=await p.evaluate(()=>window.__S().wo.w);
console.log('monde',w,JSON.stringify(r.map(([c,v])=>[c,v.toExponential(2)])));await b.close();})();
