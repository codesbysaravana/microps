import math, random
from PIL import Image, ImageDraw, ImageFilter
W,H=1000,200
img=Image.new('L',(W,H),0); d=ImageDraw.Draw(img)
def cube(cx,cy,w,h,top,left,right):
    t=w*0.5; tf=[(cx,cy-t),(cx+w,cy),(cx,cy+t),(cx-w,cy)]
    d.polygon([(cx-w,cy),(cx,cy+t),(cx,cy+t+h),(cx-w,cy+h)],fill=left)
    d.polygon([(cx+w,cy),(cx,cy+t),(cx,cy+t+h),(cx+w,cy+h)],fill=right)
    d.polygon(tf,fill=top); d.line(tf+[tf[0]],fill=255,width=2); d.line([(cx,cy+t),(cx,cy+t+h)],fill=0,width=2)
# isometric dotted floor grid
cx0,cy0=500,150
for i in range(-9,10):
    for j in range(-9,10):
        x=cx0+(i-j)*44; y=cy0+(i+j)*11
        if 0<=x<W and 40<y<H-6: d.ellipse([x-1.5,y-1.5,x+1.5,y+1.5],fill=95)
# cubes standing on grid points
for (i,j,h) in [(-4,-1,34),(-2,2,22),(0,0,60),(2,-2,30),(4,1,46),(1,3,18)]:
    x=cx0+(i-j)*44; y=cy0+(i+j)*11-h
    cube(x,y,30,h,top=230,left=150,right=70)
random.seed(9)
for _ in range(40):
    x=random.randint(10,W-10); y=random.randint(5,60); d.ellipse([x-1,y-1,x+1,y+1],fill=random.randint(90,180))
img=img.filter(ImageFilter.GaussianBlur(0.7)); cell=5
out=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="Containers standing on a dotted isometric grid">','<rect width="100%" height="100%" fill="#000"/>','<g fill="#D4AF37">']
for gy in range(0,H,cell):
    for gx in range(0,W,cell):
        ox=(cell/2) if (gy//cell)%2 else 0; px=gx+ox+cell/2; py=gy+cell/2
        if px>=W: continue
        b=(img.getpixel((int(px),int(py)))/255)**1.5
        if b<0.06: continue
        out.append(f'<circle cx="{px:.1f}" cy="{py:.1f}" r="{(cell/2)*math.sqrt(b)*1.05:.2f}"/>')
out.append('</g></svg>'); open('/tmp/art/overview-grid.svg','w').write('\n'.join(out))
