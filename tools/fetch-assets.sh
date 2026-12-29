#!/bin/bash
# Materialises the generated assets that are not stored in the repository:
#   1) fonts:        app/src/main/assets/fonts/*.woff2   (tools/fetch-fonts.py)
#   2) adhkar texts: app/src/main/assets/js/data.js      (joined from data/adhkar.part*.js)
#   3) icons:        app/src/main/res/**/*.png and ios/Resources/AppIcon.png
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

# 1) fonts
python3 "$ROOT/tools/fetch-fonts.py"

# 2) adhkar texts
DATA="$ROOT/app/src/main/assets/js/data.js"
if [ ! -f "$DATA" ]; then
    cat "$ROOT"/data/adhkar.part*.js > "$DATA"
    echo "data.js ready"
fi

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
