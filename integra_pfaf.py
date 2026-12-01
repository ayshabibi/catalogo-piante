#!/usr/bin/env python3
"""Importa i dati strutturati PFAF verificando i nomi scientifici."""

import csv
import json
import re
import sqlite3
import unicodedata
from collections import defaultdict
from decimal import Decimal, InvalidOperation, ROUND_HALF_UP
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PLANTS_FILE = ROOT / "data" / "piante.json"
PFAF_CSV = ROOT / "pfaf data" / "Database_Temperate.csv"
PFAF_DB = ROOT / "pfaf data" / "Plants_For_a_Future_Updated.db"

SOIL_LABELS = {"L": "leggero", "M": "medio", "H": "pesante"}
SHADE_LABELS = {"F": "ombra completa", "S": "mezz'ombra", "N": "pieno sole"}
MOISTURE_LABELS = {
    "D": "asciutto",
    "M": "umido",
    "W": "bagnato",
    "We": "al margine dell'acqua",
    "Wa": "acquatico",
}
PH_LABELS = {"A": "acido", "N": "neutro", "B": "basico"}
HABIT_LABELS = {
    "Annual": "annuale",
    "Biennial": "biennale",
    "Perennial": "perenne",
    "Shrub": "arbusto",
    "Tree": "albero",
    "Bulb": "bulbosa",
    "Climber": "rampicante",
    "Fern": "felce",
    "Bamboo": "bambù",
    "Corm": "cormo",
    "Annual/Biennial": "annuale o biennale",
    "Annual/Perennial": "annuale o perenne",
    "Biennial/Perennial": "biennale o perenne",
    "Perennial Climber": "rampicante perenne",
    "Annual Climber": "rampicante annuale",
}
GROWTH_LABELS = {"F": "rapida", "M": "media", "S": "lenta"}


def format_measure(value):
    value = normalized_value(value)
    if not value:
        return None
    try:
        number = Decimal(value).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
        return f"{number.normalize()} m"
    except InvalidOperation:
        return f"{value} m"


def scientific_key(value):
    value = str(value or "").replace("×", " x ")
    value = re.sub(r"\s+-\s+.*$", "", value)
    value = unicodedata.normalize("NFKD", value)
    value = "".join(char for char in value if not unicodedata.combining(char))
    words = re.findall(r"[a-z]+", value.lower())
    if len(words) > 2 and words[1] == "x":
        words.pop(1)
    if len(words) < 2:
        return ""
    return " ".join(words[:2])


def display_scientific_name(latin_name):
    words = scientific_key(latin_name).split()
    if len(words) != 2:
        return ""
    return f"{words[0].capitalize()} {words[1].lower()}"


def normalized_value(value):
    value = str(value or "").strip()
    return value or None


def code_sequence(value, labels, pattern):
    if not value:
        return None
    value = value.strip()
    codes = re.findall(pattern, value, flags=re.IGNORECASE)
    descriptions = []
    for code in codes:
        normalized = code.capitalize() if len(code) > 1 else code.upper()
        if normalized in labels:
            label = labels[normalized]
            if label not in descriptions:
                descriptions.append(label)
    return ", ".join(descriptions) if descriptions else None


def load_synonyms(species_by_key):
    aliases = defaultdict(set)
    with sqlite3.connect(PFAF_DB) as connection:
        rows = connection.execute(
            'SELECT latinname2, synonym2 FROM Synonyms '
            'UNION SELECT latinname2, synonym2 FROM Synonyms2'
        )
        for accepted_name, synonym in rows:
            accepted_key = scientific_key(accepted_name)
            synonym_key = scientific_key(synonym)
            if accepted_key in species_by_key and synonym_key:
                aliases[synonym_key].add(accepted_key)
    return aliases


