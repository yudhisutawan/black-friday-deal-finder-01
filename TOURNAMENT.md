# Tournament — Black Friday deal finder (27 Nov 2026)

Judge criteria, from competition.yaml (most important first):
1. Working deal finder shown in screenshots: many deals, each with product, store, sale price, usual price, discount, store link, check time; search + filters (category, store, discount) visibly working; nothing empty/broken/placeholder.
2. Real, checked deals: named products at named stores, prices that add up, check time + source each, honest "is it really a deal" signal.
3. Usefulness: best deals first (sorting / score / verdict), same product compared across stores, link / code / condition to act.
4. Ease of use and look: clear hierarchy, works on a phone, readable, original design.
5. Speed and structure: smaller first load, no heavy framework, source split into files with one clear job each.

## Candidates (6 built from the same 38 verified deals)

| # | Candidate | Angle (Hermes source) | C1 | C2 | C3 | C4 | C5 | Total /50 |
|---|-----------|----------------------|----|----|----|----|----|-----------|
| 1 | steal-board | Dark density grid + Steal of the Day hero (Hermes 5 GigaDeal + 3 BargainMatrix) | 9 | 9 | 8 | 9 | 8 | **43** |
| 2 | editorial | Light serif, curated top-3 feature hero (Hermes 6 ValueLens) | 8 | 9 | 7 | 9 | 8 | 41 |
| 3 | compare | Cross-store comparison hero, sort by $ saved (Hermes 7 OmniStore) | 7 | 9 | 9 | 8 | 8 | 41 |
| 4 | matrix | Clean light grid, filters first (Hermes 3 BargainMatrix) | 8 | 9 | 7 | 8 | 8 | 40 |
| 5 | zen | Ultra-light mobile-first single column (Hermes 8 ZenShop) | 6 | 9 | 6 | 8 | 9 | 38 |
| 6 | terminal | Dense monospace table rows (Hermes 1 DealPulse) | 6 | 9 | 7 | 6 | 8 | 36 |

Hermes 2 (EcoDeal Hub) was not built as a layout: its green/eco angle has no
data behind it on this board (no certified-refurbished prices were verified),
so it would have been decoration without deals. Hermes 4 (FlashCrawl Snitch)
was not built as a layout either, but its idea — exposing fake discounts — is
in every candidate as the verdict signal, the ROUTINE SALE verdicts, and the
Kindle list-price-inflation caveat.

## Pairwise notes

- steal-board vs editorial: steal-board wins C1 (6 deals + hero visible in one
  screen vs editorial's hero duplicating the same 3 deals the grid then repeats)
  and C4 (dark high-contrast cards read better shrunk to the judge's contact
  sheet). Editorial wins nothing outright. → steal-board.
- steal-board vs compare: compare wins C3 (the comparison hero is a genuine
  shopper feature), but loses C1 — its hero eats half the viewport, so only
  3 deal cards show in the first screen, and the judge's first criterion is
  "many deals" visible. → steal-board.
- steal-board vs matrix: matrix is the cleanest pure grid and its filters are
  the most prominent, but it has no hero and no visual identity — it reads as
  a generic table. steal-board keeps the same grid and adds the hero. → steal-board.
- steal-board vs zen: zen is the best phone layout, but on desktop it wastes
  two-thirds of the width (1.5 cards per screen). The cover screenshot is
  desktop, so zen loses C1 badly. → steal-board.
- steal-board vs terminal: terminal has a real defect — the card header spans
  run together ("AmazonHomeNEW LOWDyson V9…") because its row layout inlines
  the title with the chips. It also shows only 3.5 deals per screen. → steal-board.

## Winner: steal-board, rebuilt with the best of the losers

The submitted site keeps steal-board's dark grid + Steal of the Day hero, and
merges in:
- the compare section from candidate 3 (same product across stores, with the
  $60 MacBook Air gap and the 1-cent Dyson V9 gap) — below the grid;
- the editorial candidate's one-line evidence under every price;
- the matrix candidate's prominent filter bar, plus store quick-chips so a
  filter is visibly applied in screenshots.

## Post-tournament fix (applied to the winner only)

The candidates' Deal Score formula capped too easily: discount×1.2 +
savings/10 + 15 bonus put five deals at 100/100, so the score stopped
discriminating. The winner uses discount×1.1 + min(savings,300)/15 + verdict
bonus (15/7/0), capped at 100. Top scores are now spread (96, 96, 91, 87, 86…)
instead of a wall of 100s, and the method footer states the formula. The
Steal of the Day is the top scorer: Dyson V9 Motorbar at Target, $269.99,
score 96/100 — one cent under Amazon's $270 for the same vacuum.
