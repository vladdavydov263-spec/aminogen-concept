#!/usr/bin/env python3
"""Включает/выключает индексацию сайта поисковиками.
  python3 tools/set_indexing.py on    # index, follow
  python3 tools/set_indexing.py off   # noindex, nofollow (по умолчанию, пока есть заглушки)
"""
import sys, re, glob

mode = (sys.argv[1] if len(sys.argv) > 1 else "off").lower()
if mode not in ("on", "off"):
    sys.exit("использование: set_indexing.py on|off")
value = "index, follow" if mode == "on" else "noindex, nofollow"

n = 0
for f in sorted(glob.glob("**/*.html", recursive=True)):
    html = open(f, encoding="utf-8").read()
    new = re.sub(r'<meta name="robots" content="[^"]*">',
                 f'<meta name="robots" content="{value}">', html)
    if new == html and '<meta name="robots"' not in html:
        new = html.replace("</head>", f'<meta name="robots" content="{value}">\n</head>', 1)
    if new != html:
        open(f, "w", encoding="utf-8").write(new)
        n += 1
print(f"robots={value}: обновлено {n} страниц")
