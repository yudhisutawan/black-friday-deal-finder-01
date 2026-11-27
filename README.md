# Steal Board — Black Friday deal finder

[![Competition](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/yudhisutawan/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/yudhisutawan/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

**38 verified Black Friday deals. Every price checked 27 Nov 2026, 06:55 UTC.
No invented prices, no inflated lists.**

Steal Board is a static deal finder for Black Friday / Cyber Monday 2026:
search, filter by category / store / discount, sort by deal score, % off,
$ saved or lowest price — plus a Steal of the Day hero, a cross-store price
comparison (same product at two stores, cheapest one crowned), and an honest
verdict on every deal: **NEW LOW** only when its source says it beats every
earlier price, **STRONG PRICE** when the cut is deep or rare, **ROUTINE SALE**
when the cut is small.

## Deals

38 deals across Amazon, Best Buy, Target and Walmart — 22 new lows, 14 strong
prices, 2 routine sales. Each card shows the product, store, sale price,
usual price, discount, $ saved, Deal Score, the evidence for its verdict, the
check time, the source that reported the price, and a link to the product at
that store. The full per-deal source list is in [DEALS-DOSSIER.md](DEALS-DOSSIER.md).

Top steal: **Dyson V9 Motorbar cordless stick vacuum — Target $269.99** (was
$599.99, −55%, Deal Score 96/100), one cent under Amazon's $270 for the same
vacuum.

## How the score works

Deal Score = discount% × 1.1 + savings (capped at $300, worth at most 20
points) + verdict bonus (NEW LOW +15, STRONG PRICE +7, ROUTINE SALE 0),
capped at 100. The formula is in `app/verdict.js` and stated on the site.

## Run it

```sh
node serve.ts            # http://localhost:8080
```

Static files only — `app/` opens in any browser from any static server, on
desktop and on a phone. No build step, no network requests, no framework.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the kit's vendored
library. Two runs write the same bytes. First load: 5 files, 10,651 bytes
gzip-9.

## Files

- `app/` — the site: `index.html`, `style.css`, `deals.js` (the 38 verified
  deals), `verdict.js` (score + verdict math), `app.js` (render, filter, sort,
  compare).
- `screenshots/` — 4 real renders: desktop, search filter (`?q=dyson`),
  phone (390×844), discount filter (50% off or more).
- `CANDIDATES.md`, `TOURNAMENT.md` — the 6-candidate tournament that picked
  this design; `DEALS-DOSSIER.md` — sources and check notes per deal.
- `main.ts`, `serve.ts`, `vendor/makefun-frontend.ts` (kit copy, unchanged),
  `LICENSE` (MIT).

Built for make.fun's `black-friday-deal-finder-01` competition ($250 shared by
the top 20, closes 29 Nov 2026 08:42 WITA).
