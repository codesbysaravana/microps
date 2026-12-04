import math, random
from PIL import Image, ImageDraw, ImageFilter
W,H=640,240
img=Image.new('L',(W,H),0); d=ImageDraw.Draw(img)
def cube(cx,cy,w,h,top,left,right):
    t=w*0.5; tf=[(cx,cy-t),(cx+w,cy),(cx,cy+t),(cx-w,cy)]
    d.polygon([(cx-w,cy),(cx,cy+t),(cx,cy+t+h),(cx-w,cy+h)],fill=left)
    d.polygon([(cx+w,cy),(cx,cy+t),(cx,cy+t+h),(cx+w,cy+h)],fill=right)
    d.polygon(tf,fill=top); d.line(tf+[tf[0]],fill=255,width=2); d.line([(cx,cy+t),(cx,cy+t+h)],fill=0,width=2)
def lobe(cx,cy,r):
    L=Image.new('L',(W,H),0); px=L.load(); M=Image.new('L',(W,H),0); ImageDraw.Draw(M).ellipse([cx-r,cy-r,cx+r,cy+r],fill=255)
    for y in range(int(cy-r),int(cy+r)+1):
        for x in range(int(cx-r),int(cx+r)+1):
            if 0<=x<W and 0<=y<H:
                dx=(x-(cx-r*.35))/r; dy=(y-(cy-r*.4))/r
                px[x,y]=max(40,255-int(160*min(1,math.hypot(dx,dy)/1.5)))
    img.paste(L,(0,0),M); d.ellipse([cx-r,cy-r,cx+r,cy+r],outline=0,width=2)
# flow line (left to right) with dot spacing growing
for i in range(78):
    x=30+i*7.4; d.ellipse([x-1.7,150-1.7,x+1.7,150+1.7],fill=200)
# commit dots at left
for k,(x,y) in enumerate([(48,150),(48,122),(48,94)]):
    d.ellipse([x-9,y-9,x+9,y+9],fill=240); d.ellipse([x-9,y-9,x+9,y+9],outline=0,width=2)
d.line([(48,94),(48,150)],fill=200,width=2)
# three stage cubes of rising brightness
for k,x in enumerate([190,310,430]):
    cube(x,84,48,26,top=170+k*35,left=110+k*20,right=55+k*10); d.line([(x,150),(x,166)],fill=180,width=2)
# cloud at right
for cx,cy,r in [(520,118,26),(596,118,24),(548,92,34),(584,98,30),(560,122,32)]: lobe(cx,cy,r)
g=Image.new('L',(W,H),0); gd=ImageDraw.Draw(g)
for i in range(12): gd.ellipse([120-i*5+40,198-i*2,520+i*5,212+i*2],outline=max(0,85-i*7),width=2)
img.paste(g,(0,0),g)
img=img.filter(ImageFilter.GaussianBlur(0.7)); cell=4
out=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="Commit dots flowing along a dotted line through three containers to a cloud">','<rect width="100%" height="100%" fill="#000"/>','<g fill="#D4AF37">']
n=0
for gy in range(0,H,cell):
    for gx in range(0,W,cell):
        ox=(cell/2) if (gy//cell)%2 else 0; cx=gx+ox+cell/2; cy=gy+cell/2
        if cx>=W: continue
        b=(img.getpixel((int(cx),int(cy)))/255)**1.5
        if b<0.06: continue
        out.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{(cell/2)*math.sqrt(b)*1.05:.2f}"/>'); n+=1
out.append('</g></svg>'); open('/tmp/art/pipeline-flow.svg','w').write('\n'.join(out)); print(n)
