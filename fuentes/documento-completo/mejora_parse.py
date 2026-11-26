# python3 -I mejora_parse.py <pdf> -> mejora.json (bloques del documento de mejora, páginas 4 a 18)
import sys, re, json, html, subprocess, pdfplumber
PDF = sys.argv[1]
FIRST, LAST = 4, 18
TOP, BOT = 70, 785

xml = subprocess.run(['pdftotext', '-bbox-layout', '-f', str(FIRST), '-l', str(LAST), PDF, '-'], capture_output=True, text=True).stdout
pages_xml = re.findall(r'<page[^>]*>(.*?)</page>', xml, re.S)
num = lambda a, k: float(re.search(k + r'="([\d.]+)"', a).group(1))

def close(a, b, t=2.5): return abs(a - b) <= t

pdf = pdfplumber.open(PDF)
blocks = []

def lead_bold(text):
    m = re.match(r'(Propuesta de valor \d \(PV\d\): [^,(]+?)(?=,| \()', text)
    if m: return m.end()
    m = re.match(r'[^.:]{3,70}?\.(?= )', text)
    return m.end() if m else 0

for pi, pxml in enumerate(pages_xml):
    pno = FIRST + pi
    pg = pdf.pages[pno - 1]
    pw = pg.extract_words(extra_attrs=['fontname', 'size'])
    def font_at(x, y):
        best = None; bd = 9e9
        for w in pw:
            d = abs(w['x0'] - x) + abs(w['top'] - y)
            if d < bd: bd, best = d, w
        if not best or bd > 8: return ('?', 0)
        return (best['fontname'].split('+')[-1], round(best['size'], 1))
    lines = []
    for la, lb in re.findall(r'<line ([^>]*)>(.*?)</line>', pxml, re.S):
        words = [(num(a, 'xMin'), num(a, 'yMin'), num(a, 'xMax'), num(a, 'yMax'), html.unescape(t)) for a, t in re.findall(r'<word ([^>]*)>(.*?)</word>', lb, re.S)]
        words = [w for w in words if not re.fullmatch(r'@@k\d+@@', w[4])]
        if not words: continue
        y0 = min(w[1] for w in words); y1 = max(w[3] for w in words)
        if y0 < TOP or y0 > BOT: continue
        lines.append({'x0': min(w[0] for w in words), 'x1': max(w[2] for w in words), 'y0': y0, 'y1': y1, 'words': words})
    lines.sort(key=lambda l: (round(l['y0']), l['x0']))
    # merge lines on same baseline (bbox-layout splits columns into separate lines)
    # tables
    fills = [r for r in pg.rects if r['height'] > 15 and r.get('non_stroking_color') and len(r['non_stroking_color']) == 3 and close(r['non_stroking_color'][0], 0.9137, 0.01) and close(r['non_stroking_color'][2], 0.9725, 0.01)]
    heads = {}
    for r in fills: heads.setdefault(round(r['top']), []).append(r)
    tables = []
    hz = [e for e in pg.edges if e['orientation'] == 'h' and e['width'] > 20]
    for ht, rs in sorted(heads.items()):
        rs.sort(key=lambda r: r['x0'])
        cols = [r['x0'] for r in rs] + [rs[-1]['x1']]
        tx0, tx1, hb = cols[0], cols[-1], max(r['bottom'] for r in rs)
        # first non-table line below header (body font): ends the table
        stop = BOT + 20
        for l in lines:
            if l['y0'] > hb and (l['x0'] < tx0 - 3 or font_at(l['x0'], l['y0'])[1] >= 9.5):
                stop = l['y0']; break
        tops = sorted(set(round(e['top'], 1) for e in hz if e['x0'] >= tx0 - 3 and e['x1'] <= tx1 + 3 and hb - 3 <= e['top'] <= stop))
        R = []
        for t in tops:
            if not R or t - R[-1] > 3: R.append(t)
        if not R or R[0] > hb + 3: R.insert(0, hb)
        tables.append({'top': ht, 'hb': hb, 'cols': cols, 'R': R, 'x0': tx0, 'x1': tx1, 'bottom': R[-1]})
    used = set()
    items = []  # (y, block)
    for t in tables:
        def cell_of(x):
            for i in range(len(t['cols']) - 1):
                if x < t['cols'][i + 1] - 1: return i
            return len(t['cols']) - 2
        nc = len(t['cols']) - 1
        head = [''] * nc
        rows = [[[] for _ in range(nc)] for _ in range(len(t['R']) - 1)]
        for li, l in enumerate(lines):
            if l['x0'] < t['x0'] - 3 or l['y0'] < t['top'] - 2 or l['y0'] > t['bottom']: continue
            used.add(li)
            for w in l['words']:
                c = cell_of(w[0])
                if w[1] < t['hb']:
                    head[c] = (head[c] + ' ' + w[4]).strip()
                else:
                    for ri in range(len(t['R']) - 1):
                        if t['R'][ri] - 1 <= w[1] < t['R'][ri + 1]:
                            f = font_at(w[0], w[1])[0]
                            rows[ri][c].append((w[1], w[0], w[4], 'Bold' in f or 'SemiBold' in f)); break
        body = []
        for r in rows:
            cells = []
            for c in r:
                c.sort()
                txt = ' '.join(x[2] for x in c)
                bold = bool(c) and sum(x[3] for x in c) > len(c) / 2
                cells.append({'t': txt, 'b': bold})
            if any(x['t'] for x in cells): body.append(cells)
        widths = [t['cols'][i + 1] - t['cols'][i] for i in range(nc)]
        items.append((t['top'], {'type': 'table', 'head': head, 'rows': body, 'widths': widths, 'page': pno}))
    # small marker shapes (bullets) at x 64..76
    marks = [r for r in pg.rects + pg.curves if r['width'] < 7 and r['height'] < 7 and 60 < r['x0'] < 78]
    for li, l in enumerate(lines):
        if li in used: continue
        f, s = font_at(l['x0'], l['y0'])
        text = ' '.join(w[4] for w in l['words'])
        kind = 'p'
        if s >= 18: kind = 'h1'
        elif 13 <= s < 15: kind = 'h2'
        elif 'Bold' in f and 10 <= s < 11.5: kind = 'h3'
        elif 9.4 <= s < 10 and 'Inter' in f: kind = 'cap'
        elif s < 9.4 and 'Lora' not in f and not re.match(r'^\d+\.$', l['words'][0][4]): kind = 'fig'
        marker = None
        if kind == 'p' and re.match(r'^\d+\.$', l['words'][0][4]) and l['x0'] < 72:
            marker = 'num'; text = ' '.join(w[4] for w in l['words'][1:])
        elif kind == 'p' and any(m['top'] - 2 <= l['y0'] + 6 <= m['bottom'] + 6 and m['top'] >= l['y0'] - 4 for m in marks) and l['x0'] > 72:
            marker = 'bul'
        items.append((l['y0'], {'type': kind, 'text': text, 'x0': l['x0'], 'y0': l['y0'], 'y1': l['y1'], 'marker': marker, 'page': pno}))
    items.sort(key=lambda it: it[0])
    blocks += [b for _, b in items]

