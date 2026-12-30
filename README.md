# SoftHour — Period Care & Comfort Gift Boxes (Android App)

A warm, tactile, mobile-first Period Care & Comfort Gift Combo app built with a frictionless price-tier flow (**₹399 / ₹499 / ₹699**), craving vibe curation chips, a live wax-sealed note card preview, receipt-style order confirmation with delivery tracker, and offline-ready local persistence.

Works on **any Android phone** (Android 7.0 through Android 16+) — both as a **real installable `.apk`** built automatically via **GitHub Actions** and as an **instant offline-ready PWA**.

---

## Install on Any Android Phone

### Option 1: Install the Native APK (Recommended)
1. Open the **[Releases](../../releases/latest)** tab on this GitHub repository.
2. Tap **`SoftHour.apk`** to download.
3. Open the downloaded file from your notification bar or **Files** app.
4. If prompted, enable **Install unknown apps** for your browser or Files app.
5. Tap **Install** → open **SoftHour** from your home screen!

> Every push to `main` automatically rebuilds and updates `SoftHour.apk` via GitHub Actions (`.github/workflows/build-android-apk.yml`).

### Option 2: Zero-Install Android App (PWA via GitHub Pages)
1. In repo **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Open the published link on Chrome / Samsung Internet / Edge on Android.
3. Tap **Install App** (or menu **⋮ → Add to Home screen**).
4. Works full-screen and offline with cached assets and images.

---

## Features
- **Warm editorial D2C aesthetic**: Warm Cream (`#FAF7F2`), Soft Alabaster (`#FFFFFF`), Terracotta Rose-Clay (`#C86D5B`), Calming Sage (`#7A9081`), Deep Espresso (`#2C221E`).
- **3-Step Guided Builder**:
  1. **Pick Your Budget**: ₹399 *The Sweet Pick-Me-Up*, ₹499 *The Care Classic* (Most Popular), ₹699 *The Ultimate Hug* — each with expandable **"Peek inside the box"** previews.
  2. **Craving Vibe Chips**: *Surprise Her*, *Chocolate Lover*, *Salty & Spicy*, *Tea & Cozy* — dynamically updates curation swaps.
  3. **Note & Delivery Details**: Recipient phone (`+91`) validation, **ASAP (45–60 min)** vs **Schedule** toggle, one-tap note chips, live cotton wax-seal card preview, and discreet packaging toggle.
- **Receipt Confirmation Ticket**: Order ID, subtle celebratory confetti, interactive 4-step delivery tracker, receipt clipboard copy, and `localStorage` persistence for the recent order.
- **True Android Polish**: Custom adaptive launcher icons, warm cream status bar & splash screen, safe-area insets, hardware back-button support, and full offline caching.

---

## Local Development / Manual Android Build

```bash
npm install
npx cap add android
bash scripts/apply-android-branding.sh
npx cap sync android
cd android && ./gradlew assembleDebug
```

The installable APK will be generated at:
`android/app/build/outputs/apk/debug/app-debug.apk`
