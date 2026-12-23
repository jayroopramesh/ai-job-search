/* FSRS-6, the scheduler built into Anki, with its default weights and 90% target recall.
   Checked against the ts-fsrs 6.0.1 reference in ../trainer-tools/fsrs.test.cjs.
   g: 1 not yet, 2 partly, 3 right, 4 easy.  Card memory: s = stability in days, d = difficulty from 1 to 10. */
const FSRS=(()=>{
  const W=[.212,1.2931,2.3065,8.2956,6.4133,.8334,3.0194,.001,1.8722,.1666,.796,1.4835,.0614,.2629,1.6483,.6014,1.8729,.5425,.0912,.0658,.1542];
  const MIN=60e3, DAY=864e5, STEP=10; // one learning step of 10 minutes
  const round=x=>Math.round(x*1e8)/1e8, clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
  const DECAY=-W[20], FACTOR=round(Math.exp(Math.log(.9)/DECAY)-1);

  // chance of remembering, `days` after an answer, at stability s
  const recall=(days,s)=>round((1+FACTOR*days/s)**DECAY);
  const firstD=g=>round(W[4]-Math.exp((g-1)*W[5])+1);

  // memory after answering with grade g, `days` after the previous answer
  function memory(m,days,g){
    if(!m) return {s:clamp(W[g-1],.001,100),d:clamp(firstD(g),1,10)};
    const {s,d}=m, moved=d+round(-W[6]*(g-3)*(10-d)/9), d2=clamp(round(W[7]*firstD(4)+(1-W[7])*moved),1,10);
    let s2;
    if(days===0){ // again on the same day
      const k=s**-W[19]*Math.exp(W[17]*(g-3+W[18]));
      s2=s*(g>=2?Math.max(k,1):k);
    }else if(g===1){ // forgotten
      const after=round(clamp(W[11]*d**-W[12]*((s+1)**W[13]-1)*Math.exp((1-recall(days,s))*W[14]),.001,36500));
      s2=clamp(round(s/Math.exp(W[17]*W[18])),.001,after);
    }else // remembered: grows more when it was nearly forgotten
      s2=s*(1+Math.exp(W[8])*(11-d)*s**-W[9]*(Math.exp((1-recall(days,s))*W[10])-1)*(g===2?W[15]:1)*(g===4?W[16]:1));
    return {s:round(clamp(s2,.001,36500)),d:d2};
  }

  // days until recall falls to 90%; never more than a year
  const interval=s=>clamp(Math.round(s/FACTOR*(.9**(1/DECAY)-1)),1,365);

  // c: the saved card, or null if new.  Returns the card to save, with state and due time.
  function schedule(c,g,now,days){
    const old=c&&c.s?{s:c.s,d:c.d}:null, was=old?c.state:'new', gap=old?days:0, m=memory(old,gap,g);
    const n={...c,...m,last:now,reps:(c?.reps||0)+1,lapses:c?.lapses||0};
    const soon=min=>({...n,state:was==='review'||was==='relearning'?'relearning':'learning',due:now+min*MIN,ivl:0});
    if(g===1){ if(was==='review') n.lapses++; return soon(STEP) }
    if(g===2&&was!=='review') return soon(STEP*1.5);
    let ivl=interval(m.s);
    if(was==='review'){ // keep partly < right < easy
      const at=x=>interval(memory(old,gap,x).s), partly=Math.min(at(2),at(3)), right=Math.max(at(3),partly+1);
      ivl=g===2?partly:g===3?right:Math.max(at(4),right+1);
    }
    ivl=Math.min(ivl,365);
    return {...n,state:'review',due:now+ivl*DAY,ivl};
  }
  return {schedule,recall,memory,interval,DAY,MIN};
})();
if(typeof module!=='undefined') module.exports=FSRS;
