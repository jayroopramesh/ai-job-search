/* Study HQ trainer: one question at a time, Claude marks open answers, FSRS decides when each card returns.
   cards.json      the questions: each card is one idea with two or three angles on it
   Saved data      cards/<id>        schedule, next angle, last 8 attempts
                   days/<yyyy-mm-dd> what was answered that day
                   settings/main     courses, exam dates, daily goal, morning email
                   flags/<id>        problems reported with a card */
{
const {schedule,recall,DAY,MIN}=FSRS;
const $=s=>document.querySelector(s);
const NAME={cv:'Computer Vision',dl4h:'Deep Learning for Healthcare',ml:'Intro to Machine Learning'};
const SHORT={cv:'Computer Vision',dl4h:'DL for Healthcare',ml:'Intro to ML'};
const WORD={right:'Right',partly:'Partly right',wrong:'Not right'}, GRADE={wrong:1,partly:2,right:3};

let CARDS=[], BY={}, P={}, DAYS={}, S={goal:12,mail:true,ready:false,on:{cv:true,dl4h:true,ml:true},exam:{},past:{}};
let db=null, live=false, noSave=false, sample=null, noClaude=false;
let cur=null, last='', target=0, extra=false, focus=[];
const busy=new Map(); // card id -> an answer Claude is still marking

/* ---------- days: a study day starts at 4 in the morning, local time ---------- */
const dayOf=t=>{const d=new Date(t-4*36e5);return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY};
const dayStart=n=>{const d=new Date(n*DAY);return +new Date(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate(),4)};
const today=()=>dayOf(Date.now());
const two=x=>String(x).padStart(2,'0');
const dateKey=n=>{const d=new Date(n*DAY);return `${d.getUTCFullYear()}-${two(d.getUTCMonth()+1)}-${two(d.getUTCDate())}`};
const examDay=c=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(S.exam?.[c]||'');return m?Date.UTC(m[1],m[2]-1,m[3])/DAY:null};
const daysTo=c=>examDay(c)===null?null:examDay(c)-today();
const some=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
const inDays=n=>n<=0?'today':n===1?'tomorrow':n<45?`in ${n} days`:`in ${Math.round(n/30)} months`;
const ago=t=>{const n=today()-dayOf(t);return n<=0?'earlier today':n===1?'yesterday':n<45?`${n} days ago`:`${Math.round(n/30)} months ago`};

/* ---------- text: everything is escaped; only **bold**, `code` and $maths$ get markup ---------- */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const SYM={alpha:'α',beta:'β',gamma:'γ',delta:'δ',epsilon:'ε',varepsilon:'ε',theta:'θ',lambda:'λ',mu:'μ',pi:'π',rho:'ρ',sigma:'σ',tau:'τ',phi:'φ',omega:'ω',Sigma:'Σ',Delta:'Δ',sum:'Σ',prod:'Π',sqrt:'√',cdot:'·',times:'×',to:'→',rightarrow:'→',infty:'∞',le:'≤',leq:'≤',ge:'≥',geq:'≥',neq:'≠',approx:'≈',in:'∈',nabla:'∇',partial:'∂',int:'∫',mid:'|',pm:'±',quad:' ',left:'',right:'',frac:'',text:'',mathrm:'',mathbf:'',mathcal:'',mathbb:'',operatorname:'',hat:'',bar:'',tilde:'',top:'ᵀ'};
const plain=t=>t.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g,'($1)/($2)').replace(/\\([a-zA-Z]+)/g,(m,w)=>SYM[w]??w).replace(/\\./g,' ').replace(/[{}]/g,'');
const tex=(t,big)=>`<span class="tex${big?' big':''}" data-t="${esc(t)}">${esc(plain(t))}</span>`;
const rich=s=>String(s??'').split(/(\$[^$\n]+\$)/).map((x,i)=>i%2?tex(x.slice(1,-1)):esc(x).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\n+/g,'<br>')).join('');
function typeset(root=document){
  if(!window.katex) return;
  for(const e of root.querySelectorAll('.tex:not([data-ok])')) try{
    e.innerHTML=katex.renderToString(e.dataset.t,{displayMode:e.classList.contains('big'),strict:'ignore'}); e.dataset.ok=1; fit(e);
  }catch{}
}
// a formula wider than its box is made smaller, down to 60%; anything longer scrolls inside the box
function fit(e){
  const f=e.closest('.f'); if(!f) return;
  e.style.fontSize='';
  const room=f.clientWidth-32, wide=[...e.querySelectorAll('.base')].reduce((t,b)=>t+b.getBoundingClientRect().width,0);
  if(wide>room) e.style.fontSize=`${Math.max(.6,.98*room/wide)}em`;
}
const refit=()=>document.querySelectorAll('.f .tex[data-ok]').forEach(fit);
document.fonts?.addEventListener('loadingdone',refit); addEventListener('resize',refit);
{const k=document.createElement('script');k.src='https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/katex.min.js';k.onload=()=>typeset();document.head.append(k)}

/* ---------- saving: one write at a time per document, newest wins, nothing before the first full read ---------- */
const queue=new Map();
function save(path,data){
  if(noSave) return;
  const q=queue.get(path)||{}; q.next=data; queue.set(path,q);
  if(live&&!q.busy) push(path,q);
}
async function push(path,q){
  q.busy=true;
  while(q.next){
    const d=JSON.parse(JSON.stringify(q.next)); q.next=null;
    for(let n=0;;n++) try{ await db.doc(path).set(d); break }catch(e){
      if(n<3&&e?.code!=='invalid_argument'&&e?.code!=='revoked'){ await new Promise(r=>setTimeout(r,900*2**n+Math.random()*400)); continue }
      q.next??=d; q.busy=false;
      return note('Your latest answers aren’t saved yet.','Try again',()=>{note('');flush()});
    }
  }
  queue.delete(path);
}
function flush(){for(const [p,q] of queue) if(!q.busy) push(p,q)}
let noteFn=null;
function note(text,btn,fn){const n=$('#note');n.hidden=!text;noteFn=fn;n.innerHTML=text?`<span>${esc(text)}</span>${btn?`<button type="button" data-do="note">${esc(btn)}</button>`:''}`:''}

