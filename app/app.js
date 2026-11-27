// Deal board UI: renders the deal grid from deals.js, wires search + filters
// + sorting, builds the cross-store comparison, and reads the same state back
// from the URL (?q= &cat= &store= &mind= &sort=) so a link can open the board
// with a filter already applied. No network: everything it shows lives in
// this site's own files; only the "View at …" links leave the site.
import { deals, comparisons, CHECKED_LABEL } from "./deals.js";
import {
  discountPct,
  dollarsSaved,
  dealScore,
  formatMoney,
  verdictClass,
  topDeal,
} from "./verdict.js";

const grid = document.getElementById("grid");
const countLine = document.getElementById("count");
const searchBox = document.getElementById("q");
const categorySelect = document.getElementById("cat");
const storeSelect = document.getElementById("store");
const discountSelect = document.getElementById("mind");
const sortSelect = document.getElementById("sort");
const chips = [...document.querySelectorAll("[data-store-chip]")];

const params = new URLSearchParams(location.search);
const state = {
  q: params.get("q") || "",
  cat: params.get("cat") || "",
  store: params.get("store") || "",
  mind: Number(params.get("mind") || 0),
  sort: params.get("sort") || "score",
};

searchBox.value = state.q;
categorySelect.value = state.cat;
storeSelect.value = state.store;
discountSelect.value = String(state.mind);
sortSelect.value = state.sort;

const SORTS = {
  score: (a, b) => dealScore(b) - dealScore(a) || dollarsSaved(b) - dollarsSaved(a),
  pct: (a, b) => discountPct(b) - discountPct(a),
  saved: (a, b) => dollarsSaved(b) - dollarsSaved(a),
  price: (a, b) => a.price - b.price,
};

function shortSource(source) {
  return source.split(",")[0].split(" (")[0];
}

function cardHTML(deal) {
  return (
    '<article class="card">' +
    '<div class="card-top"><span class="store">' + deal.store + "</span>" +
    '<span class="cat">' + deal.category + "</span>" +
    '<span class="badge ' + verdictClass(deal) + '">' + deal.verdict + "</span></div>" +
    "<h3>" + deal.title + "</h3>" +
    '<p class="prices"><span class="now">' + formatMoney(deal.price) + "</span> " +
    "<s>" + formatMoney(deal.was) + "</s> " +
    '<span class="off">−' + discountPct(deal) + "%</span></p>" +
    '<p class="save">You save ' + formatMoney(dollarsSaved(deal)) +
    " · Deal Score " + dealScore(deal) + "/100</p>" +
    '<p class="evidence">' + deal.evidence + "</p>" +
    '<p class="meta">Checked ' + CHECKED_LABEL + " · Source: " + shortSource(deal.source) + "</p>" +
    '<a class="cta" href="' + deal.url + '" target="_blank" rel="noopener">View at ' +
    deal.store + " →</a></article>"
  );
}

function renderGrid() {
  const list = deals
    .filter((d) => {
      const hay = (d.title + " " + d.store + " " + d.category).toLowerCase();
      return (
        (!state.q || hay.includes(state.q.toLowerCase())) &&
        (!state.cat || d.category === state.cat) &&
        (!state.store || d.store === state.store) &&
        discountPct(d) >= state.mind
      );
    })
    .sort(SORTS[state.sort] || SORTS.score);
  grid.innerHTML =
    list.map(cardHTML).join("") ||
    '<p class="empty">No deals match — clear a filter to see all ' + deals.length + ".</p>";
  const sortName = sortSelect.selectedOptions[0].textContent;
  countLine.textContent =
    list.length + " of " + deals.length + " deals · sorted by " + sortName;
  chips.forEach((chip) => {
    chip.classList.toggle("on", chip.dataset.storeChip === state.store);
    chip.setAttribute("aria-pressed", chip.dataset.storeChip === state.store ? "true" : "false");
  });
}

function renderCompare() {
  const host = document.getElementById("compare");
  host.innerHTML = comparisons
    .map((c) => {
      const highest = Math.max(...c.rows.map((r) => r.price));
      const rows = c.rows
        .map((r) => {
          const best = r.store === c.best;
          const gap = best ? " — save " + formatMoney(highest - r.price) + " vs the other store" : "";
          return (
            '<p class="cmp-row"><span class="cmp-store">' + r.store + "</span>" +
            "<b>" + formatMoney(r.price) + "</b>" +
            (best ? '<span class="best">★ BEST PRICE' + gap + "</span>" : "") +
            "</p>"
          );
        })
        .join("");
      return '<div class="cmp"><h3>' + c.product + "</h3>" + rows + "</div>";
    })
    .join("");
}

function renderHero() {
  const top = topDeal(deals);
  document.getElementById("hero-title").textContent = top.title + " — " + top.store;
  document.getElementById("hero-price").innerHTML =
    "<b>" + formatMoney(top.price) + "</b> <s>" + formatMoney(top.was) + "</s> " +
    '<span class="off">−' + discountPct(top) + "%</span> · save " + formatMoney(dollarsSaved(top));
  document.getElementById("hero-score").textContent =
    "★ STEAL OF THE DAY — DEAL SCORE " + dealScore(top) + "/100";
  document.getElementById("hero-evidence").textContent = top.evidence;
  const link = document.getElementById("hero-link");
  link.href = top.url;
  link.textContent = "View at " + top.store + " →";
}

function readControls() {
  state.q = searchBox.value.trim();
  state.cat = categorySelect.value;
  state.store = storeSelect.value;
  state.mind = Number(discountSelect.value);
  state.sort = sortSelect.value;
  renderGrid();
}

[searchBox, categorySelect, storeSelect, discountSelect, sortSelect].forEach(
  (el) => el.addEventListener("input", readControls)
);
chips.forEach((chip) =>
  chip.addEventListener("click", () => {
    state.store = state.store === chip.dataset.storeChip ? "" : chip.dataset.storeChip;
    storeSelect.value = state.store;
    renderGrid();
  })
);

renderHero();
renderCompare();
renderGrid();
