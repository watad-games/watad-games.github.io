# مولّد أغلفة الألعاب: مشاهد مرسومة بأسلوب الورق المقصوص (طبقات وظلال مزاحة)
import json, math, random

W, H = 320, 220
DK = "rgba(0,0,0,.22)"

def burst(cx, cy, n, col, op=.18, r=420):
    out = []
    for i in range(n):
        a1 = 2*math.pi*i/n; a2 = a1 + math.pi/n
        out.append('<path d="M%.1f %.1fL%.1f %.1fL%.1f %.1fZ" fill="%s" opacity="%s"/>' % (
            cx, cy, cx+r*math.cos(a1), cy+r*math.sin(a1), cx+r*math.cos(a2), cy+r*math.sin(a2), col, op))
    return ''.join(out)

def bg(a, b, cx=110, cy=90, rays=True, ray="#fff"):
    s = '<defs><linearGradient id="g%s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="%s"/><stop offset="1" stop-color="%s"/></linearGradient>' \
        '<radialGradient id="r%s" cx="%.2f" cy="%.2f" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>' % (ID, a, b, ID, cx/W, cy/H)
    s += '<rect width="%d" height="%d" fill="url(#g%s)"/>' % (W, H, ID)
    if rays: s += burst(cx, cy, 18, ray, .1)
    s += '<rect width="%d" height="%d" fill="url(#r%s)"/>' % (W, H, ID)
    return s

def conf(seed, n=16, cols=("#fff", "#ffd23f", "#ff5d73", "#3ddc97", "#4cc9f0"), box=(0, 0, W, 150)):
    rnd = random.Random(seed); o = []
    for _ in range(n):
        x = rnd.uniform(box[0], box[2]); y = rnd.uniform(box[1], box[3]); c = rnd.choice(cols); r = rnd.uniform(0, 180)
        if rnd.random() < .5:
            o.append('<rect x="%.1f" y="%.1f" width="%.1f" height="%.1f" rx="1" fill="%s" transform="rotate(%.0f %.1f %.1f)" opacity=".9"/>' % (x, y, rnd.uniform(4, 8), rnd.uniform(2, 4), c, r, x, y))
        else:
            o.append('<circle cx="%.1f" cy="%.1f" r="%.1f" fill="%s" opacity=".85"/>' % (x, y, rnd.uniform(1.5, 3), c))
    return ''.join(o)

def spark(x, y, s, c="#fff"):
    return '<path d="M%.1f %.1fQ%.1f %.1f %.1f %.1fQ%.1f %.1f %.1f %.1fQ%.1f %.1f %.1f %.1fQ%.1f %.1f %.1f %.1fZ" fill="%s"/>' % (
        x, y-s, x+s*.15, y-s*.15, x+s, y, x+s*.15, y+s*.15, x, y+s, x-s*.15, y+s*.15, x-s, y, x-s*.15, y-s*.15, x, y-s, c)

def lay(shape, dx=4, dy=5):
    """طبقة ورق: نسخة داكنة مزاحة تحت الشكل"""
    return '<g transform="translate(%d %d)" opacity=".28">%s</g>%s' % (dx, dy, shape.replace('fill="', 'data-f="').replace('<', '<').replace('data-f="', 'fill="#000" data-o="'), shape)

def floor(cx, y, w, c="#000", op=.18):
    return '<ellipse cx="%d" cy="%d" rx="%d" ry="%d" fill="%s" opacity="%s"/>' % (cx, y, w, w*.16, c, op)

def scrim():
    return '<defs><linearGradient id="s%s" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient></defs><rect width="%d" height="%d" fill="url(#s%s)"/>' % (ID, W, H, ID)

def T(x, y, t, size, fill="#1b1a2e", w=400, anchor="middle", extra=""):
    return '<text x="%s" y="%s" font-family="Lalezar,Readex Pro,sans-serif" font-size="%s" fill="%s" text-anchor="%s" font-weight="%d" %s>%s</text>' % (x, y, size, fill, anchor, w, extra, t)

def rr(x, y, w, h, r, fill, extra=""):
    return '<rect x="%s" y="%s" width="%s" height="%s" rx="%s" fill="%s" %s/>' % (x, y, w, h, r, fill, extra)

def hexa(cx, cy, r, fill, txt="", tc="#fff", rot=0):
    pts = ' '.join('%.1f,%.1f' % (cx+r*math.cos(math.radians(60*i+30)), cy+r*math.sin(math.radians(60*i+30))) for i in range(6))
    return '<g transform="rotate(%d %d %d)"><polygon points="%s" fill="#000" opacity=".25" transform="translate(3 4)"/><polygon points="%s" fill="%s"/><polygon points="%s" fill="#fff" opacity=".18" transform="translate(%.1f %.1f) scale(.8)"/>%s</g>' % (
        rot, cx, cy, pts, pts, fill, pts, cx*.2, cy*.2, T(cx, cy+r*.38, txt, r*1.05, tc) if txt else '')

def wrap(body):
    return '<svg viewBox="0 0 %d %d" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><filter id="d%s" x="-10%%" y="-10%%" width="130%%" height="130%%"><feDropShadow dx="4" dy="5" stdDeviation="0" flood-color="#000" flood-opacity=".28"/></filter></defs>%s%s</svg>' % (W, H, ID, body, scrim())

def shadow(svg, dx=4, dy=5, op=.25):
    return '<g filter="url(#d%s)">%s</g>' % (ID, svg)

