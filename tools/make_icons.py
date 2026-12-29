#!/usr/bin/env python3
"""يولّد أيقونات التطبيق (أبيض على أسود) بصيغة PNG لجميع الكثافات."""
import os
import sys

from PIL import Image, ImageDraw, ImageFont
import arabic_reshaper
from bidi.algorithm import get_display

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RES = os.path.join(ROOT, 'app', 'src', 'main', 'res')
FONT = os.environ.get('ICON_FONT', '/tmp/fonts/Amiri-Bold.ttf')
WORD = get_display(arabic_reshaper.reshape('أذكار'))


def draw_star(d, cx, cy, r):
    import math
    pts = []
    for i in range(16):
        ang = math.radians(i * 22.5 - 90)
        rad = r if i % 2 == 0 else r * 0.42
        pts.append((cx + rad * math.cos(ang), cy + rad * math.sin(ang)))
    d.polygon(pts, fill='white')


def draw_mark(img, cx, cy, target_w):
    """يرسم النجمة فوق كلمة أذكار، وكلاهما متمركز حول (cx, cy)."""
    d = ImageDraw.Draw(img)
    probe = ImageFont.truetype(FONT, 100)
    l, t, r, b = d.textbbox((0, 0), WORD, font=probe)
    w100 = r - l
    size = int(target_w * 100.0 / w100)
    font = ImageFont.truetype(FONT, size)
    l, t, r, b = d.textbbox((0, 0), WORD, font=font)
    tw, th = r - l, b - t
    star_r = target_w * 0.075
    gap = target_w * 0.055
    total_h = star_r * 2 + gap + th
    top = cy - total_h / 2.0
    draw_star(d, cx, top + star_r, star_r)
    d.text((cx - (l + r) / 2.0, top + star_r * 2 + gap - t), WORD, font=font, fill='white')


def legacy_icon(size):
    S = 1024
    img = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((0, 0, S - 1, S - 1), radius=int(S * 0.225), fill='black')
    inset = int(S * 0.085)
    d.rounded_rectangle((inset, inset, S - inset, S - inset), radius=int(S * 0.165),
                        outline='white', width=max(2, int(S * 0.014)))
    draw_mark(img, S / 2.0, S / 2.0, S * 0.56)
    return img.resize((size, size), Image.LANCZOS)


def foreground_icon(size):
    S = 432.0
    img = Image.new('RGBA', (int(S), int(S)), (0, 0, 0, 0))
    draw_mark(img, S / 2.0, S / 2.0, S * 0.54)
    return img.resize((size, size), Image.LANCZOS)


def main():
    fb = os.path.join(ROOT, 'tools', 'icon_preview.png')
    preview = legacy_icon(512)
    bg = Image.new('RGBA', (512, 512), (255, 255, 255, 255))
    bg.alpha_composite(preview)
    bg.save(fb)

    densities = {'mdpi': 1, 'hdpi': 1.5, 'xhdpi': 2, 'xxhdpi': 3, 'xxxhdpi': 4}
    for name, scale in densities.items():
        folder = os.path.join(RES, 'mipmap-' + name)
        os.makedirs(folder, exist_ok=True)
        legacy_icon(int(48 * scale)).save(os.path.join(folder, 'ic_launcher.png'))
        foreground_icon(int(108 * scale)).save(os.path.join(folder, 'ic_launcher_foreground.png'))

    # iOS icon: the same mark on a full black square (the system adds the mask).
    ios_dir = os.path.join(ROOT, 'ios', 'Resources')
    os.makedirs(ios_dir, exist_ok=True)
    ios_icon = Image.new('RGBA', (1024, 1024), (0, 0, 0, 255))
    ios_icon.alpha_composite(legacy_icon(1024))
    ios_icon.convert('RGB').save(os.path.join(ios_dir, 'AppIcon.png'))
    print('icons done')


if __name__ == '__main__':
    main()