/* Resolves once everything saved has been read, or when this visit has to go on without saving. */
let without=()=>{};
function openStore(){return new Promise(done=>{
  const got=new Set(), slow=setTimeout(()=>{
    $('#card').innerHTML='<div class="top"><b>Your progress is slow to load</b></div><div class="body"><p>It will open by itself once the connection is back. You can also practise now, but this visit won’t be saved.</p><button class="btn" type="button" data-do="without">Practise without saving</button></div>'},10000);
  const stop=text=>{clearTimeout(slow);noSave=true;note(text);done()};
  without=()=>stop('This visit isn’t being saved. Reload the page to go back to your saved progress.');
  const lost=()=>noSave||stop(live?'Progress can’t be saved any more on this visit. Reload the page before you go on.':'Progress can’t be saved in this view, so answers given here won’t count later.');
  const ok=k=>{got.add(k);if(got.size<3||live||noSave)return;live=true;clearTimeout(slow);done()};
  (window.claude?.use?.('db')??Promise.resolve(null)).then(d=>{
    if(!d) return lost();
    db=d;
    const take=(into,k)=>s=>{
      if(noSave) return;
      for(const x of s.docChanges()) if(x.type==='removed') delete into[x.doc.id]; else if(!queue.has(`${k}/${x.doc.id}`)) into[x.doc.id]=x.doc.data();
      bar(); if(!s.metadata.fromCache) ok(k)};
    d.collection('cards').onSnapshot(take(P,'cards'),lost);
    d.collection('days').where('d','>=',today()-13).onSnapshot(take(DAYS,'days'),lost);
    d.doc('settings/main').onSnapshot(s=>{if(noSave)return;if(s.exists&&!queue.has('settings/main'))S={...S,...s.data()};if(!s.metadata.fromCache)ok('settings')},lost);
  }).catch(lost);
})}
const saveSettings=()=>save('settings/main',S);

/* ---------- choosing the next question ---------- */
const isNew=c=>!P[c.id]?.state;
const log=()=>DAYS[dateKey(today())]?.a||[];
const answered=()=>log().length+busy.size;
const weight=c=>{const n=daysTo(c);return n===null||n<0?1:n<=7?8:3}; // the nearest exam gets most of the questions
const usable=()=>CARDS.filter(c=>S.on[c.course]&&!P[c.id]?.off&&P[c.id]?.skip!==today()&&!busy.has(c.id));

function pick(){
  const now=Date.now(), d=today();
  while(focus.length){const c=BY[focus.shift()];if(c&&!busy.has(c.id)) return c}
  const all=usable(), left=target-answered();
  if(left<=0) return null;
  // cards missed earlier today come back after ten minutes, or sooner when only enough questions are left for them
  const soon=all.filter(c=>/learning/.test(P[c.id]?.state)&&dayOf(P[c.id].last)===d).sort((a,b)=>P[a.id].due-P[b.id].due);
  const back=soon.find(c=>c.id!==last);
  if(back&&(P[back.id].due<=now||soon.length>=left)) return back;
  const open=all.filter(c=>!soon.includes(c)&&(isNew(c)||P[c.id].due<=now)), rest=open.length>1?open.filter(c=>c.id!==last):open, L=log();
  const count=k=>L.filter(e=>BY[e.c]?.course===k).length+[...busy.values()].filter(j=>j.c.course===k).length;
  const share=k=>weight(k)/(2*count(k)+1);
  const course=[...new Set(rest.map(c=>c.course))].sort((a,b)=>share(b)-share(a))[0];
  const due=rest.filter(c=>c.course===course&&!isNew(c)).sort((a,b)=>P[a.id].due-P[b.id].due), fresh=rest.filter(c=>c.course===course&&isNew(c));
  const mine=L.filter(e=>BY[e.c]?.course===course), news=mine.filter(e=>e.n).length;
  const c=due.length&&(!fresh.length||mine.length-news<=2*news)?due[0]:fresh[0]; // about two reviews for each new card
  if(c) return c;
  // nothing due and nothing new: with "Keep going", review early, weakest first
  const early=extra&&all.filter(c=>!isNew(c)&&dayOf(P[c.id].last)!==d).sort((a,b)=>chance(a)-chance(b))[0];
  return early||back||soon[0]||null;
}
// likely to be remembered today: what the schedule predicts, discounted when the last answer missed
const chance=c=>{const p=P[c.id];return p?.s?recall(Math.max(0,today()-dayOf(p.last)),p.s)*(/learning/.test(p.state)?{wrong:0,partly:.5}[p.h?.at(-1)?.v]??1:1):0};

function next(){
  hush(); $('#late').hidden=true;
  if(cur?.err&&!cur.v) busy.delete(cur.c.id); // left unmarked: it counts as not asked
  const c=pick();
  if(c){last=c.id;ask(c)}else finished();
  bar(); scrollTo({top:0});
}

/* ---------- asking ---------- */
function ask(c,draft){
  const p=P[c.id]||{}, x=draft?draft.x:p.x, k=draft?draft.k:x?x.k:(p.ang||0)%c.angles.length, a=c.angles[k];
  cur={c,k,x:x||null,a,q:x?x.q:a.q,kind:x?'say':a.kind,prev:p.state?p:null,stage:'ask'};
  if(cur.kind==='tap') cur.order=a.opts.map((_,i)=>i).sort(()=>Math.random()-.5);
  const h=p.h?.at(-1);
  frame(cur,x?'You missed this before, so here is a new way in.':h&&dayOf(h.t)===today()?'Again, from a different side.':p.last?`Last answered ${ago(p.last)}.`:'');
  $('#reply').innerHTML=(cur.kind==='tap'
    ?`<div class="opts" role="group" aria-labelledby="q">${cur.order.map((i,n)=>`<button type="button" data-do="choose:${i}"><b aria-hidden="true">${n+1}</b><span>${rich(a.opts[i])}</span></button>`).join('')}</div>`
    :`<textarea id="said" aria-labelledby="q" placeholder="Answer as you would out loud, in a sentence or two." maxlength="3000"></textarea>
      <div class="row" style="margin-top:12px"><button class="btn go" type="button" data-do="check">Check my answer</button><button class="btn" id="mic" type="button" data-do="mic" aria-pressed="false" ${dict?'':'hidden'}>Dictate</button><span id="micnote" class="soft" role="status"></span></div>`)
    +`<div class="row apart"><button class="link" type="button" data-do="dunno">I don’t know</button><button class="link" type="button" data-do="skip">Skip for today</button></div>`;
  typeset($('#card'));
  const box=$('#said');
  if(box){box.value=draft?.text||'';box.oninput=()=>{base=box.value.trim();keepDraft()};if(matchMedia('(pointer:fine)').matches)box.focus({preventScroll:true})}
}
function frame(j,why){
  const c=j.c, el=$('#card'); delete el.dataset.end;
  el.innerHTML=`<div class="top"><b>${esc(c.topic)}</b><span>${esc(SHORT[c.course])}</span></div><div class="body">
    ${why?`<p class="soft">${esc(why)}</p>`:''}<h2 id="q" tabindex="-1">${rich(j.q)}</h2>
    ${c.f?`<div class="f">${tex(c.f,1)}</div>`:''}
    ${c.img?`<button class="fig" type="button" data-do="zoom:${esc(c.img)}" aria-label="Enlarge the figure"><img src="img/${esc(c.img)}" width="${+c.w}" height="${+c.h}" alt="Figure from the lecture slides"></button>`:''}
    <div id="reply"></div></div>`;
  el.classList.remove('in'); void el.offsetWidth; el.classList.add('in');
}

