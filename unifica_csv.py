#!/usr/bin/env python3
"""
Genera un unico CSV completo che integra TUTTI i dati:
  - piante.json (40 record con GBIF + PFAF completi)
  - foto-mapping.csv (tutte le 134 piante: nomi, categoria, pagina, foto locale, stato)
  - piante-integrato.csv (57 piante missing con dati GBIF + foto GBIF)

Output: data/catalogo-completo.csv  (una riga per pianta, colonne unificate)
Separatore ';', UTF-8 BOM (leggibile in Excel).
"""

import csv
import json
import os

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(SCRIPT_DIR, "data")
OUT_CSV = os.path.join(DATA_DIR, "catalogo-completo.csv")

COLUMNS = [
    "nome_pianta", "categoria", "pagina", "punteggio_foto",
    "nome_latino",
    "foto_locale", "foto_proposta", "stato_foto", "foto_gbif_url", "foto_gbif_licenza", "foto_gbif_autore",
    "gbif_canonicalName", "gbif_scientificName", "gbif_authorship", "gbif_family",
    "gbif_genus", "gbif_order", "gbif_kingdom", "gbif_phylum", "gbif_class",
    "gbif_rank", "gbif_taxonomicStatus", "gbif_vernacularName", "gbif_usageKey", "gbif_publishedIn",
    "pfaf_url", "pfaf_latin_name", "pfaf_common_name", "pfaf_family", "pfaf_author",
    "pfaf_habit", "pfaf_deciduous_evergreen", "pfaf_height", "pfaf_width",
    "pfaf_uk_hardiness", "pfaf_range", "pfaf_habitat", "pfaf_soil", "pfaf_shade",
    "pfaf_moisture", "pfaf_ph", "pfaf_known_hazards", "pfaf_synonyms",
    "pfaf_propagation", "pfaf_edibility_rating", "pfaf_medicinal_rating",
    "pfaf_self_fertile", "pfaf_pollinators", "pfaf_frost_tender",
]


def main():
    piante = json.load(open(os.path.join(DATA_DIR, "piante.json"), encoding="utf-8"))
    by_name = {r["display_name"].strip(): r for r in piante}

    mapping = []
    with open(os.path.join(DATA_DIR, "foto-mapping.csv"), encoding="utf-8-sig") as f:
        for row in csv.DictReader(f, delimiter=";"):
            row["nome_pianta"] = row["nome_pianta"].strip()
            mapping.append(row)

    integrato = {}
    with open(os.path.join(DATA_DIR, "piante-integrato.csv"), encoding="utf-8-sig") as f:
        for row in csv.DictReader(f, delimiter=";"):
            integrato[row["nome_pianta"].strip()] = row

    out_rows = []
    for m in mapping:
        name = m["nome_pianta"]
        rec = by_name.get(name)
        gbif = (rec or {}).get("gbif") or {}
        pfaf = (rec or {}).get("pfaf") or {}
        integ = integrato.get(name) or {}

        foto_imm = foto_lic = foto_aut = ""
        if integ.get("gbif_image_url"):
            foto_imm = integ["gbif_image_url"]
            foto_lic = integ.get("gbif_image_license", "")
            foto_aut = integ.get("gbif_image_rightsHolder", "")

        row = {
            "nome_pianta": name,
            "categoria": m.get("categoria", ""),
            "pagina": m.get("pagina", ""),
            "punteggio_foto": m.get("punteggio", ""),
            "nome_latino": (rec or {}).get("latin") or integ.get("nome_latino", ""),
            "foto_locale": (
                "catalogo-piante-foto/" + m["foto"].strip()
                if m.get("stato", "").strip() == "matched" and m.get("foto", "").strip()
                else ""
            ),
            "foto_proposta": (
                "catalogo-piante-foto/" + m["foto"].strip()
                if m.get("stato", "").strip() == "da_verificare" and m.get("foto", "").strip()
                else ""
            ),
            "stato_foto": m.get("stato", ""),
            "foto_gbif_url": foto_imm,
            "foto_gbif_licenza": foto_lic,
            "foto_gbif_autore": foto_aut,
            "gbif_canonicalName": gbif.get("canonicalName", "") or integ.get("gbif_canonicalName", ""),
            "gbif_scientificName": gbif.get("scientificName", ""),
            "gbif_authorship": gbif.get("authorship", ""),
            "gbif_family": gbif.get("family", "") or integ.get("gbif_family", ""),
            "gbif_genus": gbif.get("genus", ""),
            "gbif_order": gbif.get("order", ""),
            "gbif_kingdom": gbif.get("kingdom", ""),
            "gbif_phylum": gbif.get("phylum", ""),
            "gbif_class": gbif.get("class", ""),
            "gbif_rank": gbif.get("rank", ""),
            "gbif_taxonomicStatus": gbif.get("taxonomicStatus", ""),
            "gbif_vernacularName": gbif.get("vernacularName", ""),
            "gbif_usageKey": gbif.get("usageKey", "") or integ.get("gbif_usageKey", ""),
            "gbif_publishedIn": gbif.get("publishedIn", ""),
            "pfaf_url": pfaf.get("pfaf_url", ""),
            "pfaf_latin_name": pfaf.get("latin_name", ""),
            "pfaf_common_name": pfaf.get("common_name", ""),
            "pfaf_family": pfaf.get("family", ""),
            "pfaf_author": pfaf.get("author", ""),
            "pfaf_habit": pfaf.get("habit", ""),
            "pfaf_deciduous_evergreen": pfaf.get("deciduous_or_evergreen", ""),
            "pfaf_height": pfaf.get("height", ""),
            "pfaf_width": pfaf.get("width", ""),
            "pfaf_uk_hardiness": pfaf.get("uk_hardiness", ""),
            "pfaf_range": pfaf.get("range", ""),
            "pfaf_habitat": pfaf.get("habitat", ""),
            "pfaf_soil": pfaf.get("soil", ""),
            "pfaf_shade": pfaf.get("shade", ""),
            "pfaf_moisture": pfaf.get("moisture", ""),
            "pfaf_ph": pfaf.get("ph", ""),
            "pfaf_known_hazards": pfaf.get("known_hazards", ""),
            "pfaf_synonyms": pfaf.get("synonyms", ""),
            "pfaf_propagation": pfaf.get("propagation", ""),
            "pfaf_edibility_rating": pfaf.get("edibility_rating", ""),
            "pfaf_medicinal_rating": pfaf.get("medicinal_rating", ""),
            "pfaf_self_fertile": pfaf.get("self_fertile", ""),
            "pfaf_pollinators": pfaf.get("pollinators", ""),
            "pfaf_frost_tender": pfaf.get("frost_tender", ""),
        }
        out_rows.append(row)

    with open(OUT_CSV, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=COLUMNS, delimiter=";")
        w.writeheader()
        for r in out_rows:
            clean = {k: ("" if r.get(k) is None else str(r.get(k))) for k in COLUMNS}
            w.writerow(clean)

    print(f"Salvato {len(out_rows)} piante in {OUT_CSV}")
    print(f"  con dati GBIF: {sum(1 for r in out_rows if r['gbif_canonicalName'])}")
    print(f"  con dati PFAF: {sum(1 for r in out_rows if r['pfaf_latin_name'] or r['pfaf_common_name'])}")
    print(f"  con foto GBIF: {sum(1 for r in out_rows if r['foto_gbif_url'])}")


if __name__ == "__main__":
    main()

