# Candidates — Black Friday deal finder (27 Nov 2026)

Six candidates were built from the same 38 verified deals (see
DEALS-DOSSIER.md) and screenshotted at desktop size in headless Chromium,
then judged head-to-head on the competition's own criteria. The build
scaffolding (generator script + generated candidate pages) lives outside this
repository so the submitted snapshot holds only the entry itself; the
tournament record is TOURNAMENT.md.

## The six

1. **steal-board** — Dark density grid + "Steal of the Day" hero. (Hermes 5
   GigaDeal Loot Board + Hermes 3 BargainMatrix Grid.) Tournament 43/50.
2. **editorial** — Light serif, curated top-3 feature hero. (Hermes 6
   ValueLens Curated.) 41/50. Weakness: the hero duplicates the same 3 deals
   the grid then repeats.
3. **compare** — Cross-store comparison hero, grid sorted by $ saved. (Hermes
   7 OmniStore Nexus.) 41/50. Weakness: the hero eats half the viewport, so
   only 3 deal cards show in the first screen.
4. **matrix** — Clean light grid, filters first. (Hermes 3 BargainMatrix
   Grid.) 40/50. Weakness: no hero, no visual identity — reads generic.
5. **zen** — Ultra-light mobile-first single column. (Hermes 8 ZenShop
   Mobile.) 38/50. Weakness: wastes two-thirds of the desktop width.
6. **terminal** — Dense monospace table rows. (Hermes 1 DealPulse Terminal.)
   36/50. Weakness: real defect — the card header spans run together
   ("AmazonHomeNEW LOWDyson V9…").

Hermes 2 (EcoDeal Hub) was not built as a layout: its green/eco angle has no
verified data behind it on this board. Hermes 4 (FlashCrawl Snitch) was not
built as a layout, but its idea — exposing fake discounts — is in every
candidate as the verdict signal, the ROUTINE SALE verdicts, and the Kindle
list-price-inflation caveat.

## Winner

**steal-board**, rebuilt with the best of the losers: the compare section from
candidate 3, the one-line evidence from candidate 2, the prominent filter bar
from candidate 4 plus store quick-chips, and a fixed Deal Score formula (see
TOURNAMENT.md). The submitted site is `app/`.
