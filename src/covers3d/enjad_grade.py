import sys,numpy as np
from PIL import Image,ImageFilter
def go(n,out):
    B=np.asarray(Image.open(f'/tmp/cv/{n}_0.png').convert('RGB')).astype(float)/255;W=np.asarray(Image.open(f'/tmp/cv/{n}_1.png').convert('RGB')).astype(float)/255
    a=np.clip(1-(W-B).mean(2),0,1)[...,None]; H,Wd=a.shape[:2]
    y=np.linspace(0,1,H)[:,None];x=np.linspace(0,1,Wd)[None]
    st=[(0,(52,42,98)),(.05,(92,56,114)),(.095,(160,78,108)),(.13,(222,112,90)),(.16,(250,166,96)),(.2,(255,212,146)),(1,(255,214,140))]
    sky=np.stack([np.interp(y,[s[0] for s in st],[s[1][k]/255 for s in st]) for k in range(3)],-1)*np.ones((1,Wd,1))
    g=np.exp(-(((x-.1)/.42)**2+((y-.2)/.13)**2))[...,None];sky=sky+(np.array([1,.86,.56])-sky)*g*.8
    im=B+sky*(1-a)
    # هواء دافي على الأفق وتوهج من جهة الشمس
    hz=np.exp(-(((x-.02)/.55)**2+((y-.23)/.16)**2))[...,None]; im=im+(np.array([1,.74,.42])-im)*hz*.3
    im=np.clip(im,0,1); im=im+(im-im**2)*(im-.40)*.55   # تباين
    l=im.mean(2,keepdims=True);im=l+(im-l)*.97
    im=Image.fromarray((np.clip(im,0,1)*255).astype('uint8')).resize((600,780),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2,60,2)); im.save(out)
for n in sys.argv[1:]: go(n,f'/tmp/cv/F{n}.png')
