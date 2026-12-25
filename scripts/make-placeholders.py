#!/usr/bin/env python3
"""Quiet archival placeholders. No outer border: real photographs bring their own."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "images"
FONT = "/usr/share/fonts/truetype/macos/Inter-Regular.ttf"

TITLES = [
    ("01", "MONDRIAN MODELS I"),
    ("02", "MONDRIAN MODELS II"),
    ("03", "MONDRIAN MODELS III"),
    ("04", "MONDRIAN MODELS IV"),
    ("05", "MONDRIAN MODELS V"),
    ("06", "MONDRIAN MODELS VI"),
    ("07", "MONDRIAN MODELS VII"),
]

SIZE = 1600
PAPER = (246, 245, 240)
HAIRLINE = (214, 211, 204)
INK = (138, 138, 132)


def tracked(draw, text, font, y, fill, tracking):
    widths = [draw.textlength(ch, font=font) for ch in text]
    total = sum(widths) + tracking * (len(text) - 1)
    x = (SIZE - total) / 2
    for ch, width in zip(text, widths):
        draw.text((x, y), ch, font=font, fill=fill)
        x += width + tracking


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    title_font = ImageFont.truetype(FONT, 28)
    note_font = ImageFont.truetype(FONT, 22)
    inset = 72

    for number, title in TITLES:
        image = Image.new("RGB", (SIZE, SIZE), PAPER)
        draw = ImageDraw.Draw(image)
        draw.rectangle((inset, inset, SIZE - inset - 1, SIZE - inset - 1), outline=HAIRLINE, width=1)
        tracked(draw, title, title_font, 760, INK, 8)
        tracked(draw, "Photograph forthcoming", note_font, 812, INK, 3)
        path = OUT / f"mondrian-models-{number}.jpg"
        image.save(path, quality=90, subsampling=0, optimize=True)
        print(path.relative_to(ROOT))


if __name__ == "__main__":
    main()