/* a draft survives a reload */
const draftOf=()=>cur?.stage==='ask'&&$('#said')?.value?{id:cur.c.id,k:cur.k,x:cur.x,text:$('#said').value}:null;
function keepDraft(){try{const d=draftOf();d?localStorage.setItem('draft',JSON.stringify(d)):localStorage.removeItem('draft')}catch{}}
const dropDraft=()=>{try{localStorage.removeItem('draft')}catch{}};

/* ---------- answering ---------- */
function choose(i){
  if(cur?.stage!=='ask'||cur.kind!=='tap') return;
  const ok=i===cur.a.right;
  Object.assign(cur,{stage:'done',chose:i,said:cur.a.opts[i],t:Date.now()});
  settle(cur,ok?'right':'wrong',{miss:ok?'':cur.a.why[i]});
  result(cur);
}
function dunno(){
  if(cur?.stage!=='ask') return;
  hush(); dropDraft();
  Object.assign(cur,{stage:'done',said:'',t:Date.now(),pass:true});
  settle(cur,'wrong',{});
  result(cur);
}
async function check(){
  if(cur?.stage!=='ask'||cur.kind!=='say') return;
  const j=cur; if(listening) await dict.stop().catch(()=>{});
  const box=$('#said'), said=box?.value.trim(); if(j!==cur||!box) return;
  if(!said){box.focus();box.placeholder='Write or dictate something first, or choose “I don’t know”.';return}
  Object.assign(j,{stage:'done',said,t:Date.now()});
  dropDraft(); busy.set(j.c.id,j); result(j); bar(); mark(j);
}

/* Works out the new schedule and saves it. Safe to call twice for one answer: the second call replaces the first. */
function plan(prev,g,t){
  const n=schedule(prev,g,t,prev?.last?Math.max(0,dayOf(t)-dayOf(prev.last)):0);
  if(n.state==='review'){
    const f=n.ivl<3?0:Math.max(1,Math.round(n.ivl*(n.ivl<7?.15:n.ivl<20?.1:.05))); // small spread, so cards learned together drift apart
    n.ivl+=Math.floor(Math.random()*(2*f+1))-f; n.due=dayStart(dayOf(t)+n.ivl);
  }
  return n;
}
function settle(j,v,{miss='',keep='',nq='',g=GRADE[v]}={}){
  busy.delete(j.c.id);
  Object.assign(j,{v,g,miss,keep});
  const id=j.c.id, old=P[id]||{}, {s,d,state,due,last,reps,lapses,ivl}=plan(j.prev,g,j.t);
  const h=[...(old.h||[]).filter(e=>e.t!==j.t),{t:j.t,k:j.k,...(j.x?{q:j.x.q}:{}),said:j.said.slice(0,1500),v,g,miss:miss.slice(0,900),keep:keep.slice(0,300)}].slice(-8);
  P[id]={...old,s,d,state,due,last,reps,lapses,ivl,h,ang:(j.k+1)%j.c.angles.length,x:v!=='right'&&nq?{q:nq.slice(0,400),k:j.k}:null};
  save('cards/'+id,P[id]);
  const n=dayOf(j.t), key=dateKey(n), a=(DAYS[key]?.a||[]).filter(e=>e.t!==j.t);
  DAYS[key]={d:n,a:[...a,{t:j.t,c:id,v,...(j.prev?{}:{n:1})}].sort((x,y)=>x.t-y.t)};
  save('days/'+key,DAYS[key]);
  bar();
}

/* ---------- marking by Claude ---------- */
const HIDE=new Set(['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed']);
const about=j=>`QUESTION
${j.q}
${j.c.f?`\nFORMULA SHOWN WITH IT, IN TEX\n${j.c.f}\nIn words: ${j.c.fx}\n`:''}${j.c.img?'\nA figure from the lecture slides was shown with the question. You cannot see it; rely on the reference answer.\n':''}
REFERENCE ANSWER, FROM THE COURSE NOTES
${j.a.a}
${j.a.pts?`\nWHAT THE REFERENCE ANSWER COVERS\n${j.a.pts.map(p=>'- '+p).join('\n')}\n`:''}${j.c.trap?`\nCOMMON MISTAKE ON THIS\n${j.c.trap}\n`:''}`;
const prompt=j=>{const m=P[j.c.id]?.h?.filter(e=>e.miss).at(-1)?.miss;return `You are marking one answer from someone practising for a spoken exam. What counts is whether they understand the idea and could say it to an examiner. Ignore spelling, grammar, polish and length, and read past slips from speech-to-text.

${about(j)}${m?`\nWHAT THEY GOT WRONG ON THIS IDEA LAST TIME\n${m}\n`:''}
THEIR ANSWER
"""
${j.said}
"""

Choose the verdict.
right: ${j.x?'it answers this question correctly, going by the reference answer. This question is narrower than the reference answer, so do not ask for points it does not ask about.':'every listed point that the question asks for is there in substance, even in rough words. Don’t mark them down for leaving out a point the question doesn’t ask for.'}
partly: the main idea is right, but something needed is missing or vague.
wrong: the main idea is missing, or a direction or cause is reversed, or it answers a different question.
Mark only against the notes above. If they say something true that the notes don't mention, don't hold it against them. They never see these notes, so don’t mention notes, a list of points or a reference answer in your reply: say directly what is true.

Reply with these lines and nothing else:
VERDICT: right, partly or wrong
MISTAKE: speak to them as "you". Name the exact words that went wrong or the point that is missing, say why it is wrong or why it matters, then give the correct idea. Two to four short, plain sentences. If the verdict is right, write one sentence naming what made the answer right.
REMEMBER: one short sentence that would have got this right.
ANGLE: only when the verdict is partly or wrong: one new question, under 35 words, that comes at the same idea from another direction and would show whether this mistake is gone. It must make sense on its own, be answerable from the reference answer, not give the answer away, and need no calculation.

Write maths in words, or as simple TeX between single dollar signs. No praise, no headings, no lists, no em dashes.`};

