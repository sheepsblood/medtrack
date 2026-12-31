# MedTrack — Mediterranean Diet & Smart Grocery PWA

Mobile-first Progressive Web App designed for **Type 2 Diabetes (A1C reduction)** and **High LDL Cholesterol**, aligned with Mayo Clinic Mediterranean diet principles. Built with React, Vite, and Tailwind CSS for zero-backend hosting on **GitHub Pages**.

## Key Features
- **Strict Dietary Guardrails:**
  - **Tuna-only seafood** (lower-mercury chunk light tuna, 2–3×/week max). Zero salmon, sardines, mackerel, trout, cod, shrimp, or other seafood.
  - **Excluded produce enforced everywhere:** Zero sweet potatoes, yams, okra, or grapefruit (including grapefruit juice).
  - **Visual nutrition tags:** `Low-GI`, `LDL-Lowering`, `High Soluble Fiber`, `No-Cook`, `Batch-Prep`, `Leftover`.
  - **Daily routine tracker:** Psyllium husk (with 8+ oz water and 2-hour medication spacing disclaimer) + optional low-GI snack.
- **Built-In 7-Day Low-Effort Starter Plan:** Only 2 batch-prep cooking sessions all week (`Sun Batch #1`, `Tue Batch #2`), linked leftovers, and 5-minute no-cook assemblies with **1-Click Swap**.
- **Store Selector & Exact Product Matching:** Pre-configured for **Hannaford**, **Market Basket**, **Walmart**, and **Any / Custom Store** with store-brand toggles, **Oikos Triple Zero** locked as default Greek yogurt (Chobani Zero Sugar / Fage Total 0% backup), and custom brand overrides.
- **Dual-Mode AI Vision Camera (BYOK + Demo Mode):**
  - **Mode A (Pantry & Fridge):** Identifies on-hand items and subtracts them from the active Grocery List.
  - **Mode B (In-Store):** Checks off or adapts partial quantities (`1 of 2 acquired — 1 still needed`) and flags excluded/high-sugar items with store-matched swaps.
  - API keys (Gemini / OpenAI) are never hardcoded and stay strictly in local `localStorage`.
- **100% Client-Side Persistence:** `localStorage` auto-save + JSON Export/Import backup.

## Local Development
```bash
npm install
npm run verify:rules
npm run dev
```

## GitHub Pages Deployment
1. Push this repo to GitHub with default branch `main`.
2. In your repository, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` runs the dietary exclusion check, builds with `base: './'`, and deploys automatically.
