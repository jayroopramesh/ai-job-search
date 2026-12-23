const {schedule,DAY,MIN}=require('../trainer/fsrs.js'); const T=require(process.env.LIB?process.env.LIB+'/node_modules/ts-fsrs':'ts-fsrs');
const f=new T.FSRS({enable_fuzz:false,maximum_interval:365,learning_steps:['10m'],relearning_steps:['10m'],request_retention:.9});
let seed=7;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
let n=0,bad=0;const S={0:'new',1:'learning',2:'review',3:'relearning'};
for(let run=0;run<20000&&bad<6;run++){
  let now=new Date('2026-12-23T12:00:00Z').getTime(), ref=T.createEmptyCard(new Date(now)), mine=null, path=[];
  for(let k=0;k<14;k++){
    const x=rnd(), g=x<.22?1:x<.4?2:x<.88?3:4;
    const last=mine?mine.last:now, days=mine?Math.floor((Math.floor(now/DAY)*DAY-Math.floor(last/DAY)*DAY)/DAY):0;
    const r=f.next(ref,new Date(now),g).card; mine=schedule(mine,g,now,days); ref=r; path.push(g+'@'+days); n++;
    const dueR=Math.min(new Date(r.due).getTime(),now+365*DAY); // we cap every gap at a year
    if(Math.abs(r.stability-mine.s)>1e-4*Math.max(1,r.stability)||Math.abs(r.difficulty-mine.d)>1e-4||S[r.state]!==mine.state||Math.abs(dueR-mine.due)>1000||r.lapses!==mine.lapses){
      bad++; console.log('DIFF',path.join(' '),'\n ref ',S[r.state],r.stability,r.difficulty,(dueR-now)/MIN,'min lapses',r.lapses,'\n mine',mine.state,mine.s,mine.d,(mine.due-now)/MIN,'min lapses',mine.lapses); break }
    // sometimes on time, sometimes early, sometimes months late
    const y=rnd(); now=y<.55?mine.due:y<.7?now+Math.floor(rnd()*20)*MIN:y<.9?mine.due+Math.floor(rnd()*9)*DAY:mine.due+Math.floor(rnd()*120)*DAY;
  }
}
console.log(bad?'NOT MATCHING':'MATCHES the reference',n,'reviews');
let c=null,t=Date.now(),out=[];for(const g of[3,3,3,3]){c=schedule(c,g,t,c?Math.round((t-c.last)/DAY):0);out.push(c.ivl+'d');t=c.due}console.log('right every time:',out.join(' '));