function parse(text){
  const o={}; let k='';
  for(const line of text.split('\n')){
    const m=/^\W*(VERDICT|MISTAKE|REMEMBER|ANGLE)\W*?:\W*?(\S.*)?$/i.exec(line);
    if(m){k=m[1].toLowerCase();o[k]=(m[2]||'').replace(/^\*+\s+/,'')}else if(k&&line.trim())o[k]=(o[k]+' '+line.trim()).trim();
  }
  const v=(o.verdict||'').toLowerCase();
  o.v=/wrong|incorrect|\bnot\b/.test(v)?'wrong':/part/.test(v)?'partly':/right|correct/.test(v)?'right':'';
  if(/^(none|n\/?a|-)?\W*$/i.test(o.angle||'')) o.angle='';
  return o;
}
async function mark(j){
  j.err=''; j.text=''; show(j);
  try{
    if(noClaude) throw {code:'not_granted'};
    sample??=await (window.claude?.use?.('sample')??null);
    if(!sample) throw {code:'not_granted'};
    j.ctl=new AbortController();
    const {text}=await sample(prompt(j),{signal:j.ctl.signal,cache:!j.again,onText:u=>{if(!j.v){j.text=u.text;show(j)}}});
    const r=parse(text); if(!r.v) throw {code:'unclear'};
    if(j.v) return;
    settle(j,r.v,{miss:r.mistake,keep:r.remember,nq:r.angle});
  }catch(e){
    if(j.v) return; // they marked it themselves meanwhile
    if(HIDE.has(e?.code)) noClaude=true;
    j.err=e?.code||'upstream_error'; j.text='';
    if(j!==cur) busy.delete(j.c.id);
  }
  show(j);
  if(j!==cur) late(j);
  if(!cur&&S.ready&&$('#card').dataset.end) finished();
  bar();
}
const WHY={rate_limited:'Claude has reached a usage limit, so it can’t mark this one.',session_expired:'You’ve been signed out of Claude, so it can’t mark this one.',refused:'Claude didn’t mark this one.',unclear:'Claude’s marking came back unreadable.',empty_completion:'Claude’s marking came back empty.'};
function selfMark(v){const j=cur;if(!j||j.v||j.stage!=='done') return;settle(j,v,{});j.ctl?.abort();show(j)}
function late(j){
  const el=$('#late'); el.hidden=false;
  el.innerHTML=j.v?`Your last answer was marked: <b>${WORD[j.v].toLowerCase()}</b>. <button class="link" type="button" data-do="attempt:${esc(j.c.id)}">See why</button>`
    :`Claude couldn’t mark your answer on “${esc(j.c.topic)}”, so that card will be asked again.`;
}

/* ---------- the result ---------- */
function result(j){
  const c=j.c, a=j.a;
  $('#reply').innerHTML=(j.kind==='tap'
    ?`<div class="opts">${j.order.map((i,n)=>`<button type="button" disabled class="${i===a.right?'yes':i===j.chose?'no':''}"><b aria-hidden="true">${n+1}</b><span>${rich(a.opts[i])}${i===a.right?'<span class="soft"> (correct)</span>':i===j.chose?'<span class="soft"> (your choice)</span>':''}</span></button>`).join('')}</div>`
    :j.pass?'':`<p class="said"><b>You said:</b> ${esc(j.said)}</p>`)
    +`<div id="mark"></div><h4>The answer</h4><p>${rich(a.a)}</p>
    ${c.f?`<h4>The formula in words</h4><p>${rich(c.fx)}</p>`:''}<div id="trap"></div>
    <p class="soft">From ${esc(c.deck)}${c.at?`: ${rich(c.at)}`:''}</p>
    <div class="end"><div id="when" style="min-height:44px"></div>
      <div class="row"><button class="btn go" type="button" data-do="next">Next question</button><button class="btn" type="button" data-do="talk" id="talkbtn" ${noClaude?'hidden':''}>Ask Claude about this</button></div>
      <div id="talk"></div><button class="link" type="button" data-do="report">Something wrong with this card?</button><div id="report"></div></div>`;
  show(j); typeset($('#reply'));
  $('#mark h3')?.focus({preventScroll:true});
  $('#mark').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
}
/* Redraws only the marking, so the page stays still while Claude writes. */
function show(j){
  if(j!==cur||!$('#mark')) return;
  const el=$('#mark'); el.setAttribute('aria-live',j.v||j.err?'polite':'off');
  if(j.v){
    const lead=j.kind==='tap'&&!j.pass?rich(j.a.why[j.chose]):j.pass?'Read the answer below, then say it back in your own words before you go on.':rich(j.miss);
    el.className='mark '+j.v;
    el.innerHTML=`<h3 tabindex="-1">${j.pass?'Not known yet':WORD[j.v]}</h3>${lead?`<p>${lead}</p>`:''}${j.keep&&j.v!=='right'?`<p><b>Remember:</b> ${rich(j.keep)}</p>`:''}`;
    if(j.v!=='right'&&j.c.trap&&j.miss!==j.c.trap) $('#trap').innerHTML=`<h4>Easy to get wrong</h4><p>${rich(j.c.trap)}</p>`; else $('#trap').innerHTML='';
    when(j);
  }else if(j.err){
    el.className='mark';
    el.innerHTML=`<p>${HIDE.has(j.err)?'Claude’s marking isn’t available here.':WHY[j.err]||'Claude couldn’t be reached.'} Compare your answer with the one below. How close were you?</p>
      <div class="row">${Object.keys(WORD).map(v=>`<button class="btn" type="button" data-do="self:${v}">${WORD[v]}</button>`).join('')}${HIDE.has(j.err)?'':'<button class="link" type="button" data-do="retry">Ask Claude again</button>'}</div>`;
    $('#when').textContent='';
  }else{
    const r=parse(j.text||''), sure=r.v&&(r.mistake||'').length>0;
    el.className='mark '+(sure?r.v:'');
    el.innerHTML=sure?`<h3>${WORD[r.v]}</h3><p>${rich(r.mistake)}</p>`:'<p>Claude is reading your answer. Compare it with the one below, or go on; the marking will catch up.</p>';
    $('#when').textContent='';
  }
  typeset(el); typeset($('#trap'));
}
const backWhen=p=>!p?.due?'':/learning/.test(p.state)?'Comes back later today, asked another way.':`Comes back ${inDays(dayOf(p.due)-today())}.`;
const when=j=>{$('#when').innerHTML=`<div class="row" style="gap:0 12px"><span>${esc(backWhen(P[j.c.id]))}</span><button class="link" type="button" data-do="regrade">Change</button></div>`};
function regrade(){
  const j=cur, opts=[['wrong',1,'Not right'],['partly',2,'Partly right'],['right',3,'Right'],['right',4,'Easy']];
  $('#when').innerHTML=`<p>How well did you know it?</p><div class="row" style="margin-bottom:14px">${opts.map(([v,g,w])=>{const n=schedule(j.prev,g,j.t,j.prev?.last?Math.max(0,dayOf(j.t)-dayOf(j.prev.last)):0);
    return `<button class="btn" type="button" data-do="grade:${v},${g}">${w}, ${n.state==='review'?inDays(n.ivl):'later today'}</button>`}).join('')}</div>`;
}
function grade(x){const [v,g]=x.split(',');settle(cur,v,{miss:cur.miss,keep:cur.keep,nq:v==='right'?'':P[cur.c.id]?.x?.q||'',g:+g});when(cur)}

