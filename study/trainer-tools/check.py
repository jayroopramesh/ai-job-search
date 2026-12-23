import json,re,sys,subprocess,os,collections
args=sys.argv[1:]; drop=set()
if '--drop' in args:
    i=args.index('--drop'); drop={int(x) for x in args[i+1].split(',') if x}; del args[i:i+2]
path,course,first,last=args[0],args[1],int(args[2]),int(args[3])
cards=json.load(open(path,encoding='utf-8')); bad=[]
W=lambda s:len(re.sub(r'\$[^$]*\$','M',s).split())
pre={'CV':'cv','DL4H':'dl4h','INTROML':'ml'}[course]
seen=collections.Counter(); ids=collections.Counter(); lead=collections.Counter(); pos=collections.Counter(); longest=taps=0
BAN=re.compile(r'\bFP-\d|QB-|\b(he|his|him|she|her)\b|\bmock\b|\bverified\b|\bserved\b|✅|—|study/|\bas above\b|\bthe same example\b|\bprevious question\b',re.I)
def lim(c,name,s,n):
    if not isinstance(s,str) or not s.strip(): bad.append(f'{c}: {name} empty'); return
    if W(s)>n: bad.append(f'{c}: {name} has {W(s)} words, limit {n}')
    m=BAN.search(s)
    if m: bad.append(f'{c}: {name} contains "{m.group(0)}"')
    if s.count('$')%2: bad.append(f'{c}: {name} has an unpaired $')
tex=[]
for c in cards:
    i=c.get('id','?'); ids[i]+=1
    if not re.fullmatch(pre+r'-\d{4}',i): bad.append(f'{i}: bad id')
    if c.get('course')!=pre: bad.append(f'{i}: course should be {pre}')
    extra=set(c)-{'id','from','course','deck','at','topic','f','fx','img','angles','trap'}
    if extra: bad.append(f'{i}: unknown fields {extra}')
    for q in c.get('from',[]):
        m=re.fullmatch(r'QB-'+course+r'-(\d{4})',q)
        if not m: bad.append(f'{i}: bad source id {q}')
        else: seen[int(m.group(1))]+=1
    lim(i,'topic',c.get('topic',''),6); lim(i,'deck',c.get('deck',''),10)
    if c.get('at'): lim(i,'at',c['at'],40)
    if 'f' in c:
        tex.append((i,c['f'],True))
        if '$' in c['f']: bad.append(f'{i}: f must not contain $')
        lim(i,'fx',c.get('fx',''),50)
    if 'trap' in c: lim(i,'trap',c['trap'],38)
    A=c.get('angles',[]); 
    if not 2<=len(A)<=3: bad.append(f'{i}: {len(A)} angles, need 2 or 3')
    kinds=[a.get('kind') for a in A]
    if A: lead[kinds[0]]+=1
    if 'tap' not in kinds or 'say' not in kinds: bad.append(f'{i}: needs at least one tap and one say angle')
    for n,a in enumerate(A,1):
        t=f'{i} angle {n}'
        lim(t,'q',a.get('q',''),48); lim(t,'a',a.get('a',''),70)
        if a.get('kind')=='tap':
            o=a.get('opts',[]); w=a.get('why',[]); r=a.get('right'); taps+=1
            if set(a)-{'kind','q','opts','right','why','a'}: bad.append(f'{t}: unknown fields')
            if not 2<=len(o)<=4: bad.append(f'{t}: {len(o)} options')
            if len(w)!=len(o): bad.append(f'{t}: {len(w)} why entries for {len(o)} options')
            if not isinstance(r,int) or not 0<=r<len(o): bad.append(f'{t}: bad right index')
            else:
                pos[r]+=1
                L=[W(x) for x in o]
                if L[r]==max(L) and L.count(max(L))==1 and max(L)-sorted(L)[-2]>=3: longest+=1
            if len(set(o))!=len(o): bad.append(f'{t}: duplicate options')
            for k,x in enumerate(o): lim(t,f'option {k}',x,14)
            for k,x in enumerate(w): lim(t,f'why {k}',x,40)
        elif a.get('kind')=='say':
            if set(a)-{'kind','q','a','pts'}: bad.append(f'{t}: unknown fields')
            p=a.get('pts',[])
            if not 1<=len(p)<=3: bad.append(f'{t}: {len(p)} pts')
            for x in p: lim(t,'pts',x,16)
        else: bad.append(f'{t}: kind must be tap or say')
    for s in json.dumps(c,ensure_ascii=False).split('\n'): pass
    def walk(o):
        if isinstance(o,str):
            for m in re.findall(r'\$([^$]+)\$',o): tex.append((i,m,False))
        elif isinstance(o,list): [walk(x) for x in o]
        elif isinstance(o,dict): [walk(v) for k,v in o.items() if k!='f']
    walk(c)
for k,v in ids.items():
    if v>1: bad.append(f'{k}: id used {v} times')
want=set(range(first,last+1))
miss=want-set(seen)-drop
if miss: bad.append(f'source items not covered: {sorted(miss)}')
if set(seen)-want: bad.append(f'source items outside your range: {sorted(set(seen)-want)}')
for k,v in seen.items():
    if v>1: bad.append(f'source item {k} used in {v} cards')
r=subprocess.run(['node',os.path.join(os.path.dirname(os.path.abspath(__file__)),'tex.cjs')],input=json.dumps(tex),capture_output=True,text=True)
if r.returncode: bad.append('TeX checker failed: '+r.stderr[-300:])
else: bad+=json.loads(r.stdout)
n=len(cards)
if n>=12:
    if not 0.3<=lead['tap']/n<=0.7: bad.append(f'leads: {lead["tap"]} tap of {n}; aim for about half')
    if taps and max(pos.values())/taps>0.6: bad.append(f'correct answers sit at the same position too often: {dict(pos)}')
    if longest>taps*0.25: bad.append(f'the right option is clearly the longest in {longest} of {taps} tap angles')
print('\n'.join(bad) if bad else 'OK'); print(f'{n} cards, {sum(len(c["angles"]) for c in cards)} angles, {taps} tap; leads {dict(lead)}; right positions {dict(pos)}; right option longest {longest}')
sys.exit(1 if bad else 0)