C = {}
# ---------- سين جيم: لوحة البرنامج مع فقاعتي س وج ----------
ID = "sj"
b = bg("#ff3d5a", "#8a0f2e", 118, 70)
board = rr(30, 34, 170, 112, 14, "#1d1840") + rr(36, 40, 158, 100, 10, "#2b2560")
vals = ["٢٠٠", "٤٠٠", "٦٠٠"]; cols = ["#ffd23f", "#4cc9f0", "#3ddc97"]
for r in range(3):
    for c in range(3):
        x = 44 + c*50; y = 47 + r*30
        board += rr(x, y, 44, 24, 6, "#fff" if (r+c) % 4 else cols[c]) + T(x+22, y+18, vals[r], 15, "#1d1840")
board += rr(95, 146, 40, 24, 4, "#1d1840") + rr(70, 166, 90, 8, 4, "#1d1840")
bub1 = '<path d="M206 22h62a16 16 0 0 1 16 16v26a16 16 0 0 1-16 16h-30l-14 14v-14h-18a16 16 0 0 1-16-16v-26a16 16 0 0 1 16-16z" fill="#ffd23f"/>' + T(237, 66, "س", 40, "#8a0f2e")
bub2 = '<path d="M240 92h52a14 14 0 0 1 14 14v22a14 14 0 0 1-14 14h-10v12l-12-12h-30a14 14 0 0 1-14-14v-22a14 14 0 0 1 14-14z" fill="#4cc9f0"/>' + T(266, 132, "ج", 34, "#1d1840")
C["sj"] = wrap(b + conf(1) + floor(115, 176, 80) + shadow(board) + shadow(bub1) + shadow(bub2) + spark(292, 30, 9) + spark(196, 96, 6) + spark(20, 26, 7))

# ---------- خلية الحروف ----------
ID = "hex"
b = bg("#1fbf6a", "#064e3b", 120, 80)
hx = ""
letters = [("أ", "#ffd23f", 0, 0), ("ب", "#ff5d73", 1, 0), ("ت", "#fff", 2, 0), ("ث", "#4cc9f0", -.5, 1), ("ج", "#ffd23f", .5, 1), ("ح", "#fff", 1.5, 1), ("خ", "#ff5d73", 2.5, 1), ("د", "#fff", 0, 2), ("ذ", "#4cc9f0", 1, 2), ("ر", "#ffd23f", 2, 2)]
for t, f, c, r in letters:
    cx = 62 + c*46; cy = 48 + r*40
    hx += hexa(cx, cy, 25, f, t, "#064e3b" if f in ("#fff", "#ffd23f") else "#fff")
C["hex"] = wrap(b + conf(2, 12) + floor(120, 170, 95) + hx + hexa(262, 46, 18, "#fff", "و", "#064e3b", 8) + hexa(288, 92, 13, "#ffd23f", "", "", -10) + spark(240, 120, 8) + spark(300, 24, 6))

# ---------- لعبة الترتيب: منصة تتويج ----------
ID = "rank"
b = bg("#ffb03b", "#c2410c", 120, 60)
pod = rr(62, 104, 52, 66, 6, "#fff") + rr(114, 78, 56, 92, 6, "#ffd23f") + rr(170, 118, 52, 52, 6, "#fff") + \
      T(88, 146, "٢", 34, "#c2410c") + T(142, 128, "١", 40, "#c2410c") + T(196, 154, "٣", 30, "#c2410c")
cup = '<path d="M124 36h36v10c0 16-8 24-18 24s-18-8-18-24z" fill="#ffd23f"/><path d="M124 40h-9a8 8 0 0 0 9 14M160 40h9a8 8 0 0 1-9 14" fill="none" stroke="#ffd23f" stroke-width="4"/><rect x="138" y="68" width="8" height="8" fill="#ffd23f"/><rect x="130" y="75" width="24" height="5" rx="2" fill="#7c2d12"/>' + spark(132, 46, 4, "#fff")
med = '<circle cx="262" cy="96" r="20" fill="#ffd23f"/><circle cx="262" cy="96" r="13" fill="#ffe680"/>' + T(262, 104, "١", 20, "#c2410c") + '<path d="M248 60l8 20 6-6 6 6 8-20z" fill="#ff5d73"/>'
C["rank"] = wrap(b + conf(3, 22) + floor(142, 172, 100) + shadow(pod) + shadow(cup) + shadow(med) + spark(40, 40, 8) + spark(290, 40, 6))

# ---------- فيود: لوحة الإجابات و X ----------
ID = "feud"
b = bg("#2ea8ff", "#1e3a8a", 120, 70)
brd = rr(28, 28, 180, 140, 16, "#0f1f55") + rr(34, 34, 168, 128, 12, "#1b3a8c")
for i, (t, n) in enumerate([("١", "٣٨"), ("٢", "٢٤"), ("٣", "١٧"), ("٤", "٩")]):
    y = 44 + i*28
    brd += rr(42, y, 152, 22, 6, "#ffd23f" if i == 0 else "#2f62d6") + rr(170, y+3, 20, 16, 4, "#0f1f55") + T(180, y+16, n, 13, "#fff") + \
        (T(110, y+17, "أشهر إجابة", 14, "#0f1f55") if i == 0 else T(52, y+17, t, 15, "#fff"))
x = '<rect x="226" y="58" width="72" height="72" rx="16" fill="#ff3d5a"/><path d="M246 78l32 32M278 78l-32 32" stroke="#fff" stroke-width="12" stroke-linecap="round"/>'
buz = '<ellipse cx="262" cy="170" rx="30" ry="9" fill="#7a0d1f"/><path d="M234 168c0-16 12-26 28-26s28 10 28 26z" fill="#ff3d5a"/><ellipse cx="254" cy="152" rx="8" ry="4" fill="#fff" opacity=".5"/>'
C["feud"] = wrap(b + conf(4, 10) + floor(120, 180, 100) + shadow(brd) + shadow(x) + shadow(buz) + spark(300, 30, 7) + spark(214, 30, 5))

