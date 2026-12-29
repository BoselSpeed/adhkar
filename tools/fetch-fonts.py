#!/usr/bin/env python3
"""Download the app fonts (Amiri + Noto Kufi Arabic) from Google Fonts.

The files are pinned to the exact versions used by the app and checked
against their SHA-256 hashes, so every build gets identical fonts.
"""
import hashlib
import os
import sys
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DST = os.path.join(ROOT, 'app', 'src', 'main', 'assets', 'fonts')
BASE = 'https://fonts.gstatic.com/s/'

# file name -> (url path, sha256)
FONTS = {
    'amiri-400-ar.woff2': (
        'amiri/v30/J7aRnpd8CGxBHpUrtLMA7w.woff2',
        '9abf8a10b4a2f27b698740522c9beec9ded7728aeef0738ac0d6e175bf6249d7'),
    'amiri-400-latin.woff2': (
        'amiri/v30/J7aRnpd8CGxBHpUutLM.woff2',
        'd600850a2b0f3d862559d0bb040bca877e0f75cf9ee71a893bbd5089a224e3cd'),
    'amiri-700-ar.woff2': (
        'amiri/v30/J7acnpd8CGxBHp2VkaY6zp5yGw.woff2',
        'c775d9f8c3a7cf0d0c2bb5246dd699e8c09bf6f8758e1be0b98939331b18bcce'),
    'amiri-700-latin.woff2': (
        'amiri/v30/J7acnpd8CGxBHp2VkaY_zp4.woff2',
        'f53eb332acb23ec7e09e2487909c56cf841d649c970084d6a74d82aa9534f737'),
    'kufi-var-ar.woff2': (
        'notokufiarabic/v27/CSRk4ydQnPyaDxEXLFF6LZVLKrodrOYFFlKp.woff2',
        '01290c72f7179c551d8eef0b5e190615b082a5876e3abacca88e341e0e1fafe9'),
}


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def main():
    os.makedirs(DST, exist_ok=True)
    failed = False
    for name, (path, digest) in FONTS.items():
        target = os.path.join(DST, name)
        if os.path.isfile(target) and sha256(open(target, 'rb').read()) == digest:
            continue
        url = BASE + path
        print('fetch', name)
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        data = urllib.request.urlopen(req, timeout=60).read()
        if sha256(data) != digest:
            print('bad hash for', name, '(got', sha256(data) + ')', file=sys.stderr)
            failed = True
            continue
        with open(target, 'wb') as fh:
            fh.write(data)
    if failed:
        sys.exit(1)
    print('fonts ready')


if __name__ == '__main__':
    main()