/* ---------- follow-up questions to Claude ---------- */
let turns=[];
function talk(){
  if($('#talk').innerHTML) return $('#askq').focus();
  turns=[{role:'user',content:`You are helping someone who is preparing for a spoken exam understand one question. Stay with what the course notes below say. If you go beyond them, say in a few words that this isn’t in the course. Answer in plain, short sentences, at most 120 words, with one concrete example when it helps. No calculations, no headings, no lists, no em dashes. Write maths in words or as simple TeX between single dollar signs.\n\n${about(cur)}\nTHEIR ANSWER\n${cur.said||'(they said they did not know)'}\n${cur.miss?`\nHOW IT WAS MARKED\n${WORD[cur.v]||''}. ${cur.miss}\n`:''}\nTheir follow-up question comes next.`}];
  $('#talk').innerHTML=`<div id="thread"></div><div class="row" id="quick" style="margin-top:12px">${['Explain it more simply','Give me an example','What would an examiner ask next?'].map(q=>`<button class="link" type="button" data-do="say:${q}">${q}</button>`).join('')}</div>
    <form id="askform" class="row" style="flex-wrap:nowrap"><input type="text" id="askq" aria-label="Your question to Claude" placeholder="Your question" style="flex:1" maxlength="1000"><button class="btn">Ask</button></form>`;
  $('#askform').onsubmit=e=>{e.preventDefault();const q=$('#askq').value.trim();if(q)follow(q)};
  $('#askq').focus();
}
async function follow(q){
  const th=$('#thread'), btn=$('#askform button'); if(!th||btn.disabled) return;
  const you=document.createElement('p'), out=document.createElement('p'); you.className='you'; you.textContent=q; out.textContent='Thinking.'; th.append(you,out);
  $('#askq').value=''; $('#quick').hidden=true; btn.disabled=true;
  const mine=[...turns,{role:'user',content:q}];
  try{
    sample??=await (window.claude?.use?.('sample')??null); if(!sample) throw {code:'not_granted'};
    const {text}=await sample(mine,{cache:false,onText:u=>{out.innerHTML=rich(u.text)}});
    out.innerHTML=rich(text); typeset(out); turns=[...mine,{role:'assistant',content:text}];
  }catch(e){out.textContent=e?.code==='rate_limited'?'Claude has reached a usage limit. Try again later.':HIDE.has(e?.code)?'Claude isn’t available here.':'Claude couldn’t be reached. Ask again in a moment.'}
  btn.disabled=false;
}

/* ---------- reporting a bad card ---------- */
function report(){
  $('#report').innerHTML=`<form id="repform" class="row" style="flex-wrap:nowrap"><input type="text" id="repq" aria-label="What is wrong with this card" placeholder="What’s wrong with it?" style="flex:1" maxlength="500"><button class="btn">Send</button></form>`;
  $('#repform').onsubmit=e=>{e.preventDefault();const t=$('#repq').value.trim();if(!t)return;save('flags/'+cur.c.id,{t:Date.now(),k:cur.k,q:cur.q,note:t});$('#report').innerHTML='<p class="soft">Noted. Claude will look at it at the next daily check.</p>'};
  $('#repq').focus();
}

/* ---------- dictation ---------- */
let dict=null, listening=false, base='';
(window.claude?.use?.('dictation')??Promise.resolve(null)).then(d=>{
  if(!d) return; dict=d; if($('#mic')) $('#mic').hidden=false;
  const put=(t,fix)=>{const b=$('#said');if(!b||cur?.stage!=='ask')return;b.value=`${base} ${t.trim()}`.trim();if(fix)base=b.value;keepDraft()};
  d.onPartial(({text})=>put(text)); d.onFinal(({text})=>put(text,true));
  d.onState(({state})=>{listening=state!=='idle';const m=$('#mic');if(m){m.setAttribute('aria-pressed',listening);m.textContent=listening?'Stop dictating':'Dictate'}});
},()=>{});
function mic(){
  if(listening) return void dict.stop().catch(()=>{});
  base=$('#said').value.trim();
  $('#micnote').textContent='';
  dict.start().catch(e=>{
    if(e?.code==='not_granted'||e?.code==='unavailable'){dict=null;if($('#mic'))$('#mic').hidden=true}
    if(!/^(stopped|dismissed)$/.test(e?.code)&&$('#micnote')) $('#micnote').textContent=dict?'Dictation didn’t start. Try again in a moment, or type.':'Dictation isn’t available here, so type your answer.';
  });
}
const hush=()=>{if(listening)dict?.stop().catch(()=>{})};

