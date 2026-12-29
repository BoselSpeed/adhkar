#!/bin/bash
# بناء تطبيق آيفون (IPA) باستخدام xtool.
# المتطلبات: Swift 6.4، وxtool مهيّأ (xtool setup) مع Xcode.xip.
# الاستخدام:
#   bash ios/build.sh            بناء IPA غير موقّع (dist/Adhkar-iOS.ipa)
#   bash ios/build.sh --sign     بناء IPA موقّع بحساب Apple (يتطلب xtool auth)
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT/ios"
bash "$ROOT/tools/fetch-assets.sh"
bash sync-web.sh
if [ "$1" = "--sign" ]; then
    xtool dev build --configuration release --ipa --sign
else
    xtool dev build --configuration release --ipa
fi
mkdir -p "$ROOT/dist"
cp xtool/*.ipa "$ROOT/dist/Adhkar-iOS.ipa"
echo "IPA: $ROOT/dist/Adhkar-iOS.ipa"
