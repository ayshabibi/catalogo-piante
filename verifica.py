import re, os, json, csv

c = open('app.js', encoding='utf-8').read()
m = re.search(r'const plantPhotos = \{(.*?)\};', c, re.DOTALL)
photos_js = dict(re.findall(r'"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"', m.group(1)))
missing_js = [v for v in photos_js.values() if not os.path.exists(v)]
print('app.js plantPhotos:', len(photos_js), '| file mancanti:', len(missing_js))

js = json.load(open('data/piante.json', encoding='utf-8'))
print('piante.json:', len(js), 'record')

rows_csv = list(csv.DictReader(open('data/piante.csv', encoding='utf-8-sig'), delimiter=';'))
print('piante.csv:', len(rows_csv), 'righe')

rows_map = list(csv.DictReader(open('data/foto-mapping.csv', encoding='utf-8-sig'), delimiter=';'))
nomi_map = {r['nome_pianta'] for r in rows_map if r['nome_pianta'].strip()}
print('foto-mapping.csv:', len(nomi_map), 'nomi pianta')

nomi_json = {r['display_name'] for r in js}
nomi_csv = {r['Nome catalogo'] for r in rows_csv}
print()
print('coerenza nomi:')
print('  foto-mapping -> piante.json mancanti:', len(nomi_map - nomi_json))
print('  foto-mapping -> piante.csv mancanti:', len(nomi_map - nomi_csv))
print('  piante.json -> piante.csv mancanti:', len(nomi_json - nomi_csv))
