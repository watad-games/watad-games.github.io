"""شعارات الأسر مجسّمة (نفس الرسمات في ICON_D بملف app.js) على قاعدة، بنفس إضاءة أغلفة الألعاب.
python3 make.py SPP SCALE [أسماء…]   ->  *.webp هنا. يحتاج: mitsuba shapely svgpathtools scikit-image scipy pillow
كل صورة شفافة وفيها ظل الشعار نفسه، فتنحط على السجادة (rug.webp) أو على أي بطاقة."""
import mitsuba as mi, numpy as np, sys, math, os, re
mi.set_variant('scalar_rgb')
from mitsuba import ScalarTransform4f as T
from svgpathtools import parse_path
from shapely.geometry import Polygon, LineString, Point, MultiPolygon, box as sbox
from shapely.ops import unary_union
from shapely import affinity
from scipy.ndimage import distance_transform_edt as edt
from skimage.measure import marching_cubes
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); O = '/tmp/cr/'; os.makedirs(O, exist_ok=True)
INK, GOLD, CR, WOOD = '#1b1a4b', '#f0a01c', '#fbeed8', '#8a4a24'

def lin(h):
    c = [int(h[i:i+2], 16)/255 for i in (1, 3, 5)]; return [((x+.055)/1.055)**2.4 if x > .04045 else x/12.92 for x in c]
def ply(name, V, F, N):
    V = np.asarray(V, '<f4'); N = np.asarray(N, '<f4'); F = np.asarray(F, '<i4'); f = np.empty(len(F), dtype=[('n', 'u1'), ('i', '<i4', 3)]); f['n'] = 3; f['i'] = F
    with open(O+name+'.ply', 'wb') as h:
        h.write(('ply\nformat binary_little_endian 1.0\nelement vertex %d\n' % len(V)+''.join('property float %s\n' % p for p in ('x', 'y', 'z', 'nx', 'ny', 'nz'))+'element face %d\nproperty list uchar int vertex_indices\nend_header\n' % len(F)).encode())
        h.write(np.hstack([V, N]).astype('<f4').tobytes()); h.write(f.tobytes())
    return O+name+'.ply'
def poly(d, n=40):
    """مسار SVG مقفل -> مضلع"""
    out = []
    for sub in parse_path(d).continuous_subpaths():
        pts = []
        for s in sub:
            k = 1 if type(s).__name__ == 'Line' else n
            pts += [(s.point(i/k).real, s.point(i/k).imag) for i in range(k)]
        pts.append((sub[-1].end.real, sub[-1].end.imag)); out.append(Polygon(pts).buffer(0))
    return unary_union(out)
def stroke(d, w, n=40):
    out = []
    for sub in parse_path(d).continuous_subpaths():
        pts = [(s.point(i/n).real, s.point(i/n).imag) for s in sub for i in range(n+1)]; out.append(LineString(pts).buffer(w/2))
    return unary_union(out)
RES = 6  # عينات لكل وحدة رسم
def solid(name, shp, hz, r, dome=.9):
    """بثق بحواف مدوّرة (وحدة الرسم ٦٤×٦٤، والعمق بنفس الوحدة) عن طريق دالة المسافة"""
    pad = 4; x0, y0, x1, y1 = shp.bounds; x0 -= pad; y0 -= pad; x1 += pad; y1 += pad; SS = 3
    W, H = int((x1-x0)*RES), int((y1-y0)*RES); im = Image.new('L', (W*SS, H*SS), 0); g = ImageDraw.Draw(im)
    for p in (shp.geoms if isinstance(shp, MultiPolygon) else [shp]):
        q = lambda c: [((a-x0)*RES*SS, (b-y0)*RES*SS) for a, b in c]
        g.polygon(q(p.exterior.coords), fill=255)
        for i in p.interiors: g.polygon(q(i.coords), fill=0)
    m = np.asarray(im) > 127; sd = (edt(~m)-edt(m))/(RES*SS); sd = sd.reshape(H, SS, W, SS).mean((1, 3))
    zs = np.arange(-hz-dome-1.5, hz+dome+1.5, 1/RES); qx = sd[:, :, None]+r; inn = np.clip(-sd-r*.6, 0, None); top = hz+dome*(1-np.exp(-inn/6)); qz = np.abs(zs)[None, None, :]-top[:, :, None]+r
    d = np.hypot(np.maximum(qx, 0), np.maximum(qz, 0))+np.minimum(np.maximum(qx, qz), 0)-r
    V, F, N, _ = marching_cubes(d.astype('f4'), 0, spacing=(1/RES,)*3)
    P = np.stack([V[:, 1]+x0+.5/RES-32, -(V[:, 0]+y0+.5/RES-32), V[:, 2]+zs[0]], 1); n = np.stack([N[:, 1], -N[:, 0], N[:, 2]], 1)
    fn = np.cross(P[F[:, 1]]-P[F[:, 0]], P[F[:, 2]]-P[F[:, 0]]); vn = n[F].mean(1)
    if (np.sum(fn*vn, 1) < 0).mean() > .5: F = F[:, ::-1]
    # العمودي يطلع للخارج: نقيسه من المركز في محور العمق
    if np.sum(n[:, 2]*np.sign(P[:, 2])*(np.abs(P[:, 2]) > hz-r-.2)) < 0: n = -n; F = F[:, ::-1]
    return ply(name, P, F, n)
