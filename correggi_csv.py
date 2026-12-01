#!/usr/bin/env python3
"""Rivaluta foto, punteggi e stati nel mapping del catalogo."""

import csv
import re
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent
MAPPING = ROOT / "data" / "foto-mapping.csv"
PHOTO_DIR = ROOT / "catalogo-piante-foto"

TOKEN_ALIASES = {
    "aenium": "aeonium",
    "abides": "abies",
    "amelopsis": "ampelopsis",
    "ammophilia": "ammophila",
    "annuaria": "annua",
    "arbotanum": "abrotanum",
    "bouganvillea": "bougainvillea",
    "citus": "cistus",
    "eleagnus": "elaeagnus",
    "escheveria": "echeveria",
    "fructicosa": "fruticosa",
    "officinale": "officinalis",
    "rostratum": "rostrata",
    "salvifolium": "salviifolius",
    "serpillo": "serpyllum",
    "sisiyou": "siskiyou",
    "stropus": "strobus",
    "tabiliformis": "tabuliformis",
    "lasiocarpo": "lasiocarpa",
    "teucrum": "teucrium",
    "timo": "thymus",
    "urbicim": "urbicum",
}

# Deliberate exceptions where catalog and filename use a common name,
# accepted synonym, or a photograph of the general species rather than cultivar.
REVISIONS = {
    "Rosmarino officinale prostrato": ("rosmarinus officinale prostratus.png", 95, "matched"),
    "Salvia comune tricolor": ("Salvia-officinalis-Tricolor.png", 90, "matched"),
    "Thymus serpyllum": ("timo serpillo.png", 95, "matched"),
    "melissa officinale": ("Melissa officinalis.png", 95, "matched"),
    "Phlomis fructicosa": ("phlomis fruticosa.png", 95, "matched"),
    "Phlomis russeliana": ("", 0, "missing"),
    "Agapanthus bianco": ("agapanthus pitchoune white.png", 95, "matched"),
    "Agapanthus viola": ("agapanthus africanus.png", 80, "matched"),
    "Agapanthus hybrid Bucaneer": ("Agapanthus hybrid Bucaneer.png", 100, "matched"),
    "Gaura lindheimerii sisiyou pink": ("gaura lindheimeri siskiyou pink.png", 95, "matched"),
    "Eleagnus ebbingei": ("ELAEAGNUS ebbingei.png", 95, "matched"),
    "Eugenia new port": ("eugenia newport.png", 95, "matched"),
    "Eugenia myrtifolia": ("eugenia myrtifolia.png", 100, "matched"),
    "Cineraria maritima": ("senecio cineraria maritima jacobaea.png", 95, "matched"),
    "Centaurea cineraria": ("Centaurea cineraria.png", 100, "matched"),
    "Senecio viravira": ("", 0, "missing"),
    "Bosso - buxus": ("bosso pavimentazione.png", 80, "matched"),
    "Ligustro": ("ligustrum lucidus.png", 80, "matched"),
    "LUNARIA ANNUA": ("lunaria annuaria.png", 95, "matched"),
    "Bougainvillea purple": ("purple-queen-bougainvillea.png", 90, "matched"),
    "Bougainvillea pink": ("bouganvillea pink.png", 95, "matched"),
    "Amelopsis veitchii": ("Ampelopsis Veitchii.png", 95, "matched"),
    "Calicanto - Chimonanthus praecox (L.)": ("Calicanto-praecox.png", 100, "matched"),
    "Calicanto - Chimonanthus florida": ("CALYCANTHUS floridus.png", 65, "da_verificare"),
    "Ammophila Arenaria": ("ammophilia_arenaria.png", 90, "matched"),
    "ammophila arenaria": ("ammophilia_arenaria.png", 90, "matched"),
    "Canna Tropicanna - Durban": ("CANNA DURBAN.png", 90, "matched"),
    "Petasites Officinalis- farfaccio maggiore": (
        "butterbur-petasites-hybridus-officinalis.png", 90, "matched"
    ),
    "Agave montana": ("", 0, "missing"),
    "Juniperus squamoso blue star": ("juniperus squamata blue star.png", 95, "matched"),
    "Juniperus blue carpet": ("juniperus squamata blue carpet.png", 95, "matched"),
    "Sedum pachyclados": ("Sedum pachyclados.png", 100, "matched"),
    "Aenium urbicim Schwartzkopf": ("aeonium urbicum schwartzkopf.png", 95, "matched"),
    "artemisia arbotanum": ("artemisia abrotanum.png", 95, "matched"),
    "Echeveria": ("Escheveria a.png", 85, "matched"),
    "Cistus salvifolium": ("CISTUS salviifoliuM.png", 95, "matched"),
    "Cistus SALVIIFOLIUS": ("CISTUS salviifoliuM.png", 95, "matched"),
    "Citus incanus": ("cistus incanus.png", 95, "matched"),
    "Washingtonia robusta": ("Washingtonia_robusta.png", 100, "matched"),
    "carex testacea prairefire": ("carextestacea prairefire.png", 90, "matched"),
    "Pennisetum orientale Karleyrose": ("Pennisetumorientale Karleyrose.png", 95, "matched"),
    "Pinus ponderosa": ("ponderosa-pine.png", 90, "matched"),
    "Pinus stropus pendula": ("Pinusstrobus formPENDULA.png", 90, "matched"),
}

