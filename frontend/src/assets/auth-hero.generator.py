import math, random
from PIL import Image, ImageDraw, ImageFilter
W,H=560,460
img=Image.new('L',(W,H),0); d=ImageDraw.Draw(img)

# --- isometric cube helper (faces: top bright, left mid, right dark) ---
def cube(cx, cy, w, h, top=235, left=150, right=80):
    # cx,cy = center of top face; w = half-width of top diamond; h = cube height
    t=w*0.5
    topf=[(cx,cy-t),(cx+w,cy),(cx,cy+t),(cx-w,cy)]
    leftf=[(cx-w,cy),(cx,cy+t),(cx,cy+t+h),(cx-w,cy+h)]
    rightf=[(cx+w,cy),(cx,cy+t),(cx,cy+t+h),(cx+w,cy+h)]
    d.polygon(leftf,fill=left); d.polygon(rightf,fill=right); d.polygon(topf,fill=top)
    # edge highlight
    d.line(topf+[topf[0]],fill=255,width=2); d.line([(cx,cy+t),(cx,cy+t+h)],fill=0,width=2); d.line([(cx-w,cy+h),(cx,cy+t+h),(cx+w,cy+h)],fill=0,width=3)
    # container slats on the left face
    for i in range(1,4):
        x0=cx-w+ (w*i/4); 
        d.line([(x0,cy+ (w*i/4)*0.5+ (0)),(x0,cy+ (w*i/4)*0.5+h)],fill=max(left-60,0),width=1)

# stack of three "containers" (bottom to top), slightly offset
cube(280,336,120,30,top=200,left=120,right=60)
cube(280,292,120,30,top=215,left=135,right=70)
cube(280,248,120,30,top=235,left=150,right=80)

# --- ascending beam of dots from stack to cloud ---
for i in range(0,14):
    y=235-i*9
    r=max(1,5-i*0.25)
    d.ellipse([280-r,y-r,280+r,y+r],fill=int(255-i*10))

# --- cloud: lobes shaded as spheres, back to front, dark outlines ---
def lobe(cx,cy,r):
    L=Image.new('L',(W,H),0); px=L.load(); M=Image.new('L',(W,H),0); ImageDraw.Draw(M).ellipse([cx-r,cy-r,cx+r,cy+r],fill=255)
    for y in range(int(cy-r),int(cy+r)+1):
        for x in range(int(cx-r),int(cx+r)+1):
            if 0<=x<W and 0<=y<H:
                dx=(x-(cx-r*0.35))/r; dy=(y-(cy-r*0.4))/r
                v=255-int(160*min(1,math.sqrt(dx*dx+dy*dy)/1.5))
                px[x,y]=max(40,v)
    img.paste(L,(0,0),M)
    d.ellipse([cx-r,cy-r,cx+r,cy+r],outline=0,width=3)
for cx,cy,r in [(180,118,34),(395,118,34),(220,92,46),(350,92,46),(285,70,56),(240,126,38),(335,126,38),(288,122,44)]:
    lobe(cx,cy,r)
mask=Image.new('L',(W,H),0); md=ImageDraw.Draw(mask)
for cx,cy,r in [(180,118,34),(395,118,34),(220,92,46),(350,92,46),(285,70,56),(240,126,38),(335,126,38),(288,122,44)]:
    md.ellipse([cx-r,cy-r,cx+r,cy+r],fill=255)

# --- scattered stars / packets ---
random.seed(7)
for _ in range(70):
    x=random.randint(10,W-10); y=random.randint(8,H-10)
    if mask.getpixel((x,y))>0 or y>250 and 160<x<400: continue
    r=random.choice([1,1,1,2]); d.ellipse([x-r,y-r,x+r,y+r],fill=random.randint(90,200))

# --- ground glow ellipse under stack ---
g=Image.new('L',(W,H),0); gd=ImageDraw.Draw(g)
for i in range(12):
    a=int(90-i*7); gd.ellipse([120-i*6,372-i*2,440+i*6,420+i*2],outline=max(a,0),width=2)
img=Image.composite(Image.new('L',(W,H),255),img,Image.new('L',(W,H),0))
img.paste(g,(0,0),g)

img=img.filter(ImageFilter.GaussianBlur(0.8))
# --- halftone to SVG ---
cell=5
gold='#D4AF37'
out=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="Containers stacked under a cloud, with a dotted beam rising from the stack to the cloud">','<rect width="100%" height="100%" fill="#000"/>',f'<g fill="{gold}">']
n=0
for gy in range(0,H,cell):
    for gx in range(0,W,cell):
        # offset every other row for hex-like halftone
        ox=(cell/2) if (gy//cell)%2 else 0
        cx=gx+ox+cell/2; cy=gy+cell/2
        if cx>=W: continue
        b=(img.getpixel((int(cx),int(cy)))/255.0)**1.5
        if b<0.06: continue
        r=(cell/2)*math.sqrt(b)*1.05
        out.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.2f}"/>'); n+=1
out.append('</g></svg>')
open('/tmp/art/auth-hero.svg','w').write('\n'.join(out))
print(n)
