"""Generate repeatable, tileable PBR inputs for the wood and masonry."""
from pathlib import Path
import numpy as np
from PIL import Image

OUT = Path(__file__).with_name("maps")
OUT.mkdir(exist_ok=True)
N = 512
rng = np.random.default_rng(914)


def noise(w, h):
    a = (rng.random((h, w)) * 255).astype(np.uint8)
    tile = np.tile(a, (3, 3))
    image = Image.fromarray(tile).resize((N * 3, N * 3), Image.Resampling.BICUBIC)
    return np.asarray(image.crop((N, N, N * 2, N * 2)), dtype=np.float32) / 255


def write(name, values):
    Image.fromarray(np.clip(values * 255, 0, 255).astype(np.uint8)).save(OUT / (name + ".png"))


def normal_map(name, height, strength):
    dx=(np.roll(height,-1,axis=1)-np.roll(height,1,axis=1)) * -.5 * strength
    dy=(np.roll(height,-1,axis=0)-np.roll(height,1,axis=0)) * .5 * strength
    vectors=np.stack((dx,dy,np.ones_like(height)),axis=-1)
    vectors/=np.linalg.norm(vectors,axis=-1,keepdims=True)
    Image.fromarray(np.rint((vectors*.5+.5)*255).astype(np.uint8)).save(OUT / (name+"-normal.png"))


y, x = np.mgrid[:N, :N] / N
fibres = noise(185, 6) * .37 + noise(53, 5) * .39 + noise(19, 4) * .24
warped = x * 31 + (noise(7, 4) - .5) * .74 + .23 * np.sin(6.283 * y * 2)
growth = np.sin(warped * 6.283) * .5 + .5
rings = np.maximum(0, np.sin(warped * 6.283 - 1.1)) ** 12
wood = .57 + .31 * fibres + .071 * growth - .136 * rings
write("cedar", wood)
normal_map("cedar", .17 + .64 * fibres + .19 * growth - .23 * rings, 3.6)
stone = .54 + noise(5, 6) * .22 + noise(26, 27) * .15 + noise(147, 141) * .10
stone -= np.clip((noise(64, 63) - .69) * .46, 0, 1)
write("basalt", stone)
normal_map("basalt", .20 + .27 * noise(11, 10) + .28 * noise(63, 70) + .26 * noise(209, 194), 4.6)
write("ceramic", .69 + noise(7, 12) * .105 + noise(36, 43) * .09 + noise(130, 130) * .10)
write("paper", .79 + noise(28, 22) * .11 + noise(167, 149) * .08)

colors = {
    "cedar": "4C2419 6F351E A35D32 B77B49 7F462B 5E4032 C79054 322019 41302F 584039 30252A 906341",
    "basalt": "39464F 464A50 3D4C5A 505052 343F4B 545658 4C5058 35414A",
    "ceramic": "141C27 202832 192637 2A3039 141B22 222D39 19242F",
    "paper": "FFC27E FFCF91 EF682D A8411C CE8C52 F9B76D 6C4232",
}
for material, hexes in colors.items():
    neutral = np.asarray(Image.open(OUT / (material + ".png")), dtype=np.float32) / 255
    for hexc in hexes.split():
        tint = np.array([int(hexc[i:i+2], 16) for i in (0, 2, 4)])
        tex = neutral[..., None] * tint[None, None, :] * 1.25
        Image.fromarray(np.clip(tex, 0, 255).astype(np.uint8)).save(OUT / f"{material}-{hexc}.png", optimize=True)