def build_profile(record, matched_query, method, match_basis):
    latin_name = record["Latin name"].strip()
    height = format_measure(record.get("Height"))
    width = format_measure(record.get("Width"))
    hazards = normalized_value(record.get("Known hazards"))
    if hazards and hazards.lower() == "none known":
        hazards = "Nessun pericolo noto indicato da PFAF"
    habit = normalized_value(record.get("Habit"))
    growth_rate = normalized_value(record.get("Growth rate"))
    profile = {
        "latin_name": latin_name,
        "scientific_name": display_scientific_name(latin_name),
        "author": normalized_value(record.get("Author")),
        "family": normalized_value(record.get("Family")),
        "common_name": normalized_value(record.get("Common name")),
        "habit": HABIT_LABELS.get(habit, habit) if habit else None,
        "deciduous_or_evergreen": {
            "D": "caducifoglia",
            "E": "sempreverde",
        }.get((record.get("Deciduous/Evergreen") or "").strip().upper()),
        "height": height,
        "width": width,
        "uk_hardiness": normalized_value(record.get("UK Hardiness")),
        "growth_rate": GROWTH_LABELS.get(growth_rate, growth_rate) if growth_rate else None,
        "soil": normalized_value(record.get("Soil")),
        "soil_display": code_sequence(record.get("Soil"), SOIL_LABELS, r"[LMH]"),
        "shade": normalized_value(record.get("Shade")),
        "shade_display": code_sequence(record.get("Shade"), SHADE_LABELS, r"[FSN]"),
        "moisture": normalized_value(record.get("Moisture")),
        "moisture_display": code_sequence(record.get("Moisture"), MOISTURE_LABELS, r"We|Wa|[DMW]"),
        "ph": normalized_value(record.get("pH")),
        "ph_display": code_sequence(record.get("pH"), PH_LABELS, r"[ANB]"),
        "range": normalized_value(record.get("Range")),
        "habitat": normalized_value(record.get("Habitat")),
        "pollinators": normalized_value(record.get("Pollinators")),
        "known_hazards": hazards,
        "synonyms": normalized_value(record.get("Synonyms")),
        "edibility_rating": int(record["EdibilityRating"]) if record.get("EdibilityRating", "").isdigit() else None,
        "medicinal_rating": int(record["MedicinalRating"]) if record.get("MedicinalRating", "").isdigit() else None,
        "self_fertile": {
            "TRUE": True,
            "FALSE": False,
        }.get((record.get("Self-fertile") or "").strip().upper()),
        "well_drained": {
            "TRUE": True,
            "FALSE": False,
        }.get((record.get("Well-drained") or "").strip().upper()),
        "drought_tolerant": {
            "TRUE": True,
            "FALSE": False,
        }.get((record.get("Drought") or "").strip().upper()),
        "frost_tender": {
            "Y": True,
            "N": False,
        }.get((record.get("FrostTender") or "").strip().upper()),
        "scented": {
            "TRUE": True,
            "FALSE": False,
        }.get((record.get("Scented") or "").strip().upper()),
        "pfaf_url": None,
        "match_method": method,
        "match_basis": match_basis,
        "matched_name": matched_query,
        "source": "PFAF Database_Temperate.csv",
    }
    return {key: value for key, value in profile.items() if value is not None}


def main():
    with PFAF_CSV.open(encoding="latin1", newline="") as stream:
        pfaf_rows = list(csv.DictReader(stream))

    species_by_key = defaultdict(list)
    for row in pfaf_rows:
        key = scientific_key(row.get("Latin name"))
        if key:
            species_by_key[key].append(row)
    synonyms = load_synonyms(species_by_key)

    with PLANTS_FILE.open(encoding="utf-8") as stream:
        plants = json.load(stream)

    matched = defaultdict(int)
    unmatched = []
    ambiguous = []
    for plant in plants:
        candidates = []
        gbif = plant.get("gbif") or {}
        existing_pfaf = plant.get("pfaf") or {}
        for source, value in (
            ("latin", plant.get("latin")),
            ("gbif", gbif.get("canonicalName")),
        ):
            key = scientific_key(value)
            if key and all(candidate[1] != key for candidate in candidates):
                candidates.append((source, key, value))
        if existing_pfaf.get("source") != "PFAF Database_Temperate.csv":
            key = scientific_key(existing_pfaf.get("latin_name"))
            if key and all(candidate[1] != key for candidate in candidates):
                candidates.append(("existing-pfaf", key, existing_pfaf["latin_name"]))

        display_key = scientific_key(plant.get("display_name"))
        explicit_keys = [candidate[1] for candidate in candidates]
        if display_key and (
            not explicit_keys
            or any(key.split()[0] == display_key.split()[0] for key in explicit_keys)
        ):
            if all(candidate[1] != display_key for candidate in candidates):
                candidates.append(("catalog-binomial", display_key, plant["display_name"]))

        found = None
        for source, key, query in candidates:
            direct = species_by_key.get(key, [])
            if len(direct) == 1:
                method = "catalog-binomial" if source == "catalog-binomial" else "scientific-name"
                found = (direct[0], query, method, source)
                break
            if len(direct) > 1:
                ambiguous.append((plant["display_name"], query))
                continue

            accepted = synonyms.get(key, set())
            if len(accepted) == 1:
                accepted_key = next(iter(accepted))
                records = species_by_key.get(accepted_key, [])
                if len(records) == 1:
                    found = (records[0], query, "synonym", source)
                    break
                if len(records) > 1:
                    ambiguous.append((plant["display_name"], query))

        if found:
            record, query, method, source = found
            plant["pfaf"] = build_profile(record, query, method, source)
            matched[method] += 1
        elif not existing_pfaf:
            plant["pfaf"] = None
            unmatched.append(plant["display_name"])

    with PLANTS_FILE.open("w", encoding="utf-8") as stream:
        json.dump(plants, stream, ensure_ascii=False, indent=2)
        stream.write("\n")

    print(f"Dati PFAF verificati per {sum(matched.values())}/{len(plants)} piante: {dict(matched)}")
    print(f"Voci senza corrispondenza PFAF certa: {len(unmatched)}")
    print(f"Candidati ambigui non importati: {len(ambiguous)}")


if __name__ == "__main__":
    main()
