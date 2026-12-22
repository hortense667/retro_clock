#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
B="${ANDROID_HOME:?}/build-tools/35.0.0"
J="$ANDROID_HOME/platforms/android-35/android.jar"
O=$(mktemp -d)
mkdir -p "$O"/{gen,classes,dex}
"$B/aapt2" compile --dir res -o "$O/res.zip"
"$B/aapt2" link -I "$J" -o "$O/base.apk" --manifest AndroidManifest.xml -A assets --java "$O/gen" -R "$O/res.zip" --min-sdk-version 26 --target-sdk-version 35 -0 wav
javac -source 8 -target 8 -encoding UTF-8 -classpath "$J" -d "$O/classes" src/*.java "$O"/gen/jp/hg3bj/retroclock/R.java
find "$O/classes" -name '*.class' -print0 | xargs -0 "$B/d8" --min-api 26 --lib "$J" --output "$O/dex"
(cd "$O/dex"; zip -q -0 ../base.apk classes.dex)
"$B/zipalign" -f 4 "$O/base.apk" unsigned.apk
echo 'Sign unsigned.apk with apksigner before installing.'