/* ---------- around the card ---------- */
function bar(){
  const L=log(), have=L.length+busy.size, goal=target||S.goal, n=Math.max(goal,have);
  $('#slots').innerHTML=[...L.map(e=>e.v),...[...busy].map(()=>'wait'),...Array(n-have).fill('')].map(v=>`<i class="${v}"></i>`).join('');
  $('#count').textContent=!have?`${n} for today`:have<goal?`${have} of ${goal} today`:`${have} today`;
}
function chips(){
  $('#from').hidden=!S.ready;
  $('#chips').innerHTML=Object.keys(SHORT).map(k=>`<label><input type="checkbox" id="on-${k}" data-on="${k}" ${S.on[k]?'checked':''}>${SHORT[k]}</label>`).join('');
}
const prepRows=()=>`<div class="prep">${Object.keys(NAME).map(k=>`<div><label><input type="checkbox" id="prep-${k}" data-on="${k}" ${S.on[k]?'checked':''}>${NAME[k]}</label><input type="date" id="exam-${k}" data-exam="${k}" value="${esc(S.exam?.[k]||'')}" aria-label="${NAME[k]} exam date"></div>`).join('')}</div>`;
const nearest=()=>Object.keys(NAME).filter(k=>S.on[k]&&daysTo(k)>=0&&daysTo(k)!==null).sort((a,b)=>daysTo(a)-daysTo(b))[0];
function setup(){
  cur=null; const k=nearest();
  $('#card').innerHTML=`<div class="top"><b>Before the first question</b></div><div class="body"><h2>Which exams are still ahead of you?</h2>
    <p>Untick a course you’ve finished, and correct any date that’s wrong.${k?` ${NAME[k]} will come up most, because its exam is next.`:' The course with the nearest exam will come up most.'}</p>${prepRows()}
    <button class="btn go" type="button" data-do="begin">Start</button>
    <p class="soft end">Tap, type or dictate each answer. Claude marks what you write and explains the mistake. Missed ideas return the same day as a new question; the rest come back just before you would forget them.</p></div>`;
}
function begin(){S={...S,ready:true};saveSettings();chips();next()}
function expired(){ // an exam date has gone by: ask once what to do with that course
  const k=Object.keys(NAME).find(k=>S.on[k]&&daysTo(k)!==null&&daysTo(k)<0&&S.past?.[k]!==S.exam[k]);
  if(k&&S.ready) note(`Your ${NAME[k]} exam date has passed.`,'Stop asking it',()=>{S={...S,on:{...S.on,[k]:false},past:{...S.past,[k]:S.exam[k]}};saveSettings();note('');chips();if(cur?.stage==='ask'&&cur.c.course===k)next()});
}
function finished(){
  cur=null; $('#card').dataset.end=1;
  const L=log(), n=v=>L.filter(e=>e.v===v).length, on=CARDS.filter(c=>S.on[c.course]&&!P[c.id]?.off), k=nearest();
  const tomorrow=on.filter(c=>P[c.id]?.state&&P[c.id].due<dayStart(today()+2)).length, left=k?on.filter(c=>c.course===k&&isNew(c)).length:0;
  const fix=[...new Set(L.filter(e=>e.v!=='right').map(e=>e.c))].map(id=>BY[id]).filter(Boolean);
  $('#card').innerHTML=`<div class="top"><b>${L.length?'Done for today':'Nothing to ask'}</b></div><div class="body">
    <h2>${L.length?`${some(L.length,'answer')}: ${n('right')} right, ${n('partly')} partly right, ${n('wrong')} not right`:on.length?'No cards are due right now.':'Every course is switched off.'}</h2>
    ${on.length?`<p>${busy.size?`${some(busy.size,'more answer')} still being marked. `:''}${tomorrow?`${some(tomorrow,'card')} ${tomorrow===1?'comes':'come'} back tomorrow.`:'Nothing comes back tomorrow.'}${left?` ${some(left,`${NAME[k]} card`)} ${left===1?'is':'are'} still new, and the exam is ${inDays(daysTo(k))}.`:''}</p>
    <div class="row"><button class="btn go" type="button" data-do="more">Keep going</button><button class="btn" type="button" data-do="today">Today’s answers</button></div>`:'<p>Tick a course below to start again.</p>'}
    ${fix.length?`<div class="end"><h3>What to fix</h3><ul class="list">${fix.map(c=>`<li><b>${esc(c.topic)}</b><br>${rich(lesson(c))}</li>`).join('')}</ul></div>`:''}</div>`;
  typeset($('#card'));
}
const lesson=c=>{const h=P[c.id]?.h?.filter(e=>e.v!=='right').at(-1);return h?.keep||h?.miss||c.trap||c.angles[h?.k??0].a};
function goOn(){extra=true;target=answered()+S.goal;next()}

/* ---------- past attempts, in a dialog ---------- */
const box=$('#box');
const attempt=(c,h)=>`<div class="mark ${h.v}"><h3>${WORD[h.v]}</h3>${h.miss?`<p>${rich(h.miss)}</p>`:''}${h.keep&&h.v!=='right'?`<p><b>Remember:</b> ${rich(h.keep)}</p>`:''}</div>
  <h4>${rich(h.q||c.angles[h.k]?.q)}</h4><p class="said"><b>You said:</b> ${esc(h.said||'I don’t know')}</p><p>${rich(c.angles[h.k]?.a)}</p>`;
