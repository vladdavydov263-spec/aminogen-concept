#!/usr/bin/env python3
"""Генерирует og-cover.png, favicon.ico, apple-touch-icon.png и заглушки фото для демо."""
from PIL import Image, ImageDraw, ImageFont

F = "/System/Library/Fonts/Supplemental/Arial.ttf"
FB = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
NAVY, INK, BLUE, MIST = (16, 48, 92), (10, 26, 47), (26, 91, 196), (232, 240, 252)

# --- og:image 1200x630 ---
img = Image.new("RGB", (1200, 630), INK)
d = ImageDraw.Draw(img)
for y in range(630):                      # мягкий градиент
    t = y / 630
    d.line([(0, y), (1200, y)], fill=(int(10 + 12*t), int(26 + 30*t), int(47 + 60*t)))
d.rounded_rectangle((80, 96, 1120, 534), radius=28, outline=(40, 90, 160), width=2)
f_logo = ImageFont.truetype(FB, 96)
f_tag = ImageFont.truetype(F, 34)
f_small = ImageFont.truetype(F, 24)
f_ruo = ImageFont.truetype(F, 20)
d.text((120, 150), "AMINOGEN", font=f_logo, fill=(255, 255, 255))
d.text((120, 290), "Research-grade peptides. Independently tested.", font=f_tag, fill=MIST)
d.line([(120, 360), (1080, 360)], fill=(60, 110, 180), width=2)
d.text((120, 390), "HPLC + LC-MS  ·  Certificate of analysis per lot  ·  Cold chain", font=f_small, fill=(150, 190, 240))
d.text((120, 560), "For laboratory research only. Not for human or veterinary use.", font=f_ruo, fill=(120, 150, 190))
img.save("og-cover.png", optimize=True)

# --- иконки ---
def icon(size):
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    dr.rounded_rectangle((0, 0, size, size), radius=int(size*0.22), fill=NAVY)
    dr.arc((int(size*.20), int(size*.16), int(size*.80), int(size*.78)),
           start=20, end=160, fill="white", width=max(2, int(size*0.075)))
    r = int(size*0.05)
    cx, cy = int(size*.5), int(size*.68)
    dr.ellipse((cx-r, cy-r, cx+r, cy+r), fill=BLUE)
    return im

icon(180).save("apple-touch-icon.png")
icon(64).save("favicon.ico", sizes=[(16,16),(32,32),(48,48)])

# --- заглушки фото для демо-карточки ---
for name, label in (("before", "ФОТО ДО"), ("after", "ФОТО ПІСЛЯ")):
    im = Image.new("RGB", (800, 1000), MIST)
    dr = ImageDraw.Draw(im)
    dr.rounded_rectangle((40, 40, 760, 960), radius=24, outline=(170, 190, 215), width=3)
    f = ImageFont.truetype(FB, 46)
    w = dr.textbbox((0,0), label, font=f)[2]
    dr.text(((800-w)/2, 450), label, font=f, fill=(120, 140, 165))
    f2 = ImageFont.truetype(F, 26)
    sub = "демо-картка · замінити на реальне фото"
    w2 = dr.textbbox((0,0), sub, font=f2)[2]
    dr.text(((800-w2)/2, 520), sub, font=f2, fill=(150, 170, 195))
    im.save(f"care/assets/results/demo/{name}.jpg", quality=88, optimize=True)

print("готово: og-cover.png, favicon.ico, apple-touch-icon.png, demo/before.jpg, demo/after.jpg")
