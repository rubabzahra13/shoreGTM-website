"""Matches a photo's sand and water colours to a reference photo. Needs NumPy and Pillow.
Usage: python3 scripts/recolor-photo.py <source> <reference> <output> <strength 0-1> [sand 0-1]
"sand" gives the sand back some of its own warmth without touching the water."""
import sys
import numpy as np
from PIL import Image

src_path, ref_path, out_path, strength = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4])
M = np.array([[.4124,.3576,.1805],[.2126,.7152,.0722],[.0193,.1192,.9505]])
W = np.array([.95047,1,1.08883])

def to_lab(rgb):
    lin = np.where(rgb > .04045, ((rgb + .055) / 1.055) ** 2.4, rgb / 12.92)
    x = lin @ M.T / W
    f = np.where(x > .008856, np.cbrt(x), 7.787 * x + 16 / 116)
    return np.stack([116*f[...,1]-16, 500*(f[...,0]-f[...,1]), 200*(f[...,1]-f[...,2])], -1)

def to_rgb(lab):
    fy = (lab[...,0]+16)/116
    f = np.stack([fy+lab[...,1]/500, fy, fy-lab[...,2]/200], -1)
    x = np.where(f > .206893, f**3, (f-16/116)/7.787) * W
    lin = np.clip(x @ np.linalg.inv(M).T, 0, 1)
    return np.where(lin > .0031308, 1.055*lin**(1/2.4)-.055, 12.92*lin)

def sandness(lab):
    # Sand is warm (positive b), water is cool; blend smoothly between them.
    t = np.clip((lab[...,2] + 4) / 22, 0, 1)
    return t*t*(3-2*t)

src = to_lab(np.asarray(Image.open(src_path).convert("RGB"))/255)
ref = to_lab(np.asarray(Image.open(ref_path).convert("RGB").resize((800,447)))/255)
ws = sandness(src)
# In the reference, sand is simply the light area and water the darker area.
rw = np.clip((ref[...,0]-55)/15, 0, 1)

def stats(lab, w):
    mean = (lab*w[...,None]).sum((0,1))/w.sum()
    std = np.sqrt((((lab-mean)**2)*w[...,None]).sum((0,1))/w.sum())
    return mean, std

out = 0
for sw, tw in ((ws, rw), (1-ws, 1-rw)):
    sm, ss = stats(src, sw); tm, ts = stats(ref, tw)
    scale = np.clip(ts/ss, [.85,.5,.5], [1.15,1.2,1.2])
    out = out + sw[...,None] * ((src-sm)*scale + tm)
out = src + (out - src) * strength
keep = float(sys.argv[5]) if len(sys.argv) > 5 else 0
if keep:
    t = np.clip((src[...,2] - 2) / 18, 0, 1)
    w = (t*t*(3-2*t))[...,None]
    sand = np.concatenate([out[...,:1] * .7 + src[...,:1] * .3, src[...,1:2] * keep * .65, src[...,2:] * keep * 1.1], -1)
    out = out + (sand - out) * w
Image.fromarray((to_rgb(out)*255).round().astype(np.uint8)).save(out_path, quality=84, optimize=True, progressive=True)
