#!/usr/bin/env python3
"""
Importatore dati botanici per il catalogo "Erbario".

Fonti:
  - GBIF (https://www.gbif.org) — API REST pubblica, dati CC0/CC BY 4.0
      * tassonomia: nome canonico, autore, famiglia, genere, ordine, sinonimi
  - PFAF (https://pfaf.org) — database "Plants For A Future"; testo protetto da
      copyright. Qui si fa SOLO web-scraping delle pagine pubbliche per uso
      personale, con richieste lente e rispettose del server.

Output:
  - data/piante.csv  (tabella piatta, separatore ';', UTF-8 BOM, per Excel)
  - data/piante.json (struttura nidificata, per l'app web)

Licenze: i dati GBIF richiedono attribuzione (CC BY); i testi PFAF non vengono
redistribuiti integralmente (si conservano solo valori/fatti sintetici).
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

GBIF_API = "https://api.gbif.org/v1/species"
PFAF_BASE = "https://pfaf.org/user/Plant.aspx"
USER_AGENT = "ErbarioCatalogo/1.0 (uso personale)"
DELAY_SECONDS = 1.5
TIMEOUT = 30

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(SCRIPT_DIR, "data")
JSON_FILE = os.path.join(DATA_DIR, "piante.json")
CSV_FILE = os.path.join(DATA_DIR, "piante.csv")


# ---------------------------------------------------------------------------
# Mappa nomi (come in app.js) -> nome latino per le query GBIF/PFAF
# ---------------------------------------------------------------------------
NAME_TO_LATIN = {
    "Rosmarino officinale PROSTRATUS": "Rosmarinus officinalis",
    "rosmarinus offic. majorcan pink": "Rosmarinus officinalis",
    "Timo serpillo": "Thymus serpyllum",
    "SANTOLINA ETRUSCA": "Santolina etrusca",
    "Phlomis fructicosa": "Phlomis fruticosa",
    "Agapanthus bianco": "Agapanthus africanus",
    "Agapanthus viola": "Agapanthus africanus",
    "Agapanthus violetto": "Agapanthus africanus",
    "CISTUS hybridus (C. corbariensis)": "Cistus x hybridus",
    "Cistus ALBIDUS": "Cistus albidus",
    "Cistus SALVIIFOLIUS": "Cistus salviifolius",
    "Pitosporo": "Pittosporum tobira",
    "EUGENIA NEW PORT": "Syzygium australe",
    "Eugenia new port": "Syzygium australe",
    "PHORMIUM": "Phormium tenax",
    "PHORMIUM tenax Variegatum": "Phormium tenax",
    "PHORMIUM tenax Rainbow Queen": "Phormium tenax",
    "PHORMIUM tenax Atropurpureum": "Phormium tenax",
    "CINERARIA MARITTIMA": "Jacobaea maritima",
    "Echium fastuosum - pride of madeira": "Echium candicans",
    "Ginestra": "Spartium junceum",
    "Teucrum": "Teucrium fruticans",
    "Bosso - buxus": "Buxus sempervirens",
    "Ligustrus": "Ligustrum vulgare",
    "ALLIUM MILLENIUM": "Allium",
    "AMPELOPSIS VEITCHII": "Parthenocissus tricuspidata",
    "Stipa tenuissima": "Nassella tenuissima",
    "CALAMAGROSTIS": "Calamagrostis",
    "CAREX": "Carex oshimensis",
    "FESTUCA": "Festuca glauca",
    "PENNISETUM": "Pennisetum",
    "DASYLIRION serratifolium": "Dasylirion serratifolium",
    "DASYLIRION longissimum": "Dasylirion longissimum",
    "YUCCA rostratum": "Yucca rostrata",
    "AGAVE americana": "Agave americana",
    "CANNA Tropicanna - durban": "Canna indica",
    "ATHYRIUM FILIX FEMINA": "Athyrium filix-femina",
    "matteuccia struthiopteris": "Matteuccia struthiopteris",
    "Sedum rubrotinctum": "Sedum rubrotinctum",
    "Sempervivum tectorum": "Sempervivum tectorum",
}


def latin_query_name(display_name):
    """Restituisce il nome latino da usare per le query GBIF/PFAF."""
    if display_name in NAME_TO_LATIN:
        return NAME_TO_LATIN[display_name]
    m = re.match(r"([A-Z][a-z]+)[a-z]*\s+([a-z]+)", display_name)
    if m:
        return f"{m.group(1)} {m.group(2)}"
    return display_name


# ---------------------------------------------------------------------------
# Estrazione nome pianta da app.js
# ---------------------------------------------------------------------------
def extract_plants_from_js(app_js_path):
    """Legge plantGroups e plantPhotos da app.js; restituisce lista di dict
    {display_name, category, page, image} per le piante CON foto."""
    with open(app_js_path, "r", encoding="utf-8") as f:
        content = f.read()

    photos = {}
    m = re.search(r"const plantPhotos = \{(.*?)\};", content, re.DOTALL)
    if m:
        for name, path in re.findall(r'"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"', m.group(1)):
            photos[name] = path

    groups = []
    group_pattern = re.compile(
        r'\{\s*category:\s*"([^"]+)",\s*page:\s*(\d+),\s*names:\s*\[(.*?)\]\s*\}',
        re.DOTALL,
    )
    for category, page, names_block in group_pattern.findall(content):
        names = re.findall(r'"((?:[^"\\]|\\.)*)"', names_block)
        groups.append({"category": category, "page": int(page), "names": names})

    plants = []
    seen = set()
    for group in groups:
        for name in group["names"]:
            if name in photos and name not in seen:
                seen.add(name)
                plants.append({
                    "display_name": name,
                    "category": group["category"],
                    "page": group["page"],
                    "image": photos[name],
                })
    return plants


# ---------------------------------------------------------------------------
# HTTP helper
# ---------------------------------------------------------------------------
def http_get(url, params=None, headers=None):
    if HAS_REQUESTS:
        resp = requests.get(url, params=params, headers=headers, timeout=TIMEOUT)
        resp.raise_for_status()
        return resp
    import urllib.request
    if params:
        url = url + "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers=headers or {})
    return urllib.request.urlopen(req, timeout=TIMEOUT)


# ---------------------------------------------------------------------------
# GBIF
# ---------------------------------------------------------------------------
def fetch_gbif_taxonomy(latin_name):
    """Interroga GBIF per la tassonomia. Restituisce dict o None."""
    headers = {"User-Agent": USER_AGENT}
    params = {"name": latin_name, "limit": 3}
    try:
        resp = http_get(GBIF_API, params=params, headers=headers)
        data = resp.json() if HAS_REQUESTS else json.loads(resp.read().decode("utf-8"))
    except Exception as e:
        print(f"  [GBIF] errore per '{latin_name}': {e}", file=sys.stderr)
        return None

    results = data.get("results", []) if isinstance(data, dict) else []
    if not results:
        return None
    best = results[0]
    for r in results:
        if r.get("taxonomicStatus") == "ACCEPTED":
            best = r
            break
    return {
        "canonicalName": best.get("canonicalName"),
        "scientificName": best.get("scientificName"),
        "authorship": best.get("authorship"),
        "family": best.get("family"),
        "genus": best.get("genus"),
        "order": best.get("order"),
        "kingdom": best.get("kingdom"),
        "phylum": best.get("phylum"),
        "class": best.get("class"),
        "rank": best.get("rank"),
        "taxonomicStatus": best.get("taxonomicStatus"),
        "vernacularName": best.get("vernacularName"),
        "usageKey": best.get("key") or best.get("nubKey"),
        "publishedIn": best.get("publishedIn"),
    }


# ---------------------------------------------------------------------------
# PFAF (scraping HTML)
# ---------------------------------------------------------------------------
def clean_text(fragment):
    text = re.sub(r"<[^>]+>", " ", fragment)
    import html as _html
    text = _html.unescape(text)
    text = re.sub(r"\s+", " ", text)
    return text.strip(" -:;")


def find_section_value(html, label):
    patterns = {
        "Latin name": r"Latin\s*[Nn]ame",
        "Family": r"Family",
        "Common name": r"Common\s*[Nn]ame",
        "Author": r"Author",
        "Habit": r"Habit",
        "Height": r"Height",
        "Width": r"Width",
        "UK Hardiness": r"UK\s*[Hh]ardiness|USDA\s*hardiness",
        "Range": r"\bRange\b",
        "Habitat": r"Habitats?",
        "Soil": r"Soil",
        "Shade": r"Shade",
        "Moisture": r"Moisture",
        "pH": r"\bpH\b",
        "Known Hazards": r"Known\s*Hazards",
        "Synonyms": r"Synonyms",
        "Propagation": r"Propagation",
    }
    pat = patterns.get(label)
    if not pat:
        return ""
    m = re.search(pat, html)
    if not m:
        return ""
    after = html[m.end():m.end() + 900]
    stop = re.search(r"(Known Hazards|Edibility Rating|Other Uses|Medicinal Rating|Physical Characteristics|Main Bloom|USDA hardiness)", after)
    if stop:
        after = after[:stop.start()]
    return clean_text(after)


def fetch_pfaf(latin_name):
    """Scarica e analizza la pagina PFAF. Restituisce dict."""
    url = PFAF_BASE + "?" + urllib.parse.urlencode({"LatinName": latin_name})
    try:
        resp = http_get(url, headers={"User-Agent": USER_AGENT})
        html = resp.text if HAS_REQUESTS else resp.read().decode("utf-8", "ignore")
    except Exception as e:
        print(f"  [PFAF] errore per '{latin_name}': {e}", file=sys.stderr)
        return None

    # La pagina espone i dati in <span id="ContentPlaceHolder1_lblXXX">...<font>VALORE</font>
    def span_val(field_id):
        m = re.search(
            r'id="ContentPlaceHolder1_' + field_id + r'"[^>]*>(.*?)</span>',
            html, re.DOTALL,
        )
        if not m:
            return ""
        return clean_text(m.group(1))


    # rating: numero di stelle "piene" (file NON Grey) tra le 5 immagini rating
    def rating_count(prefix):
        srcs = re.findall(r'id="ContentPlaceHolder1_' + prefix + r'\d+"\s+src="([^"]+)"', html)
        full = [s for s in srcs if "Grey" not in s]
        return len(full)

    blurb = ""
    meta = re.search(r'<meta[^>]+name=["\']description["\'][^>]+content=["\'](.*?)["\']', html, re.DOTALL)
    if meta:
        blurb = meta.group(1).replace("\\\"", '"').replace("\\n", " ").replace("\\r", " ")

    title_m = re.search(r"<title>(.*?)</title>", html, re.DOTALL)
    title = title_m.group(1).strip() if title_m else ""

    def grab(pattern, source):
        m = re.search(pattern, source)
        return m.group(1).strip() if m else ""

    result = {
        "pfaf_url": url,
        "latin_name": span_val("lbldisplatinname"),
        "common_name": span_val("lblCommanName"),
        "family": span_val("lblFamily"),
        "author": "",
        "habit": grab(r"is an?\s+((?:evergreen|deciduous)\s+\w+)", blurb),
        "height": clean_text(grab(r"growing to\s+([\d.]+\s*m[^.]*?)\s+by\s", blurb)),
        "width": clean_text(grab(r"by\s+([\d.]+\s*m)[^)]*\)", blurb)),
        "uk_hardiness": grab(r"hardy to\s+(UK zone[^.]*)\.", blurb),
        "range": span_val("lblRange"),
        "habitat": span_val("lblhabitats"),
        "soil": grab(r"Suitable for:\s*([^.]*)\.", blurb),
        "shade": grab(r"(cannot grow in (?:the )?shade|can grow in (?:full|deep)? ?shade|prefers (?:light|semi)?[- ]?shade)", blurb),
        "moisture": grab(r"prefers\s+(dry\s+or\s+moist|dry|moist|wet)\s+soil", blurb),
        "ph": grab(r"Suitable pH:\s*([^.]*)\.", blurb),
        "known_hazards": span_val("lblKnownHazards"),
        "synonyms": span_val("lblSynonyms"),
        "propagation": "",
        "edibility_rating": rating_count("imgEdrating"),
        "medicinal_rating": rating_count("imgMedRating"),
    }

    lower = blurb.lower()
    if "evergreen" in lower:
        result["deciduous_or_evergreen"] = "Evergreen"
    elif "deciduous" in lower:
        result["deciduous_or_evergreen"] = "Deciduous"
    result["self_fertile"] = "self-fertile" in lower
    m = re.search(r"pollinated by\s+([^.]+)", blurb, re.IGNORECASE)
    result["pollinators"] = clean_text(m.group(1)) if m else None
    result["frost_tender"] = "not frost tender" not in lower and "frost tender" in lower

    pm = re.search(r"Propagation(.*?)(?:Physical Characteristics|Edible Uses|Cultivation|$)", html, re.DOTALL)
    if pm:
        result["propagation"] = clean_text(pm.group(1))[:140]

    # Per rispetto del copyright PFAF, i testi descrittivi lunghi vengono ridotti
    # a un estratto sintetico (le proprietà fattuali brevi restano integrali).
    for long_field in ("known_hazards", "synonyms"):
        if result.get(long_field):
            result[long_field] = result[long_field][:140]

    # author: "Nome - L." (iniziale dopo trattino) oppure sezione "Author X. Botanical References"
    am = re.search(r"Author\s*([A-Za-z.]+)\s*Botanical\s*References", html)
    if am:
        result["author"] = am.group(1).strip()
    else:
        lm = result["latin_name"]
        dash = re.search(r"\s[-–—]\s*([A-Z][A-Za-z.]*)\s*$", lm)
        if dash:
            result["author"] = dash.group(1).strip(" .")

    return result


# ---------------------------------------------------------------------------
# Esportazione CSV (tabella piatta)
# ---------------------------------------------------------------------------
CSV_FIELDS = [
    ("display_name", "Nome catalogo"),
    ("category", "Categoria"),
    ("page", "Pagina"),
    ("latin", "Nome latino (query)"),
    ("image", "Foto"),
    # GBIF
    ("gbif:canonicalName", "GBIF canonicalName"),
    ("gbif:scientificName", "GBIF scientificName"),
    ("gbif:authorship", "GBIF authorship"),
    ("gbif:family", "GBIF family"),
    ("gbif:genus", "GBIF genus"),
    ("gbif:order", "GBIF order"),
    ("gbif:kingdom", "GBIF kingdom"),
    ("gbif:phylum", "GBIF phylum"),
    ("gbif:class", "GBIF class"),
    ("gbif:rank", "GBIF rank"),
    ("gbif:taxonomicStatus", "GBIF taxonomicStatus"),
    ("gbif:vernacularName", "GBIF nome comune"),
    ("gbif:usageKey", "GBIF usageKey"),
    ("gbif:publishedIn", "GBIF publishedIn"),
    # PFAF
    ("pfaf:latin_name", "PFAF nome latino"),
    ("pfaf:common_name", "PFAF nome comune"),
    ("pfaf:family", "PFAF famiglia"),
    ("pfaf:author", "PFAF autore"),
    ("pfaf:habit", "PFAF portamento"),
    ("pfaf:deciduous_or_evergreen", "PFAF deciduo/sempreverde"),
    ("pfaf:height", "PFAF altezza"),
    ("pfaf:width", "PFAF larghezza"),
    ("pfaf:uk_hardiness", "PFAF rusticità UK"),
    ("pfaf:range", "PFAF areale"),
    ("pfaf:habitat", "PFAF habitat"),
    ("pfaf:soil", "PFAF suolo"),
    ("pfaf:shade", "PFAF ombra"),
    ("pfaf:moisture", "PFAF umidità"),
    ("pfaf:ph", "PFAF pH"),
    ("pfaf:known_hazards", "PFAF pericoli noti"),
    ("pfaf:synonyms", "PFAF sinonimi"),
    ("pfaf:propagation", "PFAF propagazione"),
    ("pfaf:edibility_rating", "PFAF edibility (0-5)"),
    ("pfaf:medicinal_rating", "PFAF medicinal (0-5)"),
    ("pfaf:self_fertile", "PFAF autoferrile"),
    ("pfaf:pollinators", "PFAF impollinatori"),
    ("pfaf:frost_tender", "PFAF sensibile al gelo"),
    ("pfaf:pfaf_url", "PFAF URL"),
]


def _get_nested(record, path):
    """Recupera un valore da un percorso con ':' (es. 'gbif:family')."""
    value = record
    for key in path.split(":"):
        if not isinstance(value, dict):
            return ""
        value = value.get(key)
    return "" if value is None else value


def write_csv(records):
    with open(CSV_FILE, "w", encoding="utf-8-sig", newline="") as f:
        writer = csv.writer(f, delimiter=";", quoting=csv.QUOTE_MINIMAL)
        writer.writerow([header for _, header in CSV_FIELDS])
        for record in records:
            row = []
            for key, _ in CSV_FIELDS:
                if ":" in key:
                    value = _get_nested(record, key)
                else:
                    value = record.get(key)
                row.append("" if value is None else str(value))
            writer.writerow(row)



def main():
    app_js = os.path.join(SCRIPT_DIR, "app.js")
    if not os.path.exists(app_js):
        print(f"File non trovato: {app_js}", file=sys.stderr)
        sys.exit(1)

    plants = extract_plants_from_js(app_js)
    print(f"Trovate {len(plants)} piante con foto corrispondente.\n")

    out = []
    for i, plant in enumerate(plants):
        latin = latin_query_name(plant["display_name"])
        print(f"[{i+1}/{len(plants)}] {plant['display_name']} -> latino: {latin}")

        gbif = fetch_gbif_taxonomy(latin)
        if gbif:
            print(f"    GBIF: {gbif.get('canonicalName')} ({gbif.get('family')})")

        time.sleep(DELAY_SECONDS)

        pfaf = fetch_pfaf(latin)
        if pfaf:
            print(f"    PFAF: ed={pfaf.get('edibility_rating')} med={pfaf.get('medicinal_rating')}")

        out.append({
            "display_name": plant["display_name"],
            "category": plant["category"],
            "page": plant["page"],
            "image": plant["image"],
            "latin": latin,
            "gbif": gbif,
            "pfaf": pfaf,
        })
        time.sleep(DELAY_SECONDS)

    os.makedirs(DATA_DIR, exist_ok=True)
    with open(JSON_FILE, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    write_csv(out)

    print(f"\nSalvati {len(out)} record in:")
    print(f"  - {JSON_FILE}")
    print(f"  - {CSV_FILE}")
    print("Nota: dati GBIF = CC0/CC BY (richiede attribuzione); testi PFAF = copyright,")
    print("conservati solo come valori sintetici per uso personale.")


if __name__ == "__main__":
    main()
