# Prints cards for reading.  python3 show.py <cards file> [from] [to]
import json,sys
f=sys.argv[1]; a=int(sys.argv[2]) if len(sys.argv)>2 else 0; b=int(sys.argv[3]) if len(sys.argv)>3 else 999
for c in json.load(open(f,encoding='utf-8'))[a:b]:
    src=[x[-4:] for x in c.get('from',[])]
    print(f"\n## {c['id']} {c['topic']} [{c['deck']} | {c.get('at','')}]"+(f" from {','.join(src)}" if len(src)>1 else '')+(f" IMG {c['img']}" if 'img' in c else ''))
    if 'f' in c: print('F:',c['f'],'\nFX:',c['fx'])
    for x in c['angles']:
        if x['kind']=='tap':
            print('T:',x['q']); 
            for i,(o,w) in enumerate(zip(x['opts'],x['why'])): print('  ','*' if i==x['right'] else '-',o,'||',w)
            print('   A:',x['a'])
        else: print('S:',x['q'],'\n   A:',x['a'],'\n   P:',' / '.join(x['pts']))
    if 'trap' in c: print('TRAP:',c['trap'])
