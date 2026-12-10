# Garland Exchange — Demo App (PWA)

Phone-first Progressive Web App version of the Garland Exchange demo.
**Demo only. No real money, no real trading, no KYC, no custody.**

- AUD spot only — no futures, no leverage, no tokenised stocks, no privacy coins
- Live AUD prices from CoinGecko (45s refresh, 1-second ticking between), clearly labelled demo prices if CoinGecko is unavailable
- A$10,000 virtual funds, shared with the web demo (`localStorage` key `garland_exchange_v1`) — balances carry over between the demo site and the app
- Tabs: Trade, Markets, Wallet, Alerts, Tax & Reports
- Quick Trade (A$25 / $50 / $100 / $500), simulated Buy/Sell with a 0.30% demo fee
- Withdrawal simulation: AUD via PayID/BSB or crypto to a demo address, pending → completed, A$5,000 daily demo limit
- Price alerts checked against the live 1-second price
- Tax & Reports with CSV export (demo record only, not tax advice)

## Files

- `index.html` — the whole app (single file, no build step)
- `manifest.json` — PWA manifest (name Garland Exchange, short name Garland)
- `sw.js` — service worker, caches the app shell for offline opening
- `icons/icon-192.png`, `icons/icon-512.png`, `icons/icon-512-maskable.png` — app icons (gold G on dark)

## Install on Joel's Galaxy A17 (Android / Chrome)

1. Open the app URL in Chrome (once it is hosted, e.g. GitHub Pages at `…/Garland-Exchange-Demo/app/` — or serve this folder locally: `python3 -m http.server` in `app/` and open `http://localhost:8000/` on the phone).
2. Tap **＋ Install app** in the app header if it appears, or Chrome menu (⋮) → **Add to Home screen** / **Install app**.
3. The Garland icon appears on the home screen and opens full-screen, like a real app. It needs HTTPS (or localhost) to install — a plain `file://` open will not offer install.

Note: the app must be served over HTTP(S) for the service worker and install prompt to work. Opening `index.html` directly from a file will still run the trading demo, but without install/offline support.
