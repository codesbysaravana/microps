import math, random
from PIL import Image, ImageDraw, ImageFilter
W,H=640,240
def cube(d,cx,cy,w,h,top=235,left=150,right=80):
    t=w*0.5
    topf=[(cx,cy-t),(cx+w,cy),(cx,cy+t),(cx-w,cy)]
    d.polygon([(cx-w,cy),(cx,cy+t),(cx,cy+t+h),(cx-w,cy+h)],fill=left)
    d.polygon([(cx+w,cy),(cx,cy+t),(cx,cy+t+h),(cx+w,cy+h)],fill=right)
    d.polygon(topf,fill=top)
    d.line(topf+[topf[0]],fill=255,width=2)
    d.line([(cx,cy+t),(cx,cy+t+h)],fill=0,width=2)
def halftone(img,name,label,cell=4):
    img=img.filter(ImageFilter.GaussianBlur(0.7))
    out=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="{label}">','<rect width="100%" height="100%" fill="#000"/>','<g fill="#D4AF37">']
    n=0
    for gy in range(0,H,cell):
        for gx in range(0,W,cell):
            ox=(cell/2) if (gy//cell)%2 else 0
            cx=gx+ox+cell/2; cy=gy+cell/2
            if cx>=W: continue
            b=(img.getpixel((int(cx),int(cy)))/255.0)**1.5
            if b<0.06: continue
            out.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{(cell/2)*math.sqrt(b)*1.05:.2f}"/>'); n+=1
    out.append('</g></svg>'); open(name,'w').write('\n'.join(out)); print(name,n)

# A: sprawl - scattered, mismatched cubes, tangled thin lines, dim
random.seed(3)
a=Image.new('L',(W,H),0); d=ImageDraw.Draw(a)
pts=[]
for _ in range(9):
    cx=random.randint(60,W-60); cy=random.randint(50,H-70); w=random.choice([26,34,44,52])
    pts.append((cx,cy))
    cube(d,cx,cy,w,random.choice([12,18,26]),top=random.randint(110,190),left=random.randint(70,110),right=random.randint(35,70))
for _ in range(14):
    p,q=random.sample(pts,2); m=(random.randint(40,W-40),random.randint(20,H-20))
    steps=40
    for i in range(steps):
        t=i/steps; x=(1-t)**2*p[0]+2*(1-t)*t*m[0]+t*t*q[0]; y=(1-t)**2*p[1]+2*(1-t)*t*m[1]+t*t*q[1]
        d.ellipse([x-1.3,y-1.3,x+1.3,y+1.3],fill=random.randint(70,150))
halftone(a,'/tmp/art/why-sprawl.svg','Scattered, mismatched containers tangled by crossing dotted lines')

# B: ordered - aligned row of cubes on one straight dotted line, glow beneath
b=Image.new('L',(W,H),0); d=ImageDraw.Draw(b)
for i in range(60):
    x=40+i*(W-80)/59; d.ellipse([x-1.8,150-1.8,x+1.8,150+1.8],fill=200)
xs=[110,260,410,560]
for k,x in enumerate(xs):
    cube(d,x,92,44,22,top=240-k*10,left=160-k*8,right=85-k*4)
    d.line([(x,150),(x,168)],fill=180,width=2)
for i in range(14):
    d.ellipse([320-(200-i*10),200-i*2,320+(200-i*10),214+i*2],outline=max(0,95-i*7),width=2)
halftone(b,'/tmp/art/why-ordered.svg','Four aligned containers on one straight dotted line')
