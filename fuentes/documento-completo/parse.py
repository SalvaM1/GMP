# python3 -I parse.py raw/*.json -> grids.json + dump.md
import json, sys, re, html
from html.parser import HTMLParser

class Grid(HTMLParser):
    def __init__(s):
        super().__init__(convert_charrefs=True)
        s.rows = []; s.cols = []; s.cell = None; s.fmt = []; s.svgdepth = 0; s.ta = None
    def newpara(s):
        if s.cell is not None: s.cell['paras'].append([])
    def add(s, t, b=None, i=None):
        if s.cell is None: return
        if not s.cell['paras']: s.cell['paras'].append([])
        bold = any(f == 'b' for f in s.fmt) if b is None else b
        it = any(f == 'i' for f in s.fmt) if i is None else i
        s.cell['paras'][-1].append([t, bold, it])
    def handle_starttag(s, tag, a):
        a = dict(a)
        if tag == 'col': s.cols.append(float(a.get('width', 0)))
        elif tag == 'tr': s.rows.append({'h': float(a.get('height', 0)), 'style': a.get('style', ''), 'cells': []})
        elif tag == 'td':
            s.cell = {'cs': int(a.get('colspan', 1)), 'rs': int(a.get('rowspan', 1)), 'style': a.get('style', ''), 'paras': [], 'objs': []}
            s.rows[-1]['cells'].append(s.cell)
        elif tag == 'svg': s.svgdepth += 1
        elif s.svgdepth and tag in ('rect',):
            if s.cell is not None:
                s.cell['objs'].append({'id': a.get('data-miro-id'), 'type': a.get('data-type', 'shape'), 'x': float(a.get('x', 0)), 'y': float(a.get('y', 0)), 'content': a.get('data-content')})
        elif s.svgdepth and tag.lower() == 'textarea':
            s.ta = {'id': a.get('data-miro-id'), 'type': 'textArea', 'x': float(a.get('x', 0)), 'y': float(a.get('y', 0)), 'content': ''}
        elif tag == 'br': s.newpara()
        elif tag in ('b', 'strong'): s.fmt.append('b')
        elif tag in ('i', 'em'): s.fmt.append('i')
        elif tag in ('u', 's', 'span', 'a'): s.fmt.append(tag)
        elif tag in ('p', 'li', 'div') and s.cell is not None and s.cell['paras'] and s.cell['paras'][-1]: s.newpara()
    def handle_startendtag(s, tag, a):
        if tag == 'td':
            s.handle_starttag(tag, a); s.cell = None
        elif tag == 'svg': pass
        else: s.handle_starttag(tag, a)
    def handle_endtag(s, tag):
        if tag == 'td': s.cell = None
        elif tag == 'svg': s.svgdepth -= 1
        elif tag.lower() == 'textarea' and s.ta:
            if s.cell is not None: s.cell['objs'].append(s.ta)
            s.ta = None
        elif tag in ('b', 'strong', 'i', 'em', 'u', 's', 'span', 'a'):
            if s.fmt: s.fmt.pop()
    def handle_data(s, d):
        if s.ta is not None: s.ta['content'] += d; return
        if s.svgdepth: return
        if d.strip() == '' and '\n' in d: return
        s.add(d)

def objtext(c):
    t = html.unescape(c or '')
    t = re.sub(r'<br\s*/?>|</p>\s*<p[^>]*>|</li>\s*<li[^>]*>', '\n', t)
    t = re.sub(r'<[^>]+>', '', t)
    return html.unescape(t).strip()

out = {}; comments = []
for f in sys.argv[1:]:
    svg = json.load(open(f))['svg']
    for m in re.finditer(r'<comment ([^>]*)>(.*?)</comment>', svg, re.S):
        comments.append({'attrs': m.group(1), 'body': m.group(2)})
    for m in re.finditer(r'<foreignObject id="m(\d+)"([^>]*)data-type="grid"[^>]*>(.*?)</foreignObject>', svg, re.S):
        gid, attrs, body = m.group(1), m.group(2), m.group(3)
        p = Grid(); p.feed(body)
        for r in p.rows:
            for c in r['cells']:
                c['paras'] = [[ [html.unescape(t), b, i] for t, b, i in para] for para in c['paras']]
                for o in c['objs']:
                    o['text'] = objtext(o['content'])
                    o.pop('content', None)
        xy = re.search(r'x="([\d.-]+)" y="([\d.-]+)" width="([\d.]+)" height="([\d.]+)"', attrs)
        out[gid] = {'cols': p.cols, 'rows': p.rows, 'box': xy.groups() if xy else None}
json.dump(out, open('grids.json', 'w'), ensure_ascii=False, indent=1)
json.dump(comments, open('comments.json', 'w'), ensure_ascii=False, indent=1)

def celltxt(c):
    t = '\n'.join(''.join(('**' + x + '**') if b else x for x, b, i in para) for para in c['paras'])
    for o in sorted(c['objs'], key=lambda o: (o['y'], o['x'])):
        t += f"\n[{o['type']}:{o['id']}] {o['text']}"
    return t
with open('dump.md', 'w') as w:
    for gid, g in out.items():
        w.write(f"\n\n######## GRID {gid} cols={len(g['cols'])} rows={len(g['rows'])}\n")
        for ri, r in enumerate(g['rows']):
            for ci, c in enumerate(r['cells']):
                w.write(f"--- r{ri} c{ci} cs{c['cs']} rs{c['rs']}\n{celltxt(c)}\n")
print({k: (len(v['cols']), len(v['rows'])) for k, v in out.items()}, len(comments))
