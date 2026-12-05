"""
Verify mean sRGB albedos of generated textures against calibrated targets (±10 tolerance).
"""
import os
import sys
import numpy as np
from PIL import Image

TEX_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "textures")

TARGETS = [
    ("beech_desktop.png",       (224, 142, 78),  "mean"),
    ("oak_cabinet.png",         (220, 180, 136), "mean"),
    ("walnut_dark.png",         (118, 58, 28),   "mean"),
    ("floor_oak.png",           (218, 174, 128), "mean"),
    ("wool_rug.png",            (206, 196, 190), "disc"),
    ("sofa_cream.png",          (232, 214, 190), "mean"),
    ("terracotta_knit.png",     (160, 82, 36),   "mean"),
    ("rattan_weave.png",        (146, 82, 38),   "mean"),
    ("pegboard_white_skadis.png",(240, 235, 228),"median"),
    ("pegboard_wood_skadis.png",(226, 186, 140), "median"),
    ("pegboard_right_wood.png", (226, 186, 140), "median"),
    ("boucle_mat.png",          (238, 232, 222), "mean"),
    ("felt_charcoal.png",       (70, 68, 72),    "mean"),
    ("eko_bin.png",             (222, 204, 172), "mean"),
]


def measure(fname, mode):
    path = os.path.join(TEX_DIR, fname)
    arr = np.array(Image.open(path).convert("RGB"), dtype=np.float64)
    h, w, _ = arr.shape
    if mode == "disc":
        yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
        dx = (xx - w * 0.5) / (w * 0.5)
        dy = (yy - h * 0.5) / (h * 0.5)
        mask = (dx * dx + dy * dy) <= (0.9 * 0.9)
        pts = arr[mask]
        val = np.mean(pts, axis=0)
    elif mode == "median":
        pts = arr.reshape(-1, 3)
        val = np.median(pts, axis=0)
    else:
        pts = arr.reshape(-1, 3)
        val = np.mean(pts, axis=0)
    return tuple(int(round(v)) for v in val)


def main():
    all_pass = True
    print(f"{'Texture':28s} | {'Measured':16s} | {'Target':16s} | {'Delta':14s} | Status")
    print("-" * 86)
    for fname, target, mode in TARGETS:
        got = measure(fname, mode)
        delta = tuple(got[i] - target[i] for i in range(3))
        ok = all(abs(d) <= 10 for d in delta)
        if not ok:
            all_pass = False
        status = "PASS" if ok else "FAIL"
        print(f"{fname:28s} | {str(got):16s} | {str(target):16s} | {str(delta):14s} | {status}")
    print("-" * 86)
    print("ALL PASS" if all_pass else "SOME FAILED")
    return 0 if all_pass else 1


if __name__ == "__main__":
    sys.exit(main())
