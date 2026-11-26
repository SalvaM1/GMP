# python3 -I toc.py TPI.pdf -> toc.json (páginas de cada título según el render)
import json, re, subprocess, sys
pdf = sys.argv[1]
n = int(re.search(r'Pages:\s+(\d+)', subprocess.run(['pdfinfo', pdf], capture_output=True, text=True).stdout).group(1))
norm = lambda s: re.sub(r'\s+', ' ', s).strip()
pages = [norm(subprocess.run(['pdftotext', '-f', str(i), '-l', str(i), pdf, '-'], capture_output=True, text=True).stdout) for i in range(1, n + 1)]
heads = json.load(open('heads.json'))
out = []; p = 2
for h in heads:
    key = norm(h['title'])[:40]
    for i in range(p, n):
        if key in pages[i]:
            p = i; out.append({'title': h['title'], 'level': h['level'], 'page': i + 1}); break
    else:
        out.append({'title': h['title'], 'level': h['level'], 'page': ''}); print('no encontrado:', h['title'])
json.dump(out, open('toc.json', 'w'), ensure_ascii=False, indent=1)
print(len(out), 'entradas;', n, 'páginas')
