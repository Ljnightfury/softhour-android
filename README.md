# SoftHour (v34)

Mobile-first period care and comfort gift box app built for **any Android phone (Android 7.0+)** — installable as a native Capacitor **.apk** or an offline-ready **GitHub Pages PWA**.

## Quick Links
- **Install Android APK (latest):** https://github.com/Ljnightfury/softhour-android/releases/latest (`SoftHour.apk`)
- **Live Web App / PWA:** https://ljnightfury.github.io/softhour-android/

## Highlights (v34)
- **Modern Quick-Commerce Typography & Classic Navy Palette:** Clean **DM Sans + Android Roboto** (replaced editorial serif headings), direct everyday Indian-English copy, Classic Navy (`#1B2A4A`), Antique Brass Gold (`#9A7432`), crisp white surfaces, and Emerald savings (`#146C3B`).
- **SoftHour AI Care Assistant:** Built-in offline smart assistant (`Ask SH` / `Assistant` / hotkey `C`) that understands natural requests (budgets like "under ₹500", cravings, cramps/symptoms, allergies, brands, note writing, pincode checks, promo codes, privacy mode, order tracking, planner, split-pay, and support escalation) and executes real app actions (picks/loads combos, adds items, fills notes, applies promos, switches filters). Includes an **optional bring-your-own Gemini API key** field in Settings (stored strictly in `localStorage`, with automatic fallback to the built-in assistant).
- **Rich Product & Store Information:** 3-tab Quick-View (**Overview**, **Ingredients & Care** with country of origin, shelf life, allergens & safety notes, **Delivery & Returns**), unit price rate (`₹/g`, `₹/pad`), **Brand filter (110 real brands)**, **Biggest % off sort**, **17-city Indian pincode serviceability checker**, **5-hub hours & ETA table**, **Anonymous gift toggle**, **Clear search × button**, **Downloadable `.txt` delivery slip**, and floating `↑ Top` pill.
- **14 Ready Combos (₹149 – ₹1,999):** *Quick Choco Drop (₹149)* through *Royal Care & Flowers Vault (₹1,799)* and *Grand Month-Long Hamper (₹1,999)*, side-by-side **Compare all 14**, **Buy 2 & save ₹100**, and **3-Question Smart Picker Quiz**.
- **180 Products · 368 Pack/Size Options · 14 Aisles:** 54 studio product packshots (36 Blinkit-style category photos) and 110 real Indian market brands across all 180 products, full-bleed vertical shelf, per-card pack-size selector, **Collections** (*Period Rescue, Office Desk, Movie Night, Sunday Spa*), **Allergy Shield & Nut-free/Cold-pack/Veg/Saved filters**, **Quick-View pairings**, **Auto-combo perks** (`3+: 5% off`, `5+: 10% off`, `₹699+: free patch`, `₹1,099+: free scrunchie`), **5 Build-to-Budget presets (₹299–₹999)**, **Next-perk Bag upsell**, **Estimated box weight**, **Group Gift Split-Pay (÷2/÷3/÷4)**, **Quick Undo toast**, and **Blinkit search links + personal-shopper presets**.
- **Auto GPS Location, Stationery & Care Calendar:** HTML5 Geolocation + Nominatim reverse geocoding + Haversine nearest-hub ETA (with offline coordinate fallback and Android location permissions), **Note Library** (*Sweet, Funny, Short, Long distance, Apology*), **4 cotton paper stocks**, **3 font styles**, **7 gift occasions**, **downloadable SVG note card**, live kraft box + ribbon preview, and **Care Calendar monthly cycle planner** (`.ics` export + 1-tap pre-schedule).
- **Privacy, Orders & Reliability:** Native flex bottom sheets (*Bag, Orders, Address, Planner, Settings, Note Library, Compare, Quick-View, Help*), **Discreet tab title & hide-product-list slip**, **Personal Gifting Insights**, **1–5★ order ratings**, **JSON backup/restore**, **CSV export**, **desktop hotkeys (`B/O/A/P/S///Esc`)**, pure ES2019 JS, and **network-first HTML caching** (`softhour-v38`).

## Contact & Support
- **Email:** dragonlj6@gmail.com (in-app Contact & Support inside Help, Settings, Footer, Order Receipt, and AI Assistant)

## Note on Blinkit & Checkout
Blinkit does not provide a public catalog/cart embed API, so Blinkit browsing pairs external category search links with an inline personal-shopper request list. Checkout and pincode serviceability are simulated locally with `localStorage` persistence (no real payment gateway or server backend).
