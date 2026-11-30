"""Makes the soft wave masks used on the home page photos. Run: python3 scripts/make-wave-masks.py
The curve matches curve() in src/components/wave-photo.tsx."""
from math import pi, sin
from pathlib import Path
from PIL import Image

SIZE = 480
FEATHER = 0.22  # share of the photo over which it fades in; larger is softer
OUT = Path(__file__).resolve().parent.parent / "src/app/masks"


def curve(t):
    return 0.09 - 0.08 * sin(2 * pi * t - 0.2)


def ease(v):
    v = min(1.0, max(0.0, v))
    return v * v * v * (v * (v * 6 - 15) + 10)


# "left": the soft wave runs down the left side. "top": it runs across the top.
alpha = Image.new("L", (SIZE, SIZE))
alpha.putdata([round(255 * ease((x / (SIZE - 1) - curve(y / (SIZE - 1))) / FEATHER))
               for y in range(SIZE) for x in range(SIZE)])
left = Image.new("LA", alpha.size, 255)
left.putalpha(alpha)
top = left.transpose(Image.Transpose.TRANSPOSE)
for name, image in {
    "left": left,
    "right": left.transpose(Image.Transpose.FLIP_LEFT_RIGHT),
    "top": top,
}.items():
    image.save(OUT / f"wave-{name}.png", optimize=True)

# The soft swell along the top and bottom of the teal block.
swell = Image.new("L", (SIZE, 170))
swell.putdata([round(255 * ease((y / 169 - (0.3 + 0.25 * sin(2 * pi * x / (SIZE - 1)))) / 0.42))
               for y in range(170) for x in range(SIZE)])
for name, a in {"top": swell, "bottom": swell.transpose(Image.Transpose.FLIP_TOP_BOTTOM)}.items():
    image = Image.new("LA", a.size, 255)
    image.putalpha(a)
    image.save(OUT / f"swell-{name}.png", optimize=True)
