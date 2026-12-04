import math
from PIL import Image, ImageDraw, ImageFilter
W,H=640,240
img=Image.new('L',(W,H),0); d=ImageDraw.Draw(img)
def lobe(cx,cy,r):
    L=Image.new('L',(W,H),0); px=L.load(); M=Image.new('L',(W,H),0); ImageDraw.Draw(M).ellipse([cx-r,cy-r,cx+r,cy+r],fill=255)
    for y in range(int(cy-r),int(cy+r)+1):
        for x in range(int(cx-r),int(cx+r)+1):
            if 0<=x<W and 0<=y<H:
                dx=(x-(cx-r*.35))/r; dy=(y-(cy-r*.4))/r
                px[x,y]=max(40,255-int(160*min(1,math.hypot(dx,dy)/1.5)))
    img.paste(L,(0,0),M); d.ellipse([cx-r,cy-r,cx+r,cy+r],outline=0,width=2)
# terminal window silhouette
d.rounded_rectangle([70,40,330,200],radius=16,fill=40,outline=170,width=3)
d.line([(70,66),(330,66)],fill=150,width=2)
for i,x in enumerate([90,106,122]): d.ellipse([x-4,53-4,x+4,53+4],fill=210)
# chevron and cursor
d.line([(110,100),(142,124),(110,148)],fill=250,width=9,joint='curve')
d.rectangle([160,146,196,154],fill=250)
d.rectangle([214,104,222,150],fill=200)
# dotted path to cloud
for i in range(26):
    t=i/25; x=335+t*150; y=122-math.sin(t*math.pi)*36-t*10
    d.ellipse([x-2.2,y-2.2,x+2.2,y+2.2],fill=int(150+t*100))
for cx,cy,r in [(520,98,24),(590,100,22),(550,72,32),(580,80,26),(556,104,30)]: lobe(cx,cy,r)
g=Image.new('L',(W,H),0); gd=ImageDraw.Draw(g)
for i in range(12): gd.ellipse([90-i*5,210-i*2,540+i*5,224+i*2],outline=max(0,85-i*7),width=2)
img.paste(g,(0,0),g)
img=img.filter(ImageFilter.GaussianBlur(0.7)); cell=4
out=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="A terminal window with a prompt, and a dotted path leading to a cloud">','<rect width="100%" height="100%" fill="#000"/>','<g fill="#D4AF37">']
n=0
for gy in range(0,H,cell):
    for gx in range(0,W,cell):
        ox=(cell/2) if (gy//cell)%2 else 0; cx=gx+ox+cell/2; cy=gy+cell/2
        if cx>=W: continue
        b=(img.getpixel((int(cx),int(cy)))/255)**1.5
        if b<0.06: continue
        out.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{(cell/2)*math.sqrt(b)*1.05:.2f}"/>'); n+=1
out.append('</g></svg>'); open('/tmp/art/terminal-prompt.svg','w').write('\n'.join(out)); print(n)