# ---------- أين ذُكر في القرآن: رحل ومصحف وفانوس ----------
ID = "where"
b = bg("#16a394", "#0b3b3a", 110, 60)
rahl = '<path d="M60 150l70-40 70 40" fill="none" stroke="#8a5326" stroke-width="10" stroke-linecap="round"/><path d="M78 160l52-30 52 30" fill="none" stroke="#6b3d1a" stroke-width="8" stroke-linecap="round"/>'
book = '<path d="M130 112c-20-14-46-16-68-10v-56c22-6 48-4 68 10z" fill="#fff8e7"/><path d="M130 112c20-14 46-16 68-10v-56c-22-6-48-4-68 10z" fill="#fff"/><path d="M130 56v56" stroke="#c9a46b" stroke-width="3"/>' + \
       ''.join('<path d="M%d %dh%d" stroke="#c9a46b" stroke-width="2.5" stroke-linecap="round"/>' % (x0, y0, 44) for x0 in (74, 142) for y0 in (66, 76, 86, 96)) + \
       '<path d="M62 46c22-6 48-4 68 10c20-14 46-16 68-10" fill="none" stroke="#0f766e" stroke-width="6"/>'
lan = '<path d="M262 40l-6 10h28l-6-10z" fill="#ffd23f"/><rect x="254" y="50" width="32" height="46" rx="8" fill="#ffd23f"/><rect x="260" y="56" width="20" height="34" rx="6" fill="#fff2b0"/><circle cx="270" cy="73" r="6" fill="#ff9f1c"/><path d="M262 96h16l-4 8h-8z" fill="#ffd23f"/><path d="M270 24v16" stroke="#ffd23f" stroke-width="3"/>'
moon = '<path d="M248 140a22 22 0 1 0 22 26a18 18 0 1 1-22-26z" fill="#fff2b0"/>'
C["where"] = wrap(b + floor(130, 168, 80) + shadow(rahl) + shadow(book) + shadow(lan) + moon + spark(36, 30, 7, "#fff2b0") + spark(220, 28, 5, "#fff2b0") + spark(300, 120, 6, "#fff2b0") + spark(20, 110, 4, "#fff2b0"))

# ---------- من أنا؟ ----------
ID = "whoami"
b = bg("#ffb02e", "#9a3412", 115, 80)
cards = '<g transform="rotate(-14 110 100)">' + rr(56, 44, 96, 120, 12, "#fff") + rr(66, 58, 76, 8, 4, "#ffd9a0") + rr(66, 74, 56, 8, 4, "#ffd9a0") + '</g>' + \
        '<g transform="rotate(8 140 100)">' + rr(92, 40, 104, 128, 14, "#fff") + T(144, 132, "؟", 92, "#9a3412") + '</g>'
mag = '<circle cx="240" cy="86" r="34" fill="#bfe9ff" stroke="#1b1a2e" stroke-width="0"/><circle cx="240" cy="86" r="34" fill="none" stroke="#7c2d12" stroke-width="10"/><path d="M264 112l30 30" stroke="#7c2d12" stroke-width="14" stroke-linecap="round"/><path d="M222 72a22 22 0 0 1 18-8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>'
dots = ''.join('<circle cx="%d" cy="186" r="7" fill="%s"/>' % (40+i*20, "#fff" if i < 2 else "rgba(255,255,255,.35)") for i in range(5))
C["whoami"] = wrap(b + conf(6, 12) + floor(140, 176, 90) + shadow(cards) + shadow(mag) + spark(300, 30, 8) + spark(40, 30, 6))

# ---------- صح ولا خطأ ----------
ID = "tf"
b = bg("#3d7bff", "#1e2a5a", 160, 90)
ph = rr(126, 24, 70, 132, 14, "#1b1a2e") + rr(132, 34, 58, 108, 8, "#eaf2ff") + rr(140, 50, 42, 34, 8, "#3ddc97") + rr(140, 92, 42, 34, 8, "#ff3d5a") + \
     '<path d="M150 67l7 7 14-14" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M152 101l18 16M170 101l-18 16" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'
ok = '<circle cx="62" cy="84" r="40" fill="#3ddc97"/><path d="M42 84l14 14 28-28" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
no = '<circle cx="262" cy="84" r="40" fill="#ff3d5a"/><path d="M246 68l32 32M278 68l-32 32" stroke="#fff" stroke-width="12" stroke-linecap="round"/>'
C["tf"] = wrap(b + conf(7, 14) + floor(160, 170, 110) + shadow(ok) + shadow(no) + shadow(ph) + T(62, 150, "صح", 22, "#fff") + T(262, 150, "خطأ", 22, "#fff"))

# ---------- اربط الكلمات ----------
ID = "link"
b = bg("#16b8d6", "#0c4a6e", 160, 95)
lines = '<path d="M86 54L160 96M234 54L160 96M86 146L160 96M234 146L160 96" stroke="#fff" stroke-width="5" stroke-dasharray="2 9" stroke-linecap="round"/>'
tiles = ''
for (x, y, c, t) in [(36, 34, "#ffd23f", "نخلة"), (184, 34, "#ff5d73", "تمر"), (36, 126, "#3ddc97", "سعف"), (184, 126, "#fff", "عذق")]:
    tiles += rr(x, y, 100, 40, 10, c) + T(x+50, y+28, t, 20, "#0c4a6e")
knot = '<circle cx="160" cy="96" r="22" fill="#1b1a2e"/><path d="M150 96a7 7 0 0 1 7-7h6M170 96a7 7 0 0 1-7 7h-6" stroke="#ffd23f" stroke-width="5" fill="none" stroke-linecap="round"/>'
C["link"] = wrap(b + conf(8, 10) + lines + shadow(tiles) + shadow(knot) + spark(300, 100, 7) + spark(20, 100, 6))

