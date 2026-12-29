"""ستارة بيت الشعر لألعاب «قريبًا»: نص الستارة (flap.webp، شفافة)، والنص الثاني نفسه مقلوب بالصفحة.
python3 make.py SPP   ->  flap.webp هنا. يحتاج: mitsuba numpy pillow. النقوش من رسمنا."""
import sys, os, numpy as np, mitsuba as mi
from PIL import Image, ImageDraw
mi.set_variant('scalar_rgb')
from mitsuba import ScalarTransform4f as T
HERE = os.path.dirname(os.path.abspath(__file__)); O = '/tmp/soon/'; os.makedirs(O, exist_ok=True)
SPP = int(sys.argv[1]) if len(sys.argv) > 1 else 32
W, H = 3.6, 7.8          # نص الباب
RED, INK, CR, SAF, TER = '#a3231f', '#17143f', '#f6e6cb', '#f0a01c', '#d8482a'

def texture():
    """قماش كحلي غامق، وعليه أحزمة سدو بالعرض وحزام على حافة الفتحة"""
    S = 200; w, h = int(W*S), int(H*S); im = Image.new('RGB', (w, h), INK); d = ImageDraw.Draw(im)
    def tri(y, hh, a, b, n):  # صف مثلثات
        s = w/n; d.rectangle((0, y, w, y+hh), fill=a)
        for i in range(n+1): d.polygon([(i*s-s/2, y+hh), (i*s, y), (i*s+s/2, y+hh)], fill=b)
    def dia(y, hh, bg, cs, n):  # صف معيّنات متداخلة
        s = w/n; d.rectangle((0, y, w, y+hh), fill=bg); cy = y+hh/2
        for i in range(n+1):
            for k, c in enumerate(cs):
                r = (1-k/len(cs))*.94; d.polygon([(i*s-s/2*r, cy), (i*s, cy-hh/2*r), (i*s+s/2*r, cy), (i*s, cy+hh/2*r)], fill=c)
    def line(y, hh, c): d.rectangle((0, y, w, y+hh), fill=c)
    def band(y, big):
        k = 1.0 if big else .62; q = lambda v: int(v*S*k); y = int(y*S)
        for part in (('l', .05, SAF), ('l', .05, RED), ('t', .17, CR, RED), ('d', .52, RED, (CR, INK, SAF, TER), 9 if big else 14), ('u', .17, CR, RED), ('l', .05, RED), ('l', .05, SAF)):
            hh = q(part[1])
            if part[0] == 'l': line(y, hh, part[2])
            elif part[0] == 't': tri(y, hh, part[2], part[3], 26 if big else 40)
            elif part[0] == 'u':
                tri(y, hh, part[3], part[2], 26 if big else 40)
            else: dia(y, hh, part[2], part[3], part[4])
            y += hh
    for y in np.arange(.9, H, .5): line(int(y*S), 5, '#2a2463')
    band(.3, True); band(2.35, False); band(3.9, True); band(5.9, False)
    e = int(.2*S)  # حافة الفتحة
    d.rectangle((w-e, 0, w, h), fill=RED); d.rectangle((w-e, 0, w-e+8, h), fill=SAF); d.rectangle((w-12, 0, w, h), fill=CR)
    a = np.asarray(im).astype('f4')/255
    yy, xx = np.mgrid[0:h, 0:w]; wv = .94+.06*np.sin(xx*np.pi/2.5)*np.sin(yy*np.pi/2.5); rng = np.random.default_rng(3)
    a = np.clip(a*wv[..., None]*(1+rng.normal(0, .035, (h, w, 1))), 0, 1); Image.fromarray((a*255).astype('u1')).save(O+'t.png')

