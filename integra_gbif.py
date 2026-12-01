#!/usr/bin/env python3
"""
Integra le piante "missing" (senza foto locale) con:
  - nome scientifico GBIF (tassonomia via /species/match)
  - URL immagine GBIF (via /species/{usageKey}/media)

Genera:
  - data/piante-integrato.csv  (nuovo CSV con dati GBIF per le piante missing)

Nota licenze: immagini GBIF con licenza propria (CC BY / CC BY-NC-*);
conservati solo URL + attribuzione, non ridistribuite.
"""

import csv
import json
import os
import re
import sys
import time
import urllib.parse

try:
    import requests
    HAS_REQUESTS = True
except ImportError:
    HAS_REQUESTS = False

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(SCRIPT_DIR, "data")
FOTO_MAPPING = os.path.join(DATA_DIR, "foto-mapping.csv")
OUT_CSV = os.path.join(DATA_DIR, "piante-integrato.csv")

GBIF_API = "https://api.gbif.org/v1/species"
GBIF_MATCH = GBIF_API + "/match"
USER_AGENT = "ErbarioCatalogo/1.0 (uso personale)"
DELAY = 0.6
TIMEOUT = 30

# Mappa nomi (italiano/ambiguo) -> nome scientifico latino per GBIF
COMMON_TO_LATIN = {
    "Helichrysum italicum": "Helichrysum italicum",
    "CAPPARIS SPINOSA": "Capparis spinosa",
    "ALOE VERA": "Aloe vera",
    "MELISSA OFFICINALIS": "Melissa officinalis",
    "ORIGANUM MAJORANA": "Origanum majorana",
    "ORIGANUM ROSENKUPPEL": "Origanum vulgare",
    "ORIGANUM VIRENS": "Origanum virens",
    "MENTHA": "Mentha spicata",
    "STACHYS LANATA": "Stachys byzantina",
    "PELARGONIUM CITRIODORUM": "Pelargonium citrosum",
    "PELARGONIUM HORT. RAULA": "Pelargonium hortorum",
    "PELARGONIUM ROYAL OAK": "Pelargonium",
    "Iris": "Iris germanica",
    "Iris acquatica": "Iris pseudacorus",
    "Gaura lindheimerii crimson butterflies": "Oenothera lindheimeri",
    "Gaura lindheimerii rosy jane": "Oenothera lindheimeri",
    "Pitosporo tobira": "Pittosporum tobira",
    "Eleagnus": "Elaeagnus angustifolia",
    "Myrtum comune": "Myrtus communis",
    "ABELIA RUPESTRIS": "Abelia",
    "Abelia": "Abelia grandiflora",
    "Lantana camara": "Lantana camara",
    "Lantana sellowiana": "Lantana montevidensis",
    "Lantana sellowiana lutea": "Lantana montevidensis",
    "Aster": "Aster amellus",
    "Aster Marittima": "Erigeron glaucus",
    "Vinca Maior": "Vinca major",
    "Vinca Minor": "Vinca minor",
    "Gelsomino giallo - Jasminum mesnyi": "Jasminum mesnyi",
    "jasminum nudiflorum": "Jasminum nudiflorum",
    "Lentisco": "Pistacia lentiscus",
    "Ligustro": "Ligustrum vulgare",
    "Alloro - Laurus laurus": "Laurus nobilis",
    "Arbutus unedo": "Arbutus unedo",
    "ALTHAEA PALLIDA": "Alcea rosea",
    "ALTHEA OFFICINALIS": "Althaea officinalis",
    "LUNARIA ANNUA": "Lunaria annua",
    "Bougainville": "Bougainvillea glabra",
    "Lonicera caprifolium": "Lonicera caprifolium",
    "LUPINUS **": "Lupinus",
    "Calicanto - Chimonanthus praecox (L.)": "Chimonanthus praecox",
    "CALLISTEMON": "Callistemon citrinus",
    "Nandina Domestica": "Nandina domestica",
    "Ammophila Arenaria": "Ammophila arenaria",
    "PANICUM": "Panicum virgatum",
    "Washingtonia robusta": "Washingtonia robusta",
    "Chamaerops humilis": "Chamaerops humilis",
    "Caltha palustris": "Caltha palustris",
    "Adiantum Pedatum": "Adiantum pedatum",
    "Petasites Officinalis- farfaccio maggiore": "Petasites hybridus",
    "Juncus ensifolius": "Juncus ensifolius",
    "Salice": "Salix alba",
    "juniperus horizontalis": "Juniperus horizontalis",
    "juniperus communis": "Juniperus communis",
    "juniperus chinensis": "Juniperus chinensis",
    "dichondra repens": "Dichondra repens",
}


def http_get(url, params=None):
    if HAS_REQUESTS:
        return requests.get(url, params=params, headers={"User-Agent": USER_AGENT}, timeout=TIMEOUT)
    import urllib.request
    if params:
        url = url + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    return urllib.request.urlopen(req, timeout=TIMEOUT)