def plastic(c, rough=.16): return {'type': 'roughplastic', 'diffuse_reflectance': {'type': 'rgb', 'value': lin(c)}, 'alpha': rough, 'int_ior': 1.5, 'nonlinear': True}
def metal(c, a=.24): return {'type': 'principled', 'base_color': {'type': 'rgb', 'value': lin(c)}, 'metallic': .32, 'roughness': a+.04, 'specular': .7, 'clearcoat': .8, 'clearcoat_gloss': .9}
def matte(c): return {'type': 'diffuse', 'reflectance': {'type': 'rgb', 'value': lin(c)}}
# كل شعار: [الشكل، نصف العمق، تدوير الحافة، المادة، تقديم للأمام]
def circ(x, y, r): return Point(x, y).buffer(r, 48)
SP4 = 'M%s %sl%s %s %s %s'
C = {
 'shield': lambda: [[poly('M32 6l22 8v16c0 14-10 24-22 28C20 54 10 44 10 30V14z'), 5, 2.2, plastic('#d01c1c'), 0], [poly('M32 13l15.5 5.5v11.5c0 10-6.5 17-15.5 21z').buffer(-.6), 2, 1.2, plastic('#fffaf0'), 4.6]],
 'star': lambda: [[poly('M32 4l8.4 16.6 18.4 2.7-13.3 13 3.1 18.3L32 46 15.4 54.6l3.1-18.3-13.3-13 18.4-2.7z').buffer(-1.6).buffer(1.6), 5.5, 3.6, metal('#ffb000'), 0]],
 'moon': lambda: [[poly('M40 6A27 27 0 1 0 40 58A31 31 0 0 1 40 6z').buffer(-.7).buffer(.7), 5, 3, metal('#ffb000'), 0], [poly('M50 20l2.6 7.4 7.4 2.6-7.4 2.6-2.6 7.4-2.6-7.4-7.4-2.6 7.4-2.6z').buffer(.7), 2.6, 1.4, plastic('#fffaf0'), 2]],
 'flame': lambda: [[poly('M32 4c4 12 19 19 19 33a19 19 0 0 1-38 0c0-8 4-12 8-17 0 6 2 10 6 10-2-10 1-18 5-26z').buffer(-1).buffer(1), 5.4, 3.4, plastic('#ff6a00'), 0], [poly('M32 27c3 7 9 9 9 16a9 9 0 0 1-18 0c0-7 6-9 9-16z').buffer(-.4).buffer(.6), 2.6, 1.8, plastic('#ffc400'), 4.4]],
 'mount': lambda: [[poly('M38 56L46 24 62 56z').buffer(1), 4, 2, plastic('#0c6580'), -2], [poly('M2 56L25 12 48 56z').buffer(1), 6, 2.4, plastic('#1386a6'), 1], [poly('M25 11L35 30.5 29.5 27.5 25 32.5 20.5 27.5 15 30.5z').buffer(.9), 3.6, 1.2, plastic('#fffaf0'), 4.6], [poly('M46 23.4L51.2 34 47.6 32.6 45.6 35.6 43 32.8 43.6 33z').buffer(.8), 3, 1, plastic('#fffaf0'), -.4]],
 'gem': lambda: [[poly('M18 10h28l12 14-26 32L6 24z').buffer(.4), 3, 1.2, plastic('#0f97a3', .1), -1]]+[[poly(p).buffer(-.45), h, 1.1, plastic(c, .08), z] for p, c, h, z in (('M18 10L6 24h15z', '#5fe3e8', 3, 1), ('M18 10h14L21 24z', '#9af2f2', 3, 1.8), ('M32 10L43 24H21z', '#d6fbfa', 3, 2.4), ('M32 10h14L43 24z', '#7debec', 3, 1.8), ('M46 10l12 14H43z', '#38cfd8', 3, 1), ('M6 24h15l11 32z', '#23b9c4', 3, 1), ('M21 24h22L32 56z', '#4fdde3', 3, 2.4), ('M43 24h15L32 56z', '#149aa8', 3, 1))],
 'anchor': lambda: [[unary_union([circ(32, 11, 8).difference(circ(32, 11, 3.6)), stroke('M32 17V54', 7), stroke('M19 27H45', 6.5), stroke('M9 38c2 12 11 18 23 18s21-6 23-18', 7), poly('M3 42L9 29 19 40z').buffer(.8), poly('M61 42L55 29 45 40z').buffer(.8)]).buffer(-.6).buffer(.6), 4.6, 2.6, plastic('#fff4de'), 0], [stroke('M19 27H45', 3), 2, .9, metal(GOLD), 4.2]],
 'tent': lambda: [[stroke('M27 3L36 15M37 3L28 15', 2.8), 2, 1.1, plastic(WOOD, .3), -1], [poly('M3 55L32 9l29 46z').buffer(1), 5.4, 2.2, plastic('#1f9d74'), 0], [poly('M21 55L32 32l11 23z').buffer(.3), 2.4, 1, plastic('#ffc400'), 4.6], [stroke('M32 34V54', 1.7), 1.4, .6, plastic(WOOD, .3), 6.6], [poly('M8 50h48l2.6 4.2H5.4z').difference(poly('M21 55.4L32 32l11 23.4z').buffer(1.4)), 1.6, .6, plastic('#fffaf0'), 5]],
 'sword': lambda: [[affinity.rotate(poly('M27.6 9L32 2 36.4 9V42H27.6z').buffer(.5), 0, origin=(32, 32)), 2.6, 1.8, metal('#c3d0de', .14), 0], [stroke('M32 9V41', 1.3), 1, .5, metal('#a9b9ca', .2), 2.4], [stroke('M19 43c5 3 21 3 26 0', 5.4), 4, 2.2, metal(GOLD), 0], [stroke('M32 46V56', 5), 3, 2.2, plastic(WOOD, .3), 0], [circ(32, 58.6, 3.6), 3.6, 3, metal(GOLD), 0]],
 'drop': lambda: [[poly('M32 4C24 18 13 29 13 40a19 19 0 0 0 38 0c0-11-11-22-19-36z').buffer(-1).buffer(1), 8, 7, plastic('#22bfe0', .07), 0, 4], [stroke('M20.5 40a11.5 11.5 0 0 0 8.5 11', 3), 1.6, 1.3, plastic('#e9fdff'), 5.4]],
 'crown': lambda: [[poly('M10 47L7 19l14.4 12L32 11l10.6 20L57 19l-3 28z').buffer(-.8).buffer(1.2), 5, 2.4, metal('#ffb000'), 0], [poly('M9 46h46v9H9z').buffer(.4), 6, 2.2, metal('#f0a024'), .6], [circ(32, 39, 4), 2.4, 2, plastic('#d01c1c', .06), 4.6], [unary_union([circ(19.5, 40.5, 3), circ(44.5, 40.5, 3)]), 2.2, 1.8, plastic('#1fb9c6', .06), 4.6], [unary_union([circ(7, 17.5, 3.4), circ(57, 17.5, 3.4), circ(32, 9, 3.8)]), 3.6, 3.2, plastic('#fffaf0'), 0]],
 'palm': lambda: [[stroke('M33 57C31 47 31 36 32 25', 6.4), 3.4, 2.8, plastic('#9a5a2b', .35), 0], [unary_union([stroke('M29.5 %sH35' % y, 1.5) for y in (33, 39, 45, 51)]), 3.9, 1, plastic('#6b3a18', .4), 0], [unary_union([poly('M32 25c-6-9-17-11-26-6 9 0 15 5 19 12 3 0 6-2 7-6z'), poly('M32 25c6-9 17-11 26-6-9 0-15 5-19 12-3 0-6-2-7-6z')]).buffer(.5), 3.4, 1.5, plastic('#1f9d74'), 1.6], [unary_union([poly('M32 26C30 14 23 7 13 5.5c6 4 10 11 11 19 3 2 6 2 8 1.5z'), poly('M32 26c2-12 9-19 19-20.5-6 4-10 11-11 19-3 2-6 2-8 1.5z')]).buffer(.5), 3, 1.4, plastic('#2fb988'), -.6], [unary_union([circ(28.5, 29, 2.6), circ(35.5, 29, 2.6), circ(32, 31.6, 2.6)]), 2.6, 2.4, plastic('#c8641c'), 5], [stroke('M14 58l36-12M50 58L14 46', 3), 1.8, 1.3, plastic('#c98d4f', .3), 4.6]],
 'bolt': lambda: [[poly('M37 3L13 36h14l-4 24 27-36H35z').buffer(-.7).buffer(1.6), 5.4, 2.8, metal('#ffc400', .2), 0]],
 'planet': lambda: [['sphere', (32, 32), 16.5, plastic('#ff7300', .12)], ['ring', (32, 32), 27, plastic('#fff0cf')], [poly('M9 8l1.9 4.6 4.6 1.9-4.6 1.9L9 21l-1.9-4.6-4.6-1.9 4.6-1.9z').buffer(.6), 2, 1.1, metal(GOLD), 3], [poly('M56 44l1.6 3.9 3.9 1.6-3.9 1.6L56 55l-1.6-3.9-3.9-1.6 3.9-1.6z').buffer(.5), 2, 1, metal(GOLD), 3]],
}
def lathe(name, pts, seg=96):
    V = []; F = []; n = len(pts)
    for r, y in pts:
        for k in range(seg): a = 2*math.pi*k/seg; V.append([r*math.sin(a), y, r*math.cos(a)])
    for i in range(n-1):
        for k in range(seg): a, b = i*seg+k, i*seg+(k+1) % seg; F += [[a, b, b+seg], [a, b+seg, a+seg]]
    V = np.array(V); F = np.array(F); fn = np.cross(V[F[:, 1]]-V[F[:, 0]], V[F[:, 2]]-V[F[:, 0]]); N = np.zeros_like(V)
    for j in range(3): np.add.at(N, F[:, j], fn)
    N /= np.maximum(np.linalg.norm(N, axis=1), 1e-9)[:, None]; return ply(name, V, F, N)