def cloth():
    nu, nv = 700, 420; u = np.linspace(0, 1, nu)[None, :].repeat(nv, 0); v = np.linspace(0, 1, nv)[:, None].repeat(nu, 1)
    t = np.clip((v-.05)/.42, 0, 1); gap = 1.72*t*t*(3-2*t)-.22*np.clip((v-.5)/.5, 0, 1)**1.4   # الفتحة مربوطة للجنب عند النص
    x = -W-.35+u*(W+.35-gap)+.2                                 # تتراكب فوق عند الوسط
    amp = .07+.19*np.clip(v*1.6, 0, 1)
    ph = u*2*np.pi*5.2+.5*np.sin(v*2.2)+.35*np.sin(u*9+v*3)
    z = amp*(np.sin(ph)+.28*np.sin(2.1*ph+1.3))+.05*np.sin(v*7+u*4)+.35*v*(u**2)
    x = x+.35*amp*np.cos(ph)*.5
    y = -v*H+.05*np.sin(u*2*np.pi*5.2)*v
    P = np.stack([x, y, z], -1).reshape(-1, 3); du = np.gradient(np.stack([x, y, z], -1), axis=1); dv = np.gradient(np.stack([x, y, z], -1), axis=0)
    n = np.cross(dv, du).reshape(-1, 3); n /= np.linalg.norm(n, axis=1, keepdims=True)
    if n[:, 2].mean() < 0: n = -n
    i = np.arange(nu*nv).reshape(nv, nu); a, b, c, d_ = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, :-1].ravel(), i[1:, 1:].ravel()
    F = np.concatenate([np.stack([a, c, b], 1), np.stack([b, c, d_], 1)])
    uv = np.stack([u.ravel(), 1-v.ravel()], 1); f = np.empty(len(F), dtype=[('n', 'u1'), ('i', '<i4', 3)]); f['n'] = 3; f['i'] = F
    with open(O+'c.ply', 'wb') as h:
        h.write(('ply\nformat binary_little_endian 1.0\nelement vertex %d\n' % len(P)+''.join('property float %s\n' % p for p in ('x', 'y', 'z', 'nx', 'ny', 'nz', 'u', 'v'))+'element face %d\nproperty list uchar int vertex_indices\nend_header\n' % len(F)).encode())
        h.write(np.hstack([P, n, uv]).astype('<f4').tobytes()); h.write(f.tobytes())

texture(); cloth()
rgb = lambda *c: {'type': 'rgb', 'value': list(c)}
sc = mi.load_dict({'type': 'scene', 'integrator': {'type': 'path', 'max_depth': 4, 'hide_emitters': True},
    'sensor': {'type': 'orthographic', 'near_clip': .1, 'far_clip': 60, 'to_world': T().look_at(origin=[-W/2, -H/2, 20], target=[-W/2, -H/2, 0], up=[0, 1, 0]) @ T().scale([W/2, W/2, 1]),
               'film': {'type': 'hdrfilm', 'width': 360, 'height': 780, 'pixel_format': 'rgba', 'rfilter': {'type': 'gaussian'}}, 'sampler': {'type': 'independent', 'sample_count': SPP}},
    'cloth': {'type': 'ply', 'filename': O+'c.ply', 'bsdf': {'type': 'twosided', 'b': {'type': 'principled', 'base_color': {'type': 'bitmap', 'filename': O+'t.png'}, 'roughness': .78, 'specular': .25, 'sheen': .6}}},
    # فانوس من فوق، وضوء دافي يتسرّب من الفتحة
    'key': {'type': 'rectangle', 'to_world': T().look_at(origin=[3.2, 3.2, 7], target=[-1.6, -3, 0], up=[0, 1, 0]) @ T().scale([1.6, 1.6, 1]), 'emitter': {'type': 'area', 'radiance': rgb(38, 30, 22)}},
    'leak': {'type': 'sphere', 'center': [.7, -3.6, 1.2], 'radius': .3, 'emitter': {'type': 'area', 'radiance': rgb(70, 34, 10)}},
    'sky': {'type': 'constant', 'radiance': rgb(.26, .24, .36)}})
im = np.array(mi.render(sc)); a = np.clip(im[..., 3], 0, 1); c = im[..., :3]/np.maximum(a, 1e-3)[..., None]
c = c/(1+c*.25); c = np.where(c > .0031308, 1.055*np.clip(c, 1e-6, None)**(1/2.4)-.055, 12.92*c)
Image.fromarray((np.clip(np.dstack([c, a]), 0, 1)*255+.5).astype('u1'), 'RGBA').save(HERE+'/flap.webp', quality=80, method=6)
