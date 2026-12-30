# SoftHour — Period Care & Comfort Boxes (Android App)

A realistic, mobile-first Indian D2C gifting app for period care and comfort combos (**₹399 / ₹499 / ₹699** ready boxes or a full **Build your own** custom combo studio). Built with **Chalk White (`#F6F6F4`)**, **Carbon Black (`#141413`)**, **Deep Oxblood Burgundy (`#6E1F2A`)**, and **Forest Emerald (`#186A3B`)** — zero generic template clutter.

Works on **any Android phone (Android 7.0+)** as either an **installable `.apk`** compiled automatically on GitHub Actions or an **instant offline-ready PWA**.

---

## Install on Any Android Phone

### Option 1: Install the APK (Recommended)
1. Open **[Releases → Latest](../../releases/latest)** on your Android phone.
2. Tap **`SoftHour.apk`** to download.
3. Open it from notifications or **Files**, allow **Install unknown apps** if prompted, and tap **Install**.

### Option 2: Zero-Install PWA
1. Open **https://ljnightfury.github.io/softhour-android/** in Chrome / Edge / Samsung Internet.
2. Tap **Install app** (or **⋮ → Add to Home screen**). Works full-screen and offline (`sw.js` precaches all 22 product images and icons).

---

## Key Features
- **Ready Boxes (₹399 / ₹499 / ₹699):** MRP strikethrough savings, expandable item lists, and craving swaps (*Anything good*, *More chocolate*, *Salty & chilli*, *Tea & calm*).
- **Build Your Own Combo (18 studio-photographed items):**
  - Search bar, **Sort** (*Recommended, Price low/high, Biggest savings*), **Veg only** filter, and category tabs
  - Green **FSSAI Veg marks** on all edible items & tap-to-open **Item Details Quick-View** sheet
  - **Build to budget** (*Under ₹400 / ₹500 / ₹700*), **Day 1–2 / Day 3–4 / PMS week** care helper, and starter mixes
  - **Save combos** as favourites for 1-tap loading later (stored locally)
  - Free **rigid gift box** progress bar (unlocked at ₹399+, or via `FREEBOX`)
- **Explore on Blinkit + Custom Item Requests:** 1-tap external Blinkit search shortcuts plus a personal-shopper **+ Add item** form that rolls any requested item straight into the box total and receipt.
- **Thoughtful Checkout & Gifting Tools:**
  - Interactive **Delivery location picker** with live ETA clock time
  - **Saved recipients book** for 1-tap repeat gifting
  - **Promo codes:** `FIRST50` (₹50 off ₹399+), `COMFORT75` (₹75 off ₹599+), `FREEBOX`
  - **Schedule with date picker**, **Rider tip** chips (₹0 / ₹20 / ₹30 / ₹50), **UPI / Online / COD** selection
  - **Ribbon finish** (*Oxblood*, *Charcoal*, *Natural twine*), **Card typography** (*Serif*, *Clean sans*, *Italic script*), **Shuffle note** suggestions, and live 350gsm card preview
  - **Plain outer bag** default + **Surprise mode** (*don't call her on arrival — call sender instead*)
- **Live Receipt, Tracking & Reminders:**
  - Printed-style receipt with live **ETA countdown timer**, verified **rider card** on *On the way*, **inline Cancel order**, **Print / PDF** invoice CSS, **Copy receipt**, and **WhatsApp / native share**
  - **Saved orders history** with **1-tap Reorder** and **Cancelled** badges
  - **Monthly reminder export:** downloadable **`.ics`** calendar invite and **Google Calendar** quick-add link
  - Built-in **Help & FAQs** sheet and **offline indicator bar**

---

## Local Android Build

```bash
npm install
npx cap add android
bash scripts/apply-android-branding.sh
npx cap sync android
cd android && ./gradlew assembleDebug
```

Generated APK: `android/app/build/outputs/apk/debug/app-debug.apk`
