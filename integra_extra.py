import csv, os, re, json

# Integra le righe aggiunte a mano (stato vuoto) -> matched + categoria dedotta

def deduci_categoria(nome):
    n = nome.lower()
    if any(k in n for k in ['festuca', 'stipa', 'carex', 'pennisetum', 'miscanthus',
                             'calamagrostis', 'agave', 'aeonium', 'yucca', 'gramin',
                             'deschampsia', 'cortaderia', 'cortederia', 'hakonechloa',
                             'muhlenberg', 'eragrostis', 'panicum', 'pampas']):
        return 'Graminacee e struttura'
    if any(k in n for k in ['artemisia', 'salvia', 'thymo', 'timo', 'verbena', 'mentha',
                             'rosmarin', 'origan', 'lavand', 'erba', 'althae', 'althea']):
        return 'Aromatiche'
    if any(k in n for k in ['buddleja', 'buddleia', 'ballota', 'gazania', 'ligustrum',
                             'pittosporum', 'pitosforo', 'cornus', 'caragana', 'alyogyne',
                             'echium', 'hebe', 'hypericum', 'ilex']):
        return 'Arbusti e fioriture'
    if any(k in n for k in ['echeveria', 'escheveria', 'alocasia', 'dicentra', 'dietes',
                             'erysimum', 'erythrina', 'sedum', 'semper', 'delosperma']):
        return 'Arbusti e fioriture'
    return 'Arbusti e fioriture'

PATH = 'data/foto-mapping.csv'
rows = list(csv.DictReader(open(PATH, encoding='utf-8-sig'), delimiter=';'))

for r in rows:
    nome = r.get('nome_pianta', '').strip()
    if not nome:
        continue
    if r.get('stato', '').strip() == '':
        r['stato'] = 'matched'
        r['punteggio'] = '100'
        if not r.get('categoria', '').strip():
            r['categoria'] = deduci_categoria(nome)
        if not r.get('pagina', '').strip():
            r['pagina'] = '1'

header = ['nome_pianta', 'categoria', 'pagina', 'foto', 'punteggio', 'stato']
with open(PATH, 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.DictWriter(f, fieldnames=header, delimiter=';')
    w.writeheader()
    for r in rows:
        w.writerow({k: r.get(k, '') for k in header})

from collections import Counter
print('CSV normalizzato:', dict(Counter(r['stato'] for r in rows)))
print('totale righe:', len(rows))

