#!/usr/bin/env python3
"""Draw the SLIDE CITY app icon in code and export the PNG set.

Run from the repo root: python3 tools/make-icons.py
The art is a drift car on a midnight ink field with the amber accent.
"""
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets"

INK = (6, 9, 17, 255)
GLOW = (11, 18, 32, 255)
LOT_LINE = (18, 27, 44, 255)
AMBER = (255, 183, 3, 255)
AMBER_HOT = (255, 209, 102, 255)
GLASS = (6, 9, 17, 255)
SS = 4  # supersample for clean edges


def render(size, maskable=False):
    width = size * SS
    k = width / 512.0

    def p(points):
        return [(x * k, y * k) for x, y in points]

    def box(x0, y0, x1, y1):
        return [x0 * k, y0 * k, x1 * k, y1 * k]

    # Dark field with a faint lot outline.
    bg = Image.new("RGBA", (width, width), INK)
    draw = ImageDraw.Draw(bg)
    draw.ellipse(box(46, 62, 466, 450), fill=GLOW)
    draw.line(p([(0, 440), (512, 440)]), fill=LOT_LINE, width=max(1, int(9 * k)))
    for x in (66, 256, 446):
        draw.line(p([(x, 440), (x, 512)]), fill=LOT_LINE, width=max(1, int(9 * k)))

    # Foreground art on its own layer so the maskable icon can sit in the safe zone.
    art = Image.new("RGBA", (width, width), (0, 0, 0, 0))
    a = ImageDraw.Draw(art)

    # Amber drift arc behind the car.
    a.arc(box(40, 214, 472, 486), start=198, end=342, fill=AMBER, width=max(1, int(24 * k)))
    a.arc(box(78, 244, 434, 462), start=216, end=324, fill=AMBER_HOT, width=max(1, int(8 * k)))

    # Car silhouette, low and facing right.
    body = p([
        (98, 334), (106, 286), (148, 258), (202, 250),
        (246, 198), (322, 192), (362, 242), (414, 252),
        (450, 278), (460, 314), (444, 344), (392, 360),
        (136, 360),
    ])
    a.polygon(body, fill=AMBER)

    # Dark glass cutouts for the side window and windshield.
    a.polygon(p([(218, 250), (252, 208), (278, 206), (278, 246)]), fill=GLASS)
    a.polygon(p([(292, 206), (316, 204), (350, 242), (292, 246)]), fill=GLASS)

    # Amber-rimmed wheels.
    for cx in (168, 392):
        a.ellipse(box(cx - 46, 314, cx + 46, 406), fill=INK)
        a.ellipse(box(cx - 44, 316, cx + 44, 404), outline=AMBER, width=max(1, int(8 * k)))
        a.ellipse(box(cx - 12, 348, cx + 12, 372), fill=AMBER_HOT)

    if maskable:
        factor = 0.72
        shrunk = art.resize((max(1, int(width * factor)), max(1, int(width * factor))), Image.LANCZOS)
        art = Image.new("RGBA", (width, width), (0, 0, 0, 0))
        offset = (width - shrunk.width) // 2
        art.alpha_composite(shrunk, (offset, offset))

    bg.alpha_composite(art)
    return bg.resize((size, size), Image.LANCZOS).convert("RGB")


def main():
    OUT.mkdir(exist_ok=True)
    targets = [
        ("icon-192.png", 192, False),
        ("icon-512.png", 512, False),
        ("icon-maskable-512.png", 512, True),
        ("icon-180.png", 180, False),
    ]
    for name, size, maskable in targets:
        render(size, maskable).save(OUT / name, optimize=True)
        print("wrote", OUT / name)


if __name__ == "__main__":
    main()