# ---------- تحدي العد ----------
ID = "count"
b = bg("#ff7a1a", "#7c2d12", 120, 80)
flip = ''
for i, d in enumerate(["٤", "٧"]):
    x = 40 + i*72
    flip += rr(x, 44, 64, 92, 12, "#1b1a2e") + rr(x+5, 50, 54, 38, 8, "#2d2b4a") + rr(x+5, 92, 54, 38, 8, "#26243f") + T(x+32, 120, d, 64, "#fff") + '<rect x="%d" y="88" width="64" height="4" fill="#ff7a1a"/>' % x
sw = '<circle cx="246" cy="96" r="44" fill="#fff"/><circle cx="246" cy="96" r="36" fill="#fff2df"/><rect x="238" y="40" width="16" height="12" rx="3" fill="#1b1a2e"/><path d="M246 96V68M246 96l18 10" stroke="#7c2d12" stroke-width="5" stroke-linecap="round"/><circle cx="246" cy="96" r="5" fill="#ff3d5a"/>'
tally = '<path d="M48 160v20M58 160v20M68 160v20M78 160v20M42 176l42-14" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'
C["count"] = wrap(b + conf(9, 12) + floor(140, 160, 110) + shadow(flip) + shadow(sw) + tally + spark(300, 26, 7))

# ---------- إنسان حيوان جماد ----------
ID = "ihj"
b = bg("#7cc22e", "#365314", 120, 80)
sheet = '<g transform="rotate(-6 140 100)">' + rr(40, 30, 190, 140, 12, "#fffdf5")
for i, t in enumerate(["إنسان", "حيوان", "جماد", "نبات", "بلاد"]):
    sheet += T(212-i*38, 52, t, 12, "#365314") + '<path d="M%d 60v100" stroke="#e5e7d0" stroke-width="2"/>' % (194-i*38)
sheet += '<path d="M48 62h176" stroke="#7cc22e" stroke-width="3"/>' + T(212, 86, "مها", 15, "#1d4ed8") + T(174, 86, "مها", 15, "#1d4ed8") + T(136, 86, "مسطرة", 13, "#1d4ed8") + '</g>'
pen = '<g transform="rotate(38 250 120)">' + rr(236, 40, 18, 110, 4, "#ffd23f") + '<path d="M236 150l9 22 9-22z" fill="#f2c79a"/><path d="M242 165l3 7 3-7z" fill="#1b1a2e"/>' + rr(236, 34, 18, 12, 3, "#ff5d73") + '</g>'
let = '<circle cx="272" cy="52" r="30" fill="#ff5d73"/>' + T(272, 66, "م", 40, "#fff")
C["ihj"] = wrap(b + conf(10, 10) + floor(140, 178, 100) + shadow(sheet) + shadow(pen) + shadow(let) + spark(30, 30, 7))

# ---------- ممنوع تقول ----------
ID = "taboo"
b = bg("#ff4b4b", "#450a0a", 120, 80)
card = '<g transform="rotate(-5 120 100)">' + rr(52, 28, 130, 150, 14, "#fff") + rr(52, 28, 130, 38, 14, "#2bc4c9") + rr(52, 50, 130, 16, 0, "#2bc4c9") + T(117, 56, "القهوة", 24, "#fff")
for i, t in enumerate(["فنجال", "دلّة", "هيل", "بن"]):
    y = 88 + i*22; card += T(122, y, t, 15, "#450a0a") + '<path d="M84 %dh76" stroke="#ff3d5a" stroke-width="3"/>' % (y-6)
card += '</g>'
stop = '<circle cx="250" cy="80" r="46" fill="#fff"/><circle cx="250" cy="80" r="40" fill="#ff3d5a"/><path d="M222 108l56-56" stroke="#fff" stroke-width="12"/>'
bub = '<path d="M222 140h60a12 12 0 0 1 12 12v14a12 12 0 0 1-12 12h-44l-12 10v-10h-4a12 12 0 0 1-12-12v-14a12 12 0 0 1 12-12z" fill="#ffd23f"/>' + T(252, 168, "ششش!", 16, "#450a0a")
C["taboo"] = wrap(b + conf(11, 10) + floor(120, 182, 80) + shadow(card) + shadow(stop) + shadow(bub))

# ---------- أقرب رقم ----------
ID = "num"
b = bg("#f2b705", "#713f12", 130, 100)
tg = ''.join('<circle cx="140" cy="104" r="%d" fill="%s"/>' % (r, c) for r, c in [(66, "#fff"), (54, "#ff3d5a"), (42, "#fff"), (30, "#ff3d5a"), (18, "#fff"), (8, "#ffd23f")])
arrow = '<path d="M140 104L250 40" stroke="#1b1a2e" stroke-width="6" stroke-linecap="round"/><path d="M250 40l20-6-8 18-6-4-10 4z" fill="#3ddc97"/><path d="M244 36l14-14M252 44l16-6" stroke="#3ddc97" stroke-width="6" stroke-linecap="round"/>'
tags = rr(228, 110, 74, 28, 8, "#1b1a2e") + T(265, 131, "٩٥٠", 20, "#ffd23f") + rr(24, 40, 62, 26, 8, "#fff") + T(55, 60, "٨٢٨", 18, "#713f12") + rr(30, 150, 56, 24, 8, "#fff") + T(58, 168, "٦١٤", 16, "#713f12")
C["num"] = wrap(b + conf(12, 10) + floor(140, 178, 70) + shadow(tg) + shadow(arrow) + shadow(tags))