def gbif_match(name):
    try:
        resp = http_get(GBIF_MATCH, {"name": name})
        data = resp.json() if HAS_REQUESTS else json.loads(resp.read().decode())
    except Exception as e:
        print(f"  [GBIF match] errore '{name}': {e}", file=sys.stderr)
        return None

    # fallback: se matchType NONE, prova la ricerca per nome
    if data.get("matchType") == "NONE":
        try:
            resp2 = http_get(GBIF_API, {"name": name, "limit": 1})
            data2 = resp2.json() if HAS_REQUESTS else json.loads(resp2.read().decode())
            results = data2.get("results", [])
            if results:
                r = results[0]
                for cand in results:
                    if cand.get("taxonomicStatus") == "ACCEPTED":
                        r = cand
                        break
                return {
                    "usageKey": r.get("key") or r.get("nubKey"),
                    "canonicalName": r.get("canonicalName"),
                    "scientificName": r.get("scientificName"),
                    "authorship": r.get("authorship"),
                    "family": r.get("family"),
                    "genus": r.get("genus"),
                    "order": r.get("order"),
                    "kingdom": r.get("kingdom"),
                    "phylum": r.get("phylum"),
                    "class": r.get("class"),
                    "rank": r.get("rank"),
                    "status": r.get("taxonomicStatus"),
                }
        except Exception as e:
            print(f"  [GBIF search] errore '{name}': {e}", file=sys.stderr)
        return None

    return {
        "usageKey": data.get("usageKey") or data.get("acceptedUsageKey"),
        "canonicalName": data.get("canonicalName"),
        "scientificName": data.get("scientificName"),
        "authorship": data.get("authorship"),
        "family": data.get("family"),
        "genus": data.get("genus"),
        "order": data.get("order"),
        "kingdom": data.get("kingdom"),
        "phylum": data.get("phylum"),
        "class": data.get("class"),
        "rank": data.get("rank"),
        "status": data.get("status"),
    }


def gbif_media(usage_key):
    """Restituisce la prima immagine StillImage con licenza, o None."""
    try:
        resp = http_get(f"{GBIF_API}/{usage_key}/media")
        data = resp.json() if HAS_REQUESTS else json.loads(resp.read().decode())
    except Exception as e:
        print(f"  [GBIF media] errore key {usage_key}: {e}", file=sys.stderr)
        return None
    for r in data.get("results", []):
        if r.get("type") == "StillImage" and r.get("identifier"):
            return {
                "image_url": r["identifier"],
                "license": r.get("license"),
                "rightsHolder": r.get("rightsHolder"),
                "source": r.get("source"),
            }
    return None


def main():
    missing = []
    with open(FOTO_MAPPING, encoding="utf-8-sig") as f:
        for row in csv.DictReader(f, delimiter=";"):
            if row["stato"].strip() == "missing":
                missing.append(row)

    print(f"Piante missing da integrare: {len(missing)}\n")

    out_rows = []
    for i, row in enumerate(missing):
        name = row["nome_pianta"]
        latin = COMMON_TO_LATIN.get(name, name)
        print(f"[{i+1}/{len(missing)}] {name} -> {latin}")

        m = gbif_match(latin)
        img_url = license_ = holder = ""
        if m and m.get("usageKey"):
            media = gbif_media(m["usageKey"])
            if media:
                img_url = media["image_url"]
                license_ = media["license"]
                holder = media["rightsHolder"]
            print(f"    GBIF: {m.get('canonicalName')} | foto: {'SI' if img_url else 'no'}")
        else:
            print("    GBIF: nessuna corrispondenza")

        out_rows.append({
            "nome_pianta": name,
            "categoria": row["categoria"],
            "pagina": row["pagina"],
            "nome_latino": latin,
            "gbif_canonicalName": (m or {}).get("canonicalName", ""),
            "gbif_family": (m or {}).get("family", ""),
            "gbif_usageKey": (m or {}).get("usageKey", ""),
            "gbif_image_url": img_url,
            "gbif_image_license": license_,
            "gbif_image_rightsHolder": holder,
        })
        time.sleep(DELAY)

    os.makedirs(DATA_DIR, exist_ok=True)
    with open(OUT_CSV, "w", encoding="utf-8-sig", newline="") as f:
        keys = ["nome_pianta", "categoria", "pagina", "nome_latino",
                "gbif_canonicalName", "gbif_family", "gbif_usageKey",
                "gbif_image_url", "gbif_image_license", "gbif_image_rightsHolder"]
        w = csv.DictWriter(f, fieldnames=keys, delimiter=";")
        w.writeheader()
        for r in out_rows:
            w.writerow(r)

    con_foto = sum(1 for r in out_rows if r["gbif_image_url"])
    print(f"\nSalvato {len(out_rows)} piante in {OUT_CSV}")
    print(f"Di cui con foto GBIF: {con_foto}")


if __name__ == "__main__":
    main()
