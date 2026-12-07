"""Builds the whole music box and exports it as glTF.

    blender -b --python blender/build.py                 # everything -> blender/out/musicbox.glb
    blender -b --python blender/build.py -- --only ferris,carousel
    blender -b --python blender/build.py -- --out some/other.glb
"""
import importlib
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

from lib import core, materials            # noqa: E402
from parts import box as box_part, mechanism, park_common   # noqa: E402

PARK_PARTS = ['ferris', 'carousel', 'swing', 'pirate', 'teacups', 'train', 'scenery', 'figures']


def main():
    argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    only = None
    out = os.path.join(HERE, 'out', 'musicbox.glb')
    it = iter(argv)
    for a in it:
        if a == '--only':
            only = next(it).split(',')
        elif a == '--out':
            out = next(it)

    core.clear_scene()
    materials.build(os.path.join(HERE, 'out', 'textures'))
    with open(os.path.join(HERE, '..', 'shared', 'score.json'), encoding='utf-8') as f:
        score = json.load(f)

    root = core.empty('MusicBox')
    park = box_part.build(root)
    mechanism.build(root, score)
    for name in PARK_PARTS:
        if only and name not in only:
            continue
        importlib.import_module(f'parts.{name}').build(park)

    park_common.cleanup()
    core.finalize_all()
    core.export_glb(out)
    print('STATS', core.stats(), '->', out)


main()
