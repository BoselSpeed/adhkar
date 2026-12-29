#!/usr/bin/env python3
"""يولّد أيقونة الإشعارات الصغيرة (نجمة بيضاء على خلفية شفافة)."""
import math
import os

from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RES = os.path.join(ROOT, 'app', 'src', 'main', 'res')


def star_icon(size):
    S = 240
    img = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    cx = cy = S / 2.0
    r = S * 0.40
    pts = []
    for i in range(16):
        ang = math.radians(i * 22.5 - 90)
        rad = r if i % 2 == 0 else r * 0.42
        pts.append((cx + rad * math.cos(ang), cy + rad * math.sin(ang)))
    d.polygon(pts, fill='white')
    return img.resize((size, size), Image.LANCZOS)


def main():
    densities = {'mdpi': 1, 'hdpi': 1.5, 'xhdpi': 2, 'xxhdpi': 3, 'xxxhdpi': 4}
    for name, scale in densities.items():
        folder = os.path.join(RES, 'drawable-' + name)
        os.makedirs(folder, exist_ok=True)
        star_icon(int(24 * scale)).save(os.path.join(folder, 'ic_stat_adhkar.png'))
    print('stat icons done')


if __name__ == '__main__':
    main()