# ---------- أكمل المثل ----------
ID = "proverb"
b = bg("#d97706", "#451a03", 130, 80)
scroll = rr(46, 50, 200, 100, 6, "#fff4d6") + '<rect x="34" y="42" width="18" height="116" rx="9" fill="#c98a4b"/><rect x="240" y="42" width="18" height="116" rx="9" fill="#c98a4b"/>' + \
    T(146, 96, "«الصبر مفتاح", 24, "#451a03") + T(146, 128, "... ؟»", 24, "#d97706")
quill = '<g transform="rotate(28 270 80)"><path d="M262 20c22 12 26 52 10 90l-8 2c-10-30-12-66-2-92z" fill="#fff"/><path d="M266 28c4 28 4 56 2 84" stroke="#e8d3a8" stroke-width="3" fill="none"/><path d="M268 112l-2 14" stroke="#1b1a2e" stroke-width="3"/></g>'
ink = '<path d="M270 162h36l-4 20h-28z" fill="#1b1a2e"/><rect x="276" y="154" width="24" height="10" rx="3" fill="#2d2b4a"/>'
C["proverb"] = wrap(b + conf(13, 8) + floor(150, 172, 100) + shadow(scroll) + shadow(quill) + shadow(ink) + spark(30, 30, 7) + spark(200, 26, 5))

# ---------- جولة البرق ----------
ID = "blitz"
b = bg("#ffd23f", "#b45309", 140, 90, ray="#fff")
lines = ''.join('<path d="M%d %dh%d" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>' % (x, y, l) for x, y, l in [(14, 60, 50), (24, 90, 40), (10, 120, 56), (30, 150, 34)])
bolt = '<path d="M150 14L84 116h44l-20 84 82-118h-48l30-68z" fill="#fff"/><path d="M150 14L84 116h44l-20 84 82-118h-48l30-68z" fill="#ffd23f" transform="translate(6 4) scale(.92)" opacity=".9"/>'
tm = '<circle cx="250" cy="100" r="44" fill="#1b1a2e"/><circle cx="250" cy="100" r="36" fill="#2d2b4a"/>' + T(250, 116, "٦٠", 38, "#ffd23f") + '<rect x="242" y="46" width="16" height="12" rx="3" fill="#1b1a2e"/>'
C["blitz"] = wrap(b + lines + floor(150, 186, 90) + shadow(bolt) + shadow(tm) + spark(220, 30, 8) + spark(300, 170, 6))

# ---------- الكل ضد الكل ----------
ID = "ka"
b = bg("#11c5e6", "#0c4a6e", 160, 90)
phones = ''
for i, (x, rot, c) in enumerate([(40, -14, "#ff3d5a"), (126, 0, "#ffd23f"), (212, 14, "#3ddc97")]):
    phones += '<g transform="rotate(%d %d 100)">' % (rot, x+34) + rr(x, 40, 68, 118, 14, "#1b1a2e") + rr(x+6, 50, 56, 96, 8, "#eef6ff") + \
        rr(x+12, 60, 20, 20, 5, "#ff3d5a") + rr(x+36, 60, 20, 20, 5, "#2f62d6") + rr(x+12, 86, 20, 20, 5, "#ffb020") + rr(x+36, 86, 20, 20, 5, "#1f9d74") + \
        rr(x+12, 114, 44, 20, 6, c) + T(x+34, 130, "✓", 16, "#fff") + '</g>'
C["ka"] = wrap(b + conf(15, 18) + floor(160, 176, 130) + shadow(phones) + spark(20, 26, 7) + spark(300, 26, 7))

# ---------- رحلة القافلة ----------
ID = "journey"
b = '<defs><linearGradient id="gjourney" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf7a"/><stop offset="1" stop-color="#e07a2e"/></linearGradient></defs><rect width="320" height="220" fill="url(#gjourney)"/>' + \
    '<circle cx="250" cy="50" r="28" fill="#fff4c2"/>' + burst(250, 50, 16, "#fff", .12, 300)
dunes = '<path d="M0 130c50-30 100-30 150-6s110 30 170 0v96H0z" fill="#d9822b"/><path d="M0 160c60-24 120-20 180 4s100 16 140-4v60H0z" fill="#b8641c"/>'
path = '<path d="M30 190C70 150 110 176 150 146S230 120 280 100" stroke="#fff" stroke-width="5" fill="none" stroke-dasharray="3 10" stroke-linecap="round"/>'
flags = ''.join('<path d="M%d %dv-26" stroke="#1b1a2e" stroke-width="3"/><path d="M%d %dh16l-5 6 5 6h-16z" fill="%s"/>' % (x, y, x, y-26, c) for x, y, c in [(60, 172, "#ff3d5a"), (150, 146, "#2f62d6"), (220, 126, "#3ddc97")])
tent = '<path d="M266 104l26-36 26 36z" fill="#1b1a4b"/><path d="M286 104l6-10 6 10z" fill="#ffd23f"/><path d="M292 68v-10" stroke="#1b1a2e" stroke-width="2"/><path d="M292 58h10l-3 4 3 4h-10" fill="#ff3d5a"/>'
camel = ''
C["journey"] = wrap(b + dunes + path + shadow(flags, 2, 3) + shadow(tent) + '<circle cx="30" cy="190" r="9" fill="#ffd23f" stroke="#1b1a2e" stroke-width="3"/>' + spark(160, 40, 7) + spark(80, 60, 5))


