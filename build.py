"""يبني الموقع من ملفات src/ وملف الهوية.

  python3 build.py                     # وتد: يكتب index.html و offline.html و sw.js و manifest.json هنا
  python3 build.py BRAND_DIR OUT_DIR   # هوية ثانية في مجلد خارجي

مجلد الهوية فيه:
  brand.json   الاسم والألوان والإعدادات (packMode: toggle يخلي الباقة الخاصة تنقفل وتنفتح،
               merge يدمج من الباقة keepPack فقط ويشيل الباقي)
  logo.webp    الشعار
  head.html    وسوم الوصف والمشاركة للصفحة الأونلاين (اختياري)
  questions.json  أسئلة إضافية أو تعديلات خاصة بالهوية (اختياري): {"q":[...],"override":{id:{...}},"exclude":[ids]}
  icons/       أي ملفات تنسخ مثل ما هي لمجلد الإخراج (اختياري)
"""
import base64
import hashlib
import html
import json
import os
import re
import shutil
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'src')
BRAND = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'brands', 'watad')
OUT = sys.argv[2] if len(sys.argv) > 2 else HERE

AR_RANGE = ('U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,'
            'U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC,U+102E0-102FB,U+10E60-10E7E,U+10EC2-10EC4,U+10EFC-10EFF,U+1EE00-1EEFF')
LAT_RANGE = ('U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,'
             'U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD')
FONTS = [('Readex Pro', 400, 'readex-pro-arabic-400-normal', AR_RANGE), ('Readex Pro', 600, 'readex-pro-arabic-600-normal', AR_RANGE),
         ('Readex Pro', 700, 'readex-pro-arabic-700-normal', AR_RANGE), ('Readex Pro', 400, 'readex-pro-latin-400-normal', LAT_RANGE),
         ('Readex Pro', 700, 'readex-pro-latin-700-normal', LAT_RANGE), ('Lalezar', 400, 'lalezar-arabic-400-normal', AR_RANGE),
         ('Lalezar', 400, 'lalezar-latin-400-normal', LAT_RANGE)]


def rd(p, mode='r'):
    with open(p, mode, **({} if 'b' in mode else {'encoding': 'utf-8'})) as f:
        return f.read()


ERRURL = 'https://o4512668607905792.ingest.de.sentry.io/api/4512668610003024/envelope/?sentry_version=7&sentry_key=bead5ac1a41a3187cc1b27f98236a686'


def errjs(br, built):
    """src/err.js: يرسل أخطاء الألعاب لحالها. لحاله في أول الصفحة عشان يمسك حتى خطأ فتح الموقع"""
    p = os.path.join(SRC, 'err.js')
    if not br.get('site') or not os.path.exists(p):
        return ''
    c = re.sub(r'^ ?/\*.*?\*/\n', '', rd(p), flags=re.S | re.M)
    for k, v in (('SITE', br['id']), ('HOST', br['site'].split('//')[1].strip('/')), ('REL', br['id'] + '@' + re.sub(r'(\d+)-(\d+)-(\d+) (\d+):(\d+)', r'\1\2\3-\4\5', built)), ('URL', ERRURL)):
        c = c.replace('@@%s@@' % k, v)
    return '<script>\n%s</script>\n' % c


def b64(p):
    return base64.b64encode(rd(p, 'rb')).decode()


