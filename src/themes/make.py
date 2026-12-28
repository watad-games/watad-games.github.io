"""يرسم زخارف ثيمات المناسبات: python3 src/themes/make.py يكتب ملفات svg هنا، و build.py يحطها داخل themes.css مكان @@الاسم@@.
بدون أشخاص ولا وجوه ولا آيات."""
import math
import os
import random

D = os.path.dirname(os.path.abspath(__file__))


def w(name, vb, body, extra=''):
    x, y = vb
    if name.endswith(('-top', '-ceil')):  # تتكرر بعدد صحيح فوق اللوحة، فتتمدد شوي بدون فراغ بينها
        extra += " preserveAspectRatio='none'"
    with open(os.path.join(D, name + '.svg'), 'w', encoding='utf-8') as f:
        f.write("<svg xmlns='http://www.w3.org/2000/svg' width='%d' height='%d' viewBox='0 0 %d %d'%s>%s</svg>" % (x, y, x, y, extra, body))


def n(v):
    s = ('%.1f' % v).rstrip('0').rstrip('.')
    return s if s not in ('-0', '') else '0'


def P(d, fill, more=''):
    return "<path d='%s' fill='%s'%s/>" % (d, fill, more)


def L(d, stroke, sw, more=''):
    return "<path d='%s' fill='none' stroke='%s' stroke-width='%s'%s/>" % (d, stroke, n(sw), more)


def C(x, y, r, fill, more=''):
    return "<circle cx='%s' cy='%s' r='%s' fill='%s'%s/>" % (n(x), n(y), n(r), fill, more)


def R(x, y, wd, h, fill, more=''):
    return "<rect x='%s' y='%s' width='%s' height='%s' fill='%s'%s/>" % (n(x), n(y), n(wd), n(h), fill, more)


def G(tr, body, more=''):
    return "<g transform='%s'%s>%s</g>" % (tr, more, body)


def dots(pts, c, sw, o):
    return L(''.join('M%s %sh0' % (n(x), n(y)) for x, y in pts), c, sw, " stroke-linecap='round' opacity='%s'" % n2(o))


def stars(seed, k, W, H, c):
    r = random.Random(seed)
    return ''.join(dots([(r.uniform(4, W - 4), r.uniform(4, H - 4)) for _ in range(k)], c, sw, o) for sw, o in ((1.8, .5), (2.4, .75), (3.4, .95)))


def star(x, y, r, fill, k=8, inner=.62):
    p = []
    for i in range(k * 2):
        a = math.pi * i / k - math.pi / 2
        q = r if i % 2 == 0 else r * inner
        p.append('%s %s' % (n(x + q * math.cos(a)), n(y + q * math.sin(a))))
    return P('M' + 'L'.join(p) + 'z', fill)


def crescent(x, y, r, fill, turn=0):
    """هلال مفتوح لليسار مثل هلال أول الشهر"""
    return G('translate(%s %s) rotate(%s)' % (n(x), n(y), n(turn)), P('M%s %sA%s %s 0 1 1 %s %sA%s %s 0 1 0 %s %sz' % (
        n(-r * .35), n(-r * .94), n(r), n(r), n(-r * .35), n(r * .94), n(r * .82), n(r * .82), n(-r * .35), n(-r * .94)), fill))


# ---------- رمضان ----------
BR1, BR2, GLOW, GL2 = '#ffc04d', '#c4622d', '#ffe9a8', '#ffb236'


def lantern(x, top, y, s, metal=BR1, dark='#8a4316'):
    """فانوس معلّق: حبل من top لين y، وقبة وزجاج مضيء وقاعدة"""
    b = L('M0 %sV-23' % n((top - y) / s), metal, 1.6 / s)
    b += C(0, 6, 21, GLOW, " opacity='.18'")
    b += "<circle cx='0' cy='-20' r='3.4' fill='none' stroke='%s' stroke-width='1.8'/>" % metal
    b += P('M-9 -8Q-8 -16 0 -18Q8 -16 9 -8z', metal) + R(-12, -8, 24, 3.4, dark)
    b += P('M-10 -4.600H10L13 6L8 17H-8L-13 6z', GL2) + P('M-4 -4.600H4L5.500 6L3.500 17H-3.500L-5.500 6z', GLOW)
    b += L('M-10 -4.600H10L13 6L8 17H-8L-13 6zM-13 6H13M-4 -4.600L-5.500 6L-3.500 17M4 -4.600L5.500 6L3.500 17', dark, 1.5)
    b += R(-10, 17, 20, 3.6, metal) + P('M-6 20.600H6L3 25H-3z', dark) + C(0, 27.4, 1.9, metal)
    return G('translate(%s %s) scale(%s)' % (n(x), n(y), n2(s)), b)


