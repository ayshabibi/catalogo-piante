#!/usr/bin/env python3
"""
Genera data/foto-galleria.json con TUTTE le foto della cartella:
  - nome file
  - url relativa
  - stato: "associata" (in plantPhotos) o "disponibile"
  - pianta associata (se presente)

Uso: python3 genera_galleria.py
"""

import json
import os
import csv

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
FOTO_DIR = os.path.join(SCRIPT_DIR, "catalogo-piante-foto")
DATA_DIR = os.path.join(SCRIPT_DIR, "data")
OUT_JSON = os.path.join(DATA_DIR, "foto-galleria.json")


def main():
    # Il mapping è la fonte autorevole delle associazioni.
    associated = {}
    mapping_path = os.path.join(DATA_DIR, "foto-mapping.csv")
    with open(mapping_path, encoding="utf-8-sig", newline="") as stream:
        for row in csv.DictReader(stream, delimiter=";"):
            if row["stato"].strip() == "matched" and row["foto"].strip():
                fname = os.path.basename(row["foto"].strip().replace("\\", "/"))
                associated.setdefault(fname, row["nome_pianta"].strip())

    # Tutte le foto, incluse eventuali sottocartelle.
    files = []
    for current, _, filenames in os.walk(FOTO_DIR):
        for filename in filenames:
            if filename.lower().endswith(".png"):
                full_path = os.path.join(current, filename)
                files.append(os.path.relpath(full_path, FOTO_DIR).replace(os.sep, "/"))
    files.sort()

    out = []
    for relative_path in files:
        fname = os.path.basename(relative_path)
        out.append({
            "file": relative_path,
            "url": "catalogo-piante-foto/" + relative_path,
            "associata": fname in associated,
            "pianta": associated.get(fname, ""),
        })

    n_assoc = sum(1 for r in out if r["associata"])
    json.dump(out, open(OUT_JSON, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
    print(f"Salvate {len(out)} foto in {OUT_JSON} ({n_assoc} associate, {len(out)-n_assoc} disponibili)")


if __name__ == "__main__":
    main()