function openBox(html,cls=''){if(box.open)box.close();box.className=cls;box.innerHTML=`<div class="row" style="justify-content:flex-end"><button class="btn" type="button" data-do="close">Close</button></div>${html}`;typeset(box);box.showModal();box.scrollTop=0}
function showToday(){
  const L=[...log()].reverse();
  openBox(`<h2>Today’s answers</h2>${L.length?'':'<p>Nothing answered yet today.</p>'}<div class="list">${L.map(e=>{const c=BY[e.c],h=P[e.c]?.h?.find(x=>x.t===e.t);return c?`<details><summary><b>${esc(c.topic)}</b><span class="soft">${WORD[e.v]}</span></summary>${h?attempt(c,h):`<p>${rich(c.angles[0].a)}</p>`}</details>`:''}).join('')}</div>`);
}

/* ---------- progress ---------- */
const needsWork=()=>CARDS.filter(c=>S.on[c.course]&&!P[c.id]?.off&&P[c.id]?.h?.length&&(P[c.id].h.at(-1).v!=='right'||P[c.id].lapses>1)).sort((a,b)=>P[b.id].last-P[a.id].last);
function progress(){
  const seen=c=>!!P[c.id]?.state, weak=needsWork();
  const days=[...Array(14)].map((_,i)=>today()-13+i), top=Math.max(1,...days.map(d=>DAYS[dateKey(d)]?.a.length||0));
  $('#v-progress').innerHTML=`<div class="sheet" style="margin-top:14px">
  <section><h2>What you would recall today</h2>${Object.keys(NAME).map(k=>{const all=CARDS.filter(c=>c.course===k),s=all.filter(seen),r=Math.round(s.reduce((t,c)=>t+chance(c),0)),n=daysTo(k);
    return `<div class="course"><div class="row apart"><b>${NAME[k]}</b><span class="soft">${n===null?'':n<0?'exam date has passed':`exam ${inDays(n)}`}</span></div>
      <div class="bar" role="img" aria-label="${r} of ${all.length} likely recalled, ${s.length-r} shaky, ${all.length-s.length} new"><i style="width:${100*r/all.length}%"></i><i style="width:${100*(s.length-r)/all.length}%"></i></div>
      <span class="soft">${s.length?`About ${r} of ${some(all.length,'idea')}. ${s.length-r} shaky, ${all.length-s.length} not asked yet.`:`${some(all.length,'idea')}, none asked yet.`}</span></div>`}).join('')}</section>
  <section><h2>Needs work</h2>${weak.length?`<p><button class="btn" type="button" data-do="drill">Practise ${weak.length>12?'the latest 12':weak.length===1?'this one':'these '+weak.length}</button></p><ul class="list">${weak.slice(0,12).map(c=>`<li><b>${esc(c.topic)}</b> <span class="soft">${SHORT[c.course]}</span><br>${rich(lesson(c))}</li>`).join('')}</ul>`:'<p>Ideas you miss collect here, with the correction.</p>'}</section>
  <section><h2>Last 14 days</h2><div class="days" role="img" aria-label="Answers per day">${days.map(d=>{const a=DAYS[dateKey(d)]?.a||[];return `<div>${a.length||''}${['right','partly','wrong'].map(v=>{const n=a.filter(e=>e.v===v).length;return n?`<i class="${v}" style="height:${64*n/top}%"></i>`:''}).join('')}<span>${new Date(d*DAY).getUTCDate()}</span></div>`}).join('')}</div></section>
  <section><h2>Settings</h2>${prepRows()}
    <div class="prep"><div><label for="goal">Questions a day</label><select id="goal">${[6,12,20,30].map(n=>`<option ${n===S.goal?'selected':''}>${n}</option>`).join('')}</select></div>
    <label><input type="checkbox" id="mail" ${S.mail!==false?'checked':''}>Email me a reminder in the morning</label></div></section></div>`;
  typeset($('#v-progress'));
  $('#goal').onchange=e=>{S={...S,goal:+e.target.value};target=Math.max(S.goal,extra?target:0);saveSettings();bar()};
  $('#mail').onchange=e=>{S={...S,mail:e.target.checked};saveSettings()};
}
function drill(){focus=needsWork().slice(0,12).map(c=>c.id);go('practice');next()}

/* ---------- all cards ---------- */
const F={q:'',course:'',state:''};
const status=c=>{const p=P[c.id];return p?.off?'Switched off':!p?.state?'New':p.due<=Date.now()?'Due':/learning/.test(p.state)?'Due today':`Back ${inDays(dayOf(p.due)-today())}`};
function cards(){
  $('#v-cards').innerHTML=`<div class="sheet" style="margin-top:14px"><section><div class="tools"><input type="search" id="find" placeholder="Search questions and answers" aria-label="Search cards" value="${esc(F.q)}">
    <select id="fcourse" aria-label="Course"><option value="">All courses</option>${Object.keys(SHORT).map(k=>`<option value="${k}" ${F.course===k?'selected':''}>${SHORT[k]}</option>`).join('')}</select>
    <select id="fstate" aria-label="State">${[['','Any state'],['new','New'],['due','Due'],['miss','Missed last time'],['off','Switched off']].map(([v,w])=>`<option value="${v}" ${F.state===v?'selected':''}>${w}</option>`).join('')}</select></div></section><section id="found"></section></div>`;
  $('#find').oninput=e=>{F.q=e.target.value;found()};
  $('#fcourse').onchange=e=>{F.course=e.target.value;found()};
  $('#fstate').onchange=e=>{F.state=e.target.value;found()};
  found();
}
function found(){
  const words=F.q.toLowerCase().split(/\s+/).filter(Boolean), is={'':()=>true,new:isNew,due:c=>status(c)==='Due',miss:c=>!!P[c.id]?.h?.length&&P[c.id].h.at(-1).v!=='right',off:c=>!!P[c.id]?.off}[F.state];
  const L=CARDS.filter(c=>(!F.course||c.course===F.course)&&is(c)&&words.every(w=>c.text.includes(w))).sort((a,b)=>a.id<b.id?-1:1);
  $('#found').innerHTML=`<p class="soft" role="status">${some(L.length,'card')}</p><div class="list">${L.map(c=>`<details data-card="${esc(c.id)}"><summary><b>${esc(c.topic)}</b><span class="soft">${F.course?'':SHORT[c.course]+', '}${status(c).toLowerCase()}</span></summary></details>`).join('')}</div>`;
}
document.addEventListener('toggle',e=>{ // a card's contents are drawn when it is opened
  const d=e.target, c=BY[d.dataset?.card]; if(!c||!d.open||d.children.length>1) return;
  const p=P[c.id], el=document.createElement('div');
  el.innerHTML=`${c.f?`<div class="f" style="margin-top:12px">${tex(c.f,1)}</div><p>${rich(c.fx)}</p>`:''}${c.img?`<button class="fig" style="margin-top:12px" type="button" data-do="zoom:${esc(c.img)}" aria-label="Enlarge the figure"><img loading="lazy" src="img/${esc(c.img)}" width="${+c.w}" height="${+c.h}" alt="Figure from the lecture slides"></button>`:''}
    ${c.angles.map(a=>`<h4>${rich(a.q)}</h4><p>${rich(a.a)}</p>`).join('')}${c.trap?`<h4>Easy to get wrong</h4><p>${rich(c.trap)}</p>`:''}
    <p class="soft">From ${esc(c.deck)}${c.at?`: ${rich(c.at)}`:''}</p>
    ${p?.h?.length?`<h4>Your last answers</h4>${[...p.h].reverse().slice(0,4).map(h=>`<p>${WORD[h.v]}, ${ago(h.t)}: <span class="soft">${esc(h.said||'I don’t know')}</span></p>`).join('')}`:''}
    <div class="row"><button class="btn" type="button" data-do="now:${esc(c.id)}">Ask me this now</button><button class="link" type="button" data-do="off:${esc(c.id)}">${p?.off?'Start asking this again':'Stop asking this'}</button></div>`;
  d.append(el); typeset(el);
},true);

