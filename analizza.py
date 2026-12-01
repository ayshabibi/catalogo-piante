import csv, json, re

rows = list(csv.DictReader(open('data/foto-mapping.csv', encoding='utf-8-sig'), delimiter=';'))
content = open('app.js', encoding='utf-8').read()

gp = re.compile(r'\{\s*category:\s*"([^"]+)",\s*page:\s*(\d+),\s*names:\s*\[(.*?)\]\s*\}', re.DOTALL)
old_names = []
old_meta = []
for cat, page, nb in gp.findall(content):
    for n in re.findall(r'"((?:[^"\\]|\\.)*)"', nb):
        old_names.append(n)
        old_meta.append((cat, int(page)))

print('nomi vecchi in app.js:', len(old_names))
print('righe CSV:', len(rows))

old_to_new = {}
for i, r in enumerate(rows):
    if i < len(old_names):
        old_to_new[old_names[i]] = r['nome_pianta']

js = json.load(open('data/piante.json', encoding='utf-8'))
print('record in piante.json:', len(js))
print()
print('--- Mappatura vecchio -> nuovo (piante con dati botanici) ---')
for rec in js:
    old = rec['display_name']
    new = old_to_new.get(old, old)
    changed = ' <== RINOMINATA' if new != old else ''
    print(f"  {old!r} -> {new!r}{changed}")

print()
print('--- plantPhotos: vecchio -> nuovo ---')
m = re.search(r'const plantPhotos = \{(.*?)\};', content, re.DOTALL)
js_photos = dict(re.findall(r'"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"', m.group(1)))
for old, path in js_photos.items():
    new = old_to_new.get(old, old)
    print(f"  {old!r} -> {new!r}  [{path}]")
