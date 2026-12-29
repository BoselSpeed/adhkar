#!/bin/bash
# ينسخ ملفات الواجهة (HTML/CSS/JS/fonts) من مشروع أندرويد إلى مشروع آيفون.
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/app/src/main/assets"
DST="$ROOT/ios/Sources/Adhkar/Web"
rm -rf "$DST"
mkdir -p "$DST"
cp -R "$SRC/." "$DST/"
echo "Web assets synced to $DST"
