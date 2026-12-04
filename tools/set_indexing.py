#!/usr/bin/env python3
"""Включает/выключает индексацию сайта поисковиками.
  python3 tools/set_indexing.py on    # index, follow
  python3 tools/set_indexing.py off   # noindex, nofollow (по умолчанию, пока есть заглушки)
"""
import sys, re, glob
from pathlib import Path
from urllib.parse import urlparse
import xml.etree.ElementTree as ET

mode = (sys.argv[1] if len(sys.argv) > 1 else "off").lower()
if mode not in ("on", "off"):
    sys.exit("использование: set_indexing.py on|off")
sitemap = Path("sitemap.xml")
public_pages = set()
for location in ET.parse(sitemap).findall(".//{http://www.sitemaps.org/schemas/sitemap/0.9}loc"):
    page = urlparse(location.text).path.lstrip("/")
    public_pages.add(page + "index.html" if not page or page.endswith("/") else page)

n = 0
for f in sorted(glob.glob("**/*.html", recursive=True)):
    value = "index, follow" if mode == "on" and f in public_pages else "noindex, nofollow"
    html = Path(f).read_text(encoding="utf-8")
    new = re.sub(r'<meta name="robots" content="[^"]*">',
                 f'<meta name="robots" content="{value}">', html)
    if new == html and '<meta name="robots"' not in html:
        new = html.replace("</head>", f'<meta name="robots" content="{value}">\n</head>', 1)
    if new != html:
        open(f, "w", encoding="utf-8").write(new)
        n += 1
print(f"mode={mode}: обновлено {n} страниц")
