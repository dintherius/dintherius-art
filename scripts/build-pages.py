#!/usr/bin/env python3
"""Regenerate static work pages, the works index list, and sitemap.xml from js/works.js."""

import html
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://dintherius.art"


def load_data():
    script = """
const fs = require("fs");
const src = fs.readFileSync("js/works.js", "utf8");
const window = {};
eval(src);
process.stdout.write(JSON.stringify({ edition: window.EDITION, works: window.WORKS }));
"""
    raw = subprocess.check_output(["node", "-e", script], cwd=ROOT)
    return json.loads(raw)


def field(work, edition, key):
    return work.get(key) or edition.get(key) or ""


def esc(value):
    return html.escape(str(value), quote=True)


def newest(works):
    return sorted(works, key=lambda work: work.get("date") or "", reverse=True)


def header(prefix, current):
    def item(href, label, key):
        current_attr = ' aria-current="page"' if current == key else ""
        return f'<a href="{prefix}{href}"{current_attr}>{label}</a>'

    return f"""    <header class="site-header">
      <a class="wordmark" href="{prefix}index.html">Dintherius</a>
      <nav class="nav" aria-label="Primary">
        {item("works.html", "Works", "works")}
        {item("about.html", "About", "about")}
        {item("contact.html", "Contact", "contact")}
      </nav>
    </header>"""


def footer(prefix):
    return f"""    <footer class="site-footer">
      <a class="footer-mark" href="{prefix}index.html">
        <img src="{prefix}images/dintherius-wordmark.svg" alt="" width="3975" height="588">
        <span>© Dintherius</span>
      </a>
      <nav class="footer-nav" aria-label="Footer">
        <a href="{prefix}works.html">Works</a>
        <a href="{prefix}about.html">About</a>
        <a href="{prefix}contact.html">Contact</a>
      </nav>
    </footer>"""


def head(title, description, canonical, image, prefix):
    return f"""<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8">
  <title>{esc(title)}</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="{esc(description)}">
  <link rel="canonical" href="{esc(canonical)}">
  <meta property="og:title" content="{esc(title)}">
  <meta property="og:description" content="{esc(description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="{esc(canonical)}">
  <meta property="og:image" content="{esc(image)}">
  <meta property="og:locale" content="en_GB">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#f6f6f4">
  <link rel="icon" href="/favicon-d.svg" type="image/svg+xml">
  <link rel="stylesheet" href="{prefix}css/site.css">
</head>"""


def work_page(work, edition, newer, older):
    title = work["title"]
    slug = work["slug"]
    canonical = f"{SITE}/works/{slug}.html"
    image_url = f"{SITE}/{work['image']}"
    alt = f"{title} — photograph forthcoming" if work.get("placeholder") else title
    placeholder_class = " is-placeholder" if work.get("placeholder") else ""
    description = f"{title} by Dintherius. Limited-edition print, approx. 60 × 60 cm."

    facts = [
        ("Dimensions", field(work, edition, "dimensions")),
        ("Paper", field(work, edition, "paper")),
        ("Edition", field(work, edition, "edition")),
    ]
    fact_html = "\n".join(
        f"          <dt>{esc(label)}</dt>\n          <dd>{esc(value)}</dd>"
        for label, value in facts if value
    )

    status = f'        <p class="status">{esc(work["status"])}</p>\n' if work.get("status") else ""
    text = f'        <p class="note-line">{esc(work["text"])}</p>\n' if work.get("text") else ""
    caption = '          <figcaption>Photograph forthcoming.</figcaption>\n' if work.get("placeholder") else ""
    insitu = ""
    if work.get("inSitu"):
        insitu = f"""        <figure class="insitu">
          <img src="../{esc(work["inSitu"])}" alt="{esc(title)}, in situ" width="1600" height="1600" loading="lazy">
        </figure>
"""

    nav = []
    if newer:
        nav.append(f'<a href="{esc(newer["slug"])}.html" data-step="prev">Previous work · {esc(newer["title"])}</a>')
    nav.append('<a href="../works.html">All works</a>')
    if older:
        nav.append(f'<a href="{esc(older["slug"])}.html" data-step="next">Next work · {esc(older["title"])}</a>')

    ld = {
        "@context": "https://schema.org",
        "@type": "VisualArtwork",
        "name": title,
        "creator": {"@type": "Person", "name": "Dintherius"},
        "artform": "Print",
        "artworkSurface": field(work, edition, "paper"),
        "width": "approx. 60 cm",
        "height": "approx. 60 cm",
        "image": image_url,
        "url": canonical,
    }

    return f"""{head(title + " — Dintherius", description, canonical, image_url, "../")}
<body>
  <a class="skip" href="#content">Skip to content</a>
  <div class="wrap">
{header("../", "works")}
    <main id="content">
      <p class="back"><a href="../works.html">All works</a></p>
      <article class="work-layout">
        <div>
          <figure class="work-figure{placeholder_class}">
            <img src="../{esc(work["image"])}" alt="{esc(alt)}" width="1600" height="1600">
{caption}          </figure>
{insitu}        </div>
        <div class="work-copy">
          <h1>{esc(title)}</h1>
{status}          <dl class="facts">
{fact_html}
          </dl>
          <p class="note-line">{esc(field(work, edition, "signed"))}</p>
          <p class="quiet">{esc(field(work, edition, "certificate"))}</p>
          <p class="availability">{esc(field(work, edition, "availability"))}</p>
{text}          <a class="enquire" href="../contact.html?work={esc(work["id"])}#enquiry">Enquire, purchase or commission</a>
          <nav class="work-nav" aria-label="Works">
            {" ".join(nav)}
          </nav>
        </div>
      </article>
    </main>
{footer("../")}
  </div>
  <script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
  <script src="../js/keys.js"></script>
</body>
</html>
"""


