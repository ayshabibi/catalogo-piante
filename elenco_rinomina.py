#!/usr/bin/env python3
"""Rigenera gli inventari e le liste fotografiche dal mapping autorevole."""

import csv
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA_DIR = ROOT / "data"
PHOTO_DIR = ROOT / "catalogo-piante-foto"


def main():
    with (DATA_DIR / "foto-mapping.csv").open(encoding="utf-8-sig", newline="") as stream:
        rows = list(csv.DictReader(stream, delimiter=";"))

    photos = sorted(
        path.relative_to(PHOTO_DIR).as_posix()
        for path in PHOTO_DIR.rglob("*")
        if path.is_file() and path.suffix.lower() == ".png"
    )
    matched_files = {
        Path(row["foto"].strip().replace("\\", "/")).name
        for row in rows
        if row["stato"].strip() == "matched" and row["foto"].strip()
    }
    unused = [photo for photo in photos if Path(photo).name not in matched_files]
    plants_to_check = [row for row in rows if row["stato"].strip() != "matched"]

    (DATA_DIR / "foto-disponibili.txt").write_text(
        f"totale foto: {len(photos)}\n\n"
        + "\n".join(repr(photo) for photo in photos)
        + "\n",
        encoding="utf-8",
    )
    (DATA_DIR / "foto-non-usate.txt").write_text(
        f"totale foto: {len(unused)}\n\n"
        + "\n".join(repr(photo) for photo in unused)
        + "\n",
        encoding="utf-8",
    )

    lines = [
        "=" * 80,
        "SEZIONE 1: PIANTE CHE NECESSITANO DI UNA FOTO (da associare/rinominare)",
        "=" * 80,
    ]
    for row in plants_to_check:
        status = row["stato"].strip()
        label = "MISSING " if status == "missing" else "INCERTA"
        lines.append(f"[{label}] {row['nome_pianta'].strip()}  ({row['categoria'].strip()})")

    lines.extend(
        [
            "",
            "=" * 80,
            f"SEZIONE 2: FOTO DISPONIBILI (non ancora associate) - {len(unused)} foto",
            "=" * 80,
        ]
    )
    lines.extend(f"  {photo}" for photo in unused)
    (DATA_DIR / "elenco-da-rinommare.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")

    print(f"Inventario aggiornato: {len(photos)} foto, {len(unused)} non associate")
    print(f"Piante da verificare o senza foto: {len(plants_to_check)}")
    print(f"Liste salvate in {DATA_DIR}")


if __name__ == "__main__":
    main()