def js(v):
    """JSON آمن داخل <script>"""
    return json.dumps(v, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')


BANKIDS = []
NOMC = {}


QCFONT = 'aref-ruqaa-arabic-700-normal.woff2'


def qimages():
    """صور الأسئلة والإجابات: src/qimg.json يربط رقم السؤال بصورة للسؤال (q) أو للجواب (a)"""
    p = os.path.join(SRC, 'qimg.json')
    if not os.path.exists(p):
        return {}, {}, [], set()
    d = json.loads(rd(p))
    pos = {qid: i for i, qid in enumerate(BANKIDS)}
    m = {}
    for qid, x in d.get('img', {}).items():
        if qid in pos:
            for f in (x.get('q'), x.get('a')):
                assert f is None or f.startswith('!') or os.path.exists(os.path.join(SRC, 'qimg', f)), ('صورة ناقصة', f)
            m[str(pos[qid])] = [x.get('q'), x.get('a')]
    for name, f in d.get('an', {}).items():  # صور لعبة «أين ذُكر في القرآن؟» حسب اسم الحيوان
        assert os.path.exists(os.path.join(SRC, 'qimg', f)), ('صورة ناقصة', f)
        m['an:' + name] = [f, None]
    # البطاقات المرسومة: "!رقم" يشير لبطاقة في cards = [القسم، النوع، بيانات…]
    cards = d.get('cards', [])
    need = set(f for x in m.values() for f in x if f and not f.startswith('!'))
    for x in m.values():
        for f in x:
            if f and f.startswith('!'):
                c = cards[int(f[1:])]
                if str(c[-1]).startswith('bg:'):
                    need.add(c[-1][3:])
                if c[1] == 'N' and c[3].startswith('f:'):
                    need.add(c[3].split(':')[1])
                elif c[1] == 'N' and c[3].startswith('e:'):
                    need |= set('em-%s.webp' % e for e in c[3][2:].split(','))
                elif c[1] == 'J':
                    need |= set(e.split(':')[0] for e in c[3].split(','))
                elif c[1] == 'F':
                    need |= set('flag-%s.svg' % e for e in c[2].split(',') if e != 'ussr')
    for f in need:
        assert os.path.exists(os.path.join(SRC, 'qimg', f)), ('صورة ناقصة', f)
    return m, d.get('credits', {}), cards, need


MIT = ('Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software. '
       'THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.')
LICU = {'GFDL': 'https://www.gnu.org/licenses/fdl-1.3.html', 'GFDL 1.2': 'https://www.gnu.org/licenses/old-licenses/fdl-1.2.html', 'FAL': 'https://artlibre.org/licence/lal/en/',
        'OGL v1.0': 'https://www.nationalarchives.gov.uk/doc/open-government-licence/version/1/', 'CC0': 'https://creativecommons.org/publicdomain/zero/1.0/',
        'Unsplash License': 'https://unsplash.com/license', 'Pixabay Content License': 'https://pixabay.com/service/license-summary/'}
# بطاقات من تصميم الموقع ونص المصحف والتفسير والرسمات الصغيرة: لها سطر واحد فوق، ما تحتاج سطر لكل ملف
OWNLIC = ('تصميم الموقع', 'نص القرآن الكريم', 'نص منشور للانتفاع', 'MIT', '-')


def licn(x):
    return 'CC ' + x if x.startswith('BY') else {'PD': 'ملكية عامة', 'Public domain': 'ملكية عامة'}.get(x, x)


def licurl(x):
    m = re.match(r'CC (BY(?:-NC)?(?:-SA)?) (\d\.\d)(?: (\w+))?$', x)
    return 'https://creativecommons.org/licenses/%s/%s/%s' % (m[1].lower(), m[2], m[3] + '/' if m[3] else '') if m else LICU.get(x)


def alink(u, t):
    return '<a href="%s" target="_blank" rel="noopener">%s</a>' % (html.escape(u), html.escape(t)) if u else html.escape(t)


def credits_text(online):
    """الخطوط ونص المصحف: تنكتب في صفحة المصادر، ولحالها في الملف اللي بدون نت لأنه ما فيه صور ولا سيارات"""
    c = json.loads(rd(os.path.join(SRC, 'credits.json')))
    return ('<h3>نص القرآن الكريم</h3><p>Tanzil Quran Text, Copyright (C) 2007-2026 Tanzil Project, %s: %s. رواية حفص بالرسم العثماني%s.</p>'
            '<h3>الخطوط</h3><p>كلها برخصة %s.</p><ul>%s</ul>') % (
        alink('https://creativecommons.org/licenses/by/3.0/', 'CC BY 3.0'), alink('https://tanzil.net', 'tanzil.net'),
        '، ويوصل للموقع من AlQuran Cloud و Quran.com' if online else '',
        alink('https://openfontlicense.org', 'SIL Open Font License 1.1'),
        ''.join('<li dir="ltr">%s: %s</li>' % (alink(f['u'], f['n']), html.escape(f['c'])) for f in c['fonts'] if online or not f.get('on')))


def credits_page(title, cr, used):
    """كل الحقوق في صفحة وحدة، توصل لها كلمة «المصادر» الصغيرة آخر الصفحة الأولى. رخص الصور والسيارات تشترط بقاء الأسماء هنا"""
    c = json.loads(rd(os.path.join(SRC, 'credits.json')))
    names = re.findall(r'[\[{,]\{?n:"([^"]+)",d:"', re.search(r'var NJMODELS=\[(.*?)\];', rd(os.path.join(SRC, 'app.js')), re.S)[1])
    miss = [n for n in names if n not in [x['n'] for x in c['cars']]]
    assert names and not miss, ('سيارة بدون سطر في src/credits.json', miss)
    lics = set(x['lic'] for x in c['cars'] if x.get('lic'))
    cars = ''
    for x in c['cars']:
        if x['n'] in names or x.get('for') in names:
            cars += '<tr><td>%s</td>%s</tr>' % (html.escape(x['n']), '<td dir="auto">%s</td><td dir="auto">%s</td><td>%s</td>' % (
                alink(x['u'], x['t']), html.escape(x['by']), html.escape(x['lic'])) if x.get('by') else '<td colspan="3">ملف مجاني من الإنترنت، واسم مصممه غير مسجّل عندنا</td>')
    anim = ''.join('<tr><td>%s</td><td dir="auto">%s</td><td dir="auto">%s</td><td>%s</td></tr>' % (html.escape(x['n']), alink(x['u'], x['t']), html.escape(x['by']), html.escape(x['lic'])) for x in c['anim'])
    lics.update(x['lic'] for x in c['anim'])
    rows = ''
    for f, x in sorted(cr.items()):
        if f in used and x.get('lic') not in OWNLIC:
            lics.add(licn(x['lic']))
            rows += '<tr><td dir="auto">%s</td><td dir="auto">%s</td><td>%s</td></tr>' % (
                html.escape(x.get('t', f).replace('_', ' ')), html.escape(x.get('by', '').strip() or 'غير مذكور في المصدر'), html.escape(licn(x['lic'])))
    snds = ''
    if c.get('themesnd'):
        lics.update(x['lic'] for x in c['themesnd'])
        snds = '<li>أصوات ثيم الزواج وشعار الهايلكس: %s (Freesound)</li>' % '، '.join('%s <span dir="ltr">%s</span> (%s)' % (alink(x['u'], x['t']), html.escape(x['by']), x['lic']) for x in c['themesnd'])
    texts = ' · '.join(alink(licurl(x), x) for x in sorted(lics) if licurl(x))
    return ('<!DOCTYPE html>\n<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">'
            '<title>المصادر - %s</title><style>:root{color-scheme:dark}body{font-family:system-ui,"Segoe UI",Tahoma,sans-serif;background:#14123f;color:#fbeed8;margin:0 auto;padding:20px 16px 60px;max-width:900px;line-height:1.7}'
            'h1{font-size:1.5rem;margin:0 0 4px}h2{font-size:1.15rem;margin:34px 0 6px}h3{font-size:1rem;margin:22px 0 2px}p{margin:4px 0 10px}a{color:#ffc45c}ul{margin:0;padding:0;list-style:none}'
            'table{border-collapse:collapse;width:100%%;font-size:.9rem}th,td{border-bottom:1px solid rgba(251,238,216,.2);padding:7px 6px;text-align:right;vertical-align:top;overflow-wrap:anywhere}.c td:first-child{overflow-wrap:normal}th{font-size:.82rem;color:#d9cde2}'
            '.mit{font-size:.72rem;color:#d9cde2;line-height:1.5}</style></head><body>'
            '<p><a href="../">رجوع إلى %s</a></p><h1>المصادر</h1><p>شكر لكل من شارك عمله. هنا أسماء أصحاب الصور والمجسمات والخطوط المستخدمة في الألعاب.</p>'
            '<h2>سيارات إنجاد وشعارات الأسر</h2><p>المجسمات معدّلة: مخففة، وتغيّرت ألوانها وبعض قطعها. نسختنا المعدلة من رابتر بنفس رخصتها.</p>'
            '<table class="c"><tr><th>السيارة</th><th>المجسم</th><th>المصمم</th><th>الرخصة</th></tr>%s</table>'
            '<h2>حيوانات شعارات الأسر</h2><p>المجسمات معدّلة: غيّرنا ألوانها وأجسامها وأضفنا لها الشعر وأزلنا ملامحها. وصور الشعارات المرسومة من مجسمات 0 A.D. بنفس رخصتها. بقية الحيوانات من رسمنا.</p>'
            '<table class="c"><tr><th>الحيوان</th><th>المجسم</th><th>المصمم</th><th>الرخصة</th></tr>%s</table>'
            '%s<h2>الأعلام والرسمات والخرائط والبرامج</h2><ul>%s<li>أجسام الرجال في إنجاد ومدينة الأسرة: MakeHuman (ملكية عامة)، وملابسهم من تصميمنا</li><li>حدود الخرائط: Natural Earth (ملكية عامة)</li><li>اللعب الجماعي: Firebase JS SDK, Copyright Google LLC, %s</li>%s</ul>'
            '<p>بطاقات التفسير من التفسير الميسر (مجمع الملك فهد لطباعة المصحف الشريف). بقية البطاقات المرسومة وصور الألعاب والأقسام من تصميم الموقع.</p>'
            '<h2>أصوات مدينة الأسرة وشعارات الأسر</h2><p>تسجيلات من freesound.org تركها أصحابها للجميع (%s)، وقصصناها ورتبناها.</p><ul>%s</ul>'
            '<h2>صور الأسئلة</h2><p>من ويكيميديا كومنز وفليكر وأنسبلاش وبيكساباي. الصور معدّلة بالقص والتصغير، والمعدّل من الصور اللي رخصتها فيها SA بنفس رخصتها.</p>'
            '<table><tr><th>الصورة</th><th>صاحبها</th><th>الرخصة</th></tr>%s</table>'
            '<h2>نصوص الرخص</h2><p dir="ltr">%s</p><p class="mit" dir="ltr">MIT License. %s</p></body></html>\n') % (
        html.escape(title), html.escape(title), cars, anim, credits_text(True).replace('<h3>', '<h2>').replace('</h3>', '</h2>'),
        ''.join('<li>%s، <span dir="ltr">%s</span> (MIT)</li>' % (alink(x['u'], x['n']), html.escape(x['c'])) for x in c['mit']),
        alink('https://www.apache.org/licenses/LICENSE-2.0', 'Apache License 2.0'), snds,
        alink('https://creativecommons.org/publicdomain/zero/1.0/', 'CC0 1.0'), ''.join('<li dir="ltr">%s: %s</li>' % (alink(x['u'], x['t']), html.escape(x['by'])) for x in c.get('snd', [])), rows, texts, html.escape(MIT, quote=False))


def questions(br):
    data = json.loads(rd(os.path.join(SRC, 'questions.json')))
    cats, rows = data['cats'], data['q']
    extra = os.path.join(BRAND, 'questions.json')
    ov, ex = {}, set()
    if os.path.exists(extra):
        e = json.loads(rd(extra))
        cats.update(e.get('cats', {}))
        ov, ex = e.get('override', {}), set(e.get('exclude', []))
        rows = rows + e.get('q', [])
    ids = [r['id'] for r in rows]
    assert len(ids) == len(set(ids)), 'معرّف سؤال مكرر'
    mode = br.get('packMode', 'toggle')
    keep = set(br.get('keepPack', []))
    bank, wrong, grp = [], {}, {}
    simf = os.path.join(SRC, 'similar.json')
    sim = {}
    if os.path.exists(simf):
        for n, g in enumerate(json.loads(rd(simf)), 1):
            for i in g:
                sim[i] = n
    for r in rows:
        if r['id'] in ex:
            continue
        r = dict(r, **ov.get(r['id'], {}))
        p = r.get('p')
        if mode == 'merge':
            if p == 'w' and r['id'] not in keep:
                continue
            p = None
        assert r['c'] in cats and r['l'] in (1, 2, 3) and r['q'] and r['a'], r
        assert len(r.get('w', [])) >= 3, ('يحتاج ٣ خيارات خاطئة', r['id'])
        BANKIDS.append(r['id'])
        bank.append([r['c'], r['q'], r['a'], r.get('x'), 'w' if p == 'w' else None, r['l'] * 200, 'd' if p == 'd' else None])
        wrong[r['q'] + '‖' + str(r['a']).strip()] = r['w']
        if r['id'] in sim:
            grp[len(bank) - 1] = sim[r['id']]
        if r.get('nomc'):
            NOMC[len(bank) - 1] = 1
    return cats, bank, wrong, grp


def games():
    """ألعاب كل وحدة في مجلدها: src/games/<اسم>/ فيه ملفات js و css، و facts.json للي أسئلتها معها (المصدر برابطه يبقى في الملف وما ينزل للصفحة)"""
    d = os.path.join(SRC, 'games')
    code, css = '', ''
    for g in sorted(os.listdir(d)) if os.path.isdir(d) else []:
        fp = os.path.join(d, g, 'facts.json')
        if os.path.exists(fp):
            rows = [[x['q'], x['a'], x.get('alt', []), x['w'], x['x'], x['s']] for x in json.loads(rd(fp))]
            code += 'var %sQ=%s;\n' % (g.upper(), js(rows))
        bp = os.path.join(d, g, 'bank.json')
        if os.path.exists(bp):  # أسئلة من بنك الموقع تصلح للعبة: [الرقم، ١ إذا سيرة وتاريخ، «#الوحدة» إذا الجواب رقم أو «=الجواب المختصر»]
            pos = {qid: i for i, qid in enumerate(BANKIDS)}
            rows = [[pos[x['id']], 1 if x['g'] == 'h' else 0] + (['#' + x['n']] if 'n' in x else ['=' + x['a']] if 'a' in x else []) for x in json.loads(rd(bp)) if x['id'] in pos]
            code += 'var %sB=%s;\n' % (g.upper(), js(rows))
        for f in sorted(os.listdir(os.path.join(d, g))):
            if f.endswith('.js'):
                code += rd(os.path.join(d, g, f)) + '\n'
            elif f.endswith('.css'):
                css += re.sub(r'/\*.*?\*/', '', rd(os.path.join(d, g, f)), flags=re.S) + '\n'
    return code, css


THD = os.path.join(SRC, 'themes')


def themesnd(code, online):
    """أصوات الثيمات (@@snd:اسم@@): ملف لحاله بالموقع ينزل وقت الحاجة، وداخل الملف نفسه في نسخة بدون نت"""
    def u(m):
        w = os.path.join(THD, m[1] + '.mp3')
        return 'themes/%s.mp3?v=%s' % (m[1], hashlib.sha1(rd(w, 'rb')).hexdigest()[:10]) if online else 'data:audio/mpeg;base64,' + b64(w)
    return re.sub(r'@@snd:([\w-]+)@@', u, code)


def themes(online):
    """ثيمات المناسبات: src/themes.css والرسمات من src/themes/*.svg داخل الملف نفسه.
    والصور الواقعية (*.webp) ملفات لحالها تنزل وقت اختيار ثيمها بس، وفي نسخة بدون نت تنحط داخل الملف"""
    c = re.sub(r'/\*.*?\*/', '', rd(os.path.join(SRC, 'themes.css')), flags=re.S)

    def svg(m):
        w = os.path.join(THD, m[1] + '.webp')
        if os.path.exists(w):
            return 'themes/%s.webp?v=%s' % (m[1], hashlib.sha1(rd(w, 'rb')).hexdigest()[:10]) if online else 'data:image/webp;base64,' + b64(w)
        return 'data:image/svg+xml,' + rd(os.path.join(SRC, 'themes', m[1] + '.svg')).replace('%', '%25').replace('#', '%23').replace('<', '%3C').replace('>', '%3E')
    return '\n' + re.sub(r'@@([\w-]+)@@', svg, c)


def light(path):
    """نسخة خفيفة واضحة من الغلاف تنحط داخل الصفحة نفسها فتطلع معها على طول، وبعدها تتبدل بالأصلية."""
    cache = path[:-5] + '.light'
    h = hashlib.sha1(rd(path, 'rb')).hexdigest()[:10]
    if os.path.exists(cache):
        old, data = rd(cache).split(' ', 1)
        if old == h:
            return data
    import io
    from PIL import Image
    im = Image.open(path).convert('RGB')
    w = 576 if path.endswith('_w.webp') else 360
    if im.width > w:
        im = im.resize((w, im.height * w // im.width), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, 'WEBP', quality=55, method=6)
    raw = min(buf.getvalue(), rd(path, 'rb'), key=len)
    data = 'data:image/webp;base64,' + base64.b64encode(raw).decode()
    with open(cache, 'w') as f:
        f.write(h + ' ' + data)
    return data


def build():
    br = json.loads(rd(os.path.join(BRAND, 'brand.json')))
    cats, bank, wrong, grp = questions(br)
    BR = {k: v for k, v in br.items() if k not in ('css', 'cssFrom', 'manifest', 'keepPack', 'packMode', 'cache')}
    BR['built'] = time.strftime('%Y-%m-%d %H:%M', time.gmtime(time.time() + 3 * 3600))
    BR['logo'] = 'data:image/webp;base64,' + b64(os.path.join(BRAND, 'logo.webp'))
    fonts = '\n'.join('@font-face{font-family:"%s";font-style:normal;font-display:swap;font-weight:%d;src:url(data:font/woff2;base64,%s) format("woff2");unicode-range:%s}'
                      % (fam, w, b64(os.path.join(SRC, 'fonts', f + '.woff2')), rng) for fam, w, f, rng in FONTS)
    # هوية وحدة للموقعين: "cssFrom" ياخذ تنسيق هوية ثانية بدون التعليقات
    shared = br.get('cssFrom')
    bcss = os.path.join(HERE, 'brands', shared, 'brand.css') if shared else os.path.join(BRAND, 'brand.css')
    css = '\n'.join([fonts, rd(os.path.join(SRC, 'style.css')), rd(os.path.join(SRC, 'theme.css')), br.get('css', ''), re.sub(r'/\*.*?\*/', '', rd(bcss), flags=re.S) if os.path.exists(bcss) else ''])
    app = rd(os.path.join(SRC, 'app.js'))
    pos = {qid: i for i, qid in enumerate(BANKIDS)}
    kf = os.path.join(SRC, 'kids.json')
    kids = {}
    if os.path.exists(kf):
        kd = json.loads(rd(kf))
        kids = {g: [pos[q] for q in kd.get(g, []) if q in pos] for g in ('w', 'o')}
    gjs, gcss = games()
    data = 'var CATN=%s;\nvar BANK=%s;\nvar WRONG=%s;\nvar QGRP=%s;\nvar NOMC=%s;\nvar KIDQ=%s;\nvar QIDS=%s;\n' % (js(cats), js(bank), js(wrong), js(grp), js(NOMC), js(kids), js(BANKIDS)) + gjs
    css += '\n' + gcss
    app = app.replace('/*@@DATA@@*/', data, 1)
    covd = os.path.join(SRC, 'covers')
    covids = sorted(f[:-5] for f in os.listdir(covd) if f.endswith('.webp')) if os.path.isdir(covd) else []
    catd = os.path.join(SRC, 'catimg')
    catids = sorted(f[:-5] for f in os.listdir(catd) if f.endswith('.webp')) if os.path.isdir(catd) else []
    qimg, qcred, qcards, qfiles = qimages()
    head_extra = os.path.join(BRAND, 'head.html')
    # ملفات تبقى مخزنة في الجهاز بين التحديثات (للعب بدون نت)، وكل ملف ببصمته عشان لو تغيّر يتحدّث
    assets = {}

    def fh(path):
        return hashlib.sha1(rd(path, 'rb')).hexdigest()[:10]
    for name in ('enjad3d.js', 'madina3d.js'):
        if os.path.exists(os.path.join(SRC, name)):
            assets[name] = fh(os.path.join(SRC, name))
    if br.get('fb') and os.path.exists(os.path.join(SRC, 'fbsdk.js')):
        assets['fbsdk.js'] = fh(os.path.join(SRC, 'fbsdk.js'))
    for k in covids:
        assets['covers/%s.webp' % k] = fh(os.path.join(covd, k + '.webp'))
    for k in catids:
        assets['catimg/%s.webp' % k] = fh(os.path.join(catd, k + '.webp'))
    crd = os.path.join(SRC, 'crests')  # شعارات الأسر المجسّمة
    crids = sorted(f[:-5] for f in os.listdir(crd) if f.endswith('.webp')) if os.path.isdir(crd) else []
    for k in crids:
        assets['crests/%s.webp' % k] = fh(os.path.join(crd, k + '.webp'))
    snf = os.path.join(SRC, 'soon', 'flap.webp')  # ستارة ألعاب «قريبًا»
    assets['soon/flap.webp'] = fh(snf)
    crsd = os.path.join(crd, 'snd')  # أصوات الشعارات
    crsn = sorted(f[:-4] for f in os.listdir(crsd) if f.endswith('.mp3')) if os.path.isdir(crsd) else []
    for k in crsn:
        assets['crests/%s.mp3' % k] = fh(os.path.join(crsd, k + '.mp3'))
    thids = sorted(f for f in os.listdir(THD) if f.endswith(('.webp', '.mp3')))
    for f in thids:
        assets['themes/' + f] = fh(os.path.join(THD, f))
    qcjs = 'var QCARD=%s;\n%s\n%s\nif(window.qCardUp)qCardUp();\n' % (js(qcards), rd(os.path.join(SRC, 'qgeo.js')), rd(os.path.join(SRC, 'qcard.js'))) if qcards else ''
    if qcards:
        assets['qcards.js'] = hashlib.sha1(qcjs.encode()).hexdigest()[:10]
        assets['qcard.woff2'] = fh(os.path.join(SRC, 'fonts', QCFONT))
    for f in sorted(qfiles):
        assets['qimg/' + f] = fh(os.path.join(SRC, 'qimg', f))
    cpage = credits_page(br['title'], qcred, qfiles)
    assets['qimg/credits.html'] = hashlib.sha1(cpage.encode()).hexdigest()[:10]  # تتخزن مع الصور عشان «المصادر» تفتح بدون نت
    carsd = os.path.join(SRC, 'enjad3d', 'cars')
    if os.path.isdir(carsd):
        for f in sorted(os.listdir(carsd)):
            if os.path.isfile(os.path.join(carsd, f)):
                assets['enjad-cars2/' + f] = fh(os.path.join(carsd, f))
    madd = os.path.join(SRC, 'madina3d', 'files')  # أشخاص مدينة الأسرة وأصواتها. لو تغيّر شكل الملفات يتغيّر رقم المجلد (هنا وفي main.js)
    if os.path.isdir(madd):
        for f in sorted(os.listdir(madd)):
            assets['madina1/' + f] = fh(os.path.join(madd, f))
    must = [n for n in ('enjad3d.js', 'madina3d.js', 'qcards.js', 'qcard.woff2') if n in assets]
    offa = {'v': hashlib.sha1(json.dumps(assets, sort_keys=True).encode()).hexdigest()[:10], 'a': sorted(assets),
            'c': '%s-assets' % br.get('cache', br['id'])}
    ef = os.path.join(OUT, 'edits.json')
    pube = 'var PUBE=%s;\n' % js(json.loads(rd(ef))) if os.path.exists(ef) else ''
    covt = {k: light(os.path.join(covd, k + '.webp')) for k in covids}
    pages = {}
    for name, online in (('index.html', True), ('offline.html', False)):
        covmap = {k: ('covers/%s.webp?v=%s' % (k, assets['covers/%s.webp' % k]) if online else 'data:image/webp;base64,' + b64(os.path.join(covd, k + '.webp'))) for k in covids}
        catmap = {chr(int(k[1:], 16)): ('catimg/%s.webp' % k if online else 'data:image/webp;base64,' + b64(os.path.join(catd, k + '.webp'))) for k in catids}
        crmap = {k: ('crests/%s.webp?v=%s' % (k, assets['crests/%s.webp' % k]) if online else 'data:image/webp;base64,' + b64(os.path.join(crd, k + '.webp'))) for k in crids if online or not k.startswith('a-')}  # لوحات الحركة للموقع بس
        body = ('var OFFA=%s;\nvar COVT=%s;\n' % (js(offa), js(covt)) if online else '') + pube + 'var QIMG=%s;\n' % js(qimg if online else {}) + 'var CATIMG=%s;\n' % js(catmap) + 'var COVER=%s;\n' % js(covmap) + 'var CREST=%s;\n' % js(crmap) + 'var CRSND=%s;\n' % js({k: 'crests/%s.mp3?v=%s' % (k, assets['crests/%s.mp3' % k]) for k in crsn} if online else {}) + 'var SNF=%s;\n' % js('soon/flap.webp?v=' + assets['soon/flap.webp'] if online else 'data:image/webp;base64,' + b64(snf)) + 'var BR=%s;\n' % js(BR) + ('' if online else 'var SRCT=%s;\n' % js(credits_text(False)) + 'window.QURAN_INLINE=%s;\n' % rd(os.path.join(SRC, 'quran.json')).replace('</', '<\\/')) + themesnd(app, online).replace('/*@@ONLINE@@*/', rd(os.path.join(SRC, 'online.js' if online else 'offline-stub.js')), 1)
        meta = ''
        if online:
            meta = (rd(head_extra) if os.path.exists(head_extra) else '') + \
                '<link rel="manifest" href="manifest.json">\n<meta name="theme-color" content="#070a0d">\n<link rel="apple-touch-icon" href="icon-192.png">\n'
        pages[name] = ('<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n<meta charset="utf-8">\n'
                       '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
                       '<title>%s</title>\n'
                       '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
                       '<link href="https://fonts.googleapis.com/css2?family=Amiri+Quran&display=swap" rel="stylesheet" media="print" onload="this.media=\'all\'">\n%s'
                       '<style>%s</style>\n</head>\n<body>\n<div class="wrap" id="app"></div>\n%s<script>\n%s</script>%s\n</body>\n</html>\n'
                       ) % (br['title'], meta, css + themes(online) + ('\n@font-face{font-family:"Aref Ruqaa";font-weight:700;font-display:swap;src:url(qcard.woff2) format("woff2")}' if online and qcards else ''), errjs(br, BR['built']) if online else '', body,
                            '\n<script async src="qcards.js?v=%s"></script>' % assets['qcards.js'] if online and qcards else '')
    os.makedirs(OUT, exist_ok=True)
    for name, html in pages.items():
        with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f:
            f.write(html)
    ver = hashlib.sha1(pages['index.html'].encode()).hexdigest()[:10]
    with open(os.path.join(OUT, 'sw.js'), 'w', encoding='utf-8') as f:
        f.write(rd(os.path.join(SRC, 'sw.js')).replace('__CACHE__', '%s-%s' % (br.get('cache', br['id']), ver))
                .replace('__ACACHE__', offa['c']).replace('__ASSETS__', js(assets)).replace('__MUST__', js(must)))
    man = dict(br.get('manifest', {}), start_url='./', scope='./', display='standalone', dir='rtl', lang='ar',
               background_color='#070a0d', theme_color='#070a0d',
               icons=[{'src': 'icon-192.png', 'sizes': '192x192', 'type': 'image/png'}, {'src': 'icon-512.png', 'sizes': '512x512', 'type': 'image/png'}])
    with open(os.path.join(OUT, 'manifest.json'), 'w', encoding='utf-8') as f:
        json.dump(man, f, ensure_ascii=False)
    shutil.copy(os.path.join(SRC, 'quran.json'), os.path.join(OUT, 'quran.json'))
    if os.path.exists(os.path.join(SRC, 'enjad3d.js')):
        shutil.copy(os.path.join(SRC, 'enjad3d.js'), os.path.join(OUT, 'enjad3d.js'))
    if br.get('fb') and os.path.exists(os.path.join(SRC, 'fbsdk.js')):
        shutil.copy(os.path.join(SRC, 'fbsdk.js'), os.path.join(OUT, 'fbsdk.js'))  # مكتبة فاير بيس للعب الجماعي
    if os.path.exists(os.path.join(SRC, 'madina3d.js')):
        shutil.copy(os.path.join(SRC, 'madina3d.js'), os.path.join(OUT, 'madina3d.js'))
    if os.path.isdir(madd):
        shutil.copytree(madd, os.path.join(OUT, 'madina1'), dirs_exist_ok=True)
    cd = os.path.join(SRC, 'enjad3d', 'cars')
    if os.path.isdir(cd):
        shutil.copytree(cd, os.path.join(OUT, 'enjad-cars2'), dirs_exist_ok=True)
        old = os.path.join(SRC, 'enjad3d', 'cars-old')  # للي عنده محرك اللعبة القديم مخزن: ياخذ ملفاته القديمة لين يتحدّث
        if os.path.isdir(old):
            shutil.copytree(old, os.path.join(OUT, 'enjad-cars'), dirs_exist_ok=True)
    if qcards:
        with open(os.path.join(OUT, 'qcards.js'), 'w', encoding='utf-8') as f:
            f.write(qcjs)
        shutil.copy(os.path.join(SRC, 'fonts', QCFONT), os.path.join(OUT, 'qcard.woff2'))
    qd = os.path.join(OUT, 'qimg')
    os.makedirs(qd, exist_ok=True)
    for f in qfiles:
        shutil.copy(os.path.join(SRC, 'qimg', f), os.path.join(qd, f))
    with open(os.path.join(qd, 'credits.html'), 'w', encoding='utf-8') as f:
        f.write(cpage)
    if catids:
        os.makedirs(os.path.join(OUT, 'catimg'), exist_ok=True)
        for k in catids:
            shutil.copy(os.path.join(catd, k + '.webp'), os.path.join(OUT, 'catimg', k + '.webp'))
    if covids:
        os.makedirs(os.path.join(OUT, 'covers'), exist_ok=True)
        for k in covids:
            shutil.copy(os.path.join(covd, k + '.webp'), os.path.join(OUT, 'covers', k + '.webp'))
    if crids:
        os.makedirs(os.path.join(OUT, 'crests'), exist_ok=True)
        for k in crids:
            shutil.copy(os.path.join(crd, k + '.webp'), os.path.join(OUT, 'crests', k + '.webp'))
        for k in crsn:
            shutil.copy(os.path.join(crsd, k + '.mp3'), os.path.join(OUT, 'crests', k + '.mp3'))
    os.makedirs(os.path.join(OUT, 'soon'), exist_ok=True)
    shutil.copy(snf, os.path.join(OUT, 'soon', 'flap.webp'))
    shutil.rmtree(os.path.join(OUT, 'themes'), ignore_errors=True)
    os.makedirs(os.path.join(OUT, 'themes'))
    for f in thids:
        shutil.copy(os.path.join(THD, f), os.path.join(OUT, 'themes', f))
    icons = os.path.join(BRAND, 'icons')
    if os.path.isdir(icons):
        for fn in os.listdir(icons):
            shutil.copy(os.path.join(icons, fn), os.path.join(OUT, fn))
    print('%s: %d سؤال، %s' % (br['name'], len(bank), OUT))


if __name__ == '__main__':
    build()