def n2(v):
    return ('%.2f' % v).rstrip('0').rstrip('.')


def rm():
    # حبل زينة وفوانيس
    b = L('M0 6Q90 34 180 6T360 6', BR1, 2)
    b = L('M0 5Q60 30 120 5Q180 30 240 5Q300 30 360 5', BR1, 2)
    b += lantern(60, 17, 62, 1.12) + lantern(180, 17, 47, .82) + lantern(300, 17, 62, 1.12)
    b += L('M120 5V26M240 5V30M0 5V20M360 5V20', BR1, 1.4)
    b += crescent(120, 37, 11, BR1) + star(240, 38, 8.5, BR1) + star(0, 27, 7, BR1) + star(360, 27, 7, BR1)
    w('rm-top', (360, 100), b)
    # شريط أقواس ونجوم
    b = R(0, 0, 44, 22, '#0a3a4a') + P('M2 22V12Q2 6 11 1Q20 6 20 12V22z', '#c4622d') + P('M5 22V13Q5 8.500 11 5Q17 8.500 17 13V22z', '#ffc04d') + P('M8 22V14Q8 11 11 9Q14 11 14 14V22z', '#0a3a4a')
    b += star(33, 11, 9, '#ffc04d') + star(33, 11, 5, '#0a3a4a') + C(33, 11, 1.6, '#fdf1d6')
    w('rm-band', (44, 22), b)
    # حي قديم وجامع: قباب ومآذن ونوافذ مضيئة
    for nm, cs in (('rm-scene', ('#0d4152', '#0a3140', '#062431')), ('rm-scene-l', ('#b9d6d6', '#8fbbbd', '#5e979d'))):
        w(nm, (1600, 400), skyline(cs, nm.endswith('-l')))
    # نجوم وهلال
    b = stars(7, 15, 700, 420, '#ffe9b8')
    b += ''.join(star(x, y, r, '#ffd98a', 4, .3) for x, y, r in ((90, 90, 6), (520, 60, 7), (610, 260, 5), (300, 330, 5)))
    w('rm-stars', (700, 420), b)
    w('rm-moon', (200, 200), C(100, 100, 96, '#ffe9a8', " opacity='.07'") + C(100, 100, 76, '#ffe9a8', " opacity='.08'") + crescent(104, 100, 56, '#ffe3a1', -18))


def dome(x, base, r, c):
    return P('M%s %sV%sQ%s %s %s %sQ%s %s %s %sV%sz' % (n(x - r), n(base), n(base - r * .35), n(x - r * 1.12), n(base - r * 1.05), n(x), n(base - r * 1.62), n(x + r * 1.12), n(base - r * 1.05), n(x + r), n(base - r * .35), n(base)), c)


def minaret(x, base, h, wd, c):
    b = R(x - wd / 2, base - h, wd, h, c) + R(x - wd * .85, base - h * .62, wd * 1.7, wd * .35, c) + R(x - wd * .8, base - h, wd * 1.6, wd * .35, c)
    b += R(x - wd * .32, base - h - wd * 1.5, wd * .64, wd * 1.5, c) + P('M%s %sQ%s %s %s %sQ%s %s %s %sz' % (n(x - wd * .46), n(base - h - wd * 1.45), n(x - wd * .5), n(base - h - wd * 2.2), n(x), n(base - h - wd * 2.9), n(x + wd * .5), n(base - h - wd * 2.2), n(x + wd * .46), n(base - h - wd * 1.45)), c)
    return b


def fin(x, y, s, c):
    return L('M%s %sV%s' % (n(x), n(y), n(y - 12 * s)), c, 2 * s) + crescent(x, y - 17 * s, 5.5 * s, c, -90 + 90)


