import math, random
from PIL import Image, ImageDraw, ImageFilter
W,H=1000,200
img=Image.new('L',(W,H),0); d=ImageDraw.Draw(img)
cx=500
# concentric dotted rings behind the lock
for k,r in enumerate([150,115,80]):
    n=int(r*0.9)
    for i in range(n):
        a=math.pi*2*i/n; x=cx+r*1.9*math.cos(a); y=108+r*0.62*math.sin(a)
        if 0<=y<H: d.ellipse([x-1.8,y-1.8,x+1.8,y+1.8],fill=70+k*40)
# padlock: shackle, body with shaded face and keyhole
d.arc([cx-34,26,cx+34,106],180,360,fill=235,width=14)
d.line([(cx-34,66),(cx-34,96)],fill=235,width=14); d.line([(cx+34,66),(cx+34,96)],fill=235,width=14)
d.rounded_rectangle([cx-62,92,cx+62,176],radius=12,fill=190,outline=255,width=3)
d.polygon([(cx+10,92),(cx+62,92),(cx+62,176),(cx-20,176)],fill=130)
d.ellipse([cx-11,118,cx+11,140],fill=0); d.polygon([(cx-6,136),(cx+6,136),(cx+10,162),(cx-10,162)],fill=0)
# floor glow
for i in range(12): d.ellipse([cx-230-i*10,182-i*2,cx+230+i*10,194+i*2],outline=max(0,85-i*7),width=2)
random.seed(2)
for _ in range(50):
    x=random.randint(10,W-10); y=random.randint(6,H-10)
    if abs(x-cx)<110 and y>20: continue
    r=random.choice([1,1,2]); d.ellipse([x-r,y-r,x+r,y+r],fill=random.randint(90,190))
img=img.filter(ImageFilter.GaussianBlur(0.7)); cell=5
out=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="A padlock inside concentric dotted rings">','<rect width="100%" height="100%" fill="#000"/>','<g fill="#D4AF37">']
n=0
for gy in range(0,H,cell):
    for gx in range(0,W,cell):
        ox=(cell/2) if (gy//cell)%2 else 0; px=gx+ox+cell/2; py=gy+cell/2
        if px>=W: continue
        b=(img.getpixel((int(px),int(py)))/255)**1.5
        if b<0.06: continue
        out.append(f'<circle cx="{px:.1f}" cy="{py:.1f}" r="{(cell/2)*math.sqrt(b)*1.05:.2f}"/>'); n+=1
out.append('</g></svg>'); open('/tmp/art/security-lock.svg','w').write('\n'.join(out)); print(n)
