# SoftHour (v20 Classic Edition)

A warm, realistic, mobile-first Period Care & Comfort Gift Box app built for **any Android phone (Android 7.0+)** — installable directly as a native Capacitor **.apk** or an offline-ready **GitHub Pages PWA**.

## Downloads & Links
- **Install Android APK (latest):** https://github.com/Ljnightfury/softhour-android/releases/latest (`SoftHour.apk`)
- **Live Web App / PWA:** https://ljnightfury.github.io/softhour-android/

## What's Inside (v20)
- **Classic Navy & Antique Brass Gold Interface:** Crisp white editorial surfaces, Classic Navy (`#1B2A4A`), Antique Brass Gold (`#9A7432`), Emerald savings accents (`#146C3B`), and matching 4× supersampled app icon.
- **10 Curated Ready Combos (₹199 – ₹1,499):** From *Midnight Choco Fix (₹199)* and *Emergency Rescue Pack (₹249)* through *Care Classic (₹499)*, *Ultimate Hug (₹699)*, *Period Survival Kit (₹899)*, *Weekend Luxury Box (₹999)*, *Complete Cycle Kit (₹1,299)*, and *Ultimate Care Vault (₹1,499)* — plus a side-by-side **Compare all 10** table and **Buy 2 & save ₹100** bundle helper.
- **Build Your Own (140 Products · 287 Pack/Size Options · 12 Aisles):** Blinkit-style vertical shelf with full-bleed square product photos, per-card pack-size selector, dynamic sub-filters, price filter, Veg toggle, `In combo (N)`, bookmark favorites (`Saved (N)`), Quick Search chips, Bestseller tags, Recently viewed strip, **Auto-combo perks** (`3+: 5% off`, `5+: 10% off`, `₹699+: free patch`, `₹1,099+: free scrunchie`), and **Blinkit quick-browse links + personal-shopper presets**.
- **6-Card Shop by Situation:** 1-tap mood bundles that auto-fill box, occasion, and card note.
- **Care Calendar Monthly Planner:** Privately save cycle start date & length (21–35 days), view the next 3 upcoming comfort dates, **pre-schedule 1 day early**, or download a repeating `.ics` calendar reminder.
- **Gift Wrap Studio & Cotton Card Preview:** Live outer kraft box + ribbon preview (Navy, Charcoal, Gold Cord) and 350gsm cotton card typography (Serif, Clean Sans, Italic Script).
- **Native Android Bottom Sheets & Window Switching:** Fixed flex bottom sheets for **Bag**, **Orders**, **Address**, **Care Calendar**, **Compare**, **Item Details**, and **Help & FAQs** — pinned headers/footers, independent scroll, root scroll lock, `closeAllSheets()` transitions, `All / Active / Cancelled` order filters, saved addresses + live 6-digit pincode hint, and `Change address` inside Bag.
- **Checkout, Ratings & Backup:** 7 promo codes (`FIRST50`, `MIDNIGHT60`, `COMFORT75`, `WELCOME100`, `CARE150`, `COMBO2`, `FREEBOX`), gate instruction chips, surprise call rule, simulated tracking with live `ETA MM:SS`, 1–5★ order ratings, rider message macros, CSV export, and **JSON backup/restore**.
- **Android 7.0+ Reliability:** Pure ES2019 JS (zero `??` / `?.` syntax issues on older WebViews) and **network-first HTML caching** in `sw.js` so phones always receive the newest working build.

## Note on Blinkit & Checkout
Blinkit does not offer a public catalog/cart embed API, so the app pairs external Blinkit category search links with an inline personal-shopper request list. Checkout is simulated locally with `localStorage` persistence (no real payment gateway or server backend).
