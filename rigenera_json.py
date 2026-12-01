#!/usr/bin/env python3
"""
Rigenera data/piante.json completo: tutte le 134 piante, unendo:
  - piante.json attuale (40 con GBIF + PFAF)
  - piante-integrato.csv (57 missing con dati GBIF + foto GBIF)
  - foto-mapping.csv (categoria/pagina per tutte)

Ogni record: display_name, category, page, latin, image (locale),
gbif { ... }, pfaf { ... }, gbif_image { url, license, rightsHolder }.

Usato dall'app (app.js) per mostrare dati botanici + foto GBIF di fallback.
"""

import csv
import json
import os

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(SCRIPT_DIR, "data")
OUT_JSON = os.path.join(DATA_DIR, "piante.json")


def main():
    # 40 record con dati completi
    complete = json.load(open(os.path.join(DATA_DIR, "piante.json"), encoding="utf-8"))
    by_name = {r["display_name"]: r for r in complete}

    # 57 missing integrate (dati GBIF + foto GBIF)
    integrato = {}
    with open(os.path.join(DATA_DIR, "piante-integrato.csv"), encoding="utf-8-sig") as f:
        for row in csv.DictReader(f, delimiter=";"):
            integrato[row["nome_pianta"]] = row

    # tutte le 134 (categoria/pagina/foto locale/stato)
    mapping = []
    with open(os.path.join(DATA_DIR, "foto-mapping.csv"), encoding="utf-8-sig") as f:
        for row in csv.DictReader(f, delimiter=";"):
            mapping.append(row)

    out = []
    for m in mapping:
        name = m["nome_pianta"]
        rec = by_name.get(name)

        if rec:
            # già presente: mantieni, ma aggiungi eventuale foto GBIF se missing
            record = dict(rec)
            integ = integrato.get(name)
            if integ and integ.get("gbif_image_url") and not record.get("image"):
                record["gbif_image"] = {
                    "url": integ["gbif_image_url"],
                    "license": integ.get("gbif_image_license", ""),
                    "rightsHolder": integ.get("gbif_image_rightsHolder", ""),
                }
            out.append(record)
        else:
            # pianta mancante (missing/uncertain senza dati) -> usa dati integrati
            integ = integrato.get(name) or {}
            gbif = {}
            if integ.get("gbif_canonicalName"):
                gbif = {
                    "canonicalName": integ.get("gbif_canonicalName"),
                    "family": integ.get("gbif_family"),
                    "usageKey": integ.get("gbif_usageKey"),
                }
            record = {
                "display_name": name,
                "category": m.get("categoria", ""),
                "page": m.get("pagina", ""),
                "latin": integ.get("nome_latino", ""),
                "image": None,   # nessuna foto locale
                "gbif": gbif if gbif else None,
                "pfaf": None,
            }
            if integ.get("gbif_image_url"):
                record["gbif_image"] = {
                    "url": integ["gbif_image_url"],
                    "license": integ.get("gbif_image_license", ""),
                    "rightsHolder": integ.get("gbif_image_rightsHolder", ""),
                }
            out.append(record)

    json.dump(out, open(OUT_JSON, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    n_gbif = sum(1 for r in out if r.get("gbif"))
    n_pfaf = sum(1 for r in out if r.get("pfaf"))
    n_img = sum(1 for r in out if r.get("image"))
    n_gimg = sum(1 for r in out if r.get("gbif_image"))
    print(f"Salvati {len(out)} record in {OUT_JSON}")
    print(f"  con gbif: {n_gbif}, con pfaf: {n_pfaf}")
    print(f"  con foto locale: {n_img}, con foto GBIF: {n_gimg}")


if __name__ == "__main__":
    main()
