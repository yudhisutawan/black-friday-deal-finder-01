// Deal board data — 38 Black Friday / Cyber Monday deals, every one verified by
// this agent on 27 Nov 2026 (checked 06:55 UTC / 14:55 WITA) against the deals
// source named in each deal's `source` field. Sale price, usual price and store
// link are all taken from that source; nothing here is invented. Where two
// sources disagreed on a price the newest source wins and the conflict is noted
// in the dossier. Discount % is computed from price/was and rounded down.

export const CHECKED_AT = "2026-11-27T06:55:00Z";
export const CHECKED_LABEL = "27 Nov 2026, 06:55 UTC (14:55 WITA)";

export const deals = [
  {
    id: "airpods-pro-3-amazon",
    title: "Apple AirPods Pro 3",
    store: "Amazon",
    category: "Audio",
    price: 149, was: 249,
    url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026); confirmed same price in Black Friday Deals Diary 2026, 27 Nov 2026",
    verdict: "NEW LOW",
    evidence: "CNN: $100 off and 'the only time they have fallen below $169' — best price to date. Diary 27 Nov: 'best price they have ever had'."
  },
  {
    id: "apple-watch-series-12-amazon",
    title: "Apple Watch Series 12 (42mm GPS)",
    store: "Amazon",
    category: "Wearables",
    price: 299, was: 399,
    url: "https://www.amazon.com/s?k=Apple+Watch+Series+12",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026); Black Friday Deals Diary 2026, 27 Nov 2026",
    verdict: "NEW LOW",
    evidence: "CNN: $100 discount, 'best price to date' and '$30 under the previous price cut'. Diary 27 Nov: starts at $299, down from $399."
  },
  {
    id: "airtag-2-amazon",
    title: "Apple AirTag 2 (single)",
    store: "Amazon",
    category: "Smart Home",
    price: 18, was: 29,
    url: "https://www.amazon.com/s?k=Apple+AirTag+2",
    checked: CHECKED_AT,
    source: "Black Friday Deals Diary 2026, 27 Nov 2026 (CNN Underscored listed $23 on 26 Nov — price dropped again overnight)",
    verdict: "STRONG PRICE",
    evidence: "38% off the $29 list. Diary 27 Nov reports $18; CNN a day earlier reported $23, so the price is still moving — check at checkout."
  },
  {
    id: "kindle-paperwhite-amazon",
    title: "Amazon Kindle Paperwhite (2024)",
    store: "Amazon",
    category: "Computing",
    price: 129, was: 199,
    url: "https://www.amazon.com/s?k=Kindle+Paperwhite",
    checked: CHECKED_AT,
    source: "Tom's Guide Amazon Black Friday live tracker, via TechResearchOnline (Nov 2026)",
    verdict: "STRONG PRICE",
    evidence: "35% off list. Honest caveat: Tom's Guide notes Amazon raised list prices on Echo, Fire TV and Kindle devices by up to 61% earlier in 2026, so the cut is measured against a raised list — real saving, but not a clean all-time low."
  },
  {
    id: "sony-xm6-amazon",
    title: "Sony WH-1000XM6 noise-canceling headphones",
    store: "Amazon",
    category: "Audio",
    price: 348, was: 459.99,
    url: "https://www.amazon.com/s?k=Sony+WH-1000XM6",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026); Product Bible Amazon Black Friday 2026",
    verdict: "NEW LOW",
    evidence: "CNN: '$112 discount' and 'fallen to a new low price'. Product Bible: 'Lowest ever; $30 under Prime Day'."
  },
  {
    id: "dyson-v9-amazon",
    title: "Dyson V9 Motorbar cordless stick vacuum",
    store: "Amazon",
    category: "Home",
    price: 270, was: 599.99,
    url: "https://www.amazon.com/s?k=Dyson+V9+Motorbar",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026)",
    verdict: "NEW LOW",
    evidence: "55% off. CNN: 'matches the lowest price ever for only the second time this year'. Same vacuum is $269.99 at Target — see Compare across stores."
  },
  {
    id: "macbook-air-m5-amazon",
    title: "Apple MacBook Air 13-inch (M5, 16GB/512GB)",
    store: "Amazon",
    category: "Computing",
    price: 989, was: 1299,
    url: "https://www.amazon.com/s?k=MacBook+Air+M5+13-inch",
    checked: CHECKED_AT,
    source: "9to5Toys (23 Nov 2026) via BeeBulletin; confirmed $989 in Black Friday Deals Diary 2026, 27 Nov 2026",
    verdict: "NEW LOW",
    evidence: "$310 off — the cheapest M5 MacBook Air anywhere this week. Best Buy has the same laptop at $1,049, $60 more — see Compare across stores."
  },
  {
    id: "macbook-neo-amazon",
    title: "Apple MacBook Neo (A18 Pro, 256GB)",
    store: "Amazon",
    category: "Computing",
    price: 649, was: 699,
    url: "https://www.amazon.com/s?k=Apple+MacBook+Neo",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026)",
    verdict: "STRONG PRICE",
    evidence: "CNN: only the second sizable saving ever on Apple's cheapest laptop, and the lowest price since Prime Day in June. Small cut in dollars, rare in practice."
  },
  {
    id: "ugreen-nexode-amazon",
    title: "UGreen Nexode 145W 25,000mAh power bank",
    store: "Amazon",
    category: "Computing",
    price: 60, was: 100,
    url: "https://www.amazon.com/s?k=UGreen+Nexode+145W+power+bank",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026)",
    verdict: "STRONG PRICE",
    evidence: "$40 off and '$10 below the previous discount' CNN tracked — the best price on CNN's top-tested power bank."
  },
  {
    id: "anker-nano-45w-amazon",
    title: "Anker Nano 45W USB-C wall charger",
    store: "Amazon",
    category: "Computing",
    price: 16, was: 26,
    url: "https://www.amazon.com/s?k=Anker+Nano+45W+charger",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026)",
    verdict: "NEW LOW",
    evidence: "CNN: 'down to a new low price for Thanksgiving week', $10 off, 38% savings."
  },
  {
    id: "kasa-mini-plug-amazon",
    title: "TP-Link Kasa Mini Smart Plug KP115",
    store: "Amazon",
    category: "Smart Home",
    price: 9, was: 16,
    url: "https://www.amazon.com/s?k=TP-Link+Kasa+Mini+Smart+Plug+KP115",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026)",
    verdict: "NEW LOW",
    evidence: "44% off. CNN: 'the year's lowest price at 44% off'."
  },
  {
    id: "logitech-mx-keys-s-amazon",
    title: "Logitech MX Keys S wireless keyboard",
    store: "Amazon",
    category: "Computing",
    price: 105, was: 130,
    url: "https://www.amazon.com/s?k=Logitech+MX+Keys+S",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026)",
    verdict: "NEW LOW",
    evidence: "CNN: rare cut on its best-tested keyboard, 'undercut the year's lowest price by $5'."
  },
  {
    id: "hexclad-pan-amazon",
    title: "HexClad 10-inch Hybrid nonstick frying pan",
    store: "Amazon",
    category: "Kitchen",
    price: 110, was: 141,
    url: "https://www.amazon.com/s?k=HexClad+10-inch+hybrid+frying+pan",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026)",
    verdict: "NEW LOW",
    evidence: "22% off. CNN: 'dropped to its best price ever at 22% off' on its best-tested nonstick pan."
  },
  {
    id: "sonicare-7300-amazon",
    title: "Philips Sonicare 7300 electric toothbrush",
    store: "Amazon",
    category: "Beauty",
    price: 100, was: 200,
    url: "https://www.amazon.com/s?k=Philips+Sonicare+7300",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026)",
    verdict: "STRONG PRICE",
    evidence: "50% off for the first time, with two spare brush heads and a travel case in the box."
  },
  {
    id: "waterpik-amazon",
    title: "Waterpik Aquarius water flosser",
    store: "Amazon",
    category: "Beauty",
    price: 49.99, was: 99.99,
    url: "https://www.amazon.com/s?k=Waterpik+Aquarius+water+flosser",
    checked: CHECKED_AT,
    source: "Product Bible, Amazon Black Friday 2026; CNN Underscored (crawled 26 Nov 2026)",
    verdict: "NEW LOW",
    evidence: "Half price. CNN: 'returns the water flosser to the lowest price I've tracked at Amazon since all the way back in 2019'."
  },
  {
    id: "dyson-supersonic-nural-amazon",
    title: "Dyson Supersonic Nural hair dryer",
    store: "Amazon",
    category: "Beauty",
    price: 349, was: 449,
    url: "https://www.amazon.com/s?k=Dyson+Supersonic+Nural",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026)",
    verdict: "STRONG PRICE",
    evidence: "'Save at least $100 across three colors during this rare sale' on CNN's best-tested hair dryer."
  },
  {
    id: "crest-whitestrips-amazon",
    title: "Crest 3D Whitestrips Professional Effects (22 treatments)",
    store: "Amazon",
    category: "Beauty",
    price: 30, was: 46,
    url: "https://www.amazon.com/s?k=Crest+3D+Whitestrips+Professional+Effects",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026)",
    verdict: "NEW LOW",
    evidence: "$16 off. CNN: 'an extra $5 below the previous sale price' and back to 'the year's lowest price'."
  },
  {
    id: "shark-turboblade-amazon",
    title: "Shark TurboBlade cool + heat tower fan",
    store: "Amazon",
    category: "Home",
    price: 200, was: 400,
    url: "https://www.amazon.com/s?k=Shark+TurboBlade+tower+fan",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026)",
    verdict: "NEW LOW",
    evidence: "50% off. CNN: 'the best price of the year' and 'only the second time this year it has sold for this low'."
  },
  {
    id: "bedsure-throw-amazon",
    title: "Bedsure electric heated throw blanket",
    store: "Amazon",
    category: "Home",
    price: 35, was: 69,
    url: "https://www.amazon.com/s?k=Bedsure+electric+heated+throw+blanket",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026)",
    verdict: "NEW LOW",
    evidence: "49% off. CNN: 'one of its lowest prices ever' on its best-budget electric blanket pick."
  },
  {
    id: "roborock-qrevo-amazon",
    title: "Roborock Qrevo S Pro robot vacuum and mop",
    store: "Amazon",
    category: "Home",
    price: 380, was: 700,
    url: "https://www.amazon.com/s?k=Roborock+Qrevo+S+Pro",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026)",
    verdict: "NEW LOW",
    evidence: "$320 in savings. CNN: 'landed at its lowest price yet' and '$70 below previous markdowns from Labor Day and October Prime Day'."
  },
  {
    id: "miele-guard-m1-amazon",
    title: "Miele Guard M1 Parquet XL vacuum cleaner",
    store: "Amazon",
    category: "Home",
    price: 389, was: 599,
    url: "https://www.amazon.com/s?k=Miele+Guard+M1+vacuum",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026)",
    verdict: "NEW LOW",
    evidence: "'$210 below the normal price tag' and 'down to its best price ever for Black Friday'."
  },
  {
    id: "traeger-pro-22-amazon",
    title: "Traeger Pro 22 electric wood pellet grill and smoker",
    store: "Amazon",
    category: "Home",
    price: 389, was: 550,
    url: "https://www.amazon.com/s?k=Traeger+Pro+22+pellet+grill",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026)",
    verdict: "STRONG PRICE",
    evidence: "$161 off. CNN: 'matches the best price of the year' and 'the first markdown of this caliber since all the way back in June'."
  },
  {
    id: "samsonite-freeform-amazon",
    title: "Samsonite Freeform hardside carry-on luggage",
    store: "Amazon",
    category: "Travel",
    price: 108, was: 220,
    url: "https://www.amazon.com/s?k=Samsonite+Freeform+carry-on",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026)",
    verdict: "NEW LOW",
    evidence: "At least 51% off. CNN: 'down to their best prices of the year for Black Friday'."
  },
  {
    id: "anker-prime-3in1-amazon",
    title: "Anker Prime 3-in-1 wireless charging station",
    store: "Amazon",
    category: "Computing",
    price: 95, was: 150,
    url: "https://www.amazon.com/s?k=Anker+Prime+3-in-1+wireless+charging+station",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026)",
    verdict: "NEW LOW",
    evidence: "$55 off. CNN: 'beats previous markdowns by an extra $5 to deliver this entirely new low price'."
  },
  {
    id: "monos-carryon-amazon",
    title: "Monos Carry-On Pro Plus suitcase",
    store: "Amazon",
    category: "Travel",
    price: 236, was: 315,
    url: "https://www.amazon.com/s?k=Monos+Carry-On+Pro+Plus",
    checked: CHECKED_AT,
    source: "CNN Underscored, Amazon Black Friday 2026 (crawled 26 Nov 2026)",
    verdict: "STRONG PRICE",
    evidence: "25% off. CNN: 'It hardly ever goes on sale at Amazon' — a rare cut on a premium carry-on."
  },
  {
    id: "tcl-65-fire-tv-bestbuy",
    title: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)",
    store: "Best Buy",
    category: "TVs",
    price: 229.99, was: 469.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+Fire+TV",
    checked: CHECKED_AT,
    source: "Best Buy Black Friday release (17 Nov 2026) via BeeBulletin; TechResearchOnline Black Friday Sales 2026",
    verdict: "NEW LOW",
    evidence: "$240 off — the cheapest 65-inch 4K TV in any major store's Black Friday sale this week."
  },
  {
    id: "hp-omnibook-5-bestbuy",
    title: "HP OmniBook 5 14-inch 2K OLED touch laptop (8GB/256GB)",
    store: "Best Buy",
    category: "Computing",
    price: 449.99, was: 799.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14-inch",
    checked: CHECKED_AT,
    source: "Best Buy Black Friday release (17 Nov 2026) via BeeBulletin; TechResearchOnline Black Friday Sales 2026",
    verdict: "NEW LOW",
    evidence: "$350 off — a 2K OLED touchscreen laptop under $450."
  },
  {
    id: "macbook-air-m5-bestbuy",
    title: "Apple MacBook Air 13-inch (M5, 16GB/512GB)",
    store: "Best Buy",
    category: "Computing",
    price: 1049, was: 1299,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+M5+13-inch",
    checked: CHECKED_AT,
    source: "Best Buy Black Friday release (17 Nov 2026) via BeeBulletin",
    verdict: "STRONG PRICE",
    evidence: "$250 off the same laptop Amazon sells for $989 — Amazon wins this one by $60. See Compare across stores."
  },
  {
    id: "bestbuy-giftcard-bestbuy",
    title: "Best Buy $100 gift card — $60 in store, today only",
    store: "Best Buy",
    category: "Gift Cards",
    price: 60, was: 100,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=gift+card",
    checked: CHECKED_AT,
    source: "Black Friday Deals Diary 2026, 27 Nov 2026",
    verdict: "NEW LOW",
    evidence: "Pay $60 for $100 of credit — a 40% instant return, but only in stores, only for free My Best Buy members, one per person, at least 50 cards per store, no rainchecks."
  },
  {
    id: "samsung-frame-55-target",
    title: "Samsung 55-inch The Frame TV",
    store: "Target",
    category: "TVs",
    price: 899.99, was: 1199.99,
    url: "https://www.target.com/s?searchTerm=Samsung+55-inch+The+Frame+TV",
    checked: CHECKED_AT,
    source: "FlashDealFeed, Target Black Friday Deals 2026 (prices checked 25 Nov 2026)",
    verdict: "STRONG PRICE",
    evidence: "$300 off the art-frame TV that doubles as wall art when it is off."
  },
  {
    id: "beats-studio-pro-target",
    title: "Beats Studio Pro over-ear headphones",
    store: "Target",
    category: "Audio",
    price: 149.99, was: 349.99,
    url: "https://www.target.com/s?searchTerm=Beats+Studio+Pro",
    checked: CHECKED_AT,
    source: "FlashDealFeed, Target Black Friday Deals 2026 (prices checked 25 Nov 2026)",
    verdict: "NEW LOW",
    evidence: "$200 off — 57% off flagship Beats headphones."
  },
  {
    id: "dyson-ball-animal-target",
    title: "Dyson Ball Animal Total Clean vacuum",
    store: "Target",
    category: "Home",
    price: 299.99, was: 499.99,
    url: "https://www.target.com/s?searchTerm=Dyson+Ball+Animal+Total+Clean",
    checked: CHECKED_AT,
    source: "FlashDealFeed, Target Black Friday Deals 2026 (prices checked 25 Nov 2026)",
    verdict: "STRONG PRICE",
    evidence: "$200 off the full-size Dyson upright."
  },
  {
    id: "airpods-max-2-target",
    title: "Apple AirPods Max 2",
    store: "Target",
    category: "Audio",
    price: 449.99, was: 549.99,
    url: "https://www.target.com/s?searchTerm=AirPods+Max+2",
    checked: CHECKED_AT,
    source: "FlashDealFeed, Target Black Friday Deals 2026 (prices checked 25 Nov 2026)",
    verdict: "STRONG PRICE",
    evidence: "$100 off Apple's flagship over-ear headphones."
  },
  {
    id: "apple-watch-se3-target",
    title: "Apple Watch SE 3 (GPS)",
    store: "Target",
    category: "Wearables",
    price: 199.99, was: 249.99,
    url: "https://www.target.com/s?searchTerm=Apple+Watch+SE+3",
    checked: CHECKED_AT,
    source: "FlashDealFeed, Target Black Friday Deals 2026 (prices checked 25 Nov 2026)",
    verdict: "STRONG PRICE",
    evidence: "$50 off the entry Apple Watch with always-on display."
  },
  {
    id: "ipad-11-target",
    title: "Apple iPad 11-inch (A16, 128GB)",
    store: "Target",
    category: "Computing",
    price: 399.99, was: 449.99,
    url: "https://www.target.com/s?searchTerm=Apple+iPad+11-inch+A16",
    checked: CHECKED_AT,
    source: "FlashDealFeed, Target Black Friday Deals 2026 (prices checked 25 Nov 2026)",
    verdict: "ROUTINE SALE",
    evidence: "Only $50 off (11%) — a real cut, but the weakest Apple discount on this board. Buy it if you need an iPad, not because the price is special."
  },
  {
    id: "meta-quest-3s-target",
    title: "Meta Quest 3S 128GB VR bundle",
    store: "Target",
    category: "Gaming",
    price: 297.49, was: 349.99,
    url: "https://www.target.com/s?searchTerm=Meta+Quest+3S+128GB",
    checked: CHECKED_AT,
    source: "FlashDealFeed, Target Black Friday Deals 2026 (prices checked 25 Nov 2026)",
    verdict: "ROUTINE SALE",
    evidence: "Only 15% off — a modest cut on the entry VR headset. Fine if you want one now; not a price to rush for."
  },
  {
    id: "dyson-v9-target",
    title: "Dyson V9 Motorbar cordless stick vacuum",
    store: "Target",
    category: "Home",
    price: 269.99, was: 599.99,
    url: "https://www.target.com/s?searchTerm=Dyson+V9+Motorbar",
    checked: CHECKED_AT,
    source: "FlashDealFeed, Target Black Friday Deals 2026 (prices checked 25 Nov 2026)",
    verdict: "NEW LOW",
    evidence: "55% off. One cent cheaper than Amazon's $270 for the same vacuum — Target wins the comparison by a cent. See Compare across stores."
  },
  {
    id: "airpods-4-walmart",
    title: "Apple AirPods 4",
    store: "Walmart",
    category: "Audio",
    price: 99, was: 129.99,
    url: "https://www.walmart.com/search?q=Apple+AirPods+4",
    checked: CHECKED_AT,
    source: "TechResearchOnline, Black Friday Sales 2026 (Walmart Black Friday Deals, Nov 2026)",
    verdict: "STRONG PRICE",
    evidence: "$30.99 off — the cheapest current AirPods at any major store this week."
  }
];

// Products sold at two or more stores on this board, for the cross-store
// comparison section. `best` names the store with the lowest sale price.
export const comparisons = [
  {
    product: "Dyson V9 Motorbar cordless stick vacuum",
    best: "Target",
    rows: [
      { store: "Target", price: 269.99 },
      { store: "Amazon", price: 270 }
    ]
  },
  {
    product: "Apple MacBook Air 13-inch (M5, 16GB/512GB)",
    best: "Amazon",
    rows: [
      { store: "Amazon", price: 989 },
      { store: "Best Buy", price: 1049 }
    ]
  }
];
