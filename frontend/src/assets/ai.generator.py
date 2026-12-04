import math
from PIL import Image, ImageDraw, ImageFilter
W,H=640,240
def halftone(img,name,label,cell=4):
    img=img.filter(ImageFilter.GaussianBlur(0.7))
    out=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="{label}">','<rect width="100%" height="100%" fill="#000"/>','<g fill="#D4AF37">']
    n=0
    for gy in range(0,H,cell):
        for gx in range(0,W,cell):
            ox=(cell/2) if (gy//cell)%2 else 0; cx=gx+ox+cell/2; cy=gy+cell/2
            if cx>=W: continue
            b=(img.getpixel((int(cx),int(cy)))/255)**1.5
            if b<0.06: continue
            out.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{(cell/2)*math.sqrt(b)*1.05:.2f}"/>'); n+=1
    out.append('</g></svg>'); open(name,'w').write('\n'.join(out)); print(name,n)
def glow(d,x0,x1,y):
    for i in range(12): d.ellipse([x0-i*5,y-i*2,x1+i*5,y+14+i*2],outline=max(0,85-i*7),width=2)
# A: cost bars -- isometric-ish columns with a dotted target line
a=Image.new('L',(W,H),0); d=ImageDraw.Draw(a)
hs=[40,64,52,88,74,110,96]
for i,h in enumerate(hs):
    x=90+i*72; base=180
    d.rectangle([x,base-h,x+36,base],fill=110+i*20)
    d.polygon([(x,base-h),(x+36,base-h),(x+48,base-h-12),(x+12,base-h-12)],fill=230)
    d.polygon([(x+36,base-h),(x+48,base-h-12),(x+48,base-12),(x+36,base)],fill=70)
for i in range(70):
    x=60+i*8; d.ellipse([x-1.6,92-1.6,x+1.6,92+1.6],fill=210)
glow(d,100,540,196)
halftone(a,'/tmp/art/ai-cost.svg','Rising columns with a dotted target line across them')
# B: log lines with one broken line highlighted and a magnifier
b=Image.new('L',(W,H),0); d=ImageDraw.Draw(b)
import random; random.seed(5)
for i in range(8):
    y=40+i*20; x=90; 
    while x<400:
        w=random.randint(20,70); d.rectangle([x,y,min(x+w,430),y+6],fill=random.randint(70,120)); x+=w+random.randint(8,16)
d.rectangle([90,120,430,132],fill=60)
d.rectangle([110,122,330,130],fill=250)
cx,cy,r=400,118,52
d.ellipse([cx-r,cy-r,cx+r,cy+r],fill=25,outline=250,width=8)
d.line([(cx+r*0.7,cy+r*0.7),(cx+r*1.3,cy+r*1.3)],fill=250,width=14)
d.line([(cx-22,cy-8),(cx-4,cy+12),(cx+26,cy-22)],fill=240,width=7)
glow(d,100,540,200)
halftone(b,'/tmp/art/ai-diagnose.svg','Log lines under a magnifying glass with a check mark')
