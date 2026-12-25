EXP=float(os.environ.get('EXP','1.7'));TM=True
from PIL import Image,ImageDraw
import random
random.seed(5)
# السجادة: نفس نقشة السدو في باقي الأغلفة
def sadu():
    im=Image.new('RGB',(1400,700),'#8f1d1d');g=ImageDraw.Draw(im)
    def band(y,h,c):g.rectangle([0,y,1400,y+h],fill=c)
    def dia(y,h,n,c1,c2):
        w=1400/n
        for i in range(n):
            x=i*w+w/2
            for k,q in((1,c1),(.6,c2),(.28,c1)):g.polygon([(x-w/2*k,y+h/2),(x,y+h/2-h/2*k),(x+w/2*k,y+h/2),(x,y+h/2+h/2*k)],fill=q)
    def zig(y,h,n,c):
        w=1400/n
        for i in range(n):g.polygon([(i*w,y+h),(i*w+w/2,y),(i*w+w,y+h)],fill=c)
    for d in(1,-1):
        Y=lambda a,h:a if d>0 else 700-a-h
        band(Y(0,26),26,'#1b1a4b');band(Y(26,12),12,'#f4e6cf');zig(Y(38,60),60,28,'#f2a93b');band(Y(98,10),10,'#1b1a4b');band(Y(108,92),92,'#f4e6cf');dia(Y(112,84),84,16,'#1b1a4b','#c8432b');band(Y(200,10),10,'#1b1a4b')
    band(250,200,'#1b1a4b');dia(258,184,8,'#f2a93b','#8f1d1d');zig(214,30,44,'#f4e6cf');zig(456,30,44,'#f4e6cf');im.save(O+'sadu.png')
sadu()
add({'type':'rectangle','to_world':T().translate([0,.045,.35])@T().rotate([1,0,0],-90)@T().scale([2.7,1.9,1]),'bsdf':{'type':'diffuse','reflectance':{'type':'bitmap','filename':O+'sadu.png'}}})
add({'type':'cube','to_world':T().translate([0,0,.35])@T().scale([2.75,.04,1.95]),'bsdf':matte('#7a1818')})
for s in(-1,1):
    for i in range(30):add({'type':'cube','to_world':T().translate([s*2.87,.02,.35-1.85+i*.1275])@T().rotate([0,1,0],(i%3-1)*7)@T().scale([.14,.015,.025]),'bsdf':matte('#f4e6cf')})
# الأرضية والجدار
pr=[[30,0]]+[[-3-3.5*math.sin(i/20*math.pi/2),3.5-3.5*math.cos(i/20*math.pi/2)] for i in range(21)]+[[-6.5,40]]
V=[];F=[];N=[]
for z,y in pr:V+=[[-60,y,z],[60,y,z]]
for i in range(len(pr)-1):a=i*2;F+=[[a,a+1,a+2],[a+1,a+3,a+2]]
for i,(z,y) in enumerate(pr):
    k=max(0,min(20,i-1))/20*math.pi/2;N+=[[0,math.cos(k),math.sin(k)]]*2
mesh(ply('wall',V,F,N),{'type':'twosided','b':matte('#94341f')})
for i in range(46):
    r=.012+random.random()*.026;add({'type':'disk','to_world':T().translate([(random.random()-.5)*13,2.6+random.random()*5,-6.4])@T().scale([r,r,1]),'emitter':{'type':'area','radiance':{'type':'rgb','value':[4,3.4,2.5]}}})
INK='#1b1a4b';GOLD='#f2a93b';CR='#fbeed8';WOOD='#8a4a24'
def G(x,y,z,ry=0,s=1,rx=0,rz=0):return T().translate([x,y,z])@T().rotate([0,1,0],ry)@T().rotate([1,0,0],rx)@T().rotate([0,0,1],rz)@T().scale(s)
def cyl(name,r1,r2,h,b,t):  # أسطوانة بحواف ناعمة
    e=min(.035,h/3);mesh(lathe(name,[[0,-h/2],[r2-e,-h/2],[r2,-h/2+e],[r1,h/2-e],[r1-e,h/2],[0,h/2]],96,False),b,t)
