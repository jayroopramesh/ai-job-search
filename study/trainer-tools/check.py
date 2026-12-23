"""Checks study/trainer/cards.json: fields, lengths, wording, pictures and TeX.  python3 -I check.py [cards file]
Needs LIB = a folder whose node_modules holds katex (test.sh sets it up)."""
import json,re,sys,subprocess,os,collections
HERE=os.path.dirname(os.path.abspath(__file__)); HOME=os.path.join(HERE,'..','trainer')
path=sys.argv[1] if len(sys.argv)>1 else os.path.join(HOME,'cards.json')
raw=open(path,encoding='utf-8').read(); cards=json.loads(raw); bad=[]
BANK={'cv':'CV','dl4h':'DL4H','ml':'INTROML'}
BAN=re.compile(r'\bFP-\d|QB-|\b(he|his|him|she|her)\b|\bmock\b|\bverified\b|\bserved\b|✅|—|study/|\bas above\b|\bthe same example\b|\bprevious question\b',re.I)
words=lambda s:len(re.sub(r'\$[^$]*\$','M',s).split())
def lim(c,name,s,n):
    if not isinstance(s,str) or not s.strip(): bad.append(f'{c}: {name} empty'); return
    if words(s)>n: bad.append(f'{c}: {name} has {words(s)} words, limit {n}')
    m=BAN.search(s)
    if m: bad.append(f'{c}: {name} contains "{m.group(0)}"')
    if s.count('$')%2: bad.append(f'{c}: {name} has an unpaired $')
if raw.count('\n')!=len(cards)+2: bad.append('the file must hold one card per line, between a line "[" and a line "]"')
try: from PIL import Image
except ImportError: Image=None; print('Pillow is missing, so picture sizes were not checked')
folder=os.path.join(HOME,'img'); pictures=set(os.listdir(folder)); used=set()
ids=collections.Counter(); source=collections.Counter(); lead=collections.Counter(); pos=collections.Counter(); taps=longest=0; tex=[]
def collect(i,o): # every $...$ in the card
    if isinstance(o,str): tex.extend((i,m,False) for m in re.findall(r'\$([^$]+)\$',o))
    elif isinstance(o,list): [collect(i,x) for x in o]
    elif isinstance(o,dict): [collect(i,v) for k,v in o.items() if k!='f']
for c in cards:
    i=c.get('id','?'); ids[i]+=1; m=re.fullmatch(r'(cv|dl4h|ml)-\d{4}',i)
    if not m or c.get('course')!=m.group(1): bad.append(f'{i}: id and course do not fit together'); continue
    extra=set(c)-{'id','from','course','deck','at','topic','f','fx','img','w','h','angles','trap'}
    if extra: bad.append(f'{i}: unknown fields {extra}')
    for q in c.get('from',[]):
        source[q]+=1
        if not re.fullmatch('QB-'+BANK[c['course']]+r'-\d{4}',q): bad.append(f'{i}: bad source id {q}')
    lim(i,'topic',c.get('topic',''),6); lim(i,'deck',c.get('deck',''),10)
    if c.get('at'): lim(i,'at',c['at'],40)
    if 'f' in c:
        tex.append((i,c['f'],True)); lim(i,'fx',c.get('fx',''),50)
        if '$' in c['f']: bad.append(f'{i}: f must not contain $')
    if 'trap' in c: lim(i,'trap',c['trap'],38)
    if 'img' in c:
        used.add(c['img'])
        if c['img'] not in pictures: bad.append(f"{i}: no picture {c['img']}")
        elif Image and Image.open(os.path.join(folder,c['img'])).size!=(c.get('w'),c.get('h')): bad.append(f'{i}: w and h are not the size of its picture')
    A=c.get('angles',[]); kinds=[a.get('kind') for a in A]
    if not 2<=len(A)<=3: bad.append(f'{i}: {len(A)} angles, need 2 or 3')
    if 'tap' not in kinds or 'say' not in kinds: bad.append(f'{i}: needs at least one tap and one say angle')
    if A: lead[kinds[0]]+=1
    for n,a in enumerate(A,1):
        t=f'{i} angle {n}'; lim(t,'q',a.get('q',''),48); lim(t,'a',a.get('a',''),70)
        if a.get('kind')=='tap':
            o,w,r=a.get('opts',[]),a.get('why',[]),a.get('right'); taps+=1
            if set(a)-{'kind','q','opts','right','why','a'}: bad.append(f'{t}: unknown fields')
            if not 2<=len(o)<=4 or len(set(o))!=len(o): bad.append(f'{t}: needs 2 to 4 different options')
            if len(w)!=len(o): bad.append(f'{t}: {len(w)} why entries for {len(o)} options')
            if not isinstance(r,int) or not 0<=r<len(o): bad.append(f'{t}: bad right index')
            else:
                pos[r]+=1; L=[words(x) for x in o]
                if L[r]==max(L) and L.count(max(L))==1 and L[r]-sorted(L)[-2]>=3: longest+=1
            for k,x in enumerate(o): lim(t,f'option {k}',x,14)
            for k,x in enumerate(w): lim(t,f'why {k}',x,40)
        elif a.get('kind')=='say':
            p=a.get('pts',[])
            if set(a)-{'kind','q','a','pts'}: bad.append(f'{t}: unknown fields')
            if not 1<=len(p)<=3: bad.append(f'{t}: {len(p)} pts')
            for x in p: lim(t,'pts',x,16)
        else: bad.append(f'{t}: kind must be tap or say')
    collect(i,c)
bad+=[f'{k}: id used {v} times' for k,v in ids.items() if v>1]+[f'source item {k} is used in {v} cards' for k,v in source.items() if v>1]
if pictures-used: bad.append(f'pictures no card uses: {sorted(pictures-used)}')
r=subprocess.run(['node',os.path.join(HERE,'tex.cjs')],input=json.dumps(tex),capture_output=True,text=True)
bad+=json.loads(r.stdout) if r.returncode==0 else ['the TeX check could not run: '+r.stderr[-300:]]
n=len(cards)
if not .3<=lead['tap']/n<=.7: bad.append(f"{lead['tap']} of {n} cards start with a tap question; aim for about half")
if max(pos.values())/taps>.6: bad.append(f'the right option sits in the same place too often: {dict(pos)}')
if longest>taps*.25: bad.append(f'the right option is clearly the longest in {longest} of {taps} tap questions')
print('\n'.join(bad) if bad else 'OK'); print(f"{n} cards {dict(collections.Counter(c['course'] for c in cards))}, {sum(len(c['angles']) for c in cards)} questions, {taps} of them tap")
sys.exit(1 if bad else 0)
