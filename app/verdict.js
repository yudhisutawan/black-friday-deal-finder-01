// Verdict math: every number a deal card shows comes from here, so the prices
// on the page always add up. Deal Score spreads the board instead of bunching
// at 100: discount% x 1.1, plus savings (capped at $300, worth at most 20
// points), plus a verdict bonus (NEW LOW +15, STRONG PRICE +7, ROUTINE SALE 0),
// capped at 100. A deal only earns NEW LOW when its source says it beats
// every earlier price; a small cut stays a ROUTINE SALE no matter how loud
// the store shouts about it.

export function discountPct(deal) {
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function dollarsSaved(deal) {
  return +(deal.was - deal.price).toFixed(2);
}

export function verdictBonus(deal) {
  if (deal.verdict === "NEW LOW") return 15;
  if (deal.verdict === "STRONG PRICE") return 7;
  return 0;
}

export function dealScore(deal) {
  const raw =
    discountPct(deal) * 1.1 +
    Math.min(dollarsSaved(deal), 300) / 15 +
    verdictBonus(deal);
  return Math.min(100, Math.round(raw));
}

export function verdictRank(deal) {
  if (deal.verdict === "NEW LOW") return 0;
  if (deal.verdict === "STRONG PRICE") return 1;
  return 2;
}

export function formatMoney(n) {
  return "$" + (Number.isInteger(n) ? n.toLocaleString("en-US") : n.toFixed(2));
}

export function verdictClass(deal) {
  if (deal.verdict === "NEW LOW") return "v-new";
  if (deal.verdict === "STRONG PRICE") return "v-strong";
  return "v-routine";
}

// Best deal on the board: highest score, ties broken by dollars saved, then
// by discount %. Used for the Steal of the Day hero.
export function topDeal(deals) {
  return [...deals].sort(
    (a, b) =>
      dealScore(b) - dealScore(a) ||
      dollarsSaved(b) - dollarsSaved(a) ||
      discountPct(b) - discountPct(a)
  )[0];
}