# جرة العسل
J=G(-1.12,.05,.05,14,1.12)
mesh(lathe('jar',[[0,0],[.62,0],[.8,.08],[.93,.42],[.95,.8],[.84,1.24],[.68,1.46],[.66,1.56],[.0,1.56]],96),{'type':'roughplastic','diffuse_reflectance':{'type':'rgb','value':lin('#ffbe1e')},'alpha':.07,'int_ior':1.5},J)
cyl('jring',.76,.76,.1,metal(GOLD),J@T().translate([0,1.55,0]))
cyl('jlid',.72,.78,.26,plastic(WOOD,.3),J@T().translate([0,1.72,0]))
mesh(lathe('knob',[[0,0],[.1,.0],[.15,.1],[.13,.2],[0,.25]]),plastic(WOOD,.25),J@T().translate([0,1.84,0]))
# ملصق منحني على الجرة
def curved(name,r,w,h,y,t,col,txt=None,size=0):
    m=24;V=[];F=[];UV=[];N=[]
    for i in range(m+1):
        a=(i/m-.5)*w/r
        for j in(0,1):V.append([r*math.sin(a),y+(j-.5)*h,r*math.cos(a)]);UV.append([i/m,j]);N.append([math.sin(a),0,math.cos(a)])
    for i in range(m):a=i*2;F+=[[a,a+2,a+3],[a,a+3,a+1]]
    from PIL import ImageFont
    im=Image.new('RGB',(int(900*w/h),900),col[0]);g=ImageDraw.Draw(im);g.rounded_rectangle([34,34,im.width-34,866],60,outline=col[2],width=26);ft=ImageFont.truetype(O+'lal.ttf',size,layout_engine=ImageFont.Layout.RAQM)
    b=g.textbbox((0,0),txt,font=ft,direction='rtl');g.text(((im.width-b[0]-b[2])/2,(900-b[1]-b[3])/2),txt,font=ft,fill=col[1],direction='rtl');im.transpose(Image.FLIP_TOP_BOTTOM).save(O+name+'.png')
    mesh(ply(name,V,F,N,UV),{'type':'twosided','b':{'type':'diffuse','reflectance':{'type':'bitmap','filename':O+name+'.png'}}},t)
curved('jlab',.968,1.35,.78,.62,J,(CR,INK,'#c8432b'),'الجواب',430)
# قوارير السم
def flask(i,x,z,ry,s,col='#5aa82c'):
    g=G(x,.05,z,ry,s)
    mesh(lathe('fl%d'%i,[[0,0],[.42,0],[.56,.09],[.62,.38],[.5,.7],[.27,.95],[.18,1.12],[.17,1.36],[.23,1.42],[.22,1.48],[0,1.48]],96),{'type':'roughplastic','diffuse_reflectance':{'type':'rgb','value':lin(col)},'alpha':.06,'int_ior':1.55,'nonlinear':True},g)
    cyl('ck%d'%i,.17,.15,.26,plastic('#c79255',.5),g@T().translate([0,1.6,0]))
    cyl('rg%d'%i,.2,.2,.07,metal(GOLD),g@T().translate([0,1.18,0]))
    curved('fq%d'%i,.632,.72,.5,.36,g,(CR,'#2f6d14','#2f6d14'),'؟',620)
flask(1,.66,.75,-8,1.0);flask(2,1.86,-.05,-16,1.28,'#3f9a34')
for x,y,z,r in((.62,2.0,.6,.075),(.8,2.22,.55,.11),(1.75,2.42,-.05,.09),(2.02,2.72,-.1,.14),(1.72,2.98,-.2,.07)):
    add({'type':'sphere','center':[x,y,z],'radius':r,'bsdf':{'type':'roughplastic','diffuse_reflectance':{'type':'rgb','value':lin('#79c23a')},'alpha':.05,'nonlinear':True}})
# لوحة الفراغ
B=G(-.95,2.98,-.6,8,1,-8,3)
mesh(rbox('bd',2.35,.82,.18,.08),plastic(CR,.25),B);mesh(rbox('bg',1.05,.54,.1,.045),plastic(INK,.2),B@T().translate([-.42,0,.08]))
text('bt','؟؟؟',GOLD,420,B@T().translate([-.42,.0,.134]),.95,.5)
for k,(w,y) in enumerate(((.62,.13),(.5,-.1))):mesh(rbox('ln%d'%k,w,.1,.05,.02),plastic(INK,.3),B@T().translate([.68+(.62-w)/2,y,.09]))
# الإضاءة
def spot(p,t,c,i,ang=22,beam=6):add({'type':'spot','to_world':T().look_at(p,t,[0,0,1]),'intensity':{'type':'rgb','value':[v*i for v in lin(c)]},'cutoff_angle':ang,'beam_width':beam})
def area(p,t,r,c,i):add({'type':'disk','to_world':T().look_at(p,t,[0,.1,1])@T().scale([r,r,1]),'emitter':{'type':'area','radiance':{'type':'rgb','value':[v*i for v in lin(c)]}}})
spot([0,15,5.5],[0,.6,0],'#ffdfae',330,19,4)
area([1.5,12,7],[0,.6,0],1.0,'#ffe9c8',32)
area([9,5,-3],[0,1,0],1.3,'#ff8a3c',16);area([-9,5,-3],[0,1,0],1.3,'#8f8aff',14)
area([-4,5,10],[0,1,0],1.6,'#fff2df',5)
add({'type':'constant','radiance':{'type':'rgb','value':[.055,.05,.07]}})
# الكاميرا: مثل باقي الأغلفة، المجسم فوق والاسم تحت
S['cam']={'type':'perspective','fov':24*1.0,'fov_axis':'y','to_world':T().look_at([0,4.4,12],[0,1.5,0],[0,1,0])@T().scale([-1,1,1]) if False else T().look_at([0,4.4,12],[0,1.5,0],[0,1,0]),'principal_point_offset_x':0,'principal_point_offset_y':PY,'film':{'type':'hdrfilm','width':W,'height':H,'pixel_format':'rgb','rfilter':{'type':'gaussian'}},'sampler':{'type':'independent'}}
S['cam']['fov']=FOV