# ---------- إنجاد ----------
def jeep(c, stuck=False):
    s = '<ellipse cx="0" cy="2" rx="58" ry="7" fill="#000" opacity=".22"/>'
    s += '<circle cx="-58" cy="-30" r="10" fill="#26262e" stroke="#111" stroke-width="2"/>'
    s += '<path d="M-54 -12V-32Q-54 -40 -46 -40H-24L-12 -60H32L44 -40H50Q58 -39 58 -30V-12Z" fill="%s" stroke="#16141c" stroke-width="3" stroke-linejoin="round"/>' % c
    s += '<path d="M-54 -26H58" stroke="#fff" stroke-width="4" opacity=".35"/>'
    s += '<path d="M-18 -42L-8 -56H10V-42Z" fill="#bfe3f7" stroke="#16141c" stroke-width="2"/><path d="M14 -42V-56H30L40 -42Z" fill="#bfe3f7" stroke="#16141c" stroke-width="2"/>'
    s += '<rect x="-16" y="-68" width="50" height="5" rx="2" fill="#2a2830"/><rect x="-12" y="-80" width="12" height="12" rx="2" fill="#d9342b" stroke="#16141c" stroke-width="2"/><rect x="4" y="-77" width="24" height="9" rx="3" fill="#7a5a3a" stroke="#16141c" stroke-width="2"/>'
    s += '<circle cx="54" cy="-30" r="4" fill="#ffe9a0" stroke="#16141c" stroke-width="1.5"/>'
    for x in (-30, 32):
        s += '<circle cx="%d" cy="-12" r="13" fill="#1b1a20"/><circle cx="%d" cy="-12" r="6" fill="#9b9ba6"/>' % (x, x)
    if stuck:
        s += '<path d="M-66 2Q-54 -18 -36 -6Q-26 -20 -14 -4Q2 -12 14 -4Q30 -22 46 -6Q58 -16 70 2Z" fill="#f0c27e" stroke="#c48a45" stroke-width="2"/>'
    return s
ID = "enjad"
b = '<defs><linearGradient id="genjad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fc0ef"/><stop offset=".6" stop-color="#cfe9f2"/><stop offset="1" stop-color="#f7d79c"/></linearGradient></defs><rect width="320" height="220" fill="url(#genjad)"/>' + \
    '<circle cx="262" cy="46" r="40" fill="#fff3b0" opacity=".45"/><circle cx="262" cy="46" r="20" fill="#fff8d8"/>'
dunes = '<path d="M0 104L40 88L80 98L130 74L170 94L220 80L262 96L320 84V130H0Z" fill="#c99d7c" opacity=".8"/>' + \
    '<path d="M0 124Q70 98 150 120T320 114V220H0Z" fill="#f3c88c"/><path d="M0 160Q90 136 180 158T320 152V220H0Z" fill="#e3a35d"/>'
road = '<path d="M250 210C200 196 196 160 150 160S90 128 46 110" stroke="#b8803f" stroke-width="20" fill="none" stroke-linecap="round" opacity=".45"/><path d="M250 210C200 196 196 160 150 160S90 128 46 110" stroke="#f6dcae" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M250 210C200 196 196 160 150 160S90 128 46 110" stroke="#c48c50" stroke-width="1.5" fill="none" stroke-dasharray="6 7"/>'
camp = '<g transform="translate(40 108)"><path d="M-22 0L-8 -22L6 0Z" fill="#fbf4e6" stroke="#5a3a1a" stroke-width="2"/><path d="M14 0V-40" stroke="#3a2a1a" stroke-width="2.5"/><path d="M14 -40H34L29 -34L34 -28H14Z" fill="#d9342b"/></g>'
cars = '<g transform="translate(222 196) scale(-1.05 1.05)">' + jeep("#2f62d6", True) + '</g>' + '<g transform="translate(132 168) scale(-.72 .72)">' + jeep("#ff8a1f") + '</g>'
can = '<g transform="translate(272 150) rotate(-12)"><path d="M0 0h20l6 6v24a3 3 0 0 1-3 3H0a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3z" fill="#d9342b" stroke="#5a1410" stroke-width="2"/><path d="M3 8l16 20M19 8L3 28" stroke="#f08a80" stroke-width="2.5"/></g>'
C["enjad"] = wrap(b + dunes + road + camp + shadow(cars, 3, 3, .18) + shadow(can) + spark(196, 30, 7) + spark(120, 50, 5))

# ---------- سلّم الخمسة عشر ----------
ID = "ladder"
b = bg("#ffb020", "#7c2d12", 150, 40)
lad = '<path d="M110 196L140 20M190 196L170 20" stroke="#fff" stroke-width="9" stroke-linecap="round"/>'
for i in range(9):
    y = 186 - i*19; t = i/8
    x1 = 110 + 30*(1-(y-20)/176) ; x1 = 140 - 30*((y-20)/176); x2 = 170 + 20*((y-20)/176)
    lad += '<path d="M%.1f %.1fH%.1f" stroke="%s" stroke-width="7" stroke-linecap="round"/>' % (x1+3, y, x2-3, "#ffd23f" if i in (4, 8) else "#fff")
cup = '<path d="M140 2h36v8c0 14-8 20-18 20s-18-6-18-20z" fill="#ffd23f"/><rect x="154" y="28" width="8" height="6" fill="#ffd23f"/>'
life = ''.join('<circle cx="%d" cy="%d" r="18" fill="#1b1a2e"/>' % (x, y) + T(x, y+7, t, 16, "#ffd23f") for x, y, t in [(258, 60, "٥٠"), (262, 104, "📞"), (256, 148, "👥")])
C["ladder"] = wrap(b + conf(17, 12) + shadow(lad) + shadow(cup) + shadow(life) + spark(60, 40, 8) + spark(40, 120, 6))

