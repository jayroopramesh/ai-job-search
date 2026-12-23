/* Runs the trainer in Chromium with stand-ins for Claude, saved data, dictation and the web libraries.
   LIB = a folder whose node_modules holds katex and @fontsource/atkinson-hyperlegible (npm i there first). */
const http=require('http'),fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const ROOT=path.join(__dirname,'..','trainer'), LIB=path.join(process.env.LIB||'.','node_modules');
const TYPE={'.html':'text/html','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.css':'text/css','.woff2':'font/woff2'};

// runs in the page before its own scripts
function standIn({docs,mode,delay}){
  const load=()=>{try{return JSON.parse(localStorage.getItem('__db'))}catch{}return null};
  const D=load()||docs, V={}, subs=[]; const keep=()=>{try{localStorage.setItem('__db',JSON.stringify(D))}catch{}};
  const freeze=o=>{if(o&&typeof o==='object'){Object.values(o).forEach(freeze);Object.freeze(o)}return o};
  const snap=(p,body)=>({id:p.split('/').pop(),exists:body!==undefined,data:()=>body&&freeze(structuredClone(body)),metadata:{fromCache:false,hasPendingWrites:false}});
  const run=q=>Object.keys(D).filter(p=>p.startsWith(q.c+'/')&&p.split('/').length===q.c.split('/').length+1&&q.w.every(([f,o,v])=>o==='>='?D[p][f]>=v:D[p][f]===v)).sort();
  const fire=()=>subs.forEach(s=>s());
  const check=(p,n)=>{if(p.split('/').length%2!==n)throw new TypeError('bad path '+p)};
  const T=window.__t={D,mode,delay,asked:[],cache:[],writes:[],log:[]};
  const doc=p=>{check(p,0);return{
    get:async()=>snap(p,D[p]),
    async set(d){if(T.mode.db==='fail')throw{code:'unavailable',message:'x'};if(V[p])T.log.push('two writes at once to '+p);V[p]=1;await new Promise(r=>setTimeout(r,30));V[p]=0;if(JSON.stringify(d).length>262144)throw{code:'invalid_argument'};D[p]=structuredClone(d);T.writes.push(p);keep();fire()},
    onSnapshot(f){let last;const s=()=>{const j=JSON.stringify(D[p]);if(j!==last||last===undefined){last=j??null;f(snap(p,D[p]))}};subs.push(s);setTimeout(s,T.mode.slow?14000:60);return()=>{}}}};
  const coll=(c,w=[])=>{check(c,1);const q={c,w};return{
    where:(f,o,v)=>coll(c,[...w,[f,o,v]]),orderBy:()=>coll(c,w),limit:()=>coll(c,w),doc:id=>doc(c+'/'+id),
    onSnapshot(f){let old={},first=true;const s=()=>{const now={},ch=[];for(const p of run(q)){now[p]=JSON.stringify(D[p]);if(old[p]===undefined)ch.push({type:'added',doc:snap(p,D[p])});else if(old[p]!==now[p])ch.push({type:'modified',doc:snap(p,D[p])})}for(const p in old)if(!(p in now))ch.push({type:'removed',doc:snap(p,JSON.parse(old[p]))});if(!ch.length&&!first)return;first=false;old=now;const ds=Object.keys(now).map(p=>snap(p,D[p]));f({docs:ds,size:ds.length,empty:!ds.length,docChanges:()=>ch,metadata:{fromCache:false}})};subs.push(s);setTimeout(s,T.mode.slow?14000:60);return()=>{}}}};
  const sample=async(input,o={})=>{
    T.asked.push(input);T.cache.push(o.cache);const m=T.mode.sample;
    if(m==='never')return new Promise((_,no)=>o.signal?.addEventListener('abort',()=>no({code:'cancelled'})));
    await new Promise(r=>setTimeout(r,T.delay));
    if(m&&m!=='ok'&&!m.startsWith('say:'))throw{code:m,message:m};
    const text=typeof input!=='string'?'Think of a picket fence seen through a second fence. The gaps line up in a slow pattern that is not there. That is $f_s/2$ at work.':m?.startsWith('say:')?m.slice(4):'VERDICT: partly\nMISTAKE: You said the detail is "lost", but that is only half of it. The high frequencies come back **disguised** as low ones, which is why you see patterns that were never there.\nREMEMBER: Aliasing is high frequencies posing as low ones.\nANGLE: A photo of a striped shirt shows wide wavy bands. Where did those bands come from?';
    for(let i=0;i<text.length;i+=23){if(o.signal?.aborted)throw{code:'cancelled'};o.onText?.({text:text.slice(0,i+23),delta:text.slice(i,i+23)});await new Promise(r=>setTimeout(r,12))}
    return{text,truncated:false,modelTierApplied:'default'}};
  const H={p:[],f:[],s:[]}, dictation={onPartial:f=>H.p.push(f),onFinal:f=>H.f.push(f),onState:f=>H.s.push(f),
    async start(){H.s.forEach(f=>f({state:'listening'}));setTimeout(()=>H.p.forEach(f=>f({text:'high freq'})),80);setTimeout(()=>H.f.forEach(f=>f({text:'high frequencies pretend to be low ones'})),200)},async stop(){H.s.forEach(f=>f({state:'idle',reason:'stopped'}))}};
  window.claude={use:async n=>T.mode.none?null:n==='db'?{doc,collection:coll}:n==='sample'?Object.assign(sample,{limits:async()=>({})}):n==='dictation'?dictation:null,
    hot:{snapshot:f=>{T.snapshot=f},ready:f=>f(T.mode.hot||{}),data:{}}};
}
async function open({docs={},mode={},delay=250,width=1000,height=900,theme='light',time,seed=true,cards}={}){
  let broken=mode.cards==='fail';
  const server=http.createServer((q,r)=>{if(broken&&q.url==='/cards.json'){r.statusCode=500;return r.end()}const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]).replace(/^\/$/,'/index.html'));
    if(cards&&q.url==='/cards.json'){r.setHeader('content-type','application/json');return r.end(JSON.stringify(cards))}
    fs.readFile(f,(e,b)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('content-type',TYPE[path.extname(f)]||'text/plain');r.end(b)})});
  await new Promise(r=>server.listen(0,r));
  const browser=await chromium.launch(), ctx=await browser.newContext({viewport:{width,height},colorScheme:theme,deviceScaleFactor:width<500?2:1,hasTouch:width<500,isMobile:width<500,locale:'en-GB',timezoneId:'Europe/Copenhagen'}), page=await ctx.newPage(), errors=[];
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())}); page.on('pageerror',e=>errors.push('uncaught '+(e.stack||e)));
  await page.route(/cdn\.jsdelivr\.net/,r=>{const f=path.join(LIB,r.request().url().replace(/.*\/npm\/katex@[\d.]+/,'katex'));r.fulfill({path:f,contentType:TYPE[path.extname(f)],headers:{'access-control-allow-origin':'*'}})});
  await page.route(/fonts\.googleapis\.com/,r=>r.fulfill({contentType:'text/css',body:[400,700].map(w=>`@font-face{font-family:"Atkinson Hyperlegible";font-weight:${w};src:url(https://fonts.gstatic.com/${w}.woff2) format("woff2")}`).join('')}));
  await page.route(/fonts\.gstatic\.com/,r=>r.fulfill({path:path.join(LIB,'@fontsource/atkinson-hyperlegible/files/atkinson-hyperlegible-latin-'+r.request().url().match(/(\d+)\.woff2/)[1]+'-normal.woff2'),contentType:'font/woff2',headers:{'access-control-allow-origin':'*'}}));
  if(time) await page.clock.install({time:new Date(time)});
  await page.addInitScript(standIn,{docs,mode,delay});
  await page.goto(`http://localhost:${server.address().port}/`);
  return {page,errors,fixCards(){broken=false},close:async()=>{await browser.close();server.close()}};
}
module.exports={open};