def rnd(r, h, e, y):  # أسطوانة بحواف مدوّرة
    a = np.linspace(0, math.pi/2, 8); return [[0, y]]+[[r-e+e*math.sin(t), y+e-e*math.cos(t)] for t in a]+[[r-e+e*math.cos(t), y+h-e+e*math.sin(t)] for t in a]+[[0, y+h]]
def sadu(f):
    im = Image.new('RGB', (1400, 700), '#8f1d1d'); g = ImageDraw.Draw(im)
    def band(y, h, c): g.rectangle([0, y, 1400, y+h], fill=c)
    def dia(y, h, n, c1, c2):
        w = 1400/n
        for i in range(n):
            x = i*w+w/2
            for k, q in ((1, c1), (.6, c2), (.28, c1)): g.polygon([(x-w/2*k, y+h/2), (x, y+h/2-h/2*k), (x+w/2*k, y+h/2), (x, y+h/2+h/2*k)], fill=q)
    def zig(y, h, n, c):
        w = 1400/n
        for i in range(n): g.polygon([(i*w, y+h), (i*w+w/2, y), (i*w+w, y+h)], fill=c)
    for d in (1, -1):
        Y = lambda a, h: a if d > 0 else 700-a-h
        band(Y(0, 26), 26, INK); band(Y(26, 12), 12, '#f4e6cf'); zig(Y(38, 60), 60, 28, GOLD); band(Y(98, 10), 10, INK); band(Y(108, 92), 92, '#f4e6cf'); dia(Y(112, 84), 84, 16, INK, '#c8432b'); band(Y(200, 10), 10, INK)
    band(250, 200, INK); dia(258, 184, 8, GOLD, '#8f1d1d'); zig(214, 30, 44, '#f4e6cf'); zig(456, 30, 44, '#f4e6cf'); im.save(f)