# ---------- خروج المغلوب ----------
ID = "ko"
b = bg("#5b6b86", "#0f172a", 230, 100)
br = ''
cols = ["#ff3d5a", "#2f62d6", "#ffb020", "#1f9d74"]
for i in range(4):
    y = 30 + i*42; br += rr(16, y, 58, 26, 8, cols[i]) + '<path d="M74 %dh18" stroke="#fff" stroke-width="4"/>' % (y+13)
br += '<path d="M92 43v42M92 127v42M92 64h30M92 148h30M122 64v84M122 106h40" stroke="#fff" stroke-width="4" fill="none"/>'
br += rr(130, 50, 52, 24, 8, "#ffb020") + rr(130, 136, 52, 24, 8, "#2f62d6")
cup = '<path d="M206 60h58v14c0 26-14 38-29 38s-29-12-29-38z" fill="#ffd23f"/><path d="M206 66h-12a12 12 0 0 0 12 20M264 66h12a12 12 0 0 1-12 20" fill="none" stroke="#ffd23f" stroke-width="6"/><rect x="229" y="110" width="12" height="16" fill="#ffd23f"/><rect x="214" y="124" width="42" height="10" rx="4" fill="#b45309"/>' + spark(222, 78, 6)
C["ko"] = wrap(b + conf(18, 14) + floor(235, 140, 50) + shadow(br) + shadow(cup) + spark(290, 30, 8))

# ---------- السعلو ----------
ID = "saalu"
b = '<defs><linearGradient id="gsaalu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1a4b"/><stop offset="1" stop-color="#3b1f5e"/></linearGradient><radialGradient id="msaalu" cx=".78" cy=".24" r=".35"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".6"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs><rect width="320" height="220" fill="url(#gsaalu)"/><rect width="320" height="220" fill="url(#msaalu)"/>'
stars = ''.join(spark(x, y, s, "#fff2b0") for x, y, s in [(40, 30, 4), (90, 54, 3), (150, 24, 4), (200, 60, 3), (30, 90, 3)])
moon = '<circle cx="250" cy="52" r="26" fill="#ffe9a8"/><circle cx="262" cy="46" r="22" fill="#2a1f5a"/>'
hills = '<path d="M0 150c60-20 120-24 180-8s100 8 140-6v84H0z" fill="#16133a"/>'
houses = ''
for x, h in [(36, 46), (96, 60), (160, 40), (214, 54)]:
    houses += '<rect x="%d" y="%d" width="44" height="%d" fill="#2b2563"/><path d="M%d %dl22-16 22 16z" fill="#3a3180"/><rect x="%d" y="%d" width="12" height="12" fill="#ffd23f"/>' % (x, 160-h, h, x, 160-h, x+16, 160-h+14)
eyes = '<ellipse cx="282" cy="170" rx="30" ry="18" fill="#0b0a22"/><ellipse cx="272" cy="168" rx="6" ry="4" fill="#ff3d3d"/><ellipse cx="292" cy="168" rx="6" ry="4" fill="#ff3d3d"/><circle cx="273" cy="168" r="2" fill="#000"/><circle cx="293" cy="168" r="2" fill="#000"/>'
C["saalu"] = wrap(b + stars + moon + hills + houses + '<rect x="0" y="160" width="320" height="60" fill="#0f0d2a"/>' + eyes)

# ---------- ألعاب القرآن ----------
def mushaf(ID_, a, b_, extra):
    global ID
    ID = ID_
    bgx = bg(a, b_, 120, 70)
    page = rr(52, 30, 150, 150, 10, "#fff8e7") + '<rect x="60" y="38" width="134" height="134" rx="6" fill="none" stroke="#c9a46b" stroke-width="3"/><rect x="66" y="44" width="122" height="122" rx="4" fill="none" stroke="#e8d3a8" stroke-width="1.5"/>'
    return bgx + floor(127, 186, 80) + shadow(page) + extra

e = ''.join('<path d="M80 %dh94" stroke="#c9a46b" stroke-width="3" stroke-linecap="round"/>' % y for y in (64, 84, 124, 144)) + rr(80, 96, 60, 18, 6, "#ffd23f") + rr(144, 96, 30, 18, 6, "#fff", 'stroke="#059669" stroke-width="2" stroke-dasharray="4 3"') + T(159, 110, "؟", 14, "#059669")
bm = '<path d="M180 26h18v50l-9-8-9 8z" fill="#ff5d73"/>'
C["qcomplete"] = wrap(mushaf("qcomplete", "#10b981", "#064e3b", e) + shadow(bm) + '<circle cx="262" cy="86" r="34" fill="#fff"/>' + T(262, 102, "...", 40, "#059669") + spark(290, 30, 7) + spark(30, 40, 6))
e2 = ''.join('<path d="M80 %dh94" stroke="#c9a46b" stroke-width="3" stroke-linecap="round"/>' % y for y in (100, 120, 140)) + \
     '<path d="M74 58h106l-8 14 8 14H74l8-14z" fill="#047857"/>' + T(127, 79, "سورة ؟", 18, "#fff")
C["qsurah"] = wrap(mushaf("qsurah", "#22a06b", "#064e3b", e2) + '<g transform="rotate(10 262 100)">' + shadow(rr(228, 50, 70, 100, 10, "#ffd23f") + T(263, 116, "؟", 60, "#064e3b")) + '</g>' + spark(30, 40, 7) + spark(300, 26, 6))
e3 = ''.join('<path d="M80 %dh94" stroke="%s" stroke-width="%d" stroke-linecap="round"/>' % (y, c, w) for y, c, w in [(70, "#c9a46b", 3), (105, "#047857", 6), (140, "#c9a46b", 3)])
arr = '<circle cx="262" cy="64" r="26" fill="#fff"/><path d="M262 76V52M252 62l10-10 10 10" stroke="#047857" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' + \
      '<circle cx="262" cy="138" r="26" fill="#fff"/><path d="M262 126v24M252 140l10 10 10-10" stroke="#047857" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
