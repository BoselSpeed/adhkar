#!/bin/bash
# بناء ملف APK لتطبيق أذكار باستخدام أدوات Android SDK مباشرة (بدون Gradle).
# المتطلبات: JDK 17 و Android SDK (platforms/android-34 و build-tools/34.0.0).
set -e
ROOT="$(cd "$(dirname "$0")" && pwd)"
bash "$ROOT/tools/fetch-assets.sh"
ANDTOOLS="${ANDTOOLS:-$HOME/andtools}"
export JAVA_HOME="$ANDTOOLS/jdk"
SDK="$ANDTOOLS/sdk"
BT="$SDK/build-tools/34.0.0"
PLATFORM="$SDK/platforms/android-34/android.jar"
export PATH="$JAVA_HOME/bin:$PATH"

SRC="$ROOT/app/src/main"
OUT="$ROOT/build"
DIST="$ROOT/dist"
KS_DIR="$ROOT/keystore"
KS="$KS_DIR/adhkar.keystore"
KS_PASS="adhkar2026"

rm -rf "$OUT"
mkdir -p "$OUT/gen" "$OUT/classes" "$OUT/dex" "$DIST" "$KS_DIR"

echo "== 1/6 aapt2 compile"
"$BT/aapt2" compile --dir "$SRC/res" -o "$OUT/res.zip"

echo "== 2/6 aapt2 link"
"$BT/aapt2" link -o "$OUT/base.apk" \
    -I "$PLATFORM" \
    --manifest "$SRC/AndroidManifest.xml" \
    -A "$SRC/assets" \
    --java "$OUT/gen" \
    --min-sdk-version 21 --target-sdk-version 34 \
    "$OUT/res.zip"

echo "== 3/6 javac"
find "$OUT/gen" "$SRC/java" -name "*.java" > "$OUT/sources.txt"
javac -encoding UTF-8 -source 8 -target 8 -Xlint:-options \
    -bootclasspath "$PLATFORM" -d "$OUT/classes" @"$OUT/sources.txt"

echo "== 4/6 d8"
find "$OUT/classes" -name "*.class" > "$OUT/classes.txt"
"$BT/d8" --release --lib "$PLATFORM" --min-api 21 --output "$OUT/dex" @"$OUT/classes.txt"
cp "$OUT/base.apk" "$OUT/unsigned.apk"
(cd "$OUT/dex" && zip -q "$OUT/unsigned.apk" classes.dex)

echo "== 5/6 zipalign"
"$BT/zipalign" -f 4 "$OUT/unsigned.apk" "$OUT/aligned.apk"

echo "== 6/6 sign"
# In CI the same keystore is restored from the repository secret ADHKAR_KEYSTORE_B64
# before this script runs, so every APK is signed with one stable key and updates install.
if [ ! -f "$KS" ]; then
    keytool -genkeypair -keystore "$KS" -alias adhkar -keyalg RSA -keysize 2048 \
        -validity 10000 -storepass "$KS_PASS" -keypass "$KS_PASS" \
        -dname "CN=Adhkar, O=Adhkar, C=SA"
fi
"$BT/apksigner" sign --ks "$KS" --ks-pass "pass:$KS_PASS" --key-pass "pass:$KS_PASS" \
    --ks-key-alias adhkar --out "$DIST/Adhkar.apk" "$OUT/aligned.apk"
"$BT/apksigner" verify "$DIST/Adhkar.apk"
echo "APK: $DIST/Adhkar.apk"
"$BT/aapt2" dump badging "$DIST/Adhkar.apk" | grep -E "^package|^application-label|^sdkVersion|^targetSdkVersion|^launchable-activity" || true
