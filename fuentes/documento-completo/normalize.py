# python3 -I normalize.py -> miro_doc.json (bloques de las matrices del Miro, texto sin modificar)
import json, re
G = json.load(open('grids.json'))
EXC = {'IoT', 'WhatsApp', 'DiDi'}
SPLITS = []

def split_glued(runs):
    """Miro exporta las listas sin separador entre ítems ('...picoReducir'); se restituye el salto de renglón."""
    chars = []
    for t, b, i in runs:
        for ch in t: chars.append((ch, b, i))
    s = ''.join(c for c, _, _ in chars)
    cuts = []
    for m in re.finditer(r'(?:(?<=[a-záéíóúñ.\)%:;])|(?<=[A-ZÁÉÍÓÚÑ]{3}))(?=[A-ZÁÉÍÓÚÑ][a-záéíóúñ])', s):
        k = m.start()
        w0 = re.search(r'\S*$', s[:k]).group(0); w1 = re.match(r'\S*', s[k:]).group(0)
        word = (w0 + w1).strip('.,;:()')
        if any(e in word for e in EXC): continue
        if len(s[:k].strip()) <= 4: continue          # rótulos como '4.' o 'F4:'
        cuts.append(k)
        SPLITS.append(s[max(0, k - 30):k] + ' ⏎ ' + s[k:k + 30])
    paras = []; start = 0
    for k in cuts + [len(s)]:
        seg = chars[start:k]; start = k
        out = []
        for c, b, i in seg:
            if out and out[-1][1] == b and out[-1][2] == i: out[-1][0] += c
            else: out.append([c, b, i])
        paras.append(out)
    return paras

def cell_paras(c):
    ps = []
    for p in c['paras']:
        p = [[t.replace('\xa0', ' '), b, i] for t, b, i in p]
        if not ''.join(t for t, _, _ in p).strip():
            ps.append([]); continue
        ps.extend(split_glued(p))
    while ps and not ps[-1]: ps.pop()
    while ps and not ps[0]: ps.pop(0)
    return ps

def text(c): return ' '.join(''.join(t for t, _, _ in p) for p in c['paras']).replace('\xa0', ' ').strip()

def grid_table(gid, drop=(), header_rows=(), label_cols=(), section_rows=(), merge_cols=True):
    g = G[gid]; ncol = len(g['cols'])
    # anclas con posición real (fila, columna) respetando rowspan/colspan
    occ = {}; anchors = []
    for ri, r in enumerate(g['rows']):
        ci = 0
        for c in r['cells']:
            while (ri, ci) in occ: ci += 1
            a = {'r': ri, 'c': ci, 'cs': c['cs'], 'rs': c['rs'], 'cell': c}
            anchors.append(a)
            for dr in range(c['rs']):
                for dc in range(c['cs']): occ[(ri + dr, ci + dc)] = a
            ci += c['cs']
    keep = [ri for ri in range(len(g['rows'])) if ri not in drop]
    rows_out = {ri: [] for ri in keep}
    for a in anchors:
        span = [ri for ri in range(a['r'], a['r'] + a['rs']) if ri in rows_out]
        if not span: continue
        a2 = dict(a); a2['r0'] = a['r']; a2['r'] = span[0]
        rows_out[span[0]].append(a2)
    keep = [ri for ri in keep if rows_out[ri]]          # filas que solo continúan un rowspan
    for ri in keep:
        for a in rows_out[ri]:
            a['rs'] = len([x for x in keep if a['r0'] <= x < a['r0'] + a['cell']['rs']])
    # columnas: fusiona las que nunca se separan
    edges = set([0, ncol])
    for ri in keep:
        for a in rows_out[ri]:
            edges.add(a['c']); edges.add(a['c'] + a['cs'])
    edges = sorted(edges) if merge_cols else list(range(ncol + 1))
    widths = [sum(g['cols'][edges[k]:edges[k + 1]]) for k in range(len(edges) - 1)]
    rows = []
    for ri in keep:
        cells = []
        for a in sorted(rows_out[ri], key=lambda x: x['c']):
            c0 = edges.index(a['c']); c1 = edges.index(a['c'] + a['cs'])
            role = 'body'
            if a['c'] in label_cols: role = 'label'
            if ri in header_rows: role = 'head'
            if ri in section_rows: role = 'section'
            cells.append({'c': c0, 'cs': c1 - c0, 'rs': a['rs'], 'role': role, 'paras': cell_paras(a['cell'])})
        rows.append({'cells': cells, 'orig': ri})
    return {'type': 'table', 'widths': widths, 'rows': rows, 'src': gid}

B = []
def H(level, t): B.append({'type': 'h' + str(level), 'text': t})
def P(t, italic=False, bold=False): B.append({'type': 'p', 'runs': [[t, bold, italic]]})
def IMG(n, label, where, h, landscape=False): B.append({'type': 'img', 'n': n, 'label': label, 'where': where, 'h': h})
def SEC(o): B.append({'type': 'section', 'orient': o})
def T(gid, **kw):
    tb = grid_table(gid, **kw); B.append(tb); return tb