def skyline(cs, light):
    rnd = random.Random(3)
    glow = '#ffd36b' if not light else '#fff3cf'
    gold = '#ffc04d' if not light else '#b5651d'
    o = ''
    # بعيد
    a = cs[0]
    x = -20
    while x < 1620:
        wd, h = rnd.randint(60, 120), rnd.randint(70, 150)
        o += R(x, 400 - h, wd + 1, h, a)
        if rnd.random() < .3:
            o += dome(x + wd / 2, 400 - h + 1, wd * .28, a)
        x += wd
    for x, h in ((130, 250), (560, 225), (1090, 262), (1490, 235)):
        o += minaret(x, 400, h, 20, a)
    # الوسط: جامع
    m = cs[1]
    for X in (330, 1290):
        o += minaret(X - 190, 400, 268, 24, m) + minaret(X + 190, 400, 268, 24, m) + R(X - 170, 262, 340, 140, m) + dome(X, 264, 74, m) + dome(X - 112, 264, 34, m) + dome(X + 112, 264, 34, m)
        o += fin(X, 146, 1.5, gold) + fin(X - 190, 63, 1, gold) + fin(X + 190, 63, 1, gold)
        for k in range(-3, 4):
            o += P('M%s 400V322Q%s 304 %s 294Q%s 304 %s 322V400z' % (n(X + k * 44 - 13), n(X + k * 44 - 13), n(X + k * 44), n(X + k * 44 + 13), n(X + k * 44 + 13)), glow, " opacity='%s'" % ('.85' if k % 2 == 0 else '.5'))
    # القريب: بيوت طين بشرفات
    c = cs[2]
    x = -10
    while x < 1620:
        wd, h = rnd.randint(110, 190), rnd.randint(46, 104)
        y = 400 - h
        o += R(x, y, wd + 1, h, c)
        k = x + 4
        while k < x + wd - 10:
            o += P('M%s %sL%s %sL%s %sz' % (n(k), n(y + .5), n(k + 7), n(y - 10), n(k + 14), n(y + .5)), c)
            k += 18
        for q in range(int(wd // 36)):
            if rnd.random() < .72:
                o += P('M%s %sv-14l5 -5l5 5v14z' % (n(x + 14 + q * 36), n(y + 40)), glow, " opacity='%s'" % n2(rnd.uniform(.55, 1)))
        x += wd
    return o


# ---------- زواج ----------
ZR, ZR2 = '#dcae52', '#9c7427'


def bulbs(d, gap=15, r=2.7):
    cap = " stroke-linecap='round' stroke-dasharray='0 %s'" % n(gap)
    return L(d, '#ffd98a', r * 5, cap + " opacity='.28'") + L(d, '#dcae52', r * 2.7, cap) + L(d, '#fff0c2', r * 2, cap)


def wd():
    d1, d2 = 'M0 18Q100 74 200 18', 'M-100 18Q0 112 100 18Q200 112 300 18'
    b = L(d1 + d2, '#6b4a18', 2) + G('translate(0 3)', bulbs(d1 + d2, 15, 3.1))
    z = R(0, 0, 200, 20, '#1d1510') + R(0, 1.6, 200, 1.4, ZR) + R(0, 17, 200, 1.6, ZR)
    z += L('M0 10' + ''.join('Q%s %s %s 10' % (n(i * 12.5 + 6.25), n(-1 if i % 2 else 21), n(i * 12.5 + 12.5)) for i in range(16)), ZR, 1.5) + L('M0 10' + ''.join('Q%s %s %s 10' % (n(i * 12.5 + 6.25), n(21 if i % 2 else -1), n(i * 12.5 + 12.5)) for i in range(16)), ZR, 1.5)
    b += z + star(100, 26, 9, ZR) + P('M96 32h8l3.500 24h-15z', ZR) + L('M97 37l-1.700 19M100 37v19M103 37l1.700 19', ZR2, 1) + C(100, 26, 3.4, '#1d1510')
    w('wd-top', (200, 88), b)
    # زري البشت
    b = R(0, 0, 44, 22, '#1d1510') + R(0, 0, 44, 1.6, ZR) + R(0, 20.4, 44, 1.6, ZR)
    b += L('M0 11Q11 -3 22 11T44 11', ZR, 1.8) + L('M0 11Q11 25 22 11T44 11', ZR, 1.8)
    b += star(11, 11, 4.6, ZR, 4, .45) + star(33, 11, 4.6, ZR, 4, .45) + C(0, 11, 2.2, '#f6dc9a') + C(22, 11, 2.2, '#f6dc9a') + C(44, 11, 2.2, '#f6dc9a')
    w('wd-band', (44, 22), b)
    for nm, a in (('wd-scene', ('#33271c', '#261c14', '#3f3022')), ('wd-scene-l', ('#efe2c4', '#e4d2a9', '#f6ecd4'))):
        w(nm, (1600, 400), houses(a, nm.endswith('-l')))
    b = ''
    for y in range(0, 80, 40):
        for x in range(0, 80, 40):
            b += star(x + 20, y + 20, 4.2, ZR, 4, .3)
    w('wd-dots', (80, 80), b, " opacity='.5'")


def houses(cs, light):
    """بيوت الفرح مغطاة بعقود الأنوار من السطح للأرض، ومعها نخل"""
    rnd = random.Random(12)
    o = ''
    x = -30
    bulb = '#ffdf94' if not light else '#c98f1d'
    halo = '#ffcf6b' if not light else '#ffe2a0'
    k = 0
    dd = ''
    while x < 1620:
        wd_, h = rnd.randint(170, 250), rnd.randint(150, 285)
        y = 400 - h
        c = cs[k % 2]
        o += R(x, y, wd_, h, c) + R(x - 6, y - 10, wd_ + 12, 14, cs[2])
        for q in range(int(wd_ // 60)):
            for r in range(int(h // 84)):
                o += R(x + 24 + q * 58, y + 34 + r * 84, 26, 38, '#ffcf7a' if not light else '#fffaf0', " opacity='.75' rx='3'")
        g = x + 5
        while g < x + wd_ - 2:
            dd += 'M%s %sV400' % (n(g), n(y - 4))
            g += 14.5
        o += L('M%s %sH%s' % (n(x - 4), n(y - 12), n(x + wd_ + 4)), bulb, 4, " stroke-linecap='round' stroke-dasharray='0 11'")
        x += wd_ + rnd.randint(14, 60)
        k += 1
    cap = " stroke-linecap='round' stroke-dasharray='0 13'"
    o += L(dd, halo, 5, cap + " opacity='.35'") + L(dd, bulb, 2.6, cap)
    pc = '#1a130d' if not light else '#c9b07c'
    for X, H in ((60, 230), (820, 205), (1530, 240)):
        o += palm(X, 400, H, pc, bulb)
    return o


def palm(x, base, h, c, bulb=None):
    o = P('M%s %sL%s %sH%sL%s %sz' % (n(x - 8), n(base), n(x - 5), n(base - h), n(x + 5), n(x + 8), n(base)), c)
    for a, r in ((-165, 74), (-140, 86), (-112, 84), (-68, 84), (-40, 86), (-15, 74), (12, 56), (168, 56)):
        t = math.radians(a)
        ex, ey = x + r * math.cos(t), base - h + r * math.sin(t) + 26
        mx, my = x + r * .55 * math.cos(t), base - h + r * .75 * math.sin(t) - 14
        o += P('M%s %sQ%s %s %s %sQ%s %s %s %sz' % (n(x), n(base - h - 3), n(mx), n(my), n(ex), n(ey), n(mx), n(my + 15), n(x), n(base - h + 5)), c)
    if bulb:
        for i in range(int(h // 16)):
            o += L('M%s %sq7 5 14 0' % (n(x - 7), n(base - 12 - i * 16)), bulb, 2.6, " stroke-linecap='round' stroke-dasharray='0 5'")
    return o


# ---------- مدرسة ----------
def pencil(x, c, tip):
    b = R(x, 0, 40, 46, c) + R(x, 0, 13, 46, '#fff', " opacity='.22'") + R(x + 27, 0, 13, 46, '#000', " opacity='.14'")
    b += P('M%s 46h40l-20 48z' % n(x), '#f3d3a2') + P('M%s 46q6.700 7 13.300 0q6.700 7 13.400 0q6.600 7 13.300 0z' % n(x), c) + P('M%s 78h13.400l-6.700 16z' % n(x + 13.3), tip)
    return b


def sc():
    cols = ['#ffc928', '#d8452e', '#1d5fa8', '#2e8b57', '#ff8a1f', '#17a2b8']
    w('sc-ceil', (240, 100), R(0, 0, 240, 7, '#8b5a2b') + ''.join(pencil(i * 40, c, c if c != '#ffc928' else '#3a3f47') for i, c in enumerate(cols)))
    # سلك الدفتر
    b = R(0, 0, 60, 30, '#dfe7ee') + ''.join(R(k + 11, 22, 8, 10, '#6d7f8c', " rx='4'") + L('M%s 27C%s 27 %s 50 %s 50C%s 50 %s 27 %s 27' % (n(k + 15), n(k + 2), n(k + 2), n(k + 13), n(k + 24), n(k + 21), n(k + 15)), '#33424f', 0) + '' for k in (0, 30))
    b = R(0, 0, 60, 58, '#1f4a3a')
    b = R(0, 0, 60, 26, '#1d5fa8') + R(0, 22, 60, 4, '#174b86')
    for k in (0, 30):
        b += C(k + 15, 42, 5.2, '#8ea3b5') + C(k + 15, 43.2, 4.4, '#5e7386')
        b += L('M%s 42C%s 40 %s 10 %s 8C%s 6 %s 30 %s 42' % (n(k + 15), n(k + 3), n(k + 5), n(k + 14), n(k + 24), n(k + 24), n(k + 17)), '#e9eef3', 4.2) + L('M%s 40C%s 36 %s 12 %s 9' % (n(k + 13.5), n(k + 5), n(k + 7), n(k + 14)), '#9fb0bf', 1.2)
    w('sc-top', (60, 56), b)
    # مسطرة
    b = R(0, 0, 44, 22, '#ffc928') + R(0, 18.5, 44, 3.5, '#e0a40c') + ''.join(R(1.6 + i * 4.4, 0, 1.3, 12 if i == 0 else 9 if i == 5 else 5.5, '#4a3200') for i in range(10))
    w('sc-band', (44, 22), b)
    # ورق دفتر مسطر
    w('sc-paper', (32, 32), R(0, 31, 32, 1, '#a9cbe9'))
    # رسومات طباشير
    w('sc-chalk', (900, 520), chalk())
    # أدوات المدرسة أسفل الصفحة
    for nm, dk in (('sc-scene', 1), ('sc-scene-l', 0)):
        w(nm, (1600, 300), desk(dk))


def chalk():
    S = lambda d, sw=3, o=.55, c='#f4faf3': L(d, c, sw, " stroke-linecap='round' stroke-linejoin='round' opacity='%s'" % n2(o))
    Y, B, K = '#ffe07a', '#a8d8f0', '#ffb3a1'
    b = S('M60 150L190 150L60 40z') + S('M60 130h20v20', 2.4) + S('M40 40v110M60 170h130', 1.8, .4)
    b += G('translate(310 95)', "<circle r='52' fill='none' stroke='%s' stroke-width='3' opacity='.55'/>" % B + S('M-52 0H52M-45 -26H45M-45 26H45M0 -52C-34 -30 -34 30 0 52C34 30 34 -30 0 -52', 2.2, .45, B) + S('M-30 74H30M0 52V74M-14 -66A66 66 0 0 1 40 52', 3, .55, B))
    b += S('M470 60C520 20 560 100 610 60S690 100 720 60', 3, .5, Y) + S('M460 110H730M470 20V120', 2, .4)
    b += G('translate(800 90) rotate(18)', S('M-12 -60h24v90l-12 26l-12 -26zM-12 -44h24M-12 30h24', 3, .55, Y))
    # كتاب مفتوح
    b += G('translate(130 330)', S('M0 -30C-30 -52 -70 -50 -92 -40V38C-70 28 -30 28 0 48C30 28 70 28 92 38V-40C70 -50 30 -52 0 -30zM0 -30V48', 3, .55) + S('M-74 -20q28 -8 56 4M-74 -2q28 -8 56 4M74 -20q-28 -8 -56 4M74 -2q-28 -8 -56 4', 2, .4))
    # قارورة مختبر
    b += G('translate(420 330)', S('M-14 -60v36L-46 40q-6 14 10 14h72q16 0 10 -14L14 -24v-36M-20 -60h40M-32 14h64', 3, .55, B) + C(-10, 34, 5, '#a8d8f0', " opacity='.5'") + C(12, 26, 3.5, '#a8d8f0', " opacity='.5'"))
    # ذرة
    b += G('translate(620 320)', "<ellipse rx='62' ry='22' fill='none' stroke='%s' stroke-width='2.6' opacity='.5'/><ellipse rx='62' ry='22' fill='none' stroke='%s' stroke-width='2.6' opacity='.5' transform='rotate(60)'/><ellipse rx='62' ry='22' fill='none' stroke='%s' stroke-width='2.6' opacity='.5' transform='rotate(120)'/>" % (K, K, K) + C(0, 0, 7, K, " opacity='.6'"))
    # منقلة ونجوم
    b += G('translate(800 330)', S('M-70 30A70 70 0 0 1 70 30zM-34 30A34 34 0 0 1 34 30', 3, .5, Y) + S('M0 -40v12M-35 -31l6 10M35 -31l-6 10M-61 -5l10 6M61 -5l-10 6', 2.2, .45, Y))
    b += S('M250 230l8 18l19 2l-14 13l4 19l-17 -10l-17 10l4 -19l-14 -13l19 -2z', 2.6, .5, Y) + S('M520 210h36M538 192v36M700 210h34M700 222h34', 3.4, .5) + S('M330 470q60 -30 120 0t120 0t120 0', 2.6, .35, K) + S('M60 460h90M60 478h60', 3, .35)
    return b


def desk(dk):
    o = ''
    wood = '#8b5a2b'
    o += R(0, 262, 1600, 38, '#6b431c' if dk else '#c98e4f') + R(0, 262, 1600, 7, wood if dk else '#e2ad70')

    def books(x, y, rows):
        s = ''
        for (dx, wd_, h, c) in rows:
            y -= h
            s += R(x + dx, y, wd_, h, c, " rx='4'") + R(x + dx + 10, y + 5, wd_ - 14, h - 10, '#fffdf4', " rx='2'") + R(x + dx, y, 26, h, c, " rx='4'") + R(x + dx + 8, y + 6, 4, h - 12, '#fff', " opacity='.45'")
        return s
    o += books(60, 262, [(0, 250, 40, '#1d5fa8'), (18, 214, 34, '#d8452e'), (-6, 230, 38, '#2e8b57'), (26, 170, 30, '#ffc928')])
    # تفاحة فوق الكتب
    o += G('translate(170 96)', P('M0 -8C-10 -20 -32 -14 -30 10C-28 34 -10 38 0 32C10 38 28 34 30 10C32 -14 10 -20 0 -8z', '#d8452e') + L('M0 -8Q1 -20 8 -26', '#5a3a18', 3.5) + P('M5 -18Q18 -30 26 -20Q16 -10 5 -18z', '#2e8b57') + P('M-19 2Q-18 -8 -10 -8Q-14 0 -13 12Q-19 10 -19 2z', '#fff', " opacity='.5'"))
    # كرة أرضية
    o += G('translate(1420 150)', L('M-60 -52A80 80 0 1 0 72 38', '#b9793a', 9) + C(0, 0, 66, '#2a86c9') + P('M-40 -44Q-10 -60 8 -40Q0 -22 -22 -20Q-30 0 -48 -8Q-58 -26 -40 -44zM14 -8Q40 -22 54 -4Q56 20 34 40Q16 34 20 14Q8 6 14 -8zM-30 22Q-12 16 -6 32Q-12 50 -24 48z', '#39a25f') + P('M-44 -30Q-30 -52 -8 -58Q-34 -34 -40 -4z', '#fff', " opacity='.25'") + R(-6, 78, 12, 22, '#b9793a') + P('M-44 112Q-40 98 0 98Q40 98 44 112z', '#8b5a2b'))
    # كوب أقلام
    cup = ''
    for a, c, h in ((-16, '#ffc928', 128), (-5, '#d8452e', 142), (7, '#1d5fa8', 134), (18, '#ff8a1f', 118)):
        cup += G('rotate(%s)' % a, R(-8, -h, 16, h, c) + R(-8, -h, 5, h, '#fff', " opacity='.25'") + P('M-8 %sh16l-8 -24z' % n(-h + .5), '#f3d3a2') + P('M-3 %sh6l-3 -9z' % n(-h - 14.5), '#2b2f36'))
    o += G('translate(1230 230)', cup) + P('M1192 178h76l-7 84h-62z', '#17a2b8') + P('M1194 194h72l-1.300 14h-69.400z', '#fff', " opacity='.35'")
    # مسطرة ومثلث
    o += G('translate(410 258) rotate(-7)', R(0, -20, 250, 22, '#ffc928') + ''.join(R(6 + i * 12, -20, 1.6, 11 if i % 5 == 0 else 6, '#4a3200') for i in range(20)))
    o += G('translate(1010 262)', P('M0 0H140L0 -110zM22 -18V-64L80 -18z', '#17a2b8', " fill-rule='evenodd' opacity='.75'"))
    return o


# ---------- دورة ----------
RID = [0]


def rosette(x, y, r, k, c, sw=1, o=.5, a=.32, lines=7):
    """نقش الشهادات: خط رفيع واحد يتكرر بالدوران"""
    RID[0] += 1
    m = k * 8
    f = lambda t: (r * (1 - a + a * math.cos(k * t)) * math.cos(t), r * (1 - a + a * math.cos(k * t)) * math.sin(t))
    pts = [f(2 * math.pi * i / m) for i in range(m + 1)]
    mid = [f(2 * math.pi * (i + .5) / m) for i in range(m)]
    d = 'M%s %s' % (n(pts[0][0]), n(pts[0][1]))
    for i in range(m):  # نقطة التحكم بحيث يمر المنحنى في الوسط
        qx, qy = 2 * mid[i][0] - (pts[i][0] + pts[i + 1][0]) / 2, 2 * mid[i][1] - (pts[i][1] + pts[i + 1][1]) / 2
        d += 'Q%s %s %s %s' % (n(qx), n(qy), n(pts[i + 1][0]), n(pts[i + 1][1]))
    b = "<path id='r%d' d='%s'/>" % (RID[0], d) + ''.join("<use href='#r%d' transform='rotate(%s)'/>" % (RID[0], n2(360 * q / lines / k)) for q in range(1, lines))
    return G('translate(%s %s)' % (n(x), n(y)), b, " fill='none' stroke='%s' stroke-width='%s' opacity='%s'" % (c, n(sw), n2(o)))


def medal(x, y, s, a, b, disc='#e3b04b', dk='#a87514'):
    o = P('M-13 -30H-1L3 2H-9z', a) + P('M13 -30H1L-3 2H9z', b)
    o += star(0, 14, 17, disc, 16, .86) + C(0, 14, 11.5, '#fff', " opacity='.25'") + "<circle cx='0' cy='14' r='11.5' fill='none' stroke='%s' stroke-width='1.6'/>" % dk + star(0, 14, 8, dk, 5, .42)
    return G('translate(%s %s) scale(%s)' % (n(x), n(y), n2(s)), o)


def cap(x, y, s, a='#10244c', b='#1d3a73'):
    """قبعة تخرج"""
    return G('translate(%s %s) scale(%s)' % (n(x), n(y), n2(s)), P('M-38 6V34Q0 54 38 34V6z', a) + P('M0 -30L78 2L0 34L-78 2z', b) + P('M0 -30L78 2L0 10L-78 2z', '#fff', " opacity='.1'") + L('M0 0Q40 6 62 14V46', '#f0c25a', 3) + P('M57 44h10l3 22h-16z', '#f0c25a') + C(0, 0, 4, '#f0c25a'))


def hall(dk):
    gd, gk = '#e3b04b', '#a87514'
    fl = ('#0c2a63', '#17408c') if dk else ('#123a80', '#1f5fc0')
    o = R(0, 388, 1600, 32, fl[0]) + R(0, 388, 1600, 5, gd)
    # شهادة على حامل
    c = R(-112, -170, 224, 158, '#fffdf6', " rx='3'") + "<rect x='-102' y='-160' width='204' height='138' fill='none' stroke='#123a80' stroke-width='4'/><rect x='-95' y='-153' width='190' height='124' fill='none' stroke='#c08f2c' stroke-width='1.600'/>"
    c += R(-44, -140, 88, 9, '#123a80', " rx='3'") + ''.join(R(-k, y, k * 2, 5, '#9fb2d3', " rx='2'") for k, y in ((66, -118), (72, -104), (52, -90))) + R(-70, -52, 50, 3, '#123a80')
    c += P('M44 -58l-9 34l13 -7l13 7l-9 -34z', '#b3122b') + star(48, -62, 17, gd, 14, .86) + C(48, -62, 10, gk) + star(48, -62, 6.5, '#fff1c9', 5, .45)
    o += G('translate(330 388) rotate(-4)', c)
    # كتب وقبعة
    o += R(470, 362, 170, 26, '#b3122b', " rx='4'") + R(486, 338, 142, 24, '#0d6a78', " rx='4'") + R(476, 366, 158, 18, '#fffdf6') + R(494, 342, 126, 16, '#fffdf6') + R(470, 362, 22, 26, '#b3122b', " rx='4'") + R(486, 338, 22, 24, '#0d6a78', " rx='4'")
    o += cap(556, 296, 1.05, '#0a1c3f' if dk else '#10244c', '#2a4f94' if dk else '#1d3a73')
    # كأس على درجة
    o += R(1068, 352, 150, 36, fl[1]) + R(1068, 352, 150, 5, gd)
    o += G('translate(1143 352)', P('M-40 -150H40Q40 -70 12 -58V-34H-12V-58Q-40 -70 -40 -150z', gd) + P('M-40 -150H-18Q-20 -80 -4 -60L-12 -58Q-40 -70 -40 -150z', '#fff', " opacity='.28'") + L('M-39 -136Q-74 -138 -66 -106Q-58 -82 -28 -82M39 -136Q74 -138 66 -106Q58 -82 28 -82', gd, 8) + R(-30, -34, 60, 14, gk, " rx='3'") + R(-40, -20, 80, 20, '#5a3a18', " rx='3'") + star(0, -112, 17, '#fff1c9', 5, .45))
    # شهادة ملفوفة
    o += G('translate(1290 372) rotate(-10)', R(-74, -16, 148, 32, '#fffdf6', " rx='16'") + C(-60, 0, 15, '#e6dcc2') + C(-60, 0, 8, '#c9bb98') + R(-4, -17, 18, 34, '#b3122b') + P('M0 15l-16 26l14 -3l8 10l6 -30zM10 15l18 24l-14 0l-6 10l-6 -28z', '#b3122b'))
    return o


def cr():
    b = R(0, 0, 240, 12, '#123a80') + R(0, 12, 240, 3, '#e3b04b')
    b += medal(40, 45, 1.05, '#b3122b', '#123a80') + medal(120, 45, 1.25, '#1f5fc0', '#f7f9fd') + medal(200, 45, 1.05, '#b3122b', '#123a80')
    b += P('M66 15Q80 40 94 15z', '#b3122b') + P('M146 15Q160 40 174 15z', '#b3122b') + P('M226 15Q240 40 254 15zM-14 15Q0 40 14 15z', '#1f5fc0')
    w('cr-top', (240, 84), b)
    b = R(0, 0, 44, 22, '#f7f9fd') + R(0, 0, 44, 2, '#123a80') + R(0, 20, 44, 2, '#123a80')
    for i, c in enumerate(('#1f5fc0', '#b3122b')):
        b += L('M' + 'L'.join('%s %s' % (n(x), n(11 + 6 * math.sin(2 * math.pi * x / 22 + i * math.pi))) for x in range(0, 45, 1)), c, 2.4)
    b += ''.join(C(x, 11, 2, '#e3b04b') for x in (5.5, 16.5, 27.5, 38.5))
    w('cr-band', (44, 22), b)
    for nm, c1, c2, o1 in (('cr-scene', '#8fb4ff', '#f0c25a', .5), ('cr-scene-l', '#123f91', '#b3122b', .48)):
        b = rosette(0, 420, 330, 12, c1, 1.3, o1) + rosette(0, 420, 190, 9, c2, 1.2, o1 * .8) + rosette(1600, 420, 330, 12, c1, 1.3, o1) + rosette(1600, 420, 190, 9, c2, 1.2, o1 * .8)
        w(nm, (1600, 420), b + hall(nm == 'cr-scene'))
    w('cr-rosea', (1600, 420), rosette(0, 420, 330, 12, '#8fb4ff', 1.3, .5) + rosette(1600, 420, 330, 12, '#8fb4ff', 1.3, .5))
    w('cr-rose', (560, 560), rosette(280, 280, 270, 16, '#9cc0ff', 1.2, .4, .3, 8) + rosette(280, 280, 170, 12, '#f0c25a', 1.2, .32, .34, 7) + rosette(280, 280, 80, 8, '#9cc0ff', 1.2, .36, .4, 6))
    # زاوية إطار الشهادة
    for nm, a, g in (('cr-frame-l', '#123a80', '#c08f2c'), ('cr-frame', '#6f9bf0', '#f0c25a')):
        b = ''
        for tr in ('', 'translate(120 0) scale(-1 1)', 'translate(0 120) scale(1 -1)', 'translate(120 120) scale(-1 -1)'):
            b += G(tr or 'scale(1)', L('M6 60V30Q6 6 30 6H60M12 60V34Q12 12 34 12H60', a, 2.2) + star(22, 22, 11, g, 8, .7) + C(22, 22, 4, a) + L('M34 20Q46 14 60 20M20 34Q14 46 20 60', g, 1.6))
        w(nm, (120, 120), b)


# ---------- رحلة وكشتة ----------
def tr():
    # النفود والخيمة والدارجو صور من محرك إنجاد (tr-*.webp)، وهنا الحبل والنجوم بس
    # حبل مبروم
    b = R(0, 0, 44, 22, '#3b2417') + ''.join(P('M%s 18Q%s 18 %s 11T%s 4H%sQ%s 4 %s 11T%s 18z' % tuple(n(v) for v in (x, x + 7, x + 9, x + 18, x + 26, x + 17, x + 15, x + 8)), '#e9c98c' if k % 2 else '#d3a65c') for k, x in enumerate((-22, -11, 0, 11, 22, 33)))
    b += R(0, 0, 44, 3.4, '#3b2417') + R(0, 18.6, 44, 3.4, '#3b2417')
    w('tr-band', (44, 22), b)
    w('tr-stars', (640, 360), stars(21, 15, 640, 360, '#ffe7c4'))


def df():
    """شريط السدو نفسه، لبطاقة «افتراضي» في قائمة الثيمات"""
    w('def-band', (44, 44), R(0, 0, 44, 44, '#8f1d1d') + P('M0 0h44L33 10 22 0 11 10zM0 44h44L33 34 22 44 11 34z', '#15132f') + P('M22 9L35 22 22 35 9 22z', '#f4e6cf') + P('M22 15l7 7-7 7-7-7z', '#c8432b') + P('M22 19l3 3-3 3-3-3z', '#f2a93b') + P('M0 14l8 8-8 8zM44 14l-8 8 8 8z', '#f2a93b'))
    b = P('M0 160Q300 40 640 140T1200 110T1600 150V420H0z', '#6b2f3f') + P('M0 240Q420 130 820 230T1600 200V420H0z', '#4a2140') + P('M0 330Q500 250 1000 320T1600 300V420H0z', '#241645')
    w('def-scene', (1600, 420), b)


if __name__ == '__main__':
    df()
    rm()
    wd()
    sc()
    cr()
    tr()
    print(sum(os.path.getsize(os.path.join(D, f)) for f in os.listdir(D) if f.endswith('.svg')), 'بايت')
