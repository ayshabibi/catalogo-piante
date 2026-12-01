#!/usr/bin/env python3
"""
Rinomina i file PNG "sporchi" in nomi puliti:
  - minuscole
  - via accenti e apici
  - via spazi prima di .png (es. "pianta .png" -> "pianta.png")
  - via suffissi "01"/"02", "vendita", "copy", "online", "ezgif...", numeri hash
  - trattini/underscore -> spazi
  - collassa doppi spazi

Uso:
  python3 rinomina_foto.py --dry-run   # anteprima senza modificare
  python3 rinomina_foto.py             # applica davvero (con backup)

Prima crea un backup in data/backup-nomi-foto.txt
"""

import os
import re
import sys
import unicodedata

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
FOTO_DIR = os.path.join(SCRIPT_DIR, "catalogo-piante-foto")
BACKUP = os.path.join(SCRIPT_DIR, "data", "backup-nomi-foto.txt")

# parole da rimuovere del tutto (rumore da download/siti)
NOISE_WORDS = {
    "ezgif", "com", "avif", "to", "png", "converter", "vendita", "online",
    "copy", "image", "img", "ppaf", "e", "il", "del", "planta", "pianta",
    "giardino", "arido", "secco", "768x960", "768x743", "webp",
}

STOP_SUFFIX_WORDS = {
    "graminacea", "ornamentale", "rozm", "perenne", "nursery", "siepe",
    "tappezzante", "aromatica", "aromatiche", "nano", "nana", "erba",
    "della", "pampa", "rosa", "blu", "giallo", "rosso", "bianca", "variegata",
}


def clean_name(filename):
    base = filename[:-4] if filename.lower().endswith(".png") else filename
    v = base.lower()

    # rimuovi codici hash numerici lunghi e pattern tipo -1234567890
    v = re.sub(r"-\d{6,}", " ", v)
    # rimuovi "copy" finale (es. "nome copy")
    v = re.sub(r" copy$", " ", v)

    # sostituzioni caratteri
    v = v.replace("'", " ").replace("’", " ").replace('"', " ")
    v = re.sub(r"[_\-.]", " ", v)
    v = re.sub(r"[(),]+", " ", v)

    # rimuovi "01"/"02" isolati (suffissi versione)
    v = re.sub(r"\b0?[1-9]\b", " ", v)

    # collassa e tokenizza
    tokens = v.split()

    # rimuovi token rumore
    tokens = [t for t in tokens if t not in NOISE_WORDS]

    # rimuovi token che sembrano risoluzioni "825x550"
    tokens = [t for t in tokens if not re.match(r"^\d+x\d+$", t)]

    # rimuovi token di puro soffisso
    cleaned = []
    for t in tokens:
        if t in STOP_SUFFIX_WORDS:
            continue
        cleaned.append(t)

    if not cleaned:
        return None
    return " ".join(cleaned) + ".png"


def main():
    dry_run = "--dry-run" in sys.argv
    files = sorted(f for f in os.listdir(FOTO_DIR) if f.lower().endswith(".png"))

    rename_map = []
    for f in files:
        new = clean_name(f)
        if new and new != f:
            rename_map.append((f, new))

    print(f"File trovati: {len(files)}")
    print(f"File da rinominare: {len(rename_map)}")
    print()

    # salva backup sempre
    with open(BACKUP, "w", encoding="utf-8") as bf:
        for old, new in rename_map:
            bf.write(f"{old}\t{new}\n")

    # gestisci collisioni (due file -> stesso nome pulito)
    seen = {}
    final_plan = []
    for old, new in rename_map:
        if new in seen:
            # collisione: aggiungi suffisso
            base = new[:-4]
            n = 2
            while f"{base} {n}.png" in seen:
                n += 1
            new = f"{base} {n}.png"
        seen[new] = old
        final_plan.append((old, new))

    for old, new in final_plan:
        print(f"  {old!r}  ->  {new!r}")

    if dry_run:
        print("\n[DRY-RUN] nessun file modificato. Rilancia senza --dry-run per applicare.")
        return

    count = 0
    for old, new in final_plan:
        src = os.path.join(FOTO_DIR, old)
        dst = os.path.join(FOTO_DIR, new)
        if os.path.exists(dst):
            print(f"  SALTO (destinazione esiste): {new}")
            continue
        os.rename(src, dst)
        count += 1

    print(f"\nRinominati {count} file.")
    print(f"Backup nomi originali in: {BACKUP}")


if __name__ == "__main__":
    main()
