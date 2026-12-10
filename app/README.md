# Xgo Exchange — Demo App

**Version v2.2 — New blue 3D X logo + ad poster (11 Dec 2026).**

> **Renamed 11 Dec 2026:** formerly **Garland Exchange**, renamed to **Xgo Exchange** at Joel's request. Demo only, not a licensed exchange. Name availability / ASIC / trademark check still needed before any real launch — no real money, no real trading, no KYC or custody.

Phone-first Progressive Web App version of the Xgo Exchange demo (formerly Garland Exchange).
**Demo only. No real money, no real trading, no KYC, no custody.**

- AUD spot only — no futures, no leverage, no tokenised stocks, no privacy coins
- Live AUD prices from CoinGecko (45s refresh, 1-second ticking between), clearly labelled demo prices if CoinGecko is unavailable
- A$10,000 virtual funds, shared with the web demo (`localStorage` key `garland_exchange_v1`) — balances carry over between the demo site and the app
- A$5,000,000 daily demo withdrawal / deposit limit (demo only — the starting balance is still A$10,000 virtual)
- 32 AU spot pairs + 6 commodities, AUD only — **not** 350+ crypto, **not** USD/EUR/25+ currencies, **not** real trading

## Full specs — v2.2 (everything we've talked about)

- **Buy & Sell hero** — big "BUY & SELL" heading on a blue gradient, with a phone-mockup demo chart inside the app. Honest wording: "Buy & sell demo crypto in AUD. 32 AU spot pairs + commodities — demo only." No 350+ / USD / EUR claims.
- **Simple / Expert mode** — Simple (default): big ▲ Trade Up / ▼ Trade Down, amount, price, P/L, Close. Expert: full pro layout — charts, Buy/Sell form, Market/Limit demo orders, order-book depth, Short/Long, Pool, Commodities.
- **Up / Down trading** — ▲ Trade Up (green, demo long, price goes up) and ▼ Trade Down (red, demo short, price goes down), A$25/$50/$100/$500 quick amounts, P/L and Close button. Positions carry UP / DOWN tags.
- **Short-term / Long-term** — toggle at the top of Trade, **and** ⚡ Short / 🌱 Long icons on the bottom nav (9 icons total: Short, Long, Markets, Wallet, Alerts, Reports, Pool, AI, Bots). Short-term: 1H chart by default, holding time, quick P/L. Long-term: 7D chart by default, days held, total P/L, "Hold" badge, DCA is long-term by default. Portfolio splits P/L into Short-term / Long-term; Markets shows 24h (short) and 7d (long) hints; alerts can be tagged Short/Long; reports tag every trade and total by horizon; CSV includes a horizon column.
- **Liquidity Pool** — Pool tab: 4 demo pools — BTC/AUD (4.2% demo APY), ETH/AUD (5.8%), SOL/AUD (7.1%), USDT/AUD (3.0%). Deposit virtual AUD, demo rewards accrue slowly at the demo APY (not real income, not real yield, not real staking), Withdraw returns deposit + demo rewards as virtual AUD.
- **Commodities (demo)** — Gold (XAU/AUD, per oz), Silver (XAG/AUD, per oz), Brent Oil (per barrel), Copper (per kg), Wheat (per tonne), Natural Gas (per MMBtu) at clearly labelled **demo AUD prices**, not live commodity-exchange prices. Trade like any other pair: Buy/Sell, Short/Long, chart, Portfolio, order history (tagged as commodities). No futures, no leverage.
- **AI page** — separate 🤖 AI tab: demo AI signals for 8 coins (Trade Up / Trade Down / Hold, confidence %, reason from the demo chart trend) with a Follow AI button per coin, plus an AI trade history list (all AI trades tagged AI). AI trades both Up and Down. Simulation only, calculated locally from demo price history — no external AI, no real predictions, not financial advice. An AI Trade toggle is also on the Trade tab.
- **Automated Bots & Backtesting (demo)** — separate 🦾 Bots tab: **Spot Grid bot** (set upper/lower price, grids, demo amount — buys as the price falls through grid lines, sells as it rises, virtual funds only, start/stop any time), **DCA bot** (linked in from Reports), and **Backtesting** (Spot Grid / DCA / Buy & Hold on the coin's demo 7-day price history — shows backtested APR, total demo return, trades and win rate, all labelled demo backtest, simulated, not real returns, not financial advice; past demo performance does not predict real results). No real bots, no real money, no guaranteed APR.
- **NFTs (demo)** — original demo gallery only: Xgo Gold X, Outback Sun, Iron Helmet, Desert Bloom, Wave Rider, Starlight Roo (simple original shape art, no real artists/collections/copied images, no Ivy/Astiin images). Buy / Sell with virtual funds, no real NFTs, no real blockchain, no real money.
- **Xgo Trail (unique to Xgo)** — your demo trades leave numbered dots on the chart, joined in order with a dashed gold line (trade 1, 2, 3…), plus a Trail list showing each trade in order with entry price and whether it is up or down now.
- **Buy / Sell markers + High / Low dots** — green ▲ Buy and red ▼ Sell markers on the chart at the exact trade price/time, plus a marker list; gold ● High dot on your highest demo trade and blue ● Low dot on your lowest, with a High/Low summary under the chart.
- **Charts — 3D stairway, transparent** — the chart is a 3D stairway: price climbs and falls as see-through glass steps, each step with a glowing top face (the tread), a translucent front face and a darker side face, extruded up-right, over a faint 3D floor grid — so the electric-blue Xgo background shows through behind the chart. Green step = price up from the previous step, red step = price down. Candles mode draws the same glass steps as 3D candle blocks with depth-offset wicks. Glowing electric-blue current-price line, price axis on the right, dashed current-price line and current-price dot. Ranges: **● LIVE, 15M, 1H, 8H, 24H, 1D, 7D, 1W, 30D, 1M**. Chart types: **Line / Candles** (demo candles). Tap the chart to see the price at that point. Buy/Sell markers, High/Low dots and Xgo Trail dots stay aligned to the steps.
- **Market / Limit + order book** — Expert mode: Buy/Sell tabs, Market / Limit demo order types (limit orders sit pending and auto-fill when the price reaches the limit), and an order-book-style demo depth list (5 asks / 5 bids around the current price, clearly labelled demo depth, not a real order book).
- **DCA** — dollar-cost averaging, Long-term by default: pick a coin, amount and frequency (daily / weekly / monthly, demo), due buys run when the app opens, with a "Run due DCA buys now" button.
- **Price alerts** — set a price alert (tagged Short/Long), checked against the live 1-second price; triggering shows a banner, plays a beep and vibrates the phone. Active / Triggered lists.
- **Portfolio** — total demo value, P/L vs the A$10,000 start (amount + %), cash vs holdings split, per-coin holdings breakdown bar, and Short-term / Long-term P/L split.
- **A$5,000,000 daily demo limit** — withdrawals and deposits, demo only; starting balance stays A$10,000 virtual.
- **A$10,000 virtual funds** — simulated trading with a 0.30% demo fee per trade; Quick Trade A$25 / $50 / $100 / $500; withdrawal simulation (AUD PayID/BSB or crypto to a demo address, pending → completed in a few seconds).
- **3D electric-blue Xgo background screensaver** — CSS only, no libraries/images: a large transparent gold 3D ✕ logo, slowly rotating in 3D and drifting across the background like a screensaver (72s), with a futuristic grid + particles and an electric-blue (#00e5ff / #0099ff) lightning glow flickering around it. Opacity ~11%, behind all content, never blocks taps, text stays readable. `prefers-reduced-motion` disables the animation.
- **Top Performers & round coin icons (v2.2)** — Markets has a Top Performers card with Trending / New / Gainers / Losers tabs (top 5 each, coin icon + pair + name + AUD price + 24h % in green/red, tap a row to trade it). Every coin has an original round coloured CSS icon — a coloured disc with the coin's symbol letter (e.g. Bitcoin orange, Ethereum blue, Dogecoin gold) — no copied logos, no external images. AUD only, demo only.
- **Xgo branding v2.2** — new logo: a glowing electric-blue 3D X floating above a glowing pedestal (original design, in the style of a glowing 3D emblem on a lit platform — an X, not a copied logo), as an inline SVG in the header and as the blue X app icons (192/512/maskable). Manifest name "Xgo Exchange", DEMO · VIRTUAL FUNDS label throughout, dark theme, phone-first 100dvh layout, bottom nav, 44px+ touch buttons, "Check for update" button in the footer. Ad poster `xgo-ad-poster.png` (portrait, 1120×2240) uses the same blue 3D X on a pedestal with "XGO EXCHANGE" and "Fast, Simple and Reliable." — demo only, A$10,000 virtual funds, no real money, no licensed/registered claims.

## Short-term vs Long-term (demo)

Trade has a **Short-term / Long-term** toggle at the top, and the choice is carried through the whole app — Portfolio, Markets, Alerts, Reports, positions, DCA. Both modes are demo only, AUD spot only, virtual funds only — no real money, no real trading, no futures, no leverage.

## Files

- `index.html` — the whole app (single file, no build step)
- `manifest.json` — PWA manifest (name Xgo Exchange, short name Xgo)
- `sw.js` — service worker, caches the app shell for offline opening (v4, network-first for index.html)
- `icons/icon-192.png`, `icons/icon-512.png`, `icons/icon-512-maskable.png` — app icons (gold X on dark)

## Install on Joel's Galaxy A17 (Android / Chrome)

1. Open the app URL in Chrome (once it is hosted, e.g. GitHub Pages at `…/Garland-Exchange-Demo/app/` — or serve this folder locally: `python3 -m http.server` in `app/` and open `http://localhost:8000/` on the phone).
2. Tap **＋ Install app** in the app header if it appears, or Chrome menu (⋮) → **Add to Home screen** / **Install app**.
3. The Xgo icon appears on the home screen and opens full-screen, like a real app. It needs HTTPS (or localhost) to install — a plain `file://` open will not offer install.

Note: the app must be served over HTTP(S) for the service worker and install prompt to work. Opening `index.html` directly from a file will still run the trading demo, but without install/offline support.

## Seeing an old version? (cache fix, v1.3+)

The old service worker (v1) cached the app shell, so an installed / previously-opened copy kept showing the old version. v1.3+ fixes this: the service worker always fetches `index.html` from the network first, falling back to cache only when offline. If you still see an old version (no "v2.2" tag in the header, no Buy & Sell hero):

1. In the app, tap **Check for update** in the footer, then reload.
2. Or close the app fully (swipe it away from recent apps) and reopen it from the link — use the `?v=1.8` link to force a fresh copy.
3. Or, in Chrome: ⋮ → Settings → Site settings → clear the site data for the app link, then reopen it.
4. If it was added to the Home screen before v1.3, remove the old Home-screen icon and re-add it from the live link — that clears the old cached shell.

The live link is https://mrj101-dotcom.github.io/Garland-Exchange-Demo/app/ — the version tag in the header/footer tells you at a glance which version you are on.
