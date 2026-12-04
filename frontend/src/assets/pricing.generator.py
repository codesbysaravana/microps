import math, random
from PIL import Image, ImageDraw, ImageFilter
W,H=1000,200
img=Image.new('L',(W,H),0); d=ImageDraw.Draw(img)
def cube(cx,cy,w,h,top,left,right):
    t=w*0.5; tf=[(cx,cy-t),(cx+w,cy),(cx,cy+t),(cx-w,cy)]
    d.polygon([(cx-w,cy),(cx,cy+t),(cx,cy+t+h),(cx-w,cy+h)],fill=left)
    d.polygon([(cx+w,cy),(cx,cy+t),(cx,cy+t+h),(cx+w,cy+h)],fill=right)
    d.polygon(tf,fill=top); d.line(tf+[tf[0]],fill=255,width=2); d.line([(cx,cy+t),(cx,cy+t+h)],fill=0,width=2)
# four ascending stacks: 1,2,3,4 cubes
xs=[220,400,580,760]
for k,x in enumerate(xs):
    base=150
    for j in range(k+1):
        y=base-j*26
        cube(x,y,52,24,top=190+j*20,left=120+j*10,right=60+j*8)
# dotted rising line over the tops
for i in range(80):
    t=i/79; x=120+t*760; y=150-t*92-16
    d.ellipse([x-1.8,y-1.8,x+1.8,y+1.8],fill=int(120+t*130))
for i in range(12): d.ellipse([110-i*10,184-i*2,890+i*10,196+i*2],outline=max(0,80-i*6),width=2)
random.seed(4)
for _ in range(45):
    x=random.randint(10,W-10); y=random.randint(6,100)
    d.ellipse([x-1,y-1,x+1,y+1],fill=random.randint(90,180))
img=img.filter(ImageFilter.GaussianBlur(0.7)); cell=5
out=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="Four stacks of containers, each one taller than the last">','<rect width="100%" height="100%" fill="#000"/>','<g fill="#D4AF37">']
for gy in range(0,H,cell):
    for gx in range(0,W,cell):
        ox=(cell/2) if (gy//cell)%2 else 0; px=gx+ox+cell/2; py=gy+cell/2
        if px>=W: continue
        b=(img.getpixel((int(px),int(py)))/255)**1.5
        if b<0.06: continue
        out.append(f'<circle cx="{px:.1f}" cy="{py:.1f}" r="{(cell/2)*math.sqrt(b)*1.05:.2f}"/>')
out.append('</g></svg>'); open('/tmp/art/pricing-steps.svg','w').write('\n'.join(out))
