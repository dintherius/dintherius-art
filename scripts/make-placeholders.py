#!/usr/bin/env python3
"""Temporary colour fields for the current print images.

Not pictures of the prints. Each file uses the same layout
(white border, field, smaller field in the centre) so it stays
obviously temporary. Replace the jpgs when the photographs exist.
"""

from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "images"

# (filename number, field, accent) — yellow, orange, purple, blue, red, black
PAIRS = [
    ("01", (240, 196, 0), (22, 22, 22)),
    ("02", (242, 101, 34), (22, 22, 22)),
    ("03", (108, 59, 181), (240, 196, 0)),
    ("04", (31, 78, 174), (22, 22, 22)),
    ("05", (210, 31, 45), (240, 196, 0)),
    ("06", (22, 22, 22), (240, 196, 0)),
    ("07", (31, 78, 174), (210, 31, 45)),
]

SIZE = 1600
MARGIN = 176


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    inner = SIZE - 2 * MARGIN
    accent = int(inner * 0.28)

    for name, field, mark in PAIRS:
        image = Image.new("RGB", (SIZE, SIZE), (255, 255, 255))
        draw = ImageDraw.Draw(image)
        draw.rectangle(
            (MARGIN, MARGIN, SIZE - MARGIN - 1, SIZE - MARGIN - 1),
            fill=field,
        )
        x0 = (SIZE - accent) // 2
        y0 = (SIZE - accent) // 2
        draw.rectangle((x0, y0, x0 + accent, y0 + accent), fill=mark)
        path = OUT / f"mondrian-models-{name}.jpg"
        image.save(path, quality=92, subsampling=0, optimize=True)
        print(path.relative_to(ROOT), path.stat().st_size)


if __name__ == "__main__":
    main()