C["qaround"] = wrap(mushaf("qaround", "#34d399", "#064e3b", e3) + shadow(arr) + spark(30, 40, 7))


# ---------- ألعاب المرجع ----------
ID = "lugha"
b = bg("#14b8a6", "#134e4a", 120, 70)
paper = rr(50, 40, 200, 120, 12, "#fffdf5") + T(150, 92, "الصلات", 34, "#1b1a2e") + '<path d="M96 100l108-24" stroke="#e63946" stroke-width="7" stroke-linecap="round"/>' + T(150, 142, "الصلاة", 30, "#0f766e")
pen = '<g transform="rotate(35 262 120)"><rect x="252" y="40" width="20" height="120" rx="6" fill="#ffd23f"/><path d="M252 160h20l-10 24z" fill="#f5c08a"/><path d="M259 176h6l-3 8z" fill="#1b1a2e"/><rect x="252" y="40" width="20" height="16" rx="4" fill="#ff5d73"/></g>'
C["lugha"] = wrap(b + conf(31, 10) + floor(150, 176, 110) + shadow(paper) + shadow(pen) + spark(30, 30, 7))
ID = "sahaba"
b = bg("#f59e0b", "#78350f", 160, 80)
bub = '<path d="M40 40h240a16 16 0 0 1 16 16v74a16 16 0 0 1-16 16H120l-34 30 6-30H40a16 16 0 0 1-16-16V56a16 16 0 0 1 16-16z" fill="#fff8e7"/>' + T(160, 88, "«", 40, "#b45309") + '<path d="M80 104h160M100 124h120" stroke="#c9a46b" stroke-width="6" stroke-linecap="round"/>'
C["sahaba"] = wrap(b + conf(32, 10) + shadow(bub) + spark(292, 26, 7) + spark(24, 190, 6))
ID = "scramble"
b = bg("#3b82f6", "#1e3a8a", 160, 90)
tiles = ''
for i, (ch, c, r) in enumerate([("ك", "#ff5d73", -8), ("ت", "#ffd23f", 6), ("ا", "#3ddc97", -4), ("ب", "#4cc9f0", 9)]):
    x = 44 + i*62; y = 70 + (i % 2)*18
    tiles += '<g transform="rotate(%d %d %d)">' % (r, x+27, y+30) + rr(x, y, 54, 60, 10, c) + T(x+27, y+44, ch, 34, "#1b1a2e") + '</g>'
C["scramble"] = wrap(b + conf(33, 12) + floor(160, 170, 120) + shadow(tiles) + spark(296, 30, 8))
ID = "luck"
b = bg("#22c55e", "#14532d", 150, 80)
cards = ''
for i, (c, t) in enumerate([("#16a34a", "+٣"), ("#dc2626", "−٢"), ("#1f2937", "؟"), ("#ffd23f", "؟")]):
    x = 40 + i*62; rot = [-10, -3, 4, 11][i]
    cards += '<g transform="rotate(%d %d 110)">' % (rot, x+28) + rr(x, 66, 56, 82, 10, c, 'stroke="#fff" stroke-width="3"') + T(x+28, 118, t, 28, "#fff" if c != "#ffd23f" else "#14532d") + '</g>'
clover = ''.join('<circle cx="%d" cy="%d" r="13" fill="#bbf7d0"/>' % (276+dx, 52+dy) for dx, dy in [(-10, 0), (10, 0), (0, -10), (0, 10)]) + '<path d="M276 62q4 20-6 34" stroke="#bbf7d0" stroke-width="4" fill="none"/>'
C["luck"] = wrap(b + conf(34, 10) + floor(150, 170, 120) + shadow(cards) + shadow(clover))
ID = "crime"
b = bg("#475569", "#0f172a", 120, 80)
folder = rr(36, 52, 170, 120, 10, "#e8c07a") + rr(36, 40, 70, 24, 8, "#e8c07a") + rr(52, 72, 138, 84, 6, "#fffdf5") + '<path d="M66 94h80M66 112h110M66 130h60" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>' + T(160, 146, "؟", 30, "#dc2626")
mag = '<circle cx="246" cy="98" r="34" fill="#bfe3ff" fill-opacity=".55" stroke="#fff" stroke-width="9"/><path d="M270 124l30 32" stroke="#ffd23f" stroke-width="14" stroke-linecap="round"/>'
prints = ''.join('<ellipse cx="%d" cy="%d" rx="6" ry="9" fill="#94a3b8" opacity=".5" transform="rotate(20 %d %d)"/>' % (x, y, x, y) for x, y in [(230, 190), (252, 176), (274, 194), (296, 180)])
C["crime"] = wrap(b + prints + floor(130, 182, 100) + shadow(folder) + shadow(mag) + spark(30, 30, 6))
ID = "memory"
b = bg("#f43f5e", "#7f1d1d", 160, 80)
grid = ''
cols = ["#ffd23f", "#4cc9f0", "#3ddc97", "#fff", "#ff9f1c", "#4cc9f0", "#fff", "#3ddc97", "#ffd23f"]
for i, c in enumerate(cols):
    x = 96 + (i % 3)*44; y = 40 + (i//3)*44
    grid += rr(x, y, 38, 38, 8, c)
grid += T(162, 115, "؟", 34, "#7f1d1d")
C["memory"] = wrap(b + conf(36, 10) + floor(160, 186, 90) + shadow(grid) + spark(40, 40, 8) + spark(284, 40, 7))

out = 'var COVER=' + json.dumps(C, ensure_ascii=False) + ';'
open('/home/claude/work/covers.js', 'w', encoding='utf-8').write(out)
print(len(C), len(out))
