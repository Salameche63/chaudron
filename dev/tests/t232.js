const {chromium,devices}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const sv=JSON.parse(fs.readFileSync(require('path').resolve(__dirname,'../beta_seed.json'),'utf8'));const out=[];
for(const [w,h,hq] of [[384,700,0],[384,700,1],[360,640,0],[440,956,0],[384,832,0]]){
const p=await (await b.newContext({...devices['Galaxy S9+'],viewport:{width:w,height:h},deviceScaleFactor:2})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///tmp/test.html');await p.evaluate(s=>{window.__ns=1;localStorage['chaudron-v2']=s;},JSON.stringify({...sv,t:Date.now(),pnv:99,v1:1,hq:!!hq}));
await p.reload();await p.waitForTimeout(1500);const E=c=>p.evaluate(c=>window.__E(c),c);
await E("document.getElementById('splash')?.remove();document.querySelectorAll('.ov.on').forEach(o=>o.classList.remove('on'));S.boost=60;render()");await p.waitForTimeout(800);
const f='/tmp/v_'+w+'_'+h+'_'+hq+'.png';await p.screenshot({path:f,clip:{x:0,y:0,width:w,height:Math.min(h,470)}});out.push(f);
console.log(w,h,hq,await E("$('#stage').className+' | rate '+$('#rate').style.transform"),errs);await p.context().close();}
fs.writeFileSync('/tmp/v.json',JSON.stringify(out));await b.close();})();