def works_index(works, edition):
    items = []
    elements = []
    for position, work in enumerate(works, start=1):
        alt = f'{work["title"]} — photograph forthcoming' if work.get("placeholder") else work["title"]
        lazy = ' loading="lazy"' if position > 2 else ""
        items.append(f"""        <li>
          <a href="works/{esc(work["slug"])}.html">
            <img src="{esc(work["image"])}" alt="{esc(alt)}" width="1600" height="1600"{lazy}>
            <h2>{esc(work["title"])}</h2>
            <p class="meta">{esc(field(work, edition, "edition"))}</p>
          </a>
        </li>""")
        elements.append({
            "@type": "ListItem",
            "position": position,
            "url": f'{SITE}/works/{work["slug"]}.html',
            "name": work["title"],
        })

    note = ""
    if any(work.get("placeholder") for work in works):
        note = '      <p class="note">Photographs forthcoming.</p>\n'

    ld = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Works — Dintherius",
        "url": f"{SITE}/works.html",
        "mainEntity": {"@type": "ItemList", "itemListElement": elements},
    }
    count = f"{len(works)} works"
    description = "Prints by Dintherius."
    canonical = f"{SITE}/works.html"
    image = f'{SITE}/{works[0]["image"]}' if works else f"{SITE}/images/dintherius-wordmark.svg"

    return f"""{head("Works — Dintherius", description, canonical, image, "")}
<body>
  <a class="skip" href="#content">Skip to content</a>
  <div class="wrap">
{header("", "works")}
    <main id="content" class="works-page">
      <div class="works-head">
        <h1>Works</h1>
        <p class="count">{esc(count)}</p>
      </div>
{note}      <ul class="gallery">
{chr(10).join(items)}
      </ul>
    </main>
{footer("")}
  </div>
  <script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</body>
</html>
"""


def sitemap(works):
    urls = [
        f"{SITE}/",
        f"{SITE}/works.html",
        f"{SITE}/about.html",
        f"{SITE}/contact.html",
    ]
    urls.extend(f'{SITE}/works/{work["slug"]}.html' for work in works)
    body = "\n".join(f"  <url><loc>{url}</loc></url>" for url in urls)
    return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + "\n</urlset>\n"


def main():
    data = load_data()
    edition = data["edition"]
    works = newest(data["works"])
    out = ROOT / "works"
    out.mkdir(exist_ok=True)
    for index, work in enumerate(works):
        newer = works[index - 1] if index > 0 else None
        older = works[index + 1] if index < len(works) - 1 else None
        path = out / f'{work["slug"]}.html'
        path.write_text(work_page(work, edition, newer, older), encoding="utf-8")
        print(path.relative_to(ROOT))
    (ROOT / "works.html").write_text(works_index(works, edition), encoding="utf-8")
    (ROOT / "sitemap.xml").write_text(sitemap(works), encoding="utf-8")
    print("works.html")
    print("sitemap.xml")


if __name__ == "__main__":
    main()