# ---------- ETAPA 1 ----------
SEC('portrait')
H(1, 'Etapa 1 · Situación actual')
P('Esta etapa se desarrolla a través de las matrices indicadas:')
for t in ['1. DEFINICIÓN DE LA ORGANIZACIÓN BAJO ESTUDIO', '2. MAPA DE PROCESOS', '3. MOTIVACIONES DE LA ORGANIZACIÓN']:
    B.append({'type': 'li', 'list': 'plain', 'runs': [[t, False, False]]})
H(2, '1 ORGANIZACIÓN')
T('3458764680834753989', drop={0}, label_cols={0})
H(2, '2 MAPA Y OBJETIVOS')
IMG(1, 'Mapa de Procesos', 'Etapa 1, cuadro «2 MAPA Y OBJETIVOS» (el mapa con los procesos estratégicos, esenciales y de soporte)', 7.5)
B.append({'type': 'cap', 'runs': [['Figura 1. ', True, False], ['Mapa de Procesos. Proceso de Mejora Elegido: Gestionar el Servicio de Movilidad Urbana.', False, False]]})
H(3, 'Objetivos de procesos')
T('3458764680835686079', drop={0}, label_cols={0})
H(2, '3 Motivaciones de la organización')
T('3458764680836214230', drop={0}, header_rows={1}, label_cols={0})

# ---------- ETAPA 2 ----------
H(1, 'Etapa 2 · El proceso elegido')
H(2, '1 PROCESO · DEFINICIÓN DEL PROCESO ELEGIDO PARA LA MEJORA')
T('3458764682630046969', drop={0, 1, 23}, header_rows={6, 14}, label_cols={0})
H(3, 'SIPOC')
T('3458764682731294675', drop={0}, header_rows={1})
SEC('landscape')
H(2, 'Diagrama BPMN del proceso')
IMG(2, 'Diagrama BPMN del proceso «Gestionar el servicio de movilidad urbana»', 'Etapa 2, debajo del FODA: usar el BPMN corregido (el anterior está tachado con una X roja)', 12)
B.append({'type': 'cap', 'runs': [['Figura 2. ', True, False], ['Diagrama BPMN del proceso «Gestionar el servicio de movilidad urbana».', False, False]]})
t0 = text(G['3458764682730920106']['rows'][0]['cells'][1])
H(2, '2 GRUPOS DE INTERÉS DEL PROCESO (Stakeholders)')
P(t0.replace('GRUPOS DE INTERÉS DEL PROCESO (Stakeholders) ', '', 1), italic=True)
T('3458764682730920106', drop={0}, header_rows={1, 2}, label_cols={0})
H(2, '3 ANÁLISIS FODA DEL PROCESO')
P(text(G['3458764683368263620']['rows'][1]['cells'][0]))
T('3458764683368263620', drop={0, 1}, header_rows={2, 9}, label_cols={0})

# ---------- ETAPA 3 ----------
H(1, 'Etapa 3 · Perfil y propuesta de mejora')
H(2, '1 CAME - Perfil de la Mejora del proceso')
T('3458764684138380602', drop={0, 1}, header_rows={2}, label_cols={0})
H(2, '2 PROPUESTA DE MEJORA Y ALINEACIÓN ESTRATÉGICA')
P('¿Qué queremos hacer y a quién beneficia?', italic=True)
T('3458764684927411572', drop={0}, header_rows={1})

# ---------- ETAPA 4 ----------
H(1, 'Etapa 4 · Matriz 4: diseño, resultados y plan de mejora')
H(2, '1 DISEÑO OPERATIVO Y FACTIBILIDAD')
P(text(G['3458764689605971617']['rows'][0]['cells'][0]), bold=True)
P(text(G['3458764689605971617']['rows'][0]['cells'][1]))
T('3458764689605971617', drop={0}, header_rows={1}, label_cols={0})
r0 = G['3458764687524496802']['rows'][0]['cells'][1]['paras']
H(2, '2 ' + ''.join(t for t, _, _ in r0[0]))
for p in r0[1:]: P(''.join(t for t, _, _ in p), italic=True)
T('3458764687524496802', drop={0}, header_rows={1})
H(2, '3 PLAN DE MEJORA — Planificación de la implementación (Gantt)')
T('3458764689703306254', header_rows={0}, label_cols={0})
H(3, 'Diagrama de Gantt')
B.append(dict(grid_table('3458764689703494016', header_rows={0}, label_cols={0}), gantt=True))
SEC('portrait')
H(2, 'Convenciones y glosario de la Matriz 4')
sect = {ri for ri, r in enumerate(G['3458764689703846772']['rows']) if text(r['cells'][0]).startswith('──')}
T('3458764689703846772', header_rows={0}, label_cols={0}, section_rows=sect)

json.dump(B, open('miro_doc.json', 'w'), ensure_ascii=False, indent=1)
open('splits.txt', 'w').write('\n'.join(SPLITS))
print(len(B), 'bloques;', len(SPLITS), 'cortes de lista restituidos')
