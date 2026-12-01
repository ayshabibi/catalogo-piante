#!/usr/bin/env python3
"""
Matching automatico foto ↔ nomi piante per il catalogo "Erbario".

Legge:
  - i nomi delle foto in catalogo-piante-foto/
  - i nomi delle piante da app.js

Normalizza i nomi (minuscole, senza accenti/punteggiatura/suffissi) e produce:
  - data/foto-mapping.csv  (mappa nome pianta -> foto, correggibile a mano)
  - report in console delle corrispondenze incerte da verificare

Uso:  python3 match_foto.py
"""

import csv
import os
import re
import sys
import unicodedata

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
FOTO_DIR = os.path.join(SCRIPT_DIR, "catalogo-piante-foto")
DATA_DIR = os.path.join(SCRIPT_DIR, "data")
OUT_CSV = os.path.join(DATA_DIR, "foto-mapping.csv")


def strip_accents(value):
    return "".join(
        c for c in unicodedata.normalize("NFD", value)
        if unicodedata.category(c) != "Mn"
    )


def normalize_token(value):
    """Normalizza un nome per il confronto: minuscole, via accenti,
    punteggiatura, apici, doppi spazi, suffissi comuni, numeri sparsi."""
    v = value or ""
    v = strip_accents(v).lower()
    # rimuovi estensione
    v = re.sub(r"\.(png|jpe?g|gif|webp|avif)$", "", v, flags=re.IGNORECASE)
    # rimuovi codice hash/suffissi numerici di tipo download (-1234567)
    v = re.sub(r"-\d{6,}", "", v)
    # rimuovi prefissi tipo "520px-", "22_NOV_17-", "7_"
    v = re.sub(r"^\d+px-", "", v)
    v = re.sub(r"^\d+[_-]", "", v)
    # sostituisci apostrofi e trattini/underscore con spazio
    v = v.replace("'", " ").replace("’", " ")
    v = re.sub(r"[\-_.,()]+\s*", " ", v)
    # rimuovi numeri versione / "01" / " 01 "
    v = re.sub(r"\b\d{1,3}\b", " ", v)
    # apici doppi
    v = v.replace('"', " ")
    # collasso spazi
    v = re.sub(r"\s+", " ", v).strip()
    return v


def read_photo_names():
    if not os.path.isdir(FOTO_DIR):
        print(f"Cartella foto non trovata: {FOTO_DIR}", file=sys.stderr)
        return []
    return sorted(f for f in os.listdir(FOTO_DIR) if f.lower().endswith(".png"))


def read_plant_names(app_js_path):
    with open(app_js_path, "r", encoding="utf-8") as f:
        content = f.read()
    groups = []
    pattern = re.compile(
        r'\{\s*category:\s*"([^"]+)",\s*page:\s*(\d+),\s*names:\s*\[(.*?)\]\s*\}',
        re.DOTALL,
    )
    for category, page, names_block in pattern.findall(content):
        for name in re.findall(r'"((?:[^"\\]|\\.)*)"', names_block):
            groups.append({"name": name, "category": category, "page": int(page)})
    return groups


def token_set(tokens):
    """Restituisce l'insieme di token significativi (>1 char, non stopword)."""
    stop = {"the", "di", "de", "la", "x", "e", "il", "del", "da"}
    return {t for t in tokens if len(t) > 1 and t not in stop}


def match_score(plant_norm, photo_norm):
    """Calcola un punteggio 0-100 basato sul COVERAGE: quanta parte del
    nome pianta è contenuta nel nome foto. Piu adatto ai nomi botanici."""
    pt = token_set(plant_norm.split())
    ft = token_set(photo_norm.split())
    if not pt or not ft:
        return 0
    common = pt & ft
    if not common:
        return 0
    coverage = len(common) / len(pt)
    return round(100 * coverage, 1)


def main():
    app_js = os.path.join(SCRIPT_DIR, "app.js")
    plants = read_plant_names(app_js)
    photos = read_photo_names()
    print(f"Piante in app.js: {len(plants)}")
    print(f"Foto PNG: {len(photos)}\n")

    rows = []
    uncertain = []

    for plant in plants:
        pn = normalize_token(plant["name"])
        best = None
        best_score = 0.0
        for photo in photos:
            fn = normalize_token(photo)
            s = match_score(pn, fn)
            if s > best_score:
                best_score = s
                best = photo
        status = "uncertain"
        if best_score >= 100:
            status = "matched"
        elif best_score >= 66.6:
            status = "probabile"
        elif best_score >= 40:
            status = "da_verificare"
        if best_score < 40:
            status = "missing" if best_score == 0 else "da_verificare"
        if best_score >= 40:
            uncertain.append({
                "plant": plant["name"],
                "photo": best,
                "score": best_score,
                "pn": pn,
                "fn": normalize_token(best) if best else "",
            })
        if best_score == 0:
            best = ""
            status = "missing"
        rows.append({
            "nome_pianta": plant["name"],
            "categoria": plant["category"],
            "pagina": plant["page"],
            "foto": best or "",
            "punteggio": best_score,
            "stato": status,
        })

    os.makedirs(DATA_DIR, exist_ok=True)
    header = ["nome_pianta", "categoria", "pagina", "foto", "punteggio", "stato"]
    with open(OUT_CSV, "w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=header, delimiter=";")
        writer.writeheader()
        for r in rows:
            writer.writerow(r)

    # Report
    matched = [r for r in rows if r["stato"] == "matched"]
    unc = [r for r in rows if r["stato"] == "uncertain"]
    miss = [r for r in rows if r["stato"] == "missing"]
    print(f"Corrispondenze esatte (100): {len(matched)}")
    print(f"Corrispondenze incerte (<100): {len(unc)}")
    print(f"Nessuna corrispondenza: {len(miss)}\n")

    print("=== INCERTE (da verificare) ===")
    for u in sorted(uncertain, key=lambda x: x["score"], reverse=True):
        print(f"[{u['score']:5.1f}%] {u['plant']}  =>  {u['photo']}")

    print("\n=== NESSUNA CORRISPONDENZA ===")
    for m in miss:
        print(f"- {m['nome_pianta']}")

    print(f"\nCSV salvato in {OUT_CSV}")


if __name__ == "__main__":
    main()
