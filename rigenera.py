#!/usr/bin/env python3
"""
Rigenera app.js (plantGroups + plantPhotos) e data/piante.json
direttamente da data/foto-mapping.csv (fonte di verita).

Regole:
  - foto applicate SOLO dove stato == 'matched' (prefisso catalogo-piante-foto/)
  - nomi, categorie, pagine presi dal CSV
  - piante.json: riallinea display_name e aggiunge le nuove piante
"""

import csv
import json
import os
import re

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(SCRIPT_DIR, "data")
FOTO_PREFIX = "catalogo-piante-foto/"

rows = list(csv.DictReader(open(os.path.join(DATA_DIR, "foto-mapping.csv"), encoding="utf-8-sig"), delimiter=";"))

# plantGroups: raggruppa per (categoria, pagina) in ordine di apparizione
seen = {}
group_order = []
for r in rows:
    cat = r["categoria"].strip()
    page = r["pagina"].strip()
    nome = r["nome_pianta"].strip()
    if not nome.strip():
        continue
    if not cat:
        raise ValueError(f"Categoria vuota per {nome}")
    key = (cat, page)
    if key not in seen:
        seen[key] = []
        group_order.append(key)
    seen[key].append(nome)

# plantPhotos: solo matched con foto
plant_photos = {}
for r in rows:
    if r["stato"].strip() == "matched" and r["foto"].strip():
        plant_photos[r["nome_pianta"].strip()] = FOTO_PREFIX + r["foto"].strip()


def js_str(s):
    return '"' + s.replace("\\", "\\\\").replace('"', '\\"') + '"'


def build_groups():
    parts = []
    for key in group_order:
        cat, page = key
        names = seen[key]
        page_value = page if page.isdigit() else js_str(page)
        parts.append(
            "  {\n    category: %s,\n    page: %s,\n    names: [\n      %s\n    ]\n  }" % (
                js_str(cat), page_value,
                ",\n      ".join(js_str(n) for n in names),
            )
        )
    return "[\n" + ",\n".join(parts) + "\n]"


groups_text = build_groups()

photos_text = "{\n" + ",\n".join(
    f"  {js_str(k)}: {js_str(v)}" for k, v in plant_photos.items()
) + "\n}"

# rappresentative: nomi di genere in maiuscolo o generici
rep = set()
for r in rows:
    n = r["nome_pianta"].strip()
    if r["stato"].strip() == "matched":
        try:
            if float(r["punteggio"]) < 100:
                rep.add(n)
        except (TypeError, ValueError):
            pass
        if n.isupper() or len(n.split()) == 1:
            rep.add(n)

rep_text = "new Set([\n" + ",\n".join(f"  {js_str(r)}" for r in sorted(rep)) + "\n])"

content = open(os.path.join(SCRIPT_DIR, "app.js"), encoding="utf-8").read()
content, groups_count = re.subn(r"const plantGroups = \[.*?\];", "const plantGroups = " + groups_text + ";", content, count=1, flags=re.DOTALL)
content, photos_count = re.subn(r"const plantPhotos = \{.*?\};", "const plantPhotos = " + photos_text + ";", content, count=1, flags=re.DOTALL)
content, representative_count = re.subn(r"const representativePhotoNames = new Set\(\[.*?\]\);", "const representativePhotoNames = " + rep_text + ";", content, count=1, flags=re.DOTALL)
if not (groups_count and photos_count and representative_count):
    raise RuntimeError("Una sezione generata di app.js non è stata trovata")
open(os.path.join(SCRIPT_DIR, "app.js"), "w", encoding="utf-8").write(content)

index_path = os.path.join(SCRIPT_DIR, "index.html")
index_content = open(index_path, encoding="utf-8").read()
photo_count = sum(
    1
    for _, _, filenames in os.walk(os.path.join(SCRIPT_DIR, "catalogo-piante-foto"))
    for name in filenames
    if name.lower().endswith(".png")
)
index_content, count_updated = re.subn(
    r'(<span id="hero-photo-count">)\d+(</span>)',
    rf'\g<1>{photo_count}\g<2>',
    index_content,
    count=1,
)
if not count_updated:
    raise RuntimeError("Conteggio foto non trovato in index.html")
open(index_path, "w", encoding="utf-8").write(index_content)

# piante.json: allinea + aggiungi nuove
js_path = os.path.join(DATA_DIR, "piante.json")
jsdata = json.load(open(js_path, encoding="utf-8"))
existing = {r["display_name"].strip(): r for r in jsdata}

new_json = []
for r in rows:
    nome = r["nome_pianta"].strip()
    if not nome.strip():
        continue
    img = (FOTO_PREFIX + r["foto"].strip()) if (r["stato"].strip() == "matched" and r["foto"].strip()) else None
    if nome in existing:
        record = dict(existing[nome])
        record["display_name"] = nome
        record["category"] = r["categoria"]
        record["page"] = r["pagina"]
        record["image"] = img
        new_json.append(record)
    else:
        new_json.append({
            "display_name": nome,
            "category": r["categoria"],
            "page": r["pagina"],
            "latin": "",
            "image": img,
            "gbif": None,
            "pfaf": None,
        })

json.dump(new_json, open(js_path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)

print(f"app.js rigenerato: {len(group_order)} gruppi, {len(plant_photos)} foto")
print(f"piante.json: {len(new_json)} record")
