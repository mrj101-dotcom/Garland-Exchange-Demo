# Xgo Exchange — Demo App

**Version v1.7 — Simple/Expert, Up/Down, Xgo Trail, AI page, NFTs (11 Dec 2026).**

> **Renamed 11 Dec 2026:** formerly **Garland Exchange**, renamed to **Xgo Exchange** at Joel's request. Demo only, not a licensed exchange. Name availability / ASIC / trademark check still needed before any real launch — no real money, no real trading, no KYC or custody. Simple mode (default): big ▲ Trade Up / ▼ Trade Down, amount, price, P/L, Close. Expert mode: full pro layout — charts 15m/1H/24H/7D/30D + Line/Candles, Buy/Sell markers + High/Low dots, Market/Limit demo orders, order-book depth, Short/Long, Pool, Commodities. Xgo Trail (original to Xgo): your trades leave numbered dots joined in order on the chart. AI page: demo AI signals (Up/Down/Hold, confidence %) with Follow AI — simulation only, not financial advice, no real AI. NFTs: original demo gallery only (Xgo Gold X, Outback Sun, Iron Helmet, Desert Bloom, Wave Rider, Starlight Roo), Buy/Sell with virtual funds, no real NFTs/blockchain. Bottom nav now has 8 icons: ⚡ Short, 🌱 Long, Markets, Wallet, Alerts, Tax & Reports, Pool, 🤖 AI.


Phone-first Progressive Web App version of the Xgo Exchange demo (formerly Garland Exchange).
**Demo only. No real money, no real trading, no KYC, no custody.**

- AUD spot only — no futures, no leverage, no tokenised stocks, no privacy coins
- Live AUD prices from CoinGecko (45s refresh, 1-second ticking between), clearly labelled demo prices if CoinGecko is unavailable
- A$10,000 virtual funds, shared with the web demo (`localStorage` key `garland_exchange_v1`) — balances carry over between the demo site and the app
- Tabs: ⚡ Short, 🌱 Long, Markets, Wallet, Alerts, Tax & Reports, Pool (7 bottom-nav icons; Short/Long open Trade in that mode)
- Quick Trade (A$25 / $50 / $100 / $500), simulated Buy/Sell with a 0.30% demo fee
- Withdrawal simulation: AUD via PayID/BSB or crypto to a demo address, pending → completed, A$5,000,000 daily demo limit
- Price alerts checked against the live 1-second price
- Tax & Reports with CSV export (demo record only, not tax advice)

## Short-term vs Long-term (demo)

Trade has a **Short-term / Long-term** toggle at the top, and the choice is carried through the whole app:

- **Short-term** — day-trade style. Quick buy/sell, 1H chart by default, holding time and quick profit/loss per trade, Close button on each position. Demo fee 0.30% per trade.
- **Long-term** — hold style. 7D chart by default, days held and total P/L since you bought, positions carry a "Hold" badge, no pressure to sell. DCA (dollar-cost averaging) is a long-term strategy by default.
- **Portfolio** splits total P/L into Short-term P/L and Long-term P/L.
- **Markets** shows a Short/Long hint per coin: 24h change (short-term) and 7d change (long-term).
- **Alerts** can be tagged Short-term or Long-term.
- **Reports / order history** tags every trade Short-term or Long-term, with totals per type, and the trades CSV includes a horizon column.
- Positions are listed separately under Short-term positions and Long-term positions, each showing coin, amount, buy price, current price, P/L, holding time, and a Sell/Close button.

Both modes are demo only, AUD spot only, virtual funds only — no real money, no real trading, no futures, no leverage.

## Files

- `index.html` — the whole app (single file, no build step)
- `manifest.json` — PWA manifest (name Xgo Exchange, short name Xgo)
- `sw.js` — service worker, caches the app shell for offline opening
- `icons/icon-192.png`, `icons/icon-512.png`, `icons/icon-512-maskable.png` — app icons (gold X on dark)

## Install on Joel's Galaxy A17 (Android / Chrome)

1. Open the app URL in Chrome (once it is hosted, e.g. GitHub Pages at `…/Garland-Exchange-Demo/app/` — or serve this folder locally: `python3 -m http.server` in `app/` and open `http://localhost:8000/` on the phone).
2. Tap **＋ Install app** in the app header if it appears, or Chrome menu (⋮) → **Add to Home screen** / **Install app**.
3. The Xgo icon appears on the home screen and opens full-screen, like a real app. It needs HTTPS (or localhost) to install — a plain `file://` open will not offer install.

Note: the app must be served over HTTP(S) for the service worker and install prompt to work. Opening `index.html` directly from a file will still run the trading demo, but without install/offline support.

## Liquidity Pools (demo)

A sixth tab, **Pool**, lists 4 demo pools — BTC/AUD (4.2% demo APY), ETH/AUD (5.8%), SOL/AUD (7.1%), USDT/AUD (3.0%). Deposit virtual AUD from your Wallet, demo rewards accrue slowly at the demo APY (not real income, not real yield, not real staking), and Withdraw returns your deposit + demo rewards to your Wallet as virtual AUD. No real money moves and no real coins are locked.

## Commodities (demo)

Markets has a **Commodities** section — Gold (XAU/AUD, per oz), Silver (XAG/AUD, per oz), Brent Oil (per barrel), Copper (per kg), Wheat (per tonne) and Natural Gas (per MMBtu) — at clearly labelled **demo AUD prices**, not live commodity-exchange prices. They trade like any other pair: Buy/Sell, Short-term/Long-term, chart, Portfolio and order history (tagged as commodities). No futures, no leverage.


## Seeing an old version? (cache fix, v1.3)

The old service worker (v1) cached the app shell, so an installed / previously-opened copy kept showing the old version. v1.3 fixes this: the service worker is now v3 and always fetches `index.html` from the network first, falling back to cache only when offline. If you still see an old version (no "v1.3" tag in the header, no Pool tab, no Commodities):

1. In the app, tap **Check for update** in the footer, then reload.
2. Or close the app fully (swipe it away from recent apps) and reopen it from the link.
3. Or, in Chrome: ⋮ → Settings → Site settings → clear the site data for the app link, then reopen it.
4. If it was added to the Home screen before v1.3, remove the old Home-screen icon and re-add it from the live link — that clears the old cached shell.

The live link is https://mrj101-dotcom.github.io/Garland-Exchange-Demo/app/ — the version tag in the header/footer tells you at a glance which version you are on.