/* ---------- views and clicks ---------- */
const VIEWS={practice:()=>{},progress,cards};
function route(){
  const v=VIEWS[location.hash.slice(1)]?location.hash.slice(1):'practice';
  for(const k in VIEWS) $('#v-'+k).hidden=k!==v;
  for(const a of document.querySelectorAll('nav a')) a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
  if(v!=='practice') hush();
  if(CARDS.length) VIEWS[v]();
  scrollTo({top:0});
}
const go=v=>{location.hash=v;route()};
addEventListener('hashchange',route);

const DO={
  choose:x=>choose(+x), check, dunno, next, mic, regrade, grade, talk, report, begin, drill, more:goOn, today:showToday,
  skip(){if(cur?.stage!=='ask')return;const id=cur.c.id;P[id]={...P[id],skip:today()};save('cards/'+id,P[id]);dropDraft();next()},
  self:selfMark, retry(){const j=cur;j.again=true;busy.set(j.c.id,j);mark(j)}, say:q=>follow(q), note(){noteFn?.()}, close(){box.close()},
  zoom:n=>openBox(`<div><img src="img/${esc(n)}" alt="Figure from the lecture slides"></div>`,'zoom'),
  attempt(id){const c=BY[id],h=P[id]?.h?.at(-1);if(c&&h)openBox(`<h2>${esc(c.topic)}</h2>${attempt(c,h)}`)},
  now(id){focus=[id];go('practice');next()},
  off(id,b){P[id]={...P[id],off:!P[id]?.off};save('cards/'+id,P[id]);b.textContent=P[id].off?'Start asking this again':'Stop asking this';const s=b.closest('details')?.querySelector('summary span');if(s)s.textContent=(F.course?'':SHORT[BY[id].course]+', ')+status(BY[id]).toLowerCase()},
  load:()=>start(), without:()=>without(),
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(!b||b.disabled)return;const [,f,x]=/^(\w+):?(.*)$/s.exec(b.dataset.do);DO[f]?.(x,b)});
box.addEventListener('click',e=>{if(e.target===box)box.close()});
document.addEventListener('change',e=>{
  const {on,exam}=e.target.dataset; if(!on&&!exam) return;
  if(on) S={...S,on:{...S.on,[on]:e.target.checked}}; else S={...S,exam:{...S.exam,[exam]:e.target.value}};
  if(S.ready) saveSettings();
  if(!$('#v-practice').hidden&&S.ready&&(!cur||cur.stage==='ask'&&!S.on[cur.c.course])) next();
  if($('#v-practice').hidden) chips();
});
addEventListener('keydown',e=>{
  const t=e.target, typing=/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName);
  if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&t.id==='said'){e.preventDefault();return check()}
  if(typing||box.open||$('#v-practice').hidden||e.ctrlKey||e.metaKey||e.altKey) return;
  if(/^[1-4]$/.test(e.key)&&cur?.stage==='ask'&&cur.order?.[e.key-1]!==undefined){e.preventDefault();choose(cur.order[e.key-1])}
  else if(e.key==='Enter'&&cur?.stage==='done'&&!/^(BUTTON|A|SUMMARY)$/.test(t.tagName)){e.preventDefault();next()}
});

/* ---------- opening ---------- */
async function loadCards(){
  const r=await fetch('cards.json'); if(!r.ok) throw r.status;
  const all=await r.json(), rank={};
  for(const c of all){const d=c.course+c.deck;c.rank=rank[d]=(rank[d]||0)+1;c.text=JSON.stringify([c.topic,c.deck,c.at,c.trap,c.angles.map(a=>[a.q,a.a])]).toLowerCase();BY[c.id]=c}
  CARDS=all.sort((a,b)=>a.rank-b.rank||(a.id<b.id?-1:1)); // one card from every lecture first, then a second from each
}
let store;
async function start(hot){
  if(!$('#wait')) $('#card').innerHTML='<div class="top"><b>Opening your cards</b></div><div class="body"><p id="wait">One moment.</p></div>';
  try{await Promise.all([loadCards(),store??=openStore()])}catch{$('#card').innerHTML='<div class="top"><b>The cards didn’t load</b></div><div class="body"><p>Check your connection and try again.</p><button class="btn go" type="button" data-do="load">Try again</button></div>';return}
  target=Math.max(S.goal,hot?.target||0); extra=!!hot?.extra;
  chips(); bar(); route();
  let d=hot?.draft; if(!d) try{d=JSON.parse(localStorage.getItem('draft'))}catch{}
  if(!S.ready) setup();
  else if(d&&BY[d.id]?.angles[d.k]&&S.on[BY[d.id].course]){last=d.id;ask(BY[d.id],d)}
  else next();
  expired();
}
window.claude?.hot?.snapshot(()=>({draft:draftOf(),target,extra}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
}
