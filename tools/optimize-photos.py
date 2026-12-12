"""Shrink photos for the web and strip camera metadata (including GPS).

Put the big originals in a folder called originals/ (it is git-ignored),
then run:  python tools/optimize-photos.py
Resized copies land in assets/. Needs Pillow:  pip install pillow
"""
from pathlib import Path
from PIL import Image, ImageOps

SRC = Path("originals")
DEST = Path("assets")
MAX_SIDE = 1200

DEST.mkdir(exist_ok=True)
for f in sorted(SRC.glob("*")):
    if f.suffix.lower() not in (".jpg", ".jpeg", ".png", ".webp"):
        continue
    img = ImageOps.exif_transpose(Image.open(f)).convert("RGB")  # fix phone rotation
    img.thumbnail((MAX_SIDE, MAX_SIDE))
    out = DEST / (f.stem.lower().replace(" ", "-") + ".jpg")
    img.save(out, quality=82, optimize=True)  # saved without EXIF, so no GPS
    print(out, img.size)
