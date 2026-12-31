# SoftHour (v25 Classic Edition)

A warm, realistic, mobile-first Period Care & Comfort Gift Box app built for **any Android phone (Android 7.0+)** — installable directly as a native Capacitor **.apk** or an offline-ready **GitHub Pages PWA**.

## Downloads & Links
- **Install Android APK (latest):** https://github.com/Ljnightfury/softhour-android/releases/latest (`SoftHour.apk`)
- **Live Web App / PWA:** https://ljnightfury.github.io/softhour-android/

## What's Inside (v25)
- **Classic Navy & Antique Brass Gold Palette:** Crisp white editorial surfaces, Classic Navy (`#1B2A4A`), Antique Brass Gold (`#9A7432`), and Emerald savings (`#146C3B`) with matching 4× supersampled app icon.
- **12 Curated Ready Combos (₹149 – ₹1,799):** From *Quick Choco Drop (₹149)* and *Emergency Rescue Pack (₹249)* through *Care Classic (₹499)*, *Ultimate Hug (₹699)*, *Period Survival Kit (₹899)*, *Weekend Luxury Box (₹999)*, *Complete Cycle Kit (₹1,299)*, *Ultimate Care Vault (₹1,499)*, and *Royal Care & Flowers Vault (₹1,799)* — plus a side-by-side **Compare all 12** modal and **Buy 2 & save ₹100** bundle helper.
- **Build Your Own (160 Products · 328 Pack/Size Options · 13 Aisles):** Blinkit-style vertical shelf with full-bleed square product photos, per-card pack-size selector, dynamic sub-filters, price filter, **Veg / Nut-free / Cold-pack / Saved** toggles, **Quick Search chips**, Bestseller tags, `Save ₹X` labels, **Allergy Shield warning**, **Quick-View pairing suggestions**, **Auto-combo perks** (`3+: 5% off`, `5+: 10% off`, `₹699+: free patch`, `₹1,099+: free scrunchie`), **5 Build-to-Budget presets (₹299–₹999)**, **Live Avg/item & savings bar**, **Quick Undo toast**, and **Blinkit quick-browse links + personal-shopper presets**.
- **3-Question Smart Picker Quiz & 6 Situation Bundles:** Match all 12 ready combos by day toughness, craving, and budget ceiling — or 1-tap mood bundles.
- **Care Calendar & Stationery Studio:** Monthly cycle planner (`#planBg`) with 3 upcoming dates, **Pre-schedule 1 day early**, and `.ics` export; live kraft box + ribbon preview; **4 cotton paper stocks**, **3 font styles**, **7 gift occasions**, **nickname greetings**, and **recipient-name note interpolation**.
- **Native Sheets, Privacy & Power Features:** Pinned flex bottom sheets (`Bag`, `Orders`, `Address`, `Planner`, `Settings`, `Compare`, `Quick-View`, `Help`), **Discreet tab title & hide-product-list slip privacy toggles**, **Personal Gifting Insights** inside Orders, **1–5★ order ratings**, **gate instruction chips**, **JSON backup/restore**, **CSV export**, and **desktop keyboard shortcuts** (`B/O/A/P/S///Esc`).
- **Android 7.0+ Reliability:** Pure ES2019 JS (zero `??` / `?.` syntax issues on older WebViews) and **network-first HTML caching** in `sw.js` (`softhour-v28`).

## Note on Blinkit & Checkout
Blinkit does not provide a public catalog/cart embed API, so Blinkit browsing pairs external category search links with an inline personal-shopper request list. Checkout is simulated locally with `localStorage` persistence (no real payment gateway or server backend).