CATEGORY_BY_PREFIX = {
    "red robin": "Arbusti e fioriture",
    "miscanthus": "Graminacee e struttura",
    "muhlenbergia": "Graminacee e struttura",
    "cupressus": "Alberelli",
    "abies": "Alberelli",
    "pinus": "Alberelli",
    "ceratonia": "Alberelli",
}


def tokens(value):
    value = unicodedata.normalize("NFD", value.lower())
    value = "".join(char for char in value if unicodedata.category(char) != "Mn")
    value = re.sub(r"\.png$", "", value, flags=re.IGNORECASE)
    parts = re.findall(r"[a-z0-9]+", value)
    return {
        TOKEN_ALIASES.get(part, part)
        for part in parts
        if len(part) > 1 and not part.isdigit()
    }


def raw_tokens(value):
    value = unicodedata.normalize("NFD", value.lower())
    value = "".join(char for char in value if unicodedata.category(char) != "Mn")
    value = re.sub(r"\.png$", "", value, flags=re.IGNORECASE)
    return {
        part
        for part in re.findall(r"[a-z0-9]+", value)
        if len(part) > 1 and not part.isdigit()
    }


def photo_index():
    files = sorted(
        path for path in PHOTO_DIR.rglob("*")
        if path.is_file() and path.suffix.lower() == ".png"
    )
    by_name = {}
    by_tokens = {}
    for path in files:
        by_name.setdefault(path.name.casefold(), []).append(path.name)
        by_tokens.setdefault(frozenset(tokens(path.name)), []).append(path.name)
    return files, by_name, by_tokens


def resolve_photo(value, by_name, by_tokens):
    if not value:
        return ""
    basename = Path(value.replace("\\", "/")).name
    direct = by_name.get(basename.casefold(), [])
    if len(direct) == 1:
        return direct[0]
    normalized_matches = by_tokens.get(frozenset(tokens(basename)), [])
    if len(normalized_matches) == 1:
        return normalized_matches[0]
    return ""


def auto_photo(name, photos):
    plant_tokens = tokens(name)
    candidates = []
    for photo in photos:
        photo_tokens = tokens(photo.name)
        if plant_tokens and (plant_tokens == photo_tokens or plant_tokens <= photo_tokens):
            candidates.append(photo.name)
    return candidates[0] if len(candidates) == 1 else ""


def main():
    photos, by_name, by_tokens = photo_index()
    with MAPPING.open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream, delimiter=";")
        fields = reader.fieldnames or []
        rows = list(reader)

    photo_names = {path.name for path in photos}
    for row in rows:
        name = row["nome_pianta"].strip()
        if not name:
            continue
        row["nome_pianta"] = name

        if not row.get("categoria", "").strip():
            for prefix, category in CATEGORY_BY_PREFIX.items():
                if name.lower().startswith(prefix):
                    row["categoria"] = category
                    break

        if name in REVISIONS:
            photo, score, status = REVISIONS[name]
        else:
            photo = resolve_photo(row.get("foto", "").strip(), by_name, by_tokens)
            if not photo and row.get("stato", "").strip() == "missing":
                photo = auto_photo(name, photos)

            if not photo:
                row["foto"] = ""
                row["punteggio"] = "0"
                row["stato"] = "missing"
                continue

            plant_raw = raw_tokens(name)
            photo_raw = raw_tokens(photo)
            plant_tokens = tokens(name)
            photo_tokens = tokens(photo)
            if plant_raw == photo_raw:
                score, status = 100, "matched"
            elif plant_tokens == photo_tokens:
                score, status = 90, "matched"
            elif plant_tokens and plant_tokens <= photo_tokens:
                score, status = 95, "matched"
            elif photo_tokens and photo_tokens <= plant_tokens:
                score, status = 80, "matched"
            else:
                common = plant_tokens & photo_tokens
                overlap = round(100 * len(common) / max(len(plant_tokens | photo_tokens), 1))
                if overlap >= 60:
                    score, status = overlap, "da_verificare"
                else:
                    photo, score, status = "", 0, "missing"

        if status == "matched" and photo not in photo_names:
            raise FileNotFoundError(f"Foto non trovata per {name}: {photo}")

        row["foto"] = photo
        row["punteggio"] = str(score)
        row["stato"] = status

    with MAPPING.open("w", encoding="utf-8-sig", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=fields, delimiter=";")
        writer.writeheader()
        writer.writerows(rows)

    from collections import Counter

    states = Counter(row["stato"].strip() for row in rows if row["nome_pianta"].strip())
    print(f"Mapping rivalutato: {sum(states.values())} piante")
    print(f"  stati: {dict(states)}")
    print(f"  foto PNG disponibili: {len(photos)}")
    print("  punteggi: 100 esatto, 80-95 alias/immagine rappresentativa, 0 assente")


if __name__ == "__main__":
    main()