sadu(O+'sadu.png')
BASE = .3; K = 2.5/64  # ارتفاع القاعدة، ومقاس وحدة الرسم
def scene(key, W, H, rug, crest):
    S = {'type': 'scene', 'integrator': {'type': 'path', 'max_depth': 6, 'hide_emitters': True}}; n = [0]
    def add(d): n[0] += 1; S['o%d' % n[0]] = d
    def spot(p, t, c, i, ang, beam): add({'type': 'spot', 'to_world': T().look_at(p, t, [0, 0, 1]), 'intensity': {'type': 'rgb', 'value': [v*i for v in lin(c)]}, 'cutoff_angle': ang, 'beam_width': beam})
    def area(p, t, r, c, i): add({'type': 'disk', 'to_world': T().look_at(p, t, [0, .1, 1])@T().scale([r, r, 1]), 'emitter': {'type': 'area', 'radiance': {'type': 'rgb', 'value': [v*i for v in lin(c)]}}})
    if rug:
        add({'type': 'rectangle', 'to_world': T().translate([0, .045, .15])@T().rotate([1, 0, 0], -90)@T().scale([2.7, 1.9*.72, 1]), 'bsdf': {'type': 'diffuse', 'reflectance': {'type': 'bitmap', 'filename': O+'sadu.png'}}})
        add({'type': 'cube', 'to_world': T().translate([0, 0, .15])@T().scale([2.75, .04, 1.95*.72]), 'bsdf': matte('#7a1818')})
        for s in (-1, 1):
            for i in range(22): add({'type': 'cube', 'to_world': T().translate([s*2.87, .02, .15-1.33+i*.1267])@T().rotate([0, 1, 0], (i % 3-1)*7)@T().scale([.14, .015, .025]), 'bsdf': matte('#f4e6cf')})
    if crest:
        for nm, pts, b in (('b0', rnd(.98, .2, .06, .045), plastic(INK, .2)), ('b1', rnd(.9, .07, .03, .225), metal(GOLD)), ('b2', rnd(.8, .06, .03, .26), plastic('#2a2870', .22))): add({'type': 'ply', 'filename': lathe(nm, pts), 'bsdf': b})
        parts = C[key](); lo = min(-(p[0].bounds[3]-32) if p[0] not in ('sphere', 'ring') else 32-p[1][1]-p[2]*(1 if p[0] == 'sphere' else .5) for p in parts)
        G = T().translate([0, BASE-lo*K-.03, 0])@T().rotate([0, 1, 0], -13)@T().scale(K)
        for i, p in enumerate(parts):
            if p[0] == 'sphere': add({'type': 'sphere', 'to_world': G@T().scale(p[2]), 'bsdf': p[3]}); continue
            if p[0] == 'ring':
                a = np.linspace(0, 2*math.pi, 24, endpoint=False); pts = [[p[2]-1.5+3.4*math.cos(t), 1.1*math.sin(t)] for t in -a]; pts.append(pts[0])
                add({'type': 'ply', 'filename': lathe('ring', pts), 'to_world': G@T().rotate([0, 0, 1], -17)@T().rotate([1, 0, 0], 17), 'bsdf': {'type': 'twosided', 'b': p[3]}}); continue
            add({'type': 'ply', 'filename': solid('%s%d' % (key, i), p[0], p[1], p[2], *p[5:]), 'to_world': G@T().translate([0, 0, p[4]]), 'bsdf': {'type': 'twosided', 'b': p[3]}})
    spot([0, 15, 5.5], [0, .6, 0], '#fff0d6', 300, 19, 6); area([1.5, 12, 7], [0, .6, 0], 1.0, '#fff3df', 28)
    area([9, 5, -3], [0, 1, 0], 1.3, '#ff8a3c', 16); area([-9, 5, -3], [0, 1, 0], 1.3, '#8f8aff', 14); area([-4.5, 4.5, 10], [0, 1.2, 0], 2.6, '#fdf6ec', 11); area([5, 2.5, 11], [0, 1.4, 0], 1.8, '#fdf3e6', 5)
    add({'type': 'constant', 'radiance': {'type': 'rgb', 'value': [.075, .07, .09]}})
    S['cam'] = {'type': 'perspective', 'fov': CAM[2], 'fov_axis': 'x', 'to_world': T().look_at([0, 4.4, 12], [0, CAM[3], 0], [0, 1, 0]), 'film': {'type': 'hdrfilm', 'width': W, 'height': H, 'pixel_format': 'rgba', 'rfilter': {'type': 'gaussian'}}, 'sampler': {'type': 'independent'}}
    return mi.load_dict(S)
