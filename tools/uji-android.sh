#!/usr/bin/env bash
# Memasang APK debug di emulator, menjalankan tools/smoke.js, dan mengecek filenya masuk galeri
set -u
P=com.bedaunik.carousel
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb shell dumpsys package com.google.android.webview | grep -m1 versionName || true
adb logcat -c; adb shell am start -n $P/.MainActivity --ez uji true
for i in $(seq 1 90); do sleep 3; adb logcat -d -s BCC:* | grep -q 'BCC_SMOKE {' && break; done
adb logcat -d -s BCC:* | tail -40
echo '--- file di perangkat'; adb shell 'ls -la /sdcard/Pictures/Bedaunik /sdcard/Movies/Bedaunik /sdcard/Download/Bedaunik'
sleep 2; adb shell input keyevent KEYCODE_BACK; sleep 1; adb exec-out screencap -p > layar.png && convert layar.png -resize 270x -quality 45 layar.jpg 2>/dev/null && echo "LAYAR $(base64 -w0 layar.jpg)"
adb logcat -d -s BCC:* | grep -q '"ok":true'
