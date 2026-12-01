#!/usr/bin/env python3
"""
Rigenera data/piante.csv (formato completo 43 colonne) partendo da:
  - foto-mapping.csv: nomi, categorie, pagine, foto (fonte di verita attuale)
  - piante.json: dati GBIF + PFAF gia scaricati

Gestisce anche piante nuove (senza dati botanici) -> colonne GBIF/PFAF vuote.
"""

import csv
import json
import os

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(SCRIPT_DIR, "data")
FOTO_PREFIX = "catalogo-piante-foto/"

COLUMNS = [
    "Nome catalogo", "Categoria", "Pagina", "Nome latino (query)", "Foto", "Foto proposta",
    "GBIF canonicalName", "GBIF scientificName", "GBIF authorship", "GBIF family",
    "GBIF genus", "GBIF order", "GBIF kingdom", "GBIF phylum", "GBIF class",
    "GBIF rank", "GBIF taxonomicStatus", "GBIF nome comune", "GBIF usageKey",
    "GBIF publishedIn", "Punteggio foto", "Stato foto",
    "PFAF nome latino", "PFAF nome comune", "PFAF famiglia", "PFAF autore",
    "PFAF portamento", "PFAF deciduo/sempreverde", "PFAF altezza", "PFAF larghezza",
    "PFAF rusticità UK", "PFAF areale", "PFAF habitat", "PFAF suolo", "PFAF ombra",
    "PFAF umidità", "PFAF pH", "PFAF pericoli noti", "PFAF sinonimi",
    "PFAF propagazione", "PFAF edibility (0-5)", "PFAF medicinal (0-5)",
    "PFAF autoferrile", "PFAF impollinatori", "PFAF sensibile al gelo", "PFAF URL",
]


def val(v):
    if v is None:
        return ""
    if isinstance(v, bool):
        return "TRUE" if v else "FALSE"
    return str(v)


def main():
    # 1. foto-mapping (nomi/foto/categoria/pagina)
    mapping = []
    with open(os.path.join(DATA_DIR, "foto-mapping.csv"), encoding="utf-8-sig") as f:
        for r in csv.DictReader(f, delimiter=";"):
            if r["nome_pianta"].strip():
                r["nome_pianta"] = r["nome_pianta"].strip()
                mapping.append(r)

    # 2. piante.json (dati botanici)
    js = json.load(open(os.path.join(DATA_DIR, "piante.json"), encoding="utf-8"))
    by_name = {r["display_name"].strip(): r for r in js}

    out_rows = []
    for m in mapping:
        nome = m["nome_pianta"]
        rec = by_name.get(nome) or {}
        gbif = rec.get("gbif") or {}
        pfaf = rec.get("pfaf") or {}

        foto = ""
        foto_proposta = ""
        if m["stato"].strip() == "matched" and m["foto"].strip():
            foto = FOTO_PREFIX + m["foto"].strip()
        elif m["stato"].strip() == "da_verificare" and m["foto"].strip():
            foto_proposta = FOTO_PREFIX + m["foto"].strip()

        row = {
            "Nome catalogo": nome,
            "Categoria": m.get("categoria", ""),
            "Pagina": m.get("pagina", ""),
            "Nome latino (query)": rec.get("latin", "") or "",
            "Foto": foto,
            "Foto proposta": foto_proposta,
            "Punteggio foto": m.get("punteggio", ""),
            "Stato foto": m.get("stato", ""),
            "GBIF canonicalName": gbif.get("canonicalName", ""),
            "GBIF scientificName": gbif.get("scientificName", ""),
            "GBIF authorship": gbif.get("authorship", ""),
            "GBIF family": gbif.get("family", ""),
            "GBIF genus": gbif.get("genus", ""),
            "GBIF order": gbif.get("order", ""),
            "GBIF kingdom": gbif.get("kingdom", ""),
            "GBIF phylum": gbif.get("phylum", ""),
            "GBIF class": gbif.get("class", ""),
            "GBIF rank": gbif.get("rank", ""),
            "GBIF taxonomicStatus": gbif.get("taxonomicStatus", ""),
            "GBIF nome comune": gbif.get("vernacularName", ""),
            "GBIF usageKey": gbif.get("usageKey", ""),
            "GBIF publishedIn": gbif.get("publishedIn", ""),
            "PFAF nome latino": pfaf.get("latin_name", ""),
            "PFAF nome comune": pfaf.get("common_name", ""),
            "PFAF famiglia": pfaf.get("family", ""),
            "PFAF autore": pfaf.get("author", ""),
            "PFAF portamento": pfaf.get("habit", ""),
            "PFAF deciduo/sempreverde": pfaf.get("deciduous_or_evergreen", ""),
            "PFAF altezza": pfaf.get("height", ""),
            "PFAF larghezza": pfaf.get("width", ""),
            "PFAF rusticità UK": pfaf.get("uk_hardiness", ""),
            "PFAF areale": pfaf.get("range", ""),
            "PFAF habitat": pfaf.get("habitat", ""),
            "PFAF suolo": pfaf.get("soil", ""),
            "PFAF ombra": pfaf.get("shade", ""),
            "PFAF umidità": pfaf.get("moisture", ""),
            "PFAF pH": pfaf.get("ph", ""),
            "PFAF pericoli noti": pfaf.get("known_hazards", ""),
            "PFAF sinonimi": pfaf.get("synonyms", ""),
            "PFAF propagazione": pfaf.get("propagation", ""),
            "PFAF edibility (0-5)": pfaf.get("edibility_rating", ""),
            "PFAF medicinal (0-5)": pfaf.get("medicinal_rating", ""),
            "PFAF autoferrile": val(pfaf.get("self_fertile")),
            "PFAF impollinatori": pfaf.get("pollinators", ""),
            "PFAF sensibile al gelo": val(pfaf.get("frost_tender")),
            "PFAF URL": pfaf.get("pfaf_url", ""),
        }
        out_rows.append(row)

    out_path = os.path.join(DATA_DIR, "piante.csv")
    with open(out_path, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=COLUMNS, delimiter=";")
        w.writeheader()
        for r in out_rows:
            w.writerow({k: val(r.get(k)) for k in COLUMNS})

    print(f"Rigenerato {out_path} con {len(out_rows)} piante")
    print(f"  con foto: {sum(1 for r in out_rows if r['Foto'])}")
    print(f"  con GBIF: {sum(1 for r in out_rows if r['GBIF canonicalName'])}")
    print(f"  con PFAF: {sum(1 for r in out_rows if r['PFAF nome latino'] or r['PFAF nome comune'])}")


if __name__ == "__main__":
    main()
