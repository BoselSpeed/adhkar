#!/bin/bash
# Materialises the generated assets that are not stored in the repository:
#   1) fonts:        app/src/main/assets/fonts/*.woff2   (tools/fetch-fonts.py)
#   2) adhkar texts: app/src/main/assets/js/data.js      (data/adhkar.b64.*: gzip + base64)
#   3) icons:        app/src/main/res/**/*.png and ios/Resources/AppIcon.png
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

# 1) fonts
python3 "$ROOT/tools/fetch-fonts.py"

# 2) adhkar texts
python3 - "$ROOT" <<'PY'
import base64, glob, gzip, os, sys
root = sys.argv[1]
out = os.path.join(root, 'app', 'src', 'main', 'assets', 'js', 'data.js')
if not os.path.exists(out):
    parts = sorted(glob.glob(os.path.join(root, 'data', 'adhkar.b64.*')))
    raw = b''.join(open(p, 'rb').read() for p in parts)
    data = gzip.decompress(base64.b64decode(raw))
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, 'wb') as fh:
        fh.write(data)
    print('data.js ready')
PY

# 3) icons (need Pillow, Arabic reshaping and the Amiri Bold font file)
if [ ! -f "$ROOT/ios/Resources/AppIcon.png" ] || [ -z "$(ls "$ROOT"/app/src/main/res/mipmap-mdpi/*.png 2>/dev/null)" ]; then
    if ! python3 -c "import PIL, arabic_reshaper, bidi" 2>/dev/null; then
        python3 -m pip install --quiet pillow arabic-reshaper python-bidi \
            || python3 -m pip install --quiet --break-system-packages pillow arabic-reshaper python-bidi
    fi
    FONT="${ICON_FONT:-/tmp/fonts/Amiri-Bold.ttf}"
    if [ ! -f "$FONT" ]; then
        mkdir -p "$(dirname "$FONT")"
        curl -fsSL -o "$FONT" https://github.com/google/fonts/raw/main/ofl/amiri/Amiri-Bold.ttf
    fi
    ICON_FONT="$FONT" python3 "$ROOT/tools/make_icons.py"
    python3 "$ROOT/tools/make_stat_icon.py"
fi