# assemble paragraphs / list items
out = []
for b in blocks:
    if b['type'] == 'table':
        if b['head'] and 'HCV' in ' '.join(b['head']) and not b['rows']:
            out.append({'type': 'formula', 'page': b['page']}); continue
        if out and out[-1]['type'] == 'table' and len(out[-1]['head']) == len(b['head']) and b['page'] == out[-1]['page'] + 1:
            out[-1]['rows'] += b['rows']  # table continued on next page
        else:
            out.append(b)
        continue
    if b['page'] == 11 and b['text'].startswith('Figura 1.'): b['type'] = 'cap'
    if b['type'] == 'fig' and b['page'] == 11 and out and out[-1]['type'] == 'figure': continue
    if b['type'] == 'fig' and b['page'] == 11:
        out.append({'type': 'figure', 'page': 11, 'y1': b['y1']}); continue
    if b['type'] in ('h1', 'h2', 'h3', 'cap', 'fig'):
        if out and out[-1]['type'] == b['type'] and b['type'] in ('h1', 'cap', 'fig') and b['page'] == out[-1]['page'] and b['y0'] - out[-1]['y1'] < 8:
            out[-1]['text'] += ' ' + b['text']; out[-1]['y1'] = b['y1']
        else:
            out.append({'type': b['type'], 'text': b['text'], 'page': b['page'], 'y1': b['y1']})
        continue
    # body line
    if b['marker']:
        out.append({'type': 'li', 'list': b['marker'], 'text': b['text'], 'page': b['page'], 'y1': b['y1'], 'x0': b['x0']})
        continue
    prev = out[-1] if out else None
    cont = prev and prev['type'] in ('p', 'li') and (
        (prev['page'] == b['page'] and b['y0'] - prev['y1'] < 7) or (prev['page'] != b['page'] and b['y0'] < 140))
    if cont and prev['type'] == 'li' and b['x0'] < prev.get('x0', 0) - 4: cont = False
    if cont:
        prev['text'] += ' ' + b['text']; prev['y1'] = b['y1']; prev['page'] = b['page']
    else:
        out.append({'type': 'p', 'text': b['text'], 'page': b['page'], 'y1': b['y1']})
for o in out:
    if o['type'] == 'li':
        o['bold'] = lead_bold(o['text'])
    for k in ('y1', 'x0'): o.pop(k, None)
json.dump(out, open('mejora.json', 'w'), ensure_ascii=False, indent=1)
for o in out:
    if o['type'] == 'table': print(f"[TABLE p{o['page']}] {o['head']} rows={len(o['rows'])}")
    else: print(f"[{o['type']}{'/'+o['list'] if o.get('list') else ''} p{o['page']}] {o.get('text','')[:110]}")
