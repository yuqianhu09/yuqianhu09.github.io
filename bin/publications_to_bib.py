#!/usr/bin/env python3
"""Regenerate _bibliography/papers.bib from _data/publications.yml.

_data/publications.yml is the single source of truth for publication data.
Run this after editing it:  python3 bin/publications_to_bib.py
"""
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "_data" / "publications.yml"
DST = ROOT / "_bibliography" / "papers.bib"

ENTRY_TYPE = {
    "journal": "article",
    "preprint": "article",
    "thesis": "phdthesis",
}
VENUE_FIELD = {"article": "journal", "phdthesis": "school"}


def bib_name(full_name: str) -> str:
    parts = full_name.split()
    return f"{parts[-1]}, {' '.join(parts[:-1])}" if len(parts) > 1 else full_name


def main() -> None:
    pubs = yaml.safe_load(SRC.read_text(encoding="utf-8"))
    out = [
        "---",
        "---",
        "",
        "% Generated from _data/publications.yml by bin/publications_to_bib.py.",
        "% Do not edit by hand.",
        "",
    ]
    for p in pubs:
        etype = ENTRY_TYPE.get(p["type"], "inproceedings")
        venue = p["venue"]
        if etype == "phdthesis":
            venue = "University of Maryland, College Park"
        fields = [
            ("title", p["title"]),
            ("author", " and ".join(bib_name(a) for a in p["authors"])),
            (VENUE_FIELD.get(etype, "booktitle"), venue),
            ("year", str(p["year"])),
        ]
        for key in ("volume", "number", "pages"):
            if p.get(key):
                fields.append((key, str(p[key]).replace("–", "--")))
        links = p.get("links") or {}
        if links.get("doi"):
            fields.append(("doi", links["doi"]))
        if links.get("arxiv"):
            fields += [("eprint", links["arxiv"]), ("archivePrefix", "arXiv")]
        for key in ("pdf", "openreview", "code", "dataset", "project"):
            if links.get(key):
                fields.append(("url" if key in ("pdf", "openreview") else key, links[key]))
        if p.get("preview"):
            fields.append(("preview", p["preview"]))
        if p.get("award"):
            fields.append(("note", p["award"]))
        if p.get("selected"):
            fields.append(("selected", "true"))
        seen, body = set(), []
        for k, v in fields:
            if k in seen:
                continue
            seen.add(k)
            body.append(f"  {k}={{{v}}}")
        out.append(f"@{etype}{{{p['key']},\n" + ",\n".join(body) + "\n}\n")
    DST.write_text("\n".join(out), encoding="utf-8")
    print(f"Wrote {len(pubs)} entries to {DST.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
