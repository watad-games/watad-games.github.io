import mitsuba as mi,numpy as np,sys,math,subprocess,os
mi.set_variant('scalar_rgb')
from mitsuba import ScalarTransform4f as T
O='/tmp/cv/';FONT='/home/claude/watad-games.github.io/src/fonts/lalezar-arabic-400-normal.woff2'
SPP=int(sys.argv[1]);W,H=int(600*float(sys.argv[2])),int(780*float(sys.argv[2]))
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)];return [((x+.055)/1.055)**2.4 if x>.04045 else x/12.92 for x in c]
def ply(name,V,F,N=None,UV=None):
    V=np.asarray(V,'<f4').reshape(-1,3);C=[V];P=['x','y','z']
    if N is not None:C.append(np.asarray(N,'<f4').reshape(-1,3));P+=['nx','ny','nz']
    if UV is not None:C.append(np.asarray(UV,'<f4').reshape(-1,2));P+=['u','v']
    F=np.asarray(F,'<i4');f=np.empty(len(F),dtype=[('n','u1'),('i','<i4',3)]);f['n']=3;f['i']=F
    with open(O+name+'.ply','wb') as h:
        h.write(('ply\nformat binary_little_endian 1.0\nelement vertex %d\n'%len(V)+''.join('property float %s\n'%p for p in P)+'element face %d\nproperty list uchar int vertex_indices\nend_header\n'%len(F)).encode());h.write(np.hstack(C).tobytes());h.write(f.tobytes())
    return O+name+'.ply'
def smooth(pts,n=10):
    P=np.array(pts,float);out=[]
    for i in range(len(P)-1):
        p0,p1,p2,p3=P[max(i-1,0)],P[i],P[i+1],P[min(i+2,len(P)-1)]
        for t in np.linspace(0,1,n,endpoint=False):
            out.append(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3))
    out.append(P[-1]);a=np.array(out);a[:,0]=np.maximum(a[:,0],0);return a
def lathe(name,pts,seg=96,sm=True):
    P=smooth(pts) if sm else np.array(pts,float);n=len(P);V=[];F=[]
    for r,y in P:
        for k in range(seg):
            a=2*math.pi*k/seg;V.append([r*math.sin(a),y,r*math.cos(a)])
    for i in range(n-1):
        for k in range(seg):
            a,b=i*seg+k,i*seg+(k+1)%seg;F+=[[a,b,b+seg],[a,b+seg,a+seg]]
    V=np.array(V);F=np.array(F);fn=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);N=np.zeros_like(V)
    for j in range(3):np.add.at(N,F[:,j],fn)
    L=np.linalg.norm(N,axis=1);N[L<1e-9]=[0,1,0];N/=np.linalg.norm(N,axis=1)[:,None];return ply(name,V,F,N)
def rbox(name,w,h,d,r):
    # rounded box from a subdivided cube
    n=14;V=[];F=[];q=np.array([w/2,h/2,d/2])
    for ax in range(3):
        for s in(-1,1):
            b=len(V);u,v=(ax+1)%3,(ax+2)%3
            def g(L):
                e=np.linspace(0,1,n//2+1);a=np.concatenate([-L+r*e,(L-r*e[::-1])]);return a
            U,Vv=g(q[u]),g(q[v]);m=len(U)
            for a in U:
                for c in Vv:
                    p=np.zeros(3);p[ax]=s*q[ax];p[u]=a;p[v]=c;V.append(p)
            for i in range(m-1):
                for j in range(m-1):
                    a,c,e,f=b+i*m+j,b+i*m+j+1,b+(i+1)*m+j+1,b+(i+1)*m+j
                    F+=[[a,f,e],[a,e,c]] if s>0 else [[a,e,f],[a,c,e]]
    V=np.array(V);I=np.clip(V,-(q-r),q-r);D=V-I;L=np.linalg.norm(D,axis=1);D/=L[:,None];return ply(name,I+D*r,F,D)
def tex(name,text,color,size,px=640,w=None):
    # نص شفاف
    from PIL import Image,ImageDraw,ImageFont
    f=O+name+'.png';im=Image.new('RGBA',(w or px,px),(0,0,0,0));g=ImageDraw.Draw(im);ft=ImageFont.truetype(O+'lal.ttf',size,layout_engine=ImageFont.Layout.RAQM)
    x0,y0,x1,y1=g.textbbox((0,0),text,font=ft,direction='rtl');g.text(((im.width-x1-x0)/2,(px-y1-y0)/2),text,font=ft,fill=color,direction='rtl');im.save(f);return f
def plastic(c,rough=.18,ior=1.5):return {'type':'roughplastic','diffuse_reflectance':{'type':'rgb','value':lin(c)},'alpha':rough,'int_ior':ior,'nonlinear':True}
def metal(c,a=.22):return {'type':'principled','base_color':{'type':'rgb','value':lin(c)},'metallic':.75,'roughness':a+.08,'specular':.6}
def matte(c):return {'type':'diffuse','reflectance':{'type':'rgb','value':lin(c)}}
S={'type':'scene','integrator':{'type':'path','max_depth':6}};n=[0]
def add(d):n[0]+=1;S['o%d'%n[0]]=d
def mesh(f,b,t=T()):add({'type':'ply','filename':f,'to_world':t,'bsdf':b})
def label(f,t,w,h):
    from PIL import Image
    im=Image.open(f).convert('RGBA').transpose(Image.FLIP_TOP_BOTTOM);a=im.split()[3].convert('L');a.save(f[:-4]+'_a.png');rgb=Image.new('RGB',im.size,tuple(im.resize((1,1)).getpixel((0,0))[:3]));bg=Image.new('RGBA',im.size,LC[f]);bg.paste(im,(0,0),im);bg.convert('RGB').save(f[:-4]+'_c.png')
    add({'type':'rectangle','to_world':t@T().scale([w/2,h/2,1]),'bsdf':{'type':'mask','opacity':{'type':'bitmap','filename':f[:-4]+'_a.png','raw':True},'nested':{'type':'twosided','b':{'type':'diffuse','reflectance':{'type':'bitmap','filename':f[:-4]+'_c.png'}}}}})
LC={}
def text(name,t,c,size,tr,w,h=None):
    f=tex(name,t,c,size,640,int(640*(w/(h or w))));LC[f]=c;label(f,tr,w,h or w)
PY=float(os.environ.get('PY','.13'));FOV=float(os.environ.get('FOV','29'))
exec(open('/tmp/cv/scene.py',encoding='utf-8').read())
sc=mi.load_dict(S);A=np.stack([np.array(mi.render(sc,spp=max(1,SPP//9),seed=k))[:,:,:3] for k in range(9)]);A.sort(0);a=A[1:7].mean(0)
np.save(O+'raw.npy',a)
x=a*EXP;pk=x.max(2,keepdims=True);st=.72;d=1-st;np_=np.where(pk>st,1-d*d/(pk+d-st),pk);x=x*np_/np.maximum(pk,1e-6);g_=1-1/(.15*np.maximum(pk-np_,0)+1);x=np.clip(x*(1-g_)+np_*g_,0,1)
x=np.where(x<=.0031308,12.92*x,1.055*x**(1/2.4)-.055)
from PIL import Image
yy=np.linspace(0,1,H)[:,None,None];xx=np.linspace(-1,1,W)[None,:,None];x=x*(1-.42*np.clip((.34-yy)/.34,0,1)**1.2)*(1-.12*xx**2)*(1-.25*np.clip((yy-.72)/.28,0,1))
Image.fromarray((x*255+.5).astype('uint8')).save(O+'out.png')
