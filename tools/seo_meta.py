#!/usr/bin/env python3
"""Проставляет canonical, og:url, og:image, twitter-card и hreflang.
Идемпотентно: повторный запуск ничего не дублирует."""
import os, re, glob, sys

DOMAIN = "https://aminogen.health"
MARK = "<!-- seo:meta -->"

def page_url(path):
    p = path.replace(os.sep, "/")
    if p.endswith("index.html"):
        p = p[: -len("index.html")]
    return DOMAIN + "/" + p

def rel(path):
    depth = path.count("/")
    return "../" * depth if depth else ""

GROUPS = {
    "index.html": "home",
    "en/index.html": "home", "de/index.html": "home", "es/index.html": "home",
    "pro.html": "pro",
    "en/pro.html": "pro", "de/pro.html": "pro", "es/pro.html": "pro",
    "shop/index.html": "shop",
    "en/shop/index.html": "shop", "de/shop/index.html": "shop", "es/shop/index.html": "shop",
    "care/index.html": "care",
    "en/care/index.html": "care", "de/care/index.html": "care", "es/care/index.html": "care",
}
HREFLANG = {
    "index.html": "uk", "pro.html": "uk", "shop/index.html": "uk", "care/index.html": "uk",
    "en/index.html": "en", "en/pro.html": "en", "en/shop/index.html": "en", "en/care/index.html": "en",
    "de/index.html": "de", "de/pro.html": "de", "de/shop/index.html": "de", "de/care/index.html": "de",
    "es/index.html": "es", "es/pro.html": "es", "es/shop/index.html": "es", "es/care/index.html": "es",
}
by_group = {}
for f, g in GROUPS.items():
    by_group.setdefault(g, []).append(f)

def esc(s):
    return (s.replace("&", "&amp;").replace('"', "&quot;")
             .replace("<", "&lt;").replace(">", "&gt;"))

def meta_content(html, pattern):
    m = re.search(pattern, html)
    return m.group(1).strip() if m else ""

changed = 0
for f in sorted(glob.glob("**/*.html", recursive=True)):
    html = open(f, encoding="utf-8").read()
    if MARK in html:
        continue
    url = page_url(f)
    title = meta_content(html, r'<title>(.*?)</title>')
    desc = meta_content(html, r'<meta name="description" content="(.*?)"')
    if not desc:
        desc = meta_content(html, r'<meta property="og:description" content="(.*?)"') or title
    img = DOMAIN + "/og-cover-2026-brand.png"
    lines = [MARK,
             f'<link rel="canonical" href="{url}">',
             f'<meta property="og:url" content="{url}">',
             '<meta property="og:site_name" content="AMINOGEN">',
             f'<meta property="og:image" content="{img}">',
             '<meta property="og:image:width" content="1200">',
             '<meta property="og:image:height" content="630">',
             '<meta property="og:image:alt" content="AMINOGEN — Lab USA Research Sciences, research-grade peptides">',
             '<meta name="twitter:card" content="summary_large_image">',
             f'<meta name="twitter:image" content="{img}">']
    if not re.search(r'<meta property="og:title"', html):
        lines.append(f'<meta property="og:title" content="{esc(title)}">')
    if not re.search(r'<meta property="og:description"', html):
        lines.append(f'<meta property="og:description" content="{esc(desc)}">')
    g = GROUPS.get(f)
    if g:
        for other in sorted(by_group[g]):
            lines.append(f'<link rel="alternate" hreflang="{HREFLANG[other]}" href="{page_url(other)}">')
        default = next(x for x in by_group[g] if HREFLANG[x] == "uk")
        lines.append(f'<link rel="alternate" hreflang="x-default" href="{page_url(default)}">')
    block = "\n".join(lines) + "\n"
    if "</head>" not in html:
        print("!! нет </head>:", f); continue
    html = html.replace("</head>", block + "</head>", 1)
    open(f, "w", encoding="utf-8").write(html)
    changed += 1

print(f"обновлено файлов: {changed}")
