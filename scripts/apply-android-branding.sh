#!/usr/bin/env bash
set -euo pipefail

RES_DIR="android/app/src/main/res"
SRC_MIPMAP="resources/mipmap"

if [ ! -d "$RES_DIR" ]; then
  echo "Android project not found at $RES_DIR. Run 'npx cap add android' first."
  exit 1
fi

for density in mdpi hdpi xhdpi xxhdpi xxxhdpi; do
  mkdir -p "$RES_DIR/mipmap-${density}"
  cp "$SRC_MIPMAP/ic_launcher_${density}.png" "$RES_DIR/mipmap-${density}/ic_launcher.png"
  cp "$SRC_MIPMAP/ic_launcher_round_${density}.png" "$RES_DIR/mipmap-${density}/ic_launcher_round.png"
  cp "$SRC_MIPMAP/ic_launcher_foreground_${density}.png" "$RES_DIR/mipmap-${density}/ic_launcher_foreground.png"
done

# Ensure warm cream adaptive icon background color
mkdir -p "$RES_DIR/values" "$RES_DIR/mipmap-anydpi-v26"
cat > "$RES_DIR/values/ic_launcher_background.xml" << 'EOF'
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#1B2A4A</color>
</resources>
EOF

cat > "$RES_DIR/mipmap-anydpi-v26/ic_launcher.xml" << 'EOF'
<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
</adaptive-icon>
EOF

cat > "$RES_DIR/mipmap-anydpi-v26/ic_launcher_round.xml" << 'EOF'
<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
</adaptive-icon>
EOF

# Remove default Capacitor vector foreground if present so our PNG foreground renders cleanly
rm -f "$RES_DIR/drawable/ic_launcher_foreground.xml" "$RES_DIR/drawable-v24/ic_launcher_foreground.xml"

# Ensure warm cream splash & status bar styling
cat > "$RES_DIR/values/colors.xml" << 'EOF'
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="colorPrimary">#1B2A4A</color>
    <color name="colorPrimaryDark">#FFFFFF</color>
    <color name="colorAccent">#1B2A4A</color>
    <color name="splashBackground">#FFFFFF</color>
</resources>
EOF

cat > "$RES_DIR/values/styles.xml" << 'EOF'
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="AppTheme" parent="Theme.AppCompat.Light.DarkActionBar">
        <item name="colorPrimary">@color/colorPrimary</item>
        <item name="colorPrimaryDark">@color/colorPrimaryDark</item>
        <item name="colorAccent">@color/colorAccent</item>
    </style>

    <style name="AppTheme.NoActionBar" parent="Theme.AppCompat.Light.NoActionBar">
        <item name="windowActionBar">false</item>
        <item name="windowNoTitle">true</item>
        <item name="android:background">@color/splashBackground</item>
        <item name="android:windowBackground">@color/splashBackground</item>
        <item name="android:statusBarColor">#FFFFFF</item>
        <item name="android:navigationBarColor">#FFFFFF</item>
        <item name="android:windowLightStatusBar">true</item>
    </style>

    <style name="AppTheme.NoActionBarLaunch" parent="Theme.SplashScreen">
        <item name="android:background">@color/splashBackground</item>
        <item name="windowSplashScreenBackground">@color/splashBackground</item>
        <item name="windowSplashScreenAnimatedIcon">@mipmap/ic_launcher_foreground</item>
        <item name="postSplashScreenTheme">@style/AppTheme.NoActionBar</item>
    </style>
</resources>
EOF

# Set broad Android compatibility (Android 7.0 API 24+ -> Android 15+)
if [ -f "android/variables.gradle" ]; then
  sed -i 's/minSdkVersion = [0-9]*/minSdkVersion = 24/' android/variables.gradle || true
fi

# Update splash background if capacitor splash XML exists
if [ -f "$RES_DIR/drawable/splash.xml" ]; then
  cat > "$RES_DIR/drawable/splash.xml" << 'EOF'
<?xml version="1.0" encoding="utf-8"?>
<layer-list xmlns:android="http://schemas.android.com/apk/res/android">
    <item android:drawable="@color/splashBackground" />
    <item
        android:gravity="center"
        android:width="112dp"
        android:height="112dp"
        android:drawable="@mipmap/ic_launcher_foreground" />
</layer-list>
EOF
fi


# Ensure runtime GPS / coarse location permissions for "Use my current location"
MANIFEST="android/app/src/main/AndroidManifest.xml"
if [ -f "$MANIFEST" ] && ! grep -q "ACCESS_FINE_LOCATION" "$MANIFEST"; then
  sed -i 's|<uses-permission android:name="android.permission.INTERNET" />|<uses-permission android:name="android.permission.INTERNET" />\n    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />\n    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />\n    <uses-feature android:name="android.hardware.location.gps" android:required="false" />|' "$MANIFEST" || true
fi

echo "SoftHour Android branding applied successfully!"
