#!/usr/bin/env python3
"""Assemble the static site.

Each file in src/pages/ starts with a JSON settings block inside an HTML
comment, followed by the page's <main> content. This script wraps that content
in the shared head, header and footer from src/partials/ and writes the result
to public/. Run it after editing anything in src/:

    python3 build.py

No third-party packages are needed.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "src"
OUT = ROOT / "public"
SITE_URL = "https://mathsworkedout.co.uk"

NAV = [
    ("home", "index.html", "Home"),
    ("gcse", "gcse.html", "GCSE"),
    ("alevel", "a-level.html", "A level"),
    ("notes", "notes.html", "Notes"),
    ("about", "about.html", "About"),
    ("pricing", "book.html", "Prices"),
    ("contact", "contact.html", "Contact"),
]


def partial(name):
    return (SRC / "partials" / name).read_text(encoding="utf-8")


def nav_items(active):
    items = []
    for key, href, label in NAV:
        current = ' aria-current="page"' if key == active else ""
        items.append(f'<li><a href="{href}"{current}>{label}</a></li>')
    return "\n          ".join(items)


def build():
    head, header, footer = partial("head.html"), partial("header.html"), partial("footer.html")
    pages = sorted((SRC / "pages").glob("*.html"))
    sitemap = []
    for page in pages:
        text = page.read_text(encoding="utf-8")
        m = re.match(r"\s*<!--\s*(\{.*?\})\s*-->\s*", text, re.S)
        if not m:
            raise SystemExit(f"{page.name}: missing JSON settings comment")
        meta = json.loads(m.group(1))
        body = text[m.end():]
        path = meta.get("path", page.name)
        canonical = SITE_URL + "/" + ("" if path == "index.html" else path)
        extra_head = meta.get("head", "")
        robots = '<meta name="robots" content="noindex">' if meta.get("noindex") else ""
        html = (
            head.replace("{{title}}", meta["title"])
            .replace("{{description}}", meta["description"])
            .replace("{{canonical}}", canonical)
            .replace("{{robots}}", robots)
            .replace("{{extra_head}}", extra_head)
            + header.replace("{{nav}}", nav_items(meta.get("nav", "")))
            + body.rstrip()
            + "\n"
            + footer
        )
        (OUT / page.name).write_text(html, encoding="utf-8")
        if not meta.get("noindex"):
            sitemap.append(canonical)

    urls = "\n".join(f"  <url><loc>{u}</loc></url>" for u in sitemap)
    (OUT / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f"{urls}\n</urlset>\n",
        encoding="utf-8",
    )
    print(f"Built {len(pages)} pages into {OUT}/")


if __name__ == "__main__":
    build()