CAM = [400, 420, 13.6, 1.2]
def shot(key, W, H, spp, rug, crest):
    s = scene(key, W, H, rug, crest); A = np.stack([np.array(mi.render(s, spp=max(1, spp//6), seed=k)) for k in range(6)]); a = A.mean(0)
    # تنظيف النقاط اللامعة
    m = np.sort(A[..., :3], 0)[:5].mean(0); return np.dstack([m, np.clip(a[..., 3], 0, 1)])
def tone(x, EXP=1.45):
    x = x*EXP; pk = x.max(2, keepdims=True); st = .72; d = 1-st; q = np.where(pk > st, 1-d*d/(pk+d-st), pk); x = x*q/np.maximum(pk, 1e-6); g = 1-1/(.15*np.maximum(pk-q, 0)+1); x = np.clip(x*(1-g)+q*g, 0, 1)
    return np.where(x <= .0031308, 12.92*x, 1.055*x**(1/2.4)-.055)
def img(rgb, a): return Image.fromarray((np.dstack([np.clip(rgb, 0, 1), np.clip(a, 0, 1)])*255+.5).astype('uint8'), 'RGBA')
if __name__ == '__main__':
    spp = int(sys.argv[1]); sc = float(sys.argv[2]); W, H = int(CAM[0]*sc), int(CAM[1]*sc); names = sys.argv[3:] or list(C)
    if names[0] == 'rug':  # السجادة لحالها، أعرض من الشعار، ونفس الكاميرا
        k = 2.0; CAM[2] = 2*math.degrees(math.atan(math.tan(math.radians(CAM[2]/2))*k)); R = shot('', int(W*k), H, spp, True, False); a = R[..., 3:]; im = img(tone(R[..., :3]/np.maximum(a, 1e-3)), a); im.save(HERE+'/rug.webp', quality=74, method=6, alpha_quality=60); print('rug', im.size, im.getbbox()); sys.exit()
    R0 = shot('', W, H, spp, True, False); t0 = tone(R0[..., :3]/np.maximum(R0[..., 3:], 1e-3)).mean(2)
    for k in names:
        R1 = shot(k, W, H, spp, True, True); M = shot(k, W, H, max(12, spp//4), False, True); a = M[..., 3]
        t1 = tone(R1[..., :3]/np.maximum(R1[..., 3:], 1e-3)); sh = np.clip(1-t1.mean(2)/np.maximum(t0, .02), 0, .85)*(R0[..., 3] > .5)
        from scipy.ndimage import gaussian_filter
        sh = gaussian_filter(sh, 1.6*sc); col = t1*a[..., None]; al = a+(1-a)*sh; rgb = np.where(al[..., None] > .003, col/np.maximum(al[..., None], .003), 0)
        im = img(rgb, al); im.save(HERE+'/%s.webp' % k, quality=74, method=6, alpha_quality=70); print(k, im.size, im.getbbox(), os.path.getsize(HERE+'/%s.webp' % k), flush=True)
