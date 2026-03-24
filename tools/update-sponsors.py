#!/usr/bin/env python3
"""
update-sponsors.py
──────────────────
Scanne images/sponsors/ et génère assets/sponsors-data.js

Convention de nommage des fichiers :
  TOP_nom.png  → Partenaire titre   (carte featured)
  OFF_nom.png  → Partenaire officiel
  PRI_nom.png  → Partenaire principal
  LOC_nom.png  → Partenaire local
  nom.png      → Autres (affiché en dernier)

Usage :
  cd /chemin/vers/tchalou-volley
  python3 tools/update-sponsors.py
"""

import os, re, json
from datetime import datetime

BASE_DIR     = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SPONSORS_DIR = os.path.join(BASE_DIR, "images", "sponsors")
OUTPUT_FILE  = os.path.join(BASE_DIR, "assets", "sponsors-data.js")

PREFIXES = {
    "TOP_": "titre",
    "OFF_": "officiel",
    "PRI_": "principal",
    "LOC_": "local",
}
VALID_EXT = {".png", ".jpg", ".jpeg", ".webp", ".svg"}
IGNORED   = {".DS_Store", "Thumbs.db"}


def make_name(filename):
    """Génère un nom d'affichage propre depuis le nom de fichier."""
    name = os.path.splitext(filename)[0]
    for prefix in PREFIXES:
        if name.startswith(prefix):
            name = name[len(prefix):]
            break
    name = re.sub(r"[-_]+", " ", name).strip()
    return name.title()


def scan():
    result = {tier: [] for tier in ["titre", "officiel", "principal", "local", "autre"]}

    files = sorted(
        f for f in os.listdir(SPONSORS_DIR)
        if f not in IGNORED
        and not f.startswith(".")
        and os.path.splitext(f)[1].lower() in VALID_EXT
    )

    for fname in files:
        tier = "autre"
        for prefix, t in PREFIXES.items():
            if fname.startswith(prefix):
                tier = t
                break
        result[tier].append({"file": fname, "name": make_name(fname)})

    return result


def write_js(data):
    now = datetime.now().strftime("%Y-%m-%d %H:%M")
    js = (
        f"// Auto-généré par tools/update-sponsors.py — ne pas éditer manuellement\n"
        f"// Dernière mise à jour : {now}\n"
        f"// Préfixes : TOP_ titre · OFF_ officiel · PRI_ principal · LOC_ local\n\n"
        f"const SPONSORS_DATA = {json.dumps(data, ensure_ascii=False, indent=2)};\n"
    )
    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        f.write(js)


if __name__ == "__main__":
    data = scan()
    write_js(data)

    total = sum(len(v) for v in data.values())
    print(f"✓ {total} sponsors → assets/sponsors-data.js")
    labels = {"titre": "TOP", "officiel": "OFF", "principal": "PRI", "local": "LOC", "autre": "—"}
    for tier, items in data.items():
        if items:
            print(f"  [{labels[tier]}] {len(items):2d}  {', '.join(s['name'] for s in items[:4])}"
                  + (" …" if len(items) > 4 else ""))
