# Cuts the slide figures.  python3 crop.py <folder holding pdf/<deck>.pdf and img/>
import subprocess,sys
from PIL import Image
S=sys.argv[1]
# deck, page, crop box in 1280x720 slide pixels, output name
J=[('09',9,(130,226,1165,497),'qb-cv-0042-horse-heatmap'),('19',40,(55,190,1210,604),'qb-cv-0047-clip'),('03',26,(0,226,1245,546),'qb-cv-0053-magnitude-phase'),
('10',11,(4,136,1076,716),'qb-cv-0063-hog-examples'),('10',49,(442,333,1236,690),'qb-cv-0064-rpn-anchors'),('10',56,(88,164,1186,662),'qb-cv-0065-detr'),
('04',18,(145,248,1000,508),'qb-cv-0066-wiener-interpretation'),('16',18,(340,116,1098,680),'qb-cv-0067-blind-spot'),('08',32,(36,236,1236,556),'qb-cv-0068-normalisation'),
('06',33,(4,24,1280,652),'qb-cv-0069-temperature'),('06',39,(96,180,816,684),'qb-cv-0070-imagenet'),('06',18,(136,276,1186,540),'qb-cv-0071-separability'),
('08',35,(164,150,1138,652),'qb-cv-0072-vit'),('08',18,(322,146,865,690),'qb-cv-0073-attention-align'),('16',29,(284,368,1002,708),'qb-cv-0074-noise-schedule'),
('16',30,(46,332,1236,464),'qb-cv-0075-steps-500'),('16',25,(46,196,1260,622),'qb-cv-0076-flow'),('04',11,(46,156,1120,674),'qb-cv-0077-filter-inversion'),('14',6,(280,250,974,596),'qb-cv-0079-single-view-ambiguity')]
Z=1.6
for d,p,b,n in J:
    subprocess.run(['pdftoppm','-f',str(p),'-l',str(p),'-r',str(int(96*Z)),'-png','-singlefile',f'{S}/pdf/{d}.pdf',f'{S}/img/_t'],check=True)
    im=Image.open(f'{S}/img/_t.png').convert('RGB'); k=im.width/1280
    
    from PIL import ImageDraw
    if n.startswith('qb-cv-0069'): ImageDraw.Draw(im).rectangle([int(80*k),int(60*k),int(462*k),int(150*k)],fill='white')
    if n.startswith('qb-cv-0064'): ImageDraw.Draw(im).rectangle([int(1140*k),int(660*k),int(1236*k),int(706*k)],fill='white')
    im=im.crop(tuple(int(v*k) for v in b)); im.save(f'{S}/page/img/{n}.webp',quality=84,method=6)
    print(n,im.size)
