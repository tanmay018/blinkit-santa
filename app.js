(() => {
  const $ = s => document.querySelector(s);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const ETA = 8, FREE_AT = 199, DELIVERY = 35, HANDLING = 13, GIFT = 40;

  /* id: [name, size, price, mrp, category, description] */
  const RAW = {
    cake: ['Christmas chocolate cake', '500 g', 249, 299, 'bakery', 'Dark chocolate with a piped message. Serves six, or one person at midnight.'],
    lights: ['Fairy lights', '10 m', 179, 249, 'decor', 'Plug-in string lights in five colours.'],
    canes: ['Peppermint candy canes', '6 pcs', 99, 120, 'snacks', 'Classic red and white canes. Good on trees, better in cocoa.'],
    choc: ['Cadbury Celebrations gift box', '1 box', 349, 399, 'gifts', 'Assorted chocolates. Already looks like you planned ahead.'],
    ferrero: ['Ferrero Rocher gift box', '24 pcs', 899, 1049, 'gifts', 'Hazelnut chocolates, already wrapped in a ribbon.'],
    tree: ['Potted mini Christmas tree', '30 cm', 299, 399, 'decor', 'A small frosted tree in a red polka-dot pot.'],
    teddy: ['Brown teddy bear', '25 cm', 399, 499, 'gifts', 'A soft bear with very good listening skills.'],
    ginger: ['Gingerbread men', '2 pcs', 129, 149, 'bakery', 'Spiced and hand-iced. Heads first or feet first, your call.'],
    baubles: ['Red glass baubles', '2 pcs', 149, 199, 'decor', 'Deep red baubles with silver caps.'],
    wrap: ['Gift wrap with ribbon', '1 set', 119, 150, 'gifts', 'Paper, a wide red ribbon, and a bow that looks harder than it is.'],
    candle: ['Mahogany scented candle', '180 g', 229, 279, 'decor', 'Warm, woody, and burns for around 30 hours.'],
    cocoa: ['Cadbury hot chocolate', '250 g', 199, 230, 'drinks', 'Just add hot milk. Marshmallows sold separately, sadly.'],
    milk: ['Amul Gold full cream milk', '1 L', 68, 68, 'drinks', 'Santa takes his cold.'],
    bread: ['Britannia brown bread', '400 g', 45, 50, 'bakery', 'For toast, or for very late sandwiches.'],
    chips: ['Lay’s India’s Magic Masala', '90 g', 40, 40, 'snacks', 'Gone in five minutes.'],
    noodles: ['Maggi 2-minute masala noodles', '4 pack', 56, 60, 'snacks', 'Two minutes, give or take.'],
    popcorn: ['ACT II butter popcorn', '120 g', 85, 99, 'snacks', 'For film night.'],
    cola: ['Coca-Cola', '750 ml', 40, 45, 'drinks', 'Straight from the fridge.'],
    juice: ['Real orange juice', '200 ml', 20, 20, 'drinks', 'A small carton for the breakfast table.'],
    tea: ['Red Label tea', '500 g', 265, 310, 'drinks', 'Strong enough to wrap presents on.'],
    ketchup: ['Kissan tomato ketchup', '500 g', 110, 125, 'snacks', 'Goes with everything on this list except the cake.'],
    oranges: ['Oranges', '500 g', 72, 90, 'fresh', 'Sweet, juicy and in season. Three to four pieces.'],
    berries: ['Strawberries', '200 g', 99, 130, 'fresh', 'Winter strawberries from Mahabaleshwar.'],
    carrots: ['Carrots', '500 g', 34, 45, 'fresh', 'For halwa, or for the reindeer.'],
    // these fill every list to three full rows
    wreath: ['Holly wreath', '35 cm', 449, 599, 'decor', 'Holly, berries and a tartan bow. Hang it on the door.'],
    star: ['Gold star ornament', '1 pc', 129, 179, 'decor', 'A woven gold star for the tree.'],
    silk: ['Cadbury Dairy Milk Silk', '1 bar', 90, 95, 'gifts', 'Smooth milk chocolate. Sharing is optional.'],
    kinder: ['Kinder Joy box', '12 eggs', 540, 600, 'gifts', 'A treat and a toy in every egg.'],
    cookies: ['Christmas tree cookies', '8 pcs', 179, 210, 'bakery', 'Butter cookies with green icing.'],
    muffins: ['Raspberry chocolate muffins', '6 pcs', 239, 280, 'bakery', 'Raspberries and dark chocolate, baked in.'],
    croissant: ['Almond croissant', '1 pc', 119, 140, 'bakery', 'Flaky, with toasted almonds on top.'],
    kitkat: ['Nestlé KitKat', '1 bar', 30, 30, 'snacks', 'Four fingers. Have a break.'],
    nescafe: ['Nescafé Classic coffee', '50 g', 175, 190, 'drinks', 'Instant coffee, for early gift wrapping.'],
    bananas: ['Bananas', '6 pcs', 48, 60, 'fresh', 'Ripe and ready to eat.'],
    tomatoes: ['Tomatoes', '500 g', 28, 38, 'fresh', 'Firm, red and good for everything.'],
    eggs: ['Farm eggs', '6 pcs', 78, 85, 'fresh', 'Checked for cracks.'],
  };
  const P = Object.fromEntries(Object.entries(RAW).map(([id, [name, size, price, mrp, cat, desc]]) => [id, { id, name, size, price, mrp, cat, desc }]));
  const CATS = { decor: ['Decorations', 'baubles'], gifts: ['Gifting', 'choc'], bakery: ['Bakery', 'bread'], snacks: ['Snacks', 'chips'], drinks: ['Drinks', 'cocoa'], fresh: ['Fresh', 'oranges'] };
  const NOTES = { call: ['Avoid calling', 'nocall'], bell: ['Don’t ring the bell', 'nobell'], pet: ['Pet at home', 'pet'], guard: ['Leave with guard', 'guard'] };
  // sample ratings: [stars, how many]
  const STARS = { canes: [4.4, '2,310'], bread: [4.3, '4,262'], ketchup: [4.5, '59,426'], popcorn: [4.4, '12,080'], noodles: [4.7, '88,140'], cocoa: [4.5, '9,615'], chips: [4.5, '41,902'], milk: [4.6, '73,554'], ginger: [4.2, '1,148'], wrap: [4.1, '860'], juice: [4.3, '18,227'], tea: [4.6, '35,019'], cola: [4.5, '62,730'] };
  const HOMES = { home: ['Home', 'Flat 402, Maple Heights, Sector 45'], work: ['Work', '3rd floor, Cedar Tower, MG Road'], nani: ['Nani’s house', '18 Lake View Lane, Old Town'] };
  const PAYS = { upi: ['UPI', 'Pay with any UPI app'], card: ['Saved card', 'Sample card ending 4242'], cash: ['Cash on delivery', 'Pay the rider at your door'] };

  const ic = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const nav = d => `<svg class="nav" viewBox="0 0 52 56" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    play: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2.500v7L9 6z" fill="currentColor"/></svg>', shop: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 3h16l2 6a3 3 0 0 1-5 2 3.500 3.500 0 0 1-5 0 3.500 3.500 0 0 1-5 0 3 3 0 0 1-5-2zM4 13h16v8h-5v-5H9v5H4z"/></svg>', purse: '<svg viewBox="0 0 32 28" aria-hidden="true"><path d="M4 9l20-7 3 9-20 7z" fill="#5c8f1c"/><path d="M3 13l22-6 3 11-22 6z" fill="#c9b22a"/><path d="M13 12h6M13 14.500h6M13 12c4 0 4 4 0 4l4 3.500" fill="none" stroke="#fff" stroke-width="1.500" stroke-linecap="round"/></svg>',
    down: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4h8L6 9z" fill="currentColor" stroke="currentColor" stroke-linejoin="round"/></svg>', back: ic('<path d="M15 5l-7 7 7 7"/>'), next: ic('<path d="M9 5l7 7-7 7"/>'),
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/></svg>',
    heart: ic('<path d="M12 20S4 15 4 9.200A4.200 4.200 0 0 1 12 7a4.200 4.200 0 0 1 8 2.200C20 15 12 20 12 20z"/>'), scoot: ic('<circle cx="6" cy="17" r="2.500"/><circle cx="18" cy="17" r="2.500"/><path d="M8.500 17h7c0-4 1-6 2-7l-1.500-5h-3M3 13h7l1-3H4z"/>'), bill: ic('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>'),
    search: ic('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'), pin: ic('<path d="M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>'),
    // bottom menu icons, traced from the Blinkit app (52 x 56 crop). .f fills yellow when selected, .g is the grey shading
    home: nav('<path class="f" d="M33.500 14V12c.500-5 8-5 7.800.300L41 20"/><path class="f" d="M23.500 10.600q3-2 6 0L41.500 19q2.800 2 2.300 5.500L41 41q-1 5.600-6.500 5.600H18q-5.200 0-6.200-5.600L9.200 24.500q-.500-3.500 2.300-5.500z"/><path class="d" d="M19.500 46.600v-9.100a7 7 0 0 1 14 0v9.100z"/>'),
    browse: nav('<circle class="f" cx="15.600" cy="17.800" r="7.700"/><circle class="g" cx="36.700" cy="17.800" r="7.700"/><circle class="g" cx="15.600" cy="39.500" r="7.700"/><circle class="f" cx="36.700" cy="39.500" r="7.700"/>'),
    print: nav('<path class="f" d="M12 19.500V13.500q0-3.500 3.500-3.500h22q3.500 0 3.500 3.500v6"/><path class="f" d="M12.500 45q-7.300-1.500-7.300-9V26.500q0-7.500 7.300-7.500h28q7.300 0 7.300 7.500V36q0 7.500-7.300 9z"/><path class="b" d="M13.500 27h17.500"/><circle class="k" cx="39.400" cy="27" r="2.300"/><rect class="g" x="12.300" y="39" width="28.600" height="9" rx="3"/>'),
    again: nav('<path class="f" d="M14.500 20.700h23q6 0 5.500 5.800l-1.700 14q-1 6.400-7.300 6.400H18q-6.300 0-7.300-6.400L9 26.500q-.500-5.800 5.500-5.800z"/><path class="g" d="M9.400 29.700L9 26.500q-.500-5.800 5.500-5.800h23q6 0 5.500 5.800l-.4 3.200z"/><path class="h" d="M26 43.300l-4.300-4.200c-2.500-2.600 1.300-6.300 4.300-3.500 3-2.800 6.800.900 4.300 3.500z"/><path d="M18.600 25.500V17.200a7.200 7.200 0 0 1 14.400 0v8.300"/><circle class="k" cx="18.600" cy="25.500" r="1.500"/><circle class="k" cx="33" cy="25.500" r="1.500"/>'),
    upi: ic('<rect x="6" y="3" width="12" height="18" rx="3"/><path d="M11 17h2M10 8l4 3-4 3"/>'), card: ic('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h3"/>'), all: ic('<path d="M4 9h16l-2 11H6zM8 9l3-5M16 9l-3-5"/>'), decor: ic('<path d="M12 3l5 7h-3l5 7H5l5-7H7zM12 17v4"/>'), gifts: ic('<path d="M4 9h16v4H4zM6 13v7h12v-7M12 9v11M12 9c-6 0-5-6-2-5 1.500.500 2 3 2 5zm0 0c6 0 5-6 2-5-1.500.500-2 3-2 5z"/>'), bakery: ic('<path d="M4 20V12h16v8zM4 15c2 2 3-1 5 0s3 1 5 0 4 1 6 0M12 12V8M12 5v0"/>'), snacks: ic('<path d="M7 3h10l-1 3c1 4 1 8 0 12l1 3H7l1-3c-1-4-1-8 0-12zM10 11h4"/>'), drinks: ic('<path d="M5 8h11v8a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10h2a2 2 0 0 1 0 5h-2M9 5V3M12 5V3"/>'), fresh: ic('<path d="M12 8c-4-3-8 0-7 5 1 4 4 8 7 7 3 1 6-3 7-7 1-5-3-8-7-5zM12 8c0-3 1-4 3-5"/>'), user: ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>'), clock: ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'), up: ic('<path d="M6 15l6-6 6 6"/>'),
    // checkout
    unlock: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#fff"/><rect x="6" y="11" width="10" height="8" rx="2"/><path d="M13.500 11V8.500a2.500 2.500 0 0 1 5 0" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/><circle cx="11" cy="15" r="1.300" fill="#fff"/></svg>',
    timer: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#d9efd2" stroke="#318616" stroke-width="2"/><path d="M12 12V4.500A7.500 7.500 0 1 1 4.500 12z" fill="#318616"/></svg>',
    tickblue: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#256fef"/><path d="M7 12.500l3.500 3.500L17 9" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    percent: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1l3 2.200 3.700-.200.900 3.600 3 2.200-1.400 3.200 1.400 3.200-3 2.200-.900 3.600-3.700-.200L12 23l-3-2.400-3.700.200-.900-3.600-3-2.200L2.800 12 1.400 8.800l3-2.200L5.300 3 9 3.200z" fill="#256fef"/><path d="M8.500 15.500l7-7" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/><circle cx="9" cy="9" r="1.500" fill="#fff"/><circle cx="15" cy="15" r="1.500" fill="#fff"/></svg>',
    verified: '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="8" cy="8" r="8"/><path d="M4.500 8.300l2.300 2.300 4.500-4.800" fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    fbill: '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M4 1h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zm1.500 4.500h9V7h-9zm0 4h9V11h-9zm0 4h6V15h-6z"/></svg>', fbag: '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M6 7V6a4 4 0 0 1 8 0v1h3l1 12H2L3 7zm2 0h4V6a2 2 0 0 0-4 0z"/></svg>',
    fscoot: '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M12 3h3l1.500 7a4 4 0 1 1-3.500 5H8a4 4 0 0 1-7.500-2.500C1 9.500 3 8 6 8h4l1 4h2.500L12.500 5H12zM1 3h7v4H1zM16.500 13a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zM4.500 13.500a1.200 1.200 0 1 0 0 2.400 1.200 1.200 0 0 0 0-2.400z" fill-rule="evenodd"/></svg>', fheart: '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 18S1.500 13 1.500 7A4.500 4.500 0 0 1 10 4.800 4.500 4.500 0 0 1 18.500 7C18.500 13 10 18 10 18z"/></svg>',
    micfill: '<svg viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><rect x="4.500" y="1" width="5" height="8" rx="2.500"/><path d="M2.500 6.500a4.500 4.500 0 0 0 9 0M7 11v2" fill="none" stroke="currentColor" stroke-width="1.400" stroke-linecap="round"/></svg>',
    nocall: ic('<path d="M7 4l2.500 4-1.800 1.800a12 12 0 0 0 6.500 6.500L16 14.500l4 2.500c0 2-1.500 3.500-3.500 3.500C10 20 4 14 3.500 7.500 3.500 5.500 5 4 7 4zM21 3L3 21"/>'), nobell: ic('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4M12 3v2M21 3L3 21"/>'), pet: ic('<path d="M5 4l3 3h8l3-3v9a7 7 0 0 1-14 0zM9.500 12h.01M14.500 12h.01M10.500 15.500L12 16.500l1.500-1"/>'), guard: ic('<circle cx="12" cy="9" r="4"/><path d="M7 8c0-4 2-5 5-5s5 1 5 5zM4 21c0-4 3-6 8-6s8 2 8 6"/>'),
    cash: ic('<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.500"/>'),
  };

  const S = { screen: 'splash', trail: [], cart: new Map(), cat: 'decor', tab: 'all', addr: 'home', fav: new Set(), pay: 'upi', tip: 0, give: 0, gift: false, notes: new Set(), busy: false, order: null };
  // demo clock: one delivery minute passes every 12 seconds
  const MIN = 12000, PACKED = .25, gone = () => S.order ? Math.min(1, (Date.now() - S.order.at) / (ETA * MIN)) : 0;
  const mins = () => Math.ceil(ETA * (1 - gone()));
  const arriving = () => { const m = mins(); return m ? `Arriving in ${m} minute${m === 1 ? '' : 's'}` : 'Santa’s at your door'; };
  const el = n => $('#s-' + n);
  const count = () => [...S.cart.values()].reduce((a, b) => a + b, 0);
  const bill = () => {
    let items = 0, mrp = 0;
    S.cart.forEach((n, id) => { items += P[id].price * n; mrp += P[id].mrp * n; });
    const fee = items >= FREE_AT ? 0 : DELIVERY;
    return { items, mrp, fee, total: items + fee + HANDLING + S.tip + S.give + (S.gift ? GIFT : 0), saved: mrp - items + (fee ? 0 : DELIVERY) };
  };
  // what an order keeps once the cart is emptied, so tracking can still show it
  const kept = () => ({ lines: [...S.cart], bill: bill(), pay: S.pay, addr: S.addr, tip: S.tip, give: S.give, gift: S.gift, notes: [...S.notes] });
  const paid = o => `₹${o.bill.total} ${o.pay === 'cash' ? 'to pay in cash' : `paid by ${o.pay === 'upi' ? 'UPI' : 'card'}`}`;
  const units = n => `${n} item${n === 1 ? '' : 's'}`;
  // product photos: packs sit whole on white, photos fill their tile, cutouts are transparent
  const PACKS = new Set('choc ferrero cola chips noodles popcorn cocoa milk bread juice teddy ginger carrots tea silk kinder kitkat bananas'.split(' '));
  const im = (id, cutout) => `<img class="${PACKS.has(id) || cutout ? 'pk' : 'ph'}" src="img/${cutout ? 'cut/' : ''}${id}.webp" alt="" decoding="async" draggable="false">`;
  const cap = '<svg class="cap" viewBox="0 0 340 15" preserveAspectRatio="none" aria-hidden="true"><path d="M2 15C2 10 10 9 18 9c14-3 26 1 38-3s22-1 34 0 20-4 34-3 16 5 30 3 16-6 26-6 14 6 28 6 20-3 34-2 20 5 34 4 18-3 30-1 14 1 20 2c8 0 12 2 12 6z" fill="#dfe6ee"/><path d="M4 15c2-4 10-4 18-4 14-2 24 1 36-2s22-1 34 0 20-3 32-2 18 4 32 2 14-5 24-5 14 5 28 5 20-2 34-1 20 4 34 3 18-2 30-1 14 1 18 2 10 1 12 3z" fill="#fff"/></svg>';

  /* ---------- pieces ---------- */
  const cut = p => p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  const price = p => `<div class="price"><b>₹${p.price}</b>${cut(p) ? `<s aria-label="MRP ₹${p.mrp}">₹${p.mrp}</s>` : ''}</div>`;
  const qtyInner = id => {
    const n = S.cart.get(id) || 0, name = P[id].name;
    return n ? `<div class="step"><button data-act="dec" data-id="${id}" aria-label="Remove one ${name}">−</button><span>${n}</span><button data-act="inc" data-id="${id}" aria-label="Add one more ${name}">+</button></div>`
      : `<button class="add" data-act="inc" data-id="${id}" aria-label="Add ${name}">ADD</button>`;
  };
  const qty = id => `<div class="q" data-q="${id}">${qtyInner(id)}</div>`;
  const heart = id => `<button class="fav" data-act="fav" data-id="${id}" aria-pressed="${S.fav.has(id)}" aria-label="Save ${P[id].name}">${I.heart}</button>`;
  const TAGS = { tree: 'Trending', cake: 'Near you', ferrero: 'Trending', berries: 'Near you' };
  // a name short enough for one line is broken near its middle, so it fills both lines like the longer ones
  const twoLines = n => { const w = n.split(' '); if (w.length < 2 || n.length > 22) return n; const at = w.map((_, k) => [w.slice(0, k).join(' '), w.slice(k).join(' ')]).slice(1).sort((a, b) => Math.max(a[0].length, a[1].length) - Math.max(b[0].length, b[1].length))[0]; return at.join(' <br>'); };
  const card = id => { const p = P[id], t = TAGS[id]; return `<article class="card"><button class="pic" data-act="product" data-id="${id}" aria-label="View ${p.name}">${im(id)}</button>${t ? `<span class="tagchip${t === 'Near you' ? ' near' : ''}">${t}</span>` : ''}${heart(id)}<div class="buyrow"><span class="size">${p.size}</span>${qty(id)}</div><div class="txt">${price(p)}<div class="off">${cut(p) ? cut(p) + '% OFF' : ''}</div><h3>${twoLines(p.name)}</h3><div class="mins">${I.clock}${ETA} mins</div></div></article>`; };
  // suggestion card used at checkout
  const pick = id => { const p = P[id], [r, n] = STARS[id]; return `<article class="card"><button class="pic" data-act="product" data-id="${id}" aria-label="View ${p.name}">${im(id)}</button><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>${heart(id)}<div class="buyrow"><span class="size">${p.size}</span>${qty(id)}</div><div class="txt">${price(p)}${cut(p) ? `<div class="off">${cut(p)}% OFF on MRP</div>` : ''}<h3>${p.name}</h3><div class="stars" aria-label="Rated ${r} out of 5"><i style="--r:${r * 20}%"></i>${n}</div><button class="like" data-act="cat" data-id="${p.cat}">See more like this ${I.play}</button></div></article>`; };
  const where = () => `<b>${HOMES[S.addr][0].toUpperCase()}</b> - ${HOMES[S.addr][1]}`;
  const top = (tone, more = '') => `<header class="top ${tone}"><div class="where"><button data-act="address"><small>Blinkit in</small><strong>${ETA} minutes<em>${I.shop}600 m away</em></strong><div class="addr"><span>${where()}</span>${I.down}</div></button><button class="me purse" data-act="wallet" aria-label="Wallet, balance ₹0">${I.purse}<b>₹0</b></button><button class="me" data-act="tab" data-to="again" aria-label="Your orders"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8" r="4.500"/><path d="M3.500 21c.500-5 4-7 8.500-7s8 2 8.500 7z"/></svg></button></div>
        <button class="find" data-act="go" data-to="search">${cap}${I.search}<span>Search “christmas cake”</span><i>${I.mic}</i></button>${more}</header>`;
  const shelf = (title, cat, ids) => `<section class="block"><header><h2 class="t">${title}</h2><button class="more" data-act="cat" data-id="${cat}" aria-label="See all ${CATS[cat][0]}">See all</button></header><div class="row">${ids.map(card).join('')}</div></section>`;
  const bar = (title, sub = '') => `<header class="bar"><button class="back" data-act="back" aria-label="Back">${I.back}</button><div><h2>${title}</h2>${sub ? `<small>${sub}</small>` : ''}</div></header>`;

  /* ---------- screens ---------- */
  const draw = {
    home() {
      const flakes = Array.from({ length: 22 }, (_, i) => `<i style="left:${(i * 37 + 11) % 100}%;--s:${2 + (i * 7) % 4}px;--d:${9 + (i * 5) % 9}s;--w:-${(i * 3.700) % 17}s;--x:${(i % 5 - 2) * 14}px"></i>`).join('');
      el('home').innerHTML = top('xmas', `<div class="kinds" id="kinds">${[['all', 'All'], ...Object.entries(CATS).map(([k, [n]]) => [k, n])].map(([k, n]) => `<button data-act="hometab" data-id="${k}">${I[k]}${n}</button>`).join('')}</div>`) + `<div class="scroll" id="homeBody"></div><div class="snow" aria-hidden="true">${flakes}</div>`;
      homeBody();
    },
    browse() {
      el('browse').innerHTML = `${top('gold')}<div class="scroll white"><h2 class="t in">Shop by store</h2><div class="stores">${STORES.map(([c, a, bg, k]) => `<button data-act="cat" data-id="${c}"><i style="--c:${bg}">${im(a, k)}</i>${CATS[c][0]}<br>Store</button>`).join('')}</div>
        ${GROUPS.map(([t, list]) => `<h2 class="t in">${t}</h2><div class="minis">${list.map(([n, c, a]) => `<button data-act="cat" data-id="${c}"><i>${im(a)}</i>${n}</button>`).join('')}</div>`).join('')}<div class="pad"></div></div>`;
    },
    print() {
      el('print').innerHTML = `${top('gold')}<div class="scroll"><h2 class="t in">Print Store</h2>${[['Documents', ['Black and white or colour', 'Single or double sided'], 'Upload files'], ['Photos', ['Glossy photo paper', 'Crop before you print'], 'Upload photos']].map(([t, l, b]) => `<div class="panel printcard"><div><h2>${t}</h2><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul><button class="cta" data-act="upload">${b}</button></div>${I.print}</div>`).join('')}<div class="pad"></div></div>`;
    },
    list() {
      const items = Object.values(P).filter(p => p.cat === S.cat);
      el('list').innerHTML = `<header class="bar"><button class="back" data-act="back" aria-label="Back">${I.back}</button><div class="grow"><h2>${CATS[S.cat][0]}</h2><small>${units(items.length)}</small></div><button class="back" data-act="go" data-to="search" aria-label="Search">${I.search}</button></header><div class="split"><div class="rail scroll">${Object.entries(CATS).map(([k, [n, a]]) => `<button data-act="cat" data-id="${k}" ${k === S.cat ? 'aria-current="true"' : ''}><i>${im(a)}</i>${n}</button>`).join('')}</div>
        <div class="scroll white"><div class="grid two">${items.map(p => card(p.id)).join('')}</div><div class="pad"></div></div></div>`;
    },
    again() {
      const ids = ['milk', 'bread', 'eggs', 'oranges', 'juice', 'noodles'];
      el('again').innerHTML = `${top('gold')}<div class="scroll white"><div class="usual"><div class="four">${ids.slice(0, 4).map(i => `<i>${im(i)}</i>`).join('')}</div><div><h2>Your usual breakfast</h2><p>4 items, ₹${ids.slice(0, 4).reduce((n, i) => n + P[i].price, 0)}</p><button class="add" data-act="usual">Add all four</button></div></div><h2 class="t in">Previously bought</h2><div class="grid">${ids.map(card).join('')}</div><div class="pad"></div></div>`;
    },
    search() {
      el('search').innerHTML = `<header class="bar"><button class="back" data-act="back" aria-label="Back">${I.back}</button><input id="q" type="search" placeholder="Search cake, lights, milk" aria-label="Search products" autocomplete="off" enterkeyhint="search"></header><div class="scroll" id="hits"></div>`;
      $('#q').addEventListener('input', hits); hits();
    },
    cart() {
      const old = el('cart').querySelector('.scroll'), at = old?.scrollTop || 0, side = old?.querySelector('.notes')?.scrollLeft || 0, b = bill(), left = FREE_AT - b.items;
      if (!count()) {
        el('cart').innerHTML = `${bar('Checkout')}<div class="none"><i>${ART.hat}</i><h2>Nothing in here yet</h2><p>${treatIn() ? cost(treatIn().t) ? `Order anything and your ${low(treatIn().t)} will come too.` : `Order ₹${TREAT_AT} or more and your free ${low(treatIn().t)} comes too.` : 'Add something and Santa will pick it up.'}</p><button class="cta" data-act="tab" data-to="home">Start shopping</button></div>`; return;
      }
      // keep suggestions in place while their quantities change
      const extra = ['canes', 'bread', 'ketchup', 'popcorn', 'noodles', 'cocoa', 'chips', 'milk', 'ginger', 'wrap', 'juice', 'tea', 'cola'].filter(i => !S.cart.has(i) || S.keep?.has(i)).slice(0, 9);
      S.keep = new Set(extra); S.deal ??= !S.cart.has('berries');
      const [n, a] = HOMES[S.addr], D = P.berries, got = S.cart.has('berries');
      const chips = (kind, list) => `<div class="chips">${list.map(([v, face, tag]) => `<button data-act="give" data-id="${kind}" data-n="${v}" aria-pressed="${S[kind] === v}">${tag ? `<em>${tag}</em>` : ''}${face ? `<i>${face}</i>` : ''}₹${v}</button>`).join('')}<button data-act="custom" data-id="${kind}" aria-pressed="${!!S[kind] && !list.some(([v]) => v === S[kind])}">${kind === 'tip' ? '<i>👏</i>' : ''}${S[kind] && !list.some(([v]) => v === S[kind]) ? '₹' + S[kind] : 'Custom'}</button></div>`;
      el('cart').innerHTML = `${bar('Checkout')}<div class="scroll checkout">
        ${S.deal ? `<section class="panel"><h2>Special deal for you!</h2><div class="deal"><div><i>${im('berries')}</i><span><strong>${D.name}</strong><small><b>₹${D.price}</b><s>₹${D.mrp}</s></small></span>${qty('berries')}</div><p>${I.unlock}<span>${got ? 'Special deal added to your cart' : 'Yay! Special deal unlocked. <b>Add this item to your cart</b>'}</span></p></div></section>` : ''}
        <section class="panel ship"><header><i>${I.timer}</i><div><h2>${left > 0 ? 'Delivery' : 'Free delivery'} in ${ETA} minutes</h2><small>Shipment of ${units(count())}</small></div></header>
          ${[...S.cart].map(([id, k]) => `<div class="item"><button class="pic" data-act="product" data-id="${id}" aria-label="View ${P[id].name}">${im(id)}</button><div><h3>${P[id].name}</h3><small>${P[id].size}</small><button class="wish" data-act="wish" data-id="${id}" aria-label="Move ${P[id].name} to wishlist">Move to wishlist</button></div><div class="end">${qty(id)}<p>${cut(P[id]) ? `<s>₹${P[id].mrp * k}</s>` : ''}<b>₹${P[id].price * k}</b></p></div></div>`).join('')}${treatRow()}</section>
        <section class="panel"><h2>You might also like</h2><div class="picks">${extra.map(pick).join('')}</div><button class="seeall" data-act="cat" data-id="snacks"><span class="trio">${['ketchup', 'chips', 'popcorn'].map(i => `<i>${im(i)}</i>`).join('')}</span>See all products ${I.play}</button></section>
        <section class="panel offer"><div>${I.tickblue}<span><strong>${left > 0 ? `Add ₹${left} more for FREE delivery` : 'Yay! You got FREE Delivery'}</strong><small>No coupon needed</small></span></div><button data-act="coupons">See all coupons ${I.play}</button></section>
        <section class="panel bill"><h2>Bill details</h2>
          <div>${I.fbill}<span>Items total</span>${b.mrp > b.items ? `<mark>Saved ₹${b.mrp - b.items}</mark>` : ''}<span>${b.mrp > b.items ? `<s>₹${b.mrp}</s>` : ''}₹${b.items}</span></div>
          <div>${I.fscoot}<span class="dot">Delivery charge</span><span>${b.fee ? '₹' + b.fee : `<s>₹${DELIVERY}</s><em>FREE</em>`}</span></div>
          <div>${I.fbag}<span class="dot">Handling charge</span><span>₹${HANDLING}</span></div>
          ${[[S.gift && GIFT, 'Gift packaging'], [S.tip, 'Tip for your delivery partner'], [S.give, 'Feeding India donation']].map(([v, t]) => v ? `<div>${I.fheart}<span>${t}</span><span>₹${v}</span></div>` : '').join('')}
          <div class="sum"><span class="dot">Grand total</span><span>₹${b.total}</span></div>
          ${b.saved ? `<div class="saved"><span>Your total savings${b.fee ? '' : `<small>Includes ₹${DELIVERY} savings through free delivery</small>`}</span><span>₹${b.saved}</span></div>` : ''}</section>
        <button class="panel gst" data-act="soon" data-id="gst"><i>${I.percent}</i><span><strong>Add GSTIN</strong><small>Claim GST input credit up to 18% on your order</small></span>${I.next}</button>
        <section class="panel"><h2>Delivery instructions</h2><div class="notes"><button data-act="soon" data-id="voice"><em>${I.micfill}Record</em><span>Press here and hold</span></button>${Object.entries(NOTES).map(([k, [t, icon]]) => `<button role="checkbox" aria-checked="${S.notes.has(k)}" data-act="note" data-id="${k}">${I[icon]}<b></b><span>${t}</span></button>`).join('')}</div></section>
        <section class="panel feed"><div class="art">${ART.kids}<h2>Join us at feedingindia ${I.verified}</h2><p>Together, we can fuel young minds to grow, learn, and thrive</p></div><h3>Donate with this order</h3>${chips('give', [[5], [10], [15, '', '1 meal']])}</section>
        <section class="panel tipbox"><div class="art">${ART.town}<i>${ART.rider('tip')}</i><h2>Tip your delivery partner</h2><p>Your kindness means a lot! 100% of your tip will go directly to your delivery partner.</p></div>${chips('tip', [[20, '😀'], [30, '🤩'], [50, '😍']])}</section>
        <section class="panel gift"><i>${ART.giftbag}</i><div><strong>Gift Packaging</strong><small>Get your items in a special gift bag for just ₹${GIFT}</small></div><button class="add" data-act="gift" aria-pressed="${S.gift}">${S.gift ? 'Remove' : 'Select'}</button></section>
        <section class="panel else"><strong>Ordering for someone else?</strong><button data-act="soon" data-id="else">Add details</button></section>
        <section class="panel policy"><strong>Cancellation Policy</strong><p>Once order placed, any cancellation may result in a fee. In case of unexpected delays leading to order cancellation, a complete refund will be provided.</p></section></div>
        <footer class="foot"><button class="to" data-act="address">${I.pin}<span><strong>Delivering to ${n}</strong><small>${a}</small></span><em>Change</em></button>
          <div class="payrow"><button class="using" data-act="paysheet"><small>Pay using ${I.up}</small><strong>${PAYS[S.pay][0]}</strong></button><button class="go" id="place" data-act="place"><span>₹${b.total}<small>Total</small></span><span class="po">Place order ${I.next}</span></button></div></footer>`;
      const now = el('cart').querySelector('.scroll'); now.scrollTop = at; now.querySelector('.notes').scrollLeft = side;
    },
    done() {
      el('done').innerHTML = `<div class="msg"><div class="tick"><svg viewBox="0 0 76 76"><circle cx="38" cy="38" r="38" fill="#318616"/><path d="M24 39l10 10 19-21" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></div><h2>Order placed</h2><p>${arriving()} at ${HOMES[S.addr][0]}</p><p class="note">${S.last || ''}</p><button class="cta" data-act="go" data-to="track">Track order</button></div><div class="sky">${ART.skyline}</div><div class="rider">${ART.rider('done')}${bringsGift() ? named() ? whole(me, 'drop') : '<img class="drop" src="img/gift_whole.webp" alt="" draggable="false">' : ''}</div>`;
    },
    track() {
      const o = S.order; if (!o) { el('track').innerHTML = ''; return; }
      const [n, a] = HOMES[o.addr], pics = [...(o.treat ? [`<i class="free"><img src="img/cut/${mine().t}.webp" alt=""><b>${cost(mine().t) ? 'GIFT' : 'FREE'}</b></i>`] : []), ...o.lines.map(([id, k]) => `<i>${im(id)}${k > 1 ? `<b>×${k}</b>` : ''}</i>`)], fit5 = pics.length > 5 ? 4 : 5;
      el('track').innerHTML = `<header class="thead"><button class="back" data-act="tab" data-to="home" aria-label="Back to home">${I.back}</button><div><small id="stage"></small><h2 id="eta"></h2></div></header>
        <div class="scroll"><div class="map" id="map"><div>${ART.map}<div id="santa">${ART.rider('map')}</div></div><button data-act="mapsize" aria-label="Make the map smaller">${ic('<path d="M20 4l-6 6M14 5.500V10h4.500M4 20l6-6M10 18.500V14H5.500"/>')}</button></div>
        <section class="panel tk-partner"><div class="tk-hi"><i>${ART.face}</i><h2>I’m Santa, your delivery partner</h2><button data-act="soon" data-id="call" aria-label="Call Santa">${ic('<path d="M7 4l2.500 4-1.800 1.800a12 12 0 0 0 6.500 6.500L16 14.500l4 2.500c0 2-1.500 3.500-3.500 3.500C10 20 4 14 3.500 7.500 3.500 5.500 5 4 7 4zM14 4.500a6 6 0 0 1 5.500 5.500M14 8a2.600 2.600 0 0 1 2.200 2.200"/>')}</button></div>
          <p class="tk-says" id="tkSays" aria-live="polite"></p><div class="tk-tip" id="tkTip"></div>
          <button class="tk-safe" data-act="soon" data-id="safe"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.500l9 3V12c0 5.500-4 9-9 10.500C7 21 3 17.500 3 12V4.500z" fill="#318616"/><path d="M12 1.500l9 3V12c0 5.500-4 9-9 10.500z" fill="#256a10"/><path d="M8 12l3 3 5.500-6" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Your Blinkit store is 1 km away.<br>Learn about delivery partner safety</span>${I.next}</button></section>
        <div class="panel forgot" id="forgot"><div class="line"><i>${I.again}</i><div><h3>Forgot to add something?</h3><small>Add more items while your order is being packed</small></div></div><button class="wide" data-act="tab" data-to="home"><span>Add more items</span><b id="fLeft"></b></button></div>
        ${santaCard()}
        <section class="panel tk-say" id="tkSay"><button class="tk-row" data-act="unfold" aria-expanded="false" aria-controls="tkNotes"><i>${ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3M9.500 21h5"/>')}</i><span><strong id="tkNoteH"></strong><small id="tkNoteP"></small></span>${ic('<path d="M5 9l7 7 7-7"/>')}</button><div id="tkNotes" hidden><div class="notes"></div></div></section>
        <section class="panel tk-info"><div class="tk-row"><i>${I.scoot}</i><span><strong>Your delivery details</strong><small>Details of your current order</small></span></div>
          <div class="tk-row"><i>${I.pin}</i><span><strong>${n}</strong><small>${a}</small></span></div>
          <button class="tk-order" data-act="receipt"><span class="tk-top"><span><strong>Your order</strong><small>${units(o.n)}${o.treat ? cost(mine().t) ? ' and a gift' : ' and a free treat' : ''}, ₹<span id="tkSum"></span>${o.pay === 'cash' ? ' in cash' : ''}</small></span><em>View bill ${I.next}</em></span><span class="tk-pics">${pics.slice(0, fit5).join('')}${pics.length > 5 ? `<i class="rest">+${pics.length - 4}</i>` : ''}</span></button></section>
        <button class="panel tk-row tk-help" data-act="help"><i>${ic('<path d="M4 13v-1a8 8 0 0 1 16 0v1M4 13h3v6H5a1 1 0 0 1-1-1zM20 13h-3v6h2a1 1 0 0 0 1-1zM19 19c0 1.500-2 2.500-5 2.500"/>')}</i><span><strong>Need help with this order?</strong><small>Missing items, changes or refunds</small></span>${I.next}</button><div style="height:40px"></div></div>`;
      tipBox(); noteBox();
    },
  };
  const TIPS = [[20, '😀'], [30, '🤩'], [50, '😍']];
  function tipBox() {
    const t = S.order.tip, other = t && !TIPS.some(([v]) => v === t);
    $('#tkTip').innerHTML = `<h3>${t ? `You’ve tipped ₹${t}.<br>Ho ho, thank you!` : 'Delivering happiness<br>at your doorstep!'}</h3><p>${t ? 'All of it goes to Santa' : 'Thank him by leaving a tip'}</p><i>${ART.rider('thanks')}</i><div class="chips">${TIPS.map(([v, f]) => `<button data-act="tiplate" data-n="${v}" aria-pressed="${t === v}"><i>${f}</i>₹${v}</button>`).join('')}<button data-act="tipother" aria-pressed="${!!other}"><i>👏</i>${other ? '₹' + t : 'Other'}</button></div>`;
    $('#tkSum').textContent = S.order.bill.total;
  }
  const setTip = v => { const o = S.order; o.bill.total += v - o.tip; o.tip = v; tipBox(); };
  function noteBox() {
    const has = S.order.notes;
    $('#tkNoteH').textContent = has.length ? 'Delivery instructions' : 'Add delivery instructions'; $('#tkNoteP').textContent = has.length ? has.map(k => NOTES[k][0]).join(', ') : 'Help Santa reach you faster';
    $('#tkNotes .notes').innerHTML = Object.entries(NOTES).map(([k, [t, icon]]) => `<button role="checkbox" aria-checked="${has.includes(k)}" data-act="latenote" data-id="${k}">${I[icon]}<b></b><span>${t}</span></button>`).join('');
  }
  const STORES = [['decor', 'lights', '#1d1a17'], ['gifts', 'teddy', '#8a1322', 1], ['bakery', 'ginger', '#2c8c7a', 1], ['snacks', 'popcorn', '#e3b020', 1], ['drinks', 'cola', '#2f6fd0', 1], ['fresh', 'berry2', '#4d8f2f', 1]];
  const GROUPS = [
    ['Festive shopping', [['Lights', 'decor', 'lights'], ['Baubles', 'decor', 'baubles'], ['Chocolates', 'gifts', 'choc'], ['Gift wrap', 'gifts', 'wrap'], ['Candles', 'decor', 'candle'], ['Candy canes', 'snacks', 'canes'], ['Cookies', 'bakery', 'ginger'], ['Trees', 'decor', 'tree']]],
    ['Grocery & Kitchen', [['Milk', 'drinks', 'milk'], ['Bread', 'bakery', 'bread'], ['Eggs', 'fresh', 'eggs'], ['Fruit', 'fresh', 'oranges'], ['Vegetables', 'fresh', 'carrots'], ['Tea', 'drinks', 'tea'], ['Noodles', 'snacks', 'noodles'], ['Sauces', 'snacks', 'ketchup']]],
  ];
  const minis = list => `<div class="minis">${list.map(([n, c, a]) => `<button data-act="cat" data-id="${c}"><i>${im(a)}</i>${n}</button>`).join('')}</div>`;
  const least = ids => Math.min(...ids.map(i => P[i].price)), most = ids => Math.max(...ids.map(i => cut(P[i])));
  // title, category, cutouts shown, tag
  const PROMOS = [['Cakes &<br>Chocolates', 'gifts', ['choc', 'cocoa', 'ginger'], ids => ['Starting at', `₹${least(ids)}`]], ['Fresh &<br>Fruity', 'fresh', ['carrots', 'berry2'], () => ['Up to', `${most(['berries', 'carrots'])}% OFF`]],
    ['Gifting<br>Specials', 'gifts', ['ferrero', 'teddy'], null], ['Party<br>Essentials', 'snacks', ['chips', 'popcorn', 'cola'], ids => ['Up to', `${most(ids)}% OFF`]]];
  const STRIPS = ['choc', 'cocoa', 'tea'];
  const FEATURED = [['Newly<br>launched', 'cake', '#a8530f'], ['Price drop<br>on tea', 'tea', '#4a2310'], ['Movie<br>marathon', 'popcorn', '#1d3f9b'], ['Say it with<br>a bear', 'teddy', '#a51d5d']];
  const seeAll = (ids, to = 'data-act="tab" data-to="browse"', tone = '') => `<button class="seeall ${tone}" ${to}><span class="trio">${ids.map(i => `<i>${im(i)}</i>`).join('')}</span>See all products ${I.play}</button>`;
  const SETS = [['Lazy<br>breakfast', 'bakery', ['milk', 'bread', 'eggs', 'juice']], ['Film<br>night', 'snacks', ['popcorn', 'cola', 'chips', 'noodles']], ['Snacks for<br>Santa', 'bakery', ['ginger', 'milk', 'cake', 'cocoa']]];
  function homeBody() {
    document.querySelectorAll('#kinds button').forEach(b => b.dataset.id === S.tab ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    const box = $('#homeBody');
    box.innerHTML = S.tab !== 'all' ? `<div class="grid">${Object.values(P).filter(p => p.cat === S.tab).map(p => card(p.id)).join('')}</div><div class="pad"></div>`
      : `<section class="xm"><h2 class="banner" aria-label="It’s almost Christmas">${ART.banner}</h2>
        <div class="row strips">${STRIPS.map(id => `<button class="strip" data-act="product" data-id="${id}">${im(id, 1)}<span><em>Get ${cut(P[id])}%</em> OFF on ${P[id].name.replace(' gift box', '')}</span>${I.next}</button>`).join('')}</div>
        <div class="promos"><button class="promo tall" data-act="cat" data-id="decor"><strong>Christmas Decor</strong><em>Trees at just<br>₹${P.tree.price}</em><span class="spin" id="spin"></span></button>
          ${PROMOS.map(([t, c, ids, tag]) => { const g = tag && tag(ids); return `<button class="promo" data-act="cat" data-id="${c}">${g ? `<span class="ptag"><u>${g[0]}</u><b>${g[1]}</b></span>` : ''}<span class="name">${t}</span><span class="pile n${ids.length}">${ids.map(i => im(i, 1)).join('')}</span></button>`; }).join('')}</div>
        <button class="santabar" id="santabar" data-act="how"><span class="gift"><img src="img/gift_box.webp" alt=""></span><span><strong></strong><small></small></span><b></b></button></section>
        <section class="season">${ART.scrolltop}<h2>The Season’s Best</h2><div class="row">${['tree', 'baubles', 'cake', 'lights', 'ferrero', 'candle'].map(card).join('')}</div>${seeAll(['ginger', 'wrap', 'canes'])}</section>
        <section class="block"><header><h2 class="t">Frequently bought</h2></header><div class="sets">${SETS.map(([t, c, a]) => `<button data-act="cat" data-id="${c}"><span>${a.map(i => `<i>${im(i)}</i>`).join('')}</span>${t}</button>`).join('')}</div>${seeAll(['milk', 'eggs', 'ketchup'], undefined, 'pale')}</section>
        <section class="block"><header><h2 class="t">Featured this week</h2></header><div class="row">${FEATURED.map(([t, id, bg]) => `<button class="feat" style="--c:${bg}" data-act="product" data-id="${id}"><small>Featured</small><strong>${t}</strong><i>${im(id, id !== 'cake')}</i></button>`).join('')}</div></section>
        <h2 class="t in">${GROUPS[1][0]}</h2>${minis(GROUPS[1][1])}
        ${shelf('Leave these out for Santa', 'bakery', ['ginger', 'milk', 'cake', 'cocoa', 'carrots'])}
        ${shelf('Film night', 'snacks', ['popcorn', 'cola', 'chips', 'canes', 'noodles'])}<div class="pad"></div>`;
    spin(true);
    box.scrollTop = 0;
  }
  // the tall tile takes turns showing one decoration at a time
  const TURNS = ["lights", "wrap", "candle", "tree"]; let turn = 0, spinner;
  function spin(first) {
    const box = $('#spin'); clearInterval(spinner); if (!box) return;
    const put = () => { const p = P[TURNS[turn++ % TURNS.length]]; box.innerHTML = `<s>₹${p.mrp}</s><b>₹${p.price}</b><u>${p.name}</u>${im(p.id)}`; };
    if (first) { turn = 0; put(); }
    if (still.matches) return;
    spinner = setInterval(() => { if (S.screen !== 'home' || document.hidden) return; box.classList.add('out'); setTimeout(() => { put(); box.classList.remove('out'); }, 240); }, 3000);
  }
  function tick() {
    if (!$('#eta')) return;
    const g = gone(), path = document.querySelector('#s-track #route'), len = path.getTotalLength(), go = Math.max(0, (g - PACKED) / (1 - PACKED)), at = path.getPointAtLength(len * go);
    const ahead = path.getPointAtLength(Math.min(len, len * go + 4)), left = ahead.x < at.x + 2; // home is to the left
    $('#eta').textContent = arriving();
    $('#stage').textContent = g < PACKED ? 'Order is being packed' : g < 1 ? 'Santa is on the way' : 'Delivered with a jingle';
    const says = g < PACKED ? 'I’m at the store while your order is packed' : g < 1 ? 'I have picked up your order, and I am on the way' : 'Your order’s at the door. Merry Christmas!';
    if ($('#tkSays').textContent !== says) $('#tkSays').textContent = says;
    if ($('#tkSay').hidden !== g >= 1) $('#tkSay').hidden = g >= 1; // nothing left to instruct
    const rider = $('#santa'), fresh = !rider.style.transform; if (fresh) rider.style.transition = 'none'; // first frame: start in place, don't glide in
    rider.style.transform = `translate(${at.x - 37}px, ${at.y - 56}px) scaleX(${left ? -1 : 1})`;
    rider.classList.toggle('riding', g >= PACKED && g < 1); rider.style.setProperty('--near', go.toFixed(2)); // wheels turn only on the road, the nose grows brighter near home
    if (fresh) { void rider.offsetWidth; rider.style.transition = ''; }
    const wait = Math.ceil((PACKED - g) * ETA * MIN / 1000), open = wait > 0;
    $('#forgot').hidden = !open; $('#fLeft').textContent = open ? `0:${String(wait).padStart(2, '0')}` : '';
  }
  function hits() {
    const q = $('#q').value.trim().toLowerCase();
    const list = q ? Object.values(P).filter(p => (p.name + ' ' + CATS[p.cat][0]).toLowerCase().includes(q)).map(p => p.id) : ['cake', 'lights', 'choc', 'ferrero', 'cocoa', 'berries'];
    $('#hits').innerHTML = list.length ? `<h2 class="t" style="padding:16px 14px 0">${q ? units(list.length) : 'Popular tonight'}</h2><div class="grid">${list.map(card).join('')}</div><div class="pad"></div>`
      : `<div class="none"><i>${ART.carrots}</i><h2>No matches</h2><p>Try “cake”, “lights” or “milk”.</p></div>`;
  }

  /* ---------- navigation ---------- */
  const DEPTH = { splash: 0, lock: 0, text: 0, present: .5, home: 1, browse: 1, again: 1, print: 1, list: 2, search: 2.5, cart: 3, done: 5, send: 5.5, track: 6, reveal: 7 };
  const TABS = { home: 'Home', again: 'Order Again', browse: 'Categories', print: 'Print' };
  const STEPS = [['splash', 'Splash'], ['home', 'Home'], ['browse', 'Categories'], ['cart', 'Checkout'], ['done', 'Order placed'], ['send', 'Send a treat'], ['track', 'Tracking']];
  const FRIEND = [['lock', 'Notification'], ['text', 'Message, without Blinkit'], ['present', 'The present'], ['cart', 'Checkout with the treat'], ['reveal', 'The reveal']];
  let running = [], splashTimer, ticker, landing;
  const named = () => mine()?.state === 'ordered', bringsGift = () => named() || !S.order?.treat && !S.order?.sent; // a present to send on, or the one with the name in it

  /* Presents open by themselves, on the sender's phone and the friend's: time to read the heading, one nudge, the ribbon
     comes undone, then the lid goes and what's inside rises. A tap on the scene opens it straight away. Leaving the screen clears the timer and the shake. */
  /* Arriving and opening share one small wiggle and the --glide curve. In the air it dies away; in the snow it is a single nudge,
     and the ribbon gives on the last beat. UNTIE is how long it takes, and the reveal's delays in styles.css allow for it. */
  const UNTIE = 900, BEAT = 95, NUDGE = [0, -3, 3, 0], WIGGLE = [0, -5, 4, -2, 0];
  const LEAD = 300, READ = 1700, sealed = () => !el(S.screen).matches('.open, .arrive') && (S.screen === 'send' ? !S.order?.sent : S.screen === 'present' && mine()?.state === 'sent');
  // sending keeps one heading from landing to choosing, so it opens as promptly as the reveal. A friend's first look has news to read
  function soonOpen(wait = S.screen === 'send' ? LEAD : READ) { clearTimeout(splashTimer); if (sealed()) { el(S.screen).classList.remove('untie'); splashTimer = setTimeout(shake, wait); } }
  function shake() {
    clearTimeout(splashTimer); if (!sealed()) return;
    if ($('#sheet').classList.contains('on')) return soonOpen(); // not behind an open sheet
    if (still.matches) return openGift();
    const s = el(S.screen), total = BEAT * (NUDGE.length - 1);
    running = [s.querySelector('.ss-box').animate(NUDGE.map(d => ({ transform: `rotate(${d}deg)`, easing: 'ease-in-out' })), { duration: total }),
      S.screen === 'present' && s.querySelector('.ss-head').animate([{ opacity: 1 }, { opacity: 0 }], { delay: 65, duration: 220, easing: 'ease', fill: 'forwards' })].filter(Boolean);
    running[0].onfinish = untie;
  }
  function untie() { // a second tap doesn't wait for it
    clearTimeout(splashTimer); if (!sealed()) return;
    if (still.matches || el(S.screen).classList.contains('untie')) return openGift();
    el(S.screen).classList.add('untie'); splashTimer = setTimeout(openGift, UNTIE);
  }
  // a light puff of paper out of the box, behind the box, the treats and the words. Highest at the sides, so the heading stays clear;
  // the friend's screen has three more lines of text, so there the middle ones stay low, beside the treat.
  // for the name it comes from behind the turning tag and goes to both sides of it. The delay below is when the name comes round
  function confetti(s) {
    if (still.matches) return;
    const N = 14, ink = ['#f3c877', '#fff6ec', '#d8323c', '#5aa469'], r = (a, b) => a + Math.random() * (b - a), bits = document.createElement('div');
    bits.className = 'ss-confetti'; bits.setAttribute('aria-hidden', 'true');
    s.querySelector('.ss-ground').after(bits);
    Promise.all(Array.from({ length: N }, (_, i) => {
      const e = document.createElement('i'), low = S.screen === 'present' && i % 2, tag = S.screen === 'reveal', x = tag ? (i % 2 ? 1 : -1) * r(140, 180) : S.screen === 'present' ? (i % 4 < 2 ? -1 : 1) * (low ? r(60, 125) : r(146, 178)) : (i / (N - 1) * 2 - 1) * 172 + r(-12, 12), up = -(tag ? 30 + (i >> 1) * 34 + r(-12, 12) : low ? r(60, 105) : 110 + Math.abs(x) * .85 + r(-20, 30)), spin = r(-260, 260), t = { duration: r(900, 1200), delay: r(150, 210), fill: 'both' };
      e.style.cssText = `width:${r(4, 6)}px;height:${r(6, 9)}px;background:${ink[(i + (i >> 2)) % 4]}`; bits.append(e);
      e.animate([{ translate: '0 0' }, { translate: `${x}px 0` }], { ...t, easing: ease('out') });
      return e.animate([{ transform: 'none', opacity: 0, easing: ease('out') }, { opacity: .9, offset: .12 }, { transform: `translateY(${up}px) rotate(${spin}deg)`, offset: .45, easing: 'ease-in-out' }, { opacity: .8, offset: .7 }, { transform: `translateY(${up + r(60, 110)}px) rotate(${spin * 1.8}deg)`, opacity: 0 }], t).finished;
    })).then(() => bits.remove(), () => {});
  }
  function openGift() {
    if (!sealed()) return;
    const s = el(S.screen), late = (e, ms) => { if (e && !still.matches) e.style.animationDelay = `${ms}ms`; };
    clearTimeout(splashTimer); running.forEach(a => a.cancel()); running = [];
    s.classList.add('open'); confetti(s);
    if (S.screen === 'send') {
      s.querySelector('.ss-three').inert = false;
      $('#live').textContent = 'The present is open. Three treats to choose from';
    } else {
      const held = s.querySelector('.ss-foot').contains(document.activeElement);
      mine().state = 'opened'; presentWords(); s.querySelector('.wide').classList.add('ss-late');
      if (held) s.querySelector('.wide').focus({ preventScroll: true });
      $('#live').textContent = `The present is open. It’s ${low(mine().t)}`;
    }
    if (S.screen === 'present') s.querySelectorAll('.ss-head > *').forEach((e, i) => late(e, i ? 500 : 460)); // once the lid has flown past
  }
  for (const n of ['send', 'present']) el(n).addEventListener('click', e => { if (S.screen === n && !e.target.closest('button') && sealed()) untie(); });

  /* From "Order placed" to Secret Santa without a cut. The present on Santa's scooter is the one you open:
     it dips (0), lifts off gently (150), hangs in the centre and wiggles (960), the red scene glides up under it as Santa rides off (1150), it lands
     as the snow arrives (2100),
     and the words come in on the landing. Each move starts just before the last one ends, so it reads as one gesture.
     A tap skips to the end. */
  const ease = n => getComputedStyle(document.documentElement).getPropertyValue(`--${n}`).trim(); // the curves live in styles.css
  function dropOff(a, b, settle) {
    const $a = s => a.querySelector(s), $b = s => b.querySelector(s), all = [];
    const move = (e, frames, delay, duration, easing = 'linear', fill = 'both') => { if (e) all.push(e.animate(frames, { delay, duration, easing, fill })); };
    const box = $b('.ss-box'), LAND = 1780;
    const names = b.id === 's-reveal'; // this one opens as soon as it lands, and its words wait for the lid
    b.classList.add('arrive'); b.classList.remove('opening');
    b.insertAdjacentHTML('afterbegin', `<div class="ss-rise">${scene}<svg viewBox="0 0 393 104" aria-hidden="true"><path d="M0 34C34 14 66 10 104 22c30 10 52 8 82-6 36-17 74-15 106 4 28 16 62 16 101-2v60c-30 18-58 20-92 8-34-13-62-8-92 6-36 16-72 14-104-2-34-16-70-14-105 6z" fill="#fff"/></svg></div>`);
    b.querySelectorAll('.ss-head > *').forEach(e => { e.style.animation = 'none'; });
    // the order details leave as the present jumps, before it reaches them
    move($a('.msg'), [{ opacity: 1 }, { opacity: 0 }], 0, 240, ease('out'));
    // lead: a small dip, then up gently, then across and closer together, so the path is an arc
    move(box, [{ transform: 'translateY(164px)', easing: 'ease-in-out' }, { transform: 'translateY(170px)', offset: .15, easing: ease('glide') }, { transform: 'translateY(-96px) rotate(-6deg)', offset: .82, easing: 'ease-in-out' }, { transform: 'translateY(-78px)' }], 0, 1000);
    move(box, [{ translate: '-97.9px 0' }, { translate: '0 0' }], 150, 850, ease('glide'));
    // size and wiggle turn the parts, so they never fight the flight; the wiggle dies away
    [...box.children].forEach(e => { move(e, [{ scale: '.281' }, { scale: '1' }], 150, 850, ease('glide')); move(e, WIGGLE.map(d => ({ rotate: `${d}deg`, easing: 'ease-in-out' })), 960, BEAT * 4); });
    // Santa: the scooter springs up as the weight leaves, then he goes. Wheels and travel share a curve
    move($a('.bob'), [{ transform: 'none' }, { transform: 'translateY(6px)', offset: .27 }, { transform: 'translateY(-4px)', offset: .65 }, { transform: 'none' }].map(k => ({ ...k, easing: 'ease-in-out' })), 0, 560); // dips with the present
    move($a('.rider'), [{ transform: 'none' }, { transform: 'translateX(-8px)', offset: .14 }, { transform: 'translateX(400px)' }], 560, 920, ease('ride'));
    a.querySelectorAll('.wheel').forEach(w => move(w, [{ transform: 'none' }, { transform: 'rotate(-17deg)', offset: .14 }, { transform: 'rotate(849deg)' }], 560, 920, ease('ride')));
    move($b('.ss-rise'), [{ transform: 'translateY(916px)' }, { transform: 'none' }], 1150, LAND - 1150, ease('glide'));
    move($b('.ss-snow'), [{ transform: 'translateY(916px)' }, { transform: 'none' }], 1150, LAND - 1150, ease('glide')); // comes up with the scene, in front of the present
    move($b('.ss-rise svg'), [{ transform: 'none' }, { transform: 'translateY(-46px)' }], LAND, 320, 'ease-in-out'); // the drift hides the scene's top edge until it is off screen
    // the fall, then the weight of it. forwards only, or it would hold the present still during the flight
    move(box, [{ transform: 'translateY(-78px)' }, { transform: 'none' }], LAND - 380, 380, ease('fall'), 'forwards');
    move(box, [{ transform: 'none' }, { transform: 'scale(1.025,.965)', offset: .4 }, { transform: 'none' }], LAND, 300, 'ease-in-out', 'forwards');
    // support lands with the present: the title moves most, the line below less; the badge and the link only fade
    const up = y => [{ opacity: 0, transform: `translateY(${y}px)` }, { opacity: 1, transform: 'none' }], fade = [{ opacity: 0 }, { opacity: 1 }];
    move($b('.ss-badge'), fade, LAND, 320, 'ease');
    if (!names) { move($b('.ss-head h2'), up(12), LAND + 30, 520, ease('out')); move($b('.ss-head p'), up(8), LAND + 100, 460, ease('out')); move($b('.ss-foot'), fade, LAND + 220, 380, 'ease'); }
    // everything waits on its first frame, on top of the scooter's present, until this one's pictures are really drawn. Swapping sooner made it blink
    let bar, waiting = true; all.forEach(x => x.pause()); box.style.opacity = .001; // drawn, but not seen
    const begin = () => { if (!waiting) return; waiting = false; box.style.opacity = ''; setTimeout(() => $a('.drop')?.style.setProperty('visibility', 'hidden'), 70); all.forEach(x => x.play()); bar = setTimeout(() => $('#status').classList.add('light'), LAND + 60); };
    Promise.race([Promise.all([...b.querySelectorAll('.ss-box img, .ss-rise img, .ss-snow img')].map(i => i.decode().catch(() => {}))), new Promise(ok => setTimeout(ok, 600))]).then(() => requestAnimationFrame(() => requestAnimationFrame(begin)));
    const skip = e => { e.preventDefault(); e.stopImmediatePropagation(); landing(); };
    landing = ended => { landing = undefined; waiting = false; box.style.opacity = ''; clearTimeout(bar); b.removeEventListener('click', skip, true); b.classList.remove('arrive'); $b('.ss-rise')?.remove(); all.forEach(x => x.cancel()); if (S.screen === b.id.slice(2)) { $('#status').classList.add('light'); settle(); names ? openReveal() : soonOpen(ended ? 20 : LEAD); } }; // the words take 280ms longer than the reveal's badge, so both presents open on the same beat
    b.addEventListener('click', skip, true);
    all.at(-1).onfinish = () => landing?.(true);
  }

  function show(name, { instant = false } = {}) {
    const from = S.screen; if (from === name) return;
    running.forEach(a => a.cancel()); running = [];
    landing?.();
    closeSheet();
    if (draw[name] && !(name === 'home' && el('home').firstChild)) draw[name]();
    const drops = ['send', 'reveal'].includes(name) && from === 'done' && bringsGift() && !still.matches && !instant;
    const a = el(from), b = el(name), deeper = DEPTH[name] > DEPTH[from];
    S.screen = name;
    document.querySelectorAll('.screen').forEach(s => { s.classList.toggle('on', s === a || s === b); s.inert = s !== b; s.style.zIndex = ''; });
    b.classList.remove('play');
    if (name === 'splash' || name === 'done') { void b.offsetWidth; b.classList.add('play'); }
    clearTimeout(splashTimer); clearInterval(ticker);
    if (name === 'splash') splashTimer = setTimeout(() => go('home'), 2600);
    if (name === 'done') splashTimer = setTimeout(() => show(mine()?.state === 'ordered' ? 'reveal' : S.order.treat || S.order.sent ? 'track' : 'send'), 2000); // a waiting name comes first
    if (name === 'present' || name === 'send' && !drops) soonOpen(); // otherwise it waits for the landing
    if (name === 'track') { tick(); ticker = setInterval(tick, 1000); }
    const settle = () => { if (S.screen === name) { a.classList.remove('on'); b.style.zIndex = ''; } };
    const same = DEPTH[name] === DEPTH[from];
    if (instant || same) settle();
    else if (drops) { b.style.zIndex = 2; dropOff(a, b, settle); }
    else {
      const fade = still.matches || [from, name].some(n => ['splash', 'done', 'send', 'lock', 'text', 'present', 'reveal'].includes(n));
      (deeper || fade ? b : a).style.zIndex = 2;
      const o = { duration: fade ? 260 : 380, easing: fade ? 'ease' : 'cubic-bezier(.32,.72,0,1)' };
      if (fade) running = [b.animate([{ opacity: 0 }, { opacity: 1 }], o)];
      else {
        const side = [{ transform: 'translateX(100%)' }, { transform: 'none' }], under = [{ transform: 'none' }, { transform: 'translateX(-25%)' }];
        running = deeper ? [b.animate(side, o), a.animate(under, o)] : [a.animate([...side].reverse(), o), b.animate([...under].reverse(), o)];
      }
      running[0].onfinish = settle;
    }
    chrome(); if (drops) $('#status').classList.remove('light');
    if (name === 'search') $('#q').focus({ preventScroll: true });
  }
  function go(name) { if (name === S.screen) return; S.trail.push(S.screen); show(name); }
  function back() {
    let to = S.trail.pop();
    while (to && DEPTH[to] >= DEPTH[S.screen] && !(to === 'cart' && S.screen === 'list')) to = S.trail.pop();
    show(to && to !== 'splash' ? to : 'home');
  }
  function chrome() {
    const n = count(), s = S.screen, bar = $('#cartbar'), live = !n && S.order;
    $('#status').classList.toggle('light', ['home', 'track', 'send', 'lock', 'present', 'reveal'].includes(s)); $('#status').classList.toggle('locked', s === 'lock'); $('.homebar').classList.toggle('light', s === 'lock'); santaBar();
    bar.dataset.to = live ? 'track' : 'cart';
    $('#tabs').classList.toggle('off', !TABS[s]);
    $('#tabs').innerHTML = `<div class="glasspill">${Object.entries(TABS).map(([k, t]) => `<button data-act="tab" data-to="${k}" ${k === s ? 'aria-current="page"' : ''}>${I[k]}${t}</button>`).join('')}</div><button class="santa" data-act="santa" aria-label="${S.order ? 'Track Santa' : 'Gifts from Santa'}">${ART.face}</button>`;
    bar.classList.toggle('off', !(n || live) || !(TABS[s] || s === 'search' || s === 'list')); bar.classList.toggle('low', !TABS[s]);
    if (n) bar.innerHTML = `<span class="thumbs">${[...S.cart.keys()].slice(-3).map(i => `<i>${im(i)}</i>`).join('')}</span><span><strong>View cart</strong><small>${units(n)}</small></span><span class="chev">${I.next}</span>`;
    else if (live) bar.innerHTML = `<span class="thumbs"><i>${ART.hatOnly}</i></span><span><strong>${arriving()}</strong><small>Track your order</small></span><span class="chev">${I.next}</span>`;
    const step = who => ([k, t]) => `<li><button data-act="jump" data-to="${k}" data-who="${who}" ${k === s && me === who ? 'aria-current="step"' : ''}>${t}</button></li>`;
    $('#steps').innerHTML = `<li class="who">${face('Aditi')}Aditi’s phone</li>${STEPS.map(step('Aditi')).join('')}<li class="who">${face(friend)}${friend}’s phone</li>${FRIEND.map(step(friend)).join('')}`;
  }

  /* ---------- cart ---------- */
  function change(id, d) {
    const was = S.cart.get(id) || 0, now = was + d, focus = document.activeElement?.closest('[data-q]');
    now > 0 ? S.cart.set(id, now) : S.cart.delete(id);
    document.querySelectorAll(`[data-q="${id}"]`).forEach(q => { const n = q.querySelector('.step span'); if (n && now > 0) n.textContent = now; else q.innerHTML = qtyInner(id); });
    if (S.screen === 'cart') draw.cart();
    if (focus) { const act = d > 0 || !now ? 'inc' : 'dec'; [...document.querySelectorAll(`[data-act="${act}"][data-id="${id}"]`)].find(x => !x.closest('[inert]') && x.offsetParent)?.focus({ preventScroll: true }); }
    chrome(); $('#live').textContent = `${P[id].name}: ${now} in cart`;
  }
  const syncAll = () => document.querySelectorAll('[data-q]').forEach(q => { q.innerHTML = qtyInner(q.dataset.q); });
  function place() {
    if (S.busy) return; S.busy = true;
    const b = $('#place'); b.classList.add('busy'); b.textContent = 'Placing your order';
    setTimeout(() => {
      S.busy = false; if (S.screen !== 'cart') return;
      S.last = `${units(count())}, ₹${bill().total} ${S.pay === 'cash' ? 'to pay in cash' : 'paid'}`;
      const t = treatIn(), treat = (!!t && !t.left) || mine()?.state === 'ordered'; if (treat) mine().state = 'ordered'; // the treat leaves with this order
      S.order = { at: Date.now(), n: count(), treat, ...kept() }; S.cart.clear(); S.tip = S.give = 0; S.gift = false; S.notes.clear(); S.keep = S.deal = undefined; syncAll(); S.trail = []; show('done');
    }, 1300);
  }

  /* ---------- sheet ---------- */
  const sheet = $('#sheet'), scrim = $('#scrim'); let opener;
  function openSheet(html, label) {
    opener = document.activeElement; $('#sheetBody').innerHTML = html; sheet.setAttribute('aria-label', label); sheet.style.transform = '';
    sheet.inert = false; sheet.classList.add('on'); scrim.classList.add('on'); el(S.screen).inert = true; $('#tabs').inert = $('#cartbar').inert = true;
    sheet.querySelector('#sheetBody button')?.focus({ preventScroll: true });
  }
  function closeSheet() {
    shutBook(); if (!sheet.classList.contains('on')) return;
    sheet.style.transform = ''; sheet.style.transition = ''; sheet.classList.remove('on'); scrim.classList.remove('on'); sheet.inert = true; el(S.screen).inert = false; $('#tabs').inert = $('#cartbar').inert = false;
    if (opener?.isConnected) opener.focus({ preventScroll: true });
  }
  let drag = null; const grab = $('#grab');
  grab.addEventListener('pointerdown', e => { if (drag) return; drag = { id: e.pointerId, y: e.clientY, t: performance.now(), d: 0 }; grab.setPointerCapture(e.pointerId); sheet.style.transition = 'none'; });
  grab.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; const d = (e.clientY - drag.y) / scale; drag.d = d; sheet.style.transform = `translateY(${d > 0 ? d : 0}px)`; });
  const drop = e => { if (!drag || e.pointerId !== drag.id) return; const { d, t } = drag; drag = null; sheet.style.transition = ''; void sheet.offsetWidth; if (e.type === 'pointerup' && (d > 110 || (d > 12 && d / (performance.now() - t) > .4))) closeSheet(); else sheet.style.transform = ''; };
  grab.addEventListener('pointerup', drop); grab.addEventListener('pointercancel', drop);

  const recart = sel => { draw.cart(); el('cart').querySelector(sel)?.focus({ preventScroll: true }); };

  /* ---------- Secret Santa ----------
     After an order you send a friend a free treat. It joins their next order, and they find out it was you as soon as they place it.
     The prototype holds several phones: be(name) puts one away and picks another up. */
  const PEOPLE = { Aditi: ['Flat 402, Maple Heights, Sector 45', '#8a4b12'], Riya: ['B-12, Rose Garden Lane, Sector 9', '#a3123a'], Kabir: ['7 Hill View Road, Old Town', '#1f5f8b'], Meera: ['Flat 9, Palm Court, Sector 21', '#396822'], Zoya: ['22 Station Road, Old Town', '#6b3fa0'], Dev: ['Flat 31, Lotus Towers, Sector 3', '#0d6b62'] };
  const TREATS = { ginger: ['Gingerbread men', '2 pcs', 'gingerbread men are'], cocoa: ['Hot chocolate', 'Trial pack', 'hot chocolate is'], popcorn: ['Butter popcorn', '1 pack', 'butter popcorn is'],
    // the bigger ones have a price: the sender pays, so the friend can order anything to get it
    baubles: ['Red glass baubles', '2 pcs', 'red glass baubles are', 149], choc: ['Chocolate box', 'Cadbury Celebrations', 'chocolate box is', 349], teddy: ['Teddy bear', '25 cm', 'teddy bear is', 399] };
  const cost = t => TREATS[t][3] || 0, FREE = Object.keys(TREATS).filter(t => !cost(t)), BIGGER = Object.keys(TREATS).filter(cost);
  const TREAT_AT = 199, UNTIL = '25 December', CLUES = ['You owe me chai', 'Remember Goa?', 'Same bus?'];
  const phones = Object.create(null), gifts = Object.create(null); // gifts are kept by receiver: { t, from, clue, state: sent > opened > ordered > revealed }
  let me = 'Aditi', friend = 'Riya', flow = {};
  const mine = () => gifts[me], low = t => TREATS[t][0].toLowerCase(), ss = (s, c) => el(s).querySelector(c);
  const esc = t => t.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  const treatIn = () => { const g = mine(); return g?.state === 'opened' ? { ...g, left: cost(g.t) ? 0 : Math.max(0, TREAT_AT - bill().items) } : null; };
  function be(name) {
    if (name === me) return;
    phones[me] = { cart: S.cart, order: S.order, last: S.last, fav: S.fav };
    const p = phones[name] || { cart: new Map(), order: null, last: '', fav: new Set() };
    me = name; Object.assign(S, p, { tip: 0, give: 0, gift: false, keep: undefined, deal: undefined, addr: 'home', busy: false, trail: [] }); S.notes.clear(); flow = {};
    HOMES.home[1] = PEOPLE[name][0]; el('home').innerHTML = el('cart').innerHTML = ''; clearInterval(spinner); syncAll();
  }
  const face = (n, k = '') => `<i class="ss-face ${k}" style="--c:${PEOPLE[n][1]}">${n[0]}</i>`;
  const forTag = to => `<span class="ss-to" style="font-size:${Math.min(16, 94 / to.length).toFixed(1)}px"><small>For</small>${to}</span>`;
  const pack = t => `<img src="img/cut/${t}.webp" alt="" draggable="false">`;
  const snow = '<img class="ss-snow" src="img/gift_snow.webp" alt="" draggable="false">'; // the drift the present sits in, in front of its base
  const BOW = ['band_l', 'band_r', 'tag', 'tail_l', 'tail_r', 'loop_l', 'loop_r', 'knot'].map(k => `bow_${k}`); // the ribbon in pieces, back to front, so it can be tied
  const whole = (to, k = '') => `<span class="ss-whole ${k}" aria-hidden="true"><span><img src="img/gift_whole.webp" alt="" draggable="false">${forTag(to)}</span></span>`; // closed, at any size (--k), with their name on it
  const box = (inner, to = '') => `<div class="ss-box"><img src="img/gift_back.webp" alt="" decoding="sync" draggable="false">${inner}<img src="img/gift_front.webp" alt="" decoding="sync" draggable="false"><div class="ss-lid"><div class="ss-bow">${['gift_lid_bare', ...BOW].map(k => `<img class="${k}" src="img/${k}.webp" alt="" decoding="sync" draggable="false">`).join('')}</div><img class="ss-tied" src="img/gift_lid.webp" alt="" decoding="sync" draggable="false">${to && `<div class="ss-named">${forTag(to)}</div>`}</div></div>${snow}`;
  // kept in memory from the start, so a present never has to be fetched at the moment it appears
  const PICTURES = ['santa_stage', 'gift_whole', 'gift_back', 'gift_front', 'gift_lid', 'gift_lid_bare', ...BOW].map(k => { const i = new Image(); i.src = `img/${k}.webp`; return i; });
  const scene = '<img class="ss-ground" src="img/santa_stage.webp" alt="" decoding="sync" draggable="false">', badge = '<div class="ss-badge"><strong>blink<b>it</b></strong><i></i>Christmas Special<img src="img/santa_hat.webp" alt=""></div>';
  for (const k of ['santa_stage', 'gift_back', 'gift_front', 'gift_lid', 'gift_whole', 'gift_snow', 'gift_lid_bare', ...BOW]) new Image().src = `img/${k}.webp`; // ready before the present appears
  const words = (s, h, p) => { ss(s, '.ss-head').innerHTML = `<h2>${h}</h2><p>${p}</p>`; };
  const foot = (s, go, a, link, b, link2, c) => { ss(s, '.ss-foot').innerHTML = `${go ? `<button class="wide" data-act="${a}">${go}</button>` : ''}${link ? `<div class="ss-links"><button class="ss-link" data-act="${b}">${link}</button>${link2 ? `<button class="ss-link" data-act="${c}">${link2}</button>` : ''}</div>` : ''}`; };
  const frame = (s, inner) => { el(s).className = `screen ss${el(s).classList.contains('on') ? ' on' : ''}`; el(s).innerHTML = `${scene}${badge}<div class="ss-head"></div>${inner}<div class="ss-foot"></div>`; };

  draw.send = () => {
    const to = S.order?.sent; clearTimeout(rideEnd);
    if (to) { frame('send', receipt(to)); return sentWords(to); }
    frame('send', box(`<div class="ss-three">${FREE.map(k => [k, TREATS[k]]).map(([k, [n, z]], i) => `<button class="ss-treat" style="--i:${i}" data-act="treat" data-id="${k}"><i>${pack(k)}</i><strong>${n}</strong><small>${z}</small></button>`).join('')}</div>`));
    ss('send', '.ss-three').inert = true;
    words('send', '<span>Be someone’s</span> <span>Secret Santa</span>', 'Pick a free treat for a friend.');
    foot('send', `Send something bigger, from ₹${Math.min(...BIGGER.map(cost))}`, 'bigger', 'Not now', 'leave');
  };
  // what stays with the sender: a tag saying what went, and to whom
  const receipt = to => { const g = gifts[to]; return `<div class="ss-tag ss-receipt"><div class="ss-side"><i>${pack(g.t)}</i><small>${TREATS[g.t][0]} for</small><strong>${to}</strong>${g.clue ? `<q>${esc(g.clue)}</q>` : ''}</div></div>`; };
  const sentWords = to => {
    words('send', `Shhh. ${to} ko mat batana`, 'Your present is sent. They’ll find out it’s from you when they order.');
    foot('send', 'Track my order', 'leave', `Prototype: see ${to}’s phone`, 'peek');
  };
  /* The present is wrapped and collected: the treat goes into the box, the lid closes, the ribbon is tied, then the present
     shrinks while Santa rides in, hops into his pannier, he winks with a thumbs up, and he rides off.
     The timings live in styles.css under "Santa's pick-up"; RIDE is when the last one has played. */
  const RIDE = 8920, WRAPPED = 3980, ABOARD = 6310; let rideEnd;
  const pickup = to => {
    const name = forTag(to), t = gifts[to].t, img = (f, k = '') => `<img class="${k || f}" src="img/${f}.webp" alt="" draggable="false">`;
    const card = (k, i, on) => `<div class="ss-treat${on ? ' in' : ''}" style="--i:${i}"><i>${pack(k)}</i><strong>${TREATS[k][0]}</strong><small>${TREATS[k][1]}</small></div>`;
    const cards = FREE.map((k, i) => card(k, i, k === t)).join('') + (FREE.includes(t) ? '' : `<div class="ss-extra">${card(t, 1, true)}</div>`); // a bigger present takes the middle place
    frame('send', `<div class="ss-box">${img('gift_back')}<div class="ss-three" aria-hidden="true">${cards}</div>${img('gift_front')}<div class="ss-lid"><div class="ss-bow">${img('gift_lid_bare')}${BOW.map(k => img(k)).join('')}</div>${img('gift_lid', 'ss-tied')}${name}</div></div>${snow}<div class="ss-track"></div><div class="ss-ride"><div class="ss-parcel"><div><img src="img/gift_whole.webp" alt="" draggable="false">${name}</div></div>${snow}<div class="ss-santa">${ART.rider('ride')}</div><div class="ss-puff">${'<i></i>'.repeat(7)}</div></div>`);
    el('send').classList.add('ride'); words('send', 'Wrapping your present', `A little something for ${to}.`); foot('send', '', '', 'Skip', 'landed');
    const here = ss('send', '.ss-ride'); rideEnd = setTimeout(() => here.isConnected && landed(), RIDE);
    setTimeout(() => here.isConnected && words('send', 'Santa’s on his way', `He’s picking up your present for ${to}.`), WRAPPED);
    setTimeout(() => here.isConnected && words('send', `Next stop, ${to}`, 'Your name stays secret until they order.'), ABOARD); // it's in the pannier
  };
  const landed = () => { const had = el('send').contains(document.activeElement); draw.send(); el('send').classList.add('landed'); if (had) ss('send', '.ss-foot .wide').focus({ preventScroll: true }); $('#live').textContent = `Sent to ${S.order.sent}. Your name stays secret.`; };
  /* who it's for, and a clue. Blinkit has to deliver the present, so it needs one phone number:
     either from their contacts, matched against who's on Blinkit, or typed in. The list opens in one tap: this prototype assumes the phone already shares its contacts. */
  // kept short for the demo: whoever is sending sees 3 on Blinkit (never themselves) and 4 who aren't yet
  const CONTACTS = ['Aditi Rao', 'Ananya Bose', 'Dev Malhotra', 'Mum', 'Riya Kapoor', 'Rohan Das', 'Tara Menon', 'Zoya Khan'].sort((a, b) => a.localeCompare(b));
  const HUES = ['#1f5f8b', '#256a10', '#6b3fa0', '#0d6b62', '#8a4b12', '#a3123a'], first = n => n.split(' ')[0];
  const know = n => { if (!Object.hasOwn(PEOPLE, n)) PEOPLE[n] = ['Flat 5, Lake View, Sector 12', HUES[[...n].reduce((s, c) => s + c.codePointAt(0), 0) % HUES.length]]; return n; };
  CONTACTS.forEach(c => know(first(c)));
  const joined = new Set(['Aditi', 'Dev', 'Riya', 'Zoya']); // who's on Blinkit
  const ending = n => 1000 + [...n].reduce((s, c) => (s * 31 + c.codePointAt(0)) % 9000, 7); // sample numbers, only ever shown as their last four digits
  const taken = n => n === me ? 'That’s you. Pick a friend instead.' : gifts[n] && gifts[n].state !== 'revealed' ? `${n} already has a Secret Santa. Pick someone else.` : '';
  const tel = v => v.replace(/\D/g, '').replace(/^(?:91|0)(?=\d{10}$)/, '');
  function whoSheet() {
    const up = sheet.classList.contains('on'); // already open when it follows "Send something bigger"
    openSheet(`<div class="ss-pick"><i>${pack(flow.t)}</i><div><h2>Who’s it for?</h2><p>${cost(flow.t) ? `${TREATS[flow.t][0]}, ₹${cost(flow.t)} ${{ upi: 'by UPI', card: 'by card', cash: 'in cash' }[S.order.pay]}` : `${TREATS[flow.t][0]}, free for both of you`}</p></div></div>
      <div class="ss-for" id="ssFor"></div>
      <div class="ss-more" id="ssMore" hidden><label class="ss-clue"><span>Leave a clue <em>Optional</em></span><input id="ssClue" maxlength="40" autocomplete="off" placeholder="Something only they’d get" value="${esc(flow.clue || '')}"></label>
        <div class="ss-ideas" role="group" aria-label="Ideas for a clue">${CLUES.map((c, i) => `<button data-act="clue" data-id="${i}">${c}</button>`).join('')}</div>
        <button class="wide" id="ssSend" data-act="gosend"></button></div><p class="ss-safe" id="ssSafe"></p>`, 'Who’s it for?');
    $('#ssClue').addEventListener('input', e => { flow.clue = e.target.value; ideas(); }); ideas();
    whoFor('', up); sheet.querySelector('#ssFor button').focus({ preventScroll: true });
  }
  // the three faces of the "who" step: nobody yet, typing a number, someone chosen
  const ideas = () => document.querySelectorAll('.ss-ideas button').forEach((b, i) => b.setAttribute('aria-pressed', CLUES[i] === flow.clue));
  function whoFor(problem = '', grow = true) {
    const tall = sheet.offsetHeight;
    const err = `<p class="ss-err" id="ssErr" role="alert">${problem}</p>`;
    $('#ssFor').innerHTML = flow.to && !flow.typing ? `<div class="ss-chosen">${face(flow.to)}<span><strong>${flow.to}</strong><small>${flow.typing === false && !joined.has(flow.to) ? 'Not on Blinkit yet' : `Mobile ending ${flow.end}`}</small></span><button data-act="unwho">Change</button></div>`
      : flow.typing ? `<div class="ss-type"><label><span>Their first name</span><input id="ssName" maxlength="12" autocomplete="off" autocapitalize="words" value="${esc(flow.name || '')}"></label><label><span>Mobile number</span><input id="ssTel" type="tel" inputmode="tel" maxlength="16" autocomplete="off" value="${esc(flow.tel || '')}"></label></div>${err}<button class="ss-swap" data-act="contacts">Choose from contacts instead</button>`
      : `<div class="ss-ways"><button data-act="contacts"><i>${ic('<circle cx="12" cy="8.500" r="4"/><path d="M4.500 20c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/>')}</i>Choose from contacts${I.next}</button><button data-act="typeit"><i><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${[5.5, 12, 18.5].flatMap(y => [5.5, 12, 18.5].map(x => `<circle cx="${x}" cy="${y}" r="1.900"/>`)).join('')}</svg></i>Type a number${I.next}</button></div>${err}`;
    if (flow.typing) for (const i of $('#ssFor').querySelectorAll('input')) { i.addEventListener('input', () => typed(false)); i.addEventListener('blur', () => typed(true)); }
    ready(); const grew = sheet.offsetHeight - tall; // the clue slides up with the sheet instead of popping in
    // not while the sheet is still opening: it would take over from the slide and start it part-way up
    if (grow && grew > 0 && sheet.classList.contains('on') && !still.matches) sheet.animate([{ transform: `translateY(${grew}px)` }, { transform: 'none' }], { duration: 430, easing: 'cubic-bezier(.215,.61,.355,1)' });
  }
  // problems are only pointed out once a field is left, never while it's being filled in
  function typed(left) {
    const raw = $('#ssName').value, name = raw.trim().replace(/\s+/g, ' '), num = tel($('#ssTel').value); flow.name = raw; flow.tel = $('#ssTel').value;
    const okName = /^\p{L}[\p{L}\p{M} .’'-]*$/u.test(name), okNum = /^[6-9]\d{9}$/.test(num);
    const problem = name && !okName ? 'Use letters only for the name.' : okName && taken(name) || (flow.tel.trim() && !okNum ? 'Enter a 10-digit mobile number.' : '');
    flow.to = okName && okNum && !problem ? name : undefined; flow.end = num.slice(-4);
    if (left || !problem) $('#ssErr').textContent = left ? problem : '';
    ready();
  }
  const ready = () => { const b = $('#ssSend'); $('#ssMore').hidden = !flow.to && !flow.typing; b.disabled = !flow.to; const invite = flow.to && !flow.typing && !joined.has(flow.to); b.textContent = flow.to && cost(flow.t) ? `${S.order.pay === 'cash' ? 'Add' : 'Pay'} ₹${cost(flow.t)} and ${invite ? 'invite' : 'send to'} ${flow.to}` : invite ? `Invite ${flow.to} with this treat` : flow.to ? `Send to ${flow.to}` : 'Add their name and number';
    $('#ssSafe').textContent = invite ? `We’ll message ${flow.to} once, with your present. Your name stays secret until they order.` : flow.to ? `We’ll only use ${flow.to}’s number to deliver this. Your name stays secret until they order.` : flow.typing ? 'We’ll only use their number to deliver this.' : 'We won’t message anyone you don’t choose.';
    if (flow.to && cost(flow.t)) $('#ssSafe').textContent += ` If they don’t order by ${UNTIL}, you get your ₹${cost(flow.t)} back.`; };

  // the contact list: friends on Blinkit first, then everyone who can be invited with the present
  const book = $('#contacts');
  const person = c => { const f = first(c), on = joined.has(f), has = !!taken(f);
    return `<button class="bk-row" data-act="contact" data-id="${f}" ${has ? 'disabled' : ''}>${face(f)}<span><strong>${c}</strong><small>Mobile ending ${ending(f)}</small></span>${has ? '<em>Has a Santa</em>' : on ? I.next : '<b>Invite</b>'}</button>`; };
  const names = raw => { const q = raw.trim().toLowerCase(), hits = CONTACTS.filter(c => first(c) !== me && c.toLowerCase().includes(q)), on = hits.filter(c => joined.has(first(c))), off = hits.filter(c => !joined.has(first(c)));
    $('#bookList').innerHTML = (on.length ? `<h3>On Blinkit</h3>${on.map(person).join('')}` : '') + (off.length ? `<h3>Not on Blinkit yet<small>Invite them and they’ll get a message with your present</small></h3>${off.map(person).join('')}` : '')
      || `<div class="bk-none"><strong>No contacts match “${esc(raw.trim())}”</strong><button data-act="typeit">Type their number instead</button></div>`; $('#bookList').scrollTop = 0; };
  function openBook() {
    book.innerHTML = `<header><h2>Choose a friend</h2><button data-act="shutbook" aria-label="Close">${ic('<path d="M6 6l12 12M18 6L6 18"/>')}</button></header><label class="bk-find">${I.search}<input id="bookFind" type="search" placeholder="Search your contacts" aria-label="Search your contacts" autocomplete="off"></label><div class="bk-list" id="bookList"></div>`;
    names(''); book.style.minHeight = ''; book.style.minHeight = `${book.offsetHeight}px`; // fits its contents, then holds still so the search box doesn’t move while they type
    $('#bookFind').addEventListener('input', e => names(e.target.value));
    book.inert = false; book.classList.add('on'); sheet.inert = true; sheet.classList.add('under'); book.querySelector('header button').focus({ preventScroll: true });
  }
  function shutBook() { if (!book.classList.contains('on')) return false; book.classList.remove('on'); book.inert = true; sheet.inert = false; sheet.classList.remove('under'); $('#ssFor [data-act]')?.focus({ preventScroll: true }); return true; }

  draw.lock = () => {
    const now = new Date();
    el('lock').innerHTML = `<div class="lk-wall">${ART.wallpaper([...me].reduce((s, c) => s + c.codePointAt(0), 1))}</div><div class="lk-time"><p>${now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</p><b>${$('#clock').textContent}</b></div>
      <button class="lk-note" data-act="notified"><i>blink<b>it</b></i><em>now</em><strong><span>Tohfa tohfa tohfa,</span> <span>laya laya laya!</span></strong><small>${me}, it’s from your Secret Santa.</small><svg class="lk-back" viewBox="0 0 369 60" aria-hidden="true"><defs><linearGradient id="lkSnow" gradientUnits="userSpaceOnUse" x1="0" y1="12" x2="0" y2="60"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fbfcfe"/><stop offset="1" stop-color="#dfe7f1"/></linearGradient><filter id="lkSoft" x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="2.600"/></filter></defs><path fill="url(#lkSnow)" d="M0 43C34 34 70 36 112 41S184 47 212 35 240 18 268 15s70-5 101 6v39H0z"/><path filter="url(#lkSoft)" fill="#6f7f9b" opacity=".42" d="M237 27l8-3 100-3 14 3 3 6-20 10H250z"/></svg>${whole(me)}<svg class="lk-front" viewBox="0 0 369 60" aria-hidden="true"><path filter="url(#lkSoft)" fill="none" stroke="#4a2410" stroke-width="4" opacity=".5" d="M247 28l57 17 42-19"/><path fill="url(#lkSnow)" d="M222 60c2-16 8-31 21-33.500 7-1.300 11 2.500 18 4 8 1.700 13 5.700 21 7 9 1.500 14 5 22 5 7 0 10-5 17-7 8-2.300 12-6.500 19-9.500 6-2.700 10-5.500 16-4.500 5 .9 9 3.500 13 5.500v34z"/><path filter="url(#lkSoft)" fill="#8fa0ba" opacity=".17" d="M256 38l48 13 40-17 10 1-22 14-28 8-30-6z"/><path fill="#e3eaf3" opacity=".75" d="M0 53c50-7 98-3 146 1s96 1 136-3 62-3 87 1v8H0z"/></svg></button>
      <div class="lk-keys" aria-hidden="true"><i>${ic('<path d="M8 3h8v3l-2 4v10a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V10L8 6zM8 6h8M12 12.500v2"/>')}</i><i>${ic('<path d="M4 8h3.500L9 5.500h6L16.500 8H20a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.500"/>')}</i></div>`;
  };
  /* The same news for a friend who doesn't have Blinkit: one message in their chat app.
     "Someone left you a gift, tap here" is how scams read, so it leads with the name and the clue, says what it costs, and is easy to stop. */
  draw.text = () => {
    const g = mine(), at = $('#clock').textContent, stamp = `<time>${at}</time>`;
    const tick = '<svg class="tx-tick" viewBox="0 0 20 20" role="img" aria-label="Verified business"><path fill="#1877d2" d="M10 .8l2.300 1.700 2.900-.3 1.100 2.700 2.600 1.300-.4 2.900L20 11.500l-2.100 2-.1 2.900-2.800.7-1.700 2.300L10 18.700l-3.300.7L5 17.100l-2.800-.7-.1-2.900L0 11.500l1.500-2.400-.4-2.900 2.600-1.300 1.100-2.700 2.900.3z"/><path d="M6 10.300l2.800 2.700L14 7.600" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const layer = f => '<img src="img/' + f + '.webp" alt="">', seen = '<svg class="tx-seen" viewBox="0 0 18 11" aria-hidden="true"><path d="M1 6l3.500 3.500L11 2M8 8.300l1.300 1.200L16 2"/></svg>';
    el('text').innerHTML = `<header class="tx-head"><span class="tx-back" aria-hidden="true">${ic('<path d="M15 5l-7 7 7 7"/>')}</span><i>blink<b>it</b></i><div><strong>Blinkit ${tick}</strong><small>Verified business</small></div>
        <span class="tx-calls" aria-hidden="true">${ic('<rect x="2.500" y="6.500" width="12.500" height="11" rx="3"/><path d="M15 10.800l5.500-3v8.400l-5.500-3"/>')}${ic('<path d="M5 4h3.300l1.700 4.300-2.200 1.500a11.500 11.500 0 0 0 6.400 6.400l1.500-2.200L20 15.700V19a1.500 1.500 0 0 1-1.600 1.500C10.600 20 4 13.400 3.500 5.600A1.500 1.500 0 0 1 5 4z"/>')}</span></header>
      <div class="tx-chat"><span class="tx-day">Today</span>
        <article class="tx-card"><div class="tx-pic" role="img" aria-label="A gold present with a red ribbon and your name on the tag, in the snow"><div>${['santa_stage', 'gift_back', 'gift_front', 'gift_lid'].map(layer).join('')}${forTag(me)}${snow}</div></div>
          <div class="tx-body"><h2>${g.saved ? 'You' : `${me}, you`} have a Secret Santa</h2><p>Someone who knows you sent you a ${cost(g.t) ? 'gift' : 'free treat'} on Blinkit${g.clue ? `. They left a clue:</p><q>${esc(g.clue)}</q>` : ', and they’re not saying who.</p>'}
          <p>${cost(g.t) ? `It’s already paid for, and comes with your first order of any size, until ${UNTIL}.` : `It’s free with your first order of ₹${TREAT_AT} or more, until ${UNTIL}.`} We’ll never ask for an OTP or bank details in this chat.</p><small>They gave us your number to send this. We’ll only message you once.${stamp}</small></div>
          <button data-act="webgift">${ic('<path d="M14 4h6v6M20 4l-9 9M18 14v4.500a1.500 1.500 0 0 1-1.500 1.500h-11A1.500 1.500 0 0 1 4 18.500v-11A1.500 1.500 0 0 1 5.500 6H10"/>')}Open the present</button>${g.stopped ? '' : `<button data-act="nomore">${ic('<path d="M10 5l-6 6 6 6M4 11h9a7 7 0 0 1 7 7v1"/>')}Don’t send me these</button>`}</article>
        ${g.stopped ? `<p class="tx-me">Don’t send me these<time>${at}${seen}</time></p><p class="tx-them">Done. You won’t get Secret Santa messages from us again. This present is still yours until ${UNTIL}.${stamp}</p>` : ''}</div>
      <div class="tx-bar" aria-hidden="true">${ic('<path d="M12 5v14M5 12h14"/>')}<span>${ic('<path d="M13 20H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v5zM13 20v-3a4 4 0 0 1 4-4h3"/>')}</span>${ic('<path d="M4 8h3.500L9 5.500h6L16.500 8H20a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.500"/>')}${ic('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>')}</div>`;
  };
  draw.present = () => {
    const g = mine(), [n, z] = TREATS[g.t];
    frame('present', box(`<div class="ss-one">${pack(g.t)}</div>`, me) + (g.clue ? `<div class="ss-said"><small>A clue from your Santa</small><p>“${esc(g.clue)}”</p></div>` : ''));
    if (g.state === 'sent') { words('present', '<span>You have a</span> <span>Secret Santa</span>', 'Someone who knows you left this. They’re not saying who.'); foot('present', '', '', g.stopped ? '' : 'Stop Secret Santa presents', 'mute'); }
    else { el('present').classList.add('open', 'still'); presentWords(); }
  };
  const presentWords = () => { const g = mine(); words('present', TREATS[g.t][0] + ', for you', cost(g.t) ? `Already paid for. Place any order by ${UNTIL} to get it, and see who your Santa is.` : `Free with your ${g.web ? 'first' : 'next'} order of ₹${TREAT_AT} or more, until ${UNTIL}. Place it to see who your Santa is.`); foot('present', g.web ? 'Get Blinkit to claim it' : 'Start shopping', g.web ? 'getapp' : 'shop', g.stopped ? '' : 'Stop Secret Santa presents', 'mute'); };
  // right after checkout: the present comes on, opens by itself, the tag rises out of it, rests a moment and turns itself over to the name.
  // Tapping the tag only hurries it. Timings are in styles.css under "The reveal"
  draw.reveal = () => {
    const g = mine(), seen = g.state === 'revealed';
    frame('reveal', `${box('', me)}<div class="ss-tag ${seen ? 'turned still' : ''}" data-act="turn"><div class="ss-side" ${seen ? 'inert' : ''}><i>${pack(g.t)}</i><small>From your</small><strong>Secret Santa</strong></div><div class="ss-side ss-flip" ${seen ? '' : 'inert'}><span class="ss-photo" style="--c:${PEOPLE[g.from][1]}" aria-hidden="true">${ART.portrait(g.from) || g.from[0]}</span><small>It was</small><strong style="font-size:${Math.min(48, 330 / g.from.length).toFixed(1)}px">${g.from}</strong>${g.clue ? `<q>${esc(g.clue)}</q>` : ''}<p class="ss-thank"></p></div></div>`); thankWords();
    el('reveal').classList.remove('opening');
    seen ? revealWords() : (words('reveal', 'Who’s your Santa?', `Your ${TREATS[g.t][2]} on the way. Now for the name.`), foot('reveal'));
    if (seen) return;
    const tag = ss('reveal', '.ss-tag');
    tag.addEventListener('animationend', e => { // it's out of the box. Not while the box itself is still arriving, and not once they've left
      if (e.target !== tag || S.screen !== 'reveal' || el('reveal').matches('.arrive')) return;
      clearTimeout(splashTimer); splashTimer = setTimeout(() => { if (S.screen === 'reveal' && tag.isConnected) act.turn(); }, still.matches ? 1600 : 1000);
    });
    openReveal();
  };
  // nudge, lid, tag. The words come in clear of the lid, then of the tag
  function openReveal() {
    el('reveal').classList.add('opening');
    if (!still.matches) document.querySelectorAll('#s-reveal .ss-head > *').forEach((e, i) => { e.style.animation = 'none'; void e.offsetWidth; e.style.animation = ''; e.style.animationDelay = `${(i ? 1470 : 1040) + UNTIE}ms`; });
  }
  // the thanks goes by itself once the tag has turned over and the name has been read, even if they've moved on by then. Its space is kept from the start
  const thankWords = () => { const g = mine(), p = ss('reveal', '.ss-thank'); p.innerHTML = g.thanked ? `${ic('<path d="M5 12.500l4.500 4.500L19 7.500"/>')}<span>Thanks sent to ${g.from}</span>` : ''; };
  const FLIP = 760, sendThanks = g => setTimeout(() => { if (g.thanked) return; g.thanked = true; if (S.screen === 'reveal' && mine() === g) { thankWords(); $('#live').textContent = `Thanks sent to ${g.from}`; } }, FLIP + 450);
  const revealWords = () => { const g = mine(), sent = S.order?.sent; words('reveal', `${g.from} was your Santa`, sent ? 'And you’ve already passed it on.' : 'Now it’s your turn. Whose Santa will you be?'); sent ? foot('reveal', 'Track my order', 'leave') : foot('reveal', 'Be someone’s Santa', 'pass', 'Track my order', 'leave'); };

  // one fine string of coloured lights along the top of a present, on the tracking card and in checkout: three shallow loops, four bulbs in each
  const STRING = (() => {
    const x0 = 9, y0 = 1.5, run = 117, dip = 7, loops = [0, 1, 2], ink = ['#dc3a45', '#f2b632', '#3a9d58', '#4a8ad8'];
    const wire = loops.map(k => `Q${x0 + run * (k + .5)} ${y0 + 2 * dip} ${x0 + run * (k + 1)} ${y0}`).join('');
    const bulb = (k, t, i) => `<g transform="translate(${(x0 + run * (k + t)).toFixed(1)} ${(y0 + 4 * dip * t * (1 - t)).toFixed(1)})"><g class="${(k + i) % 2 ? 'odd' : ''}"><circle cy="3.600" r="5" fill="${ink[i]}" opacity=".16"/><path d="M-1.300.6C-2.400 2.200-2 4.900 0 6.500 2 4.900 2.400 2.200 1.300.6z" fill="${ink[i]}"/></g><path d="M-1.100 0h2.200v1.300h-2.200z" fill="#8b7a55"/></g>`;
    return `<svg class="lit-wire" viewBox="0 0 369 26" aria-hidden="true"><path d="M${x0} ${y0}${wire}"/>${loops.map(k => [.17, .39, .61, .83].map((t, i) => bulb(k, t, i)).join('')).join('')}</svg>`;
  })();
  // the card on the tracking screen, for whichever side of the secret you're on
  const santaCard = () => {
    const g = mine(), to = S.order?.sent, sent = gifts[to];
    const row = (pic, h, p, go, a, lit) => `<button class="panel ss-card${lit ? ` ${lit}` : ''}" data-act="${a}">${lit ? STRING : ''}<i>${pic}</i><span><strong>${h}</strong><small>${p}</small><b>${go} ${I.next}</b></span></button>`;
    if (S.order?.treat && g?.state === 'ordered') return row(pack(g.t), 'Who’s your Santa?', 'Their name is on the tag in your present.', 'See who it was', 'toreveal');
    if (to) return row(ART.present + face(to), sent.state === 'revealed' ? `${to} knows it was you` : `${to}’s present`, { sent: `${TREATS[sent.t][0]}, not opened yet.`, opened: `${TREATS[sent.t][0]}, opened. Your name is still secret.`, ordered: 'They’ve ordered it. They’re about to find out.', revealed: sent.thanked ? 'Pakde gaye! They said thank you.' : 'Pakde gaye! The secret’s out.' }[sent.state], `Prototype: see ${to}’s phone`, 'peek', 'lit');
    return row(ART.present, 'Be someone’s Secret Santa', 'Send a friend a free treat.', 'Open the present', 'tosend', 'lit');
  };
  const santaBar = () => {
    const g = mine(), b = $('#santabar'); if (!b) return;
    const [h, p, go, a] = g?.state === 'sent' ? ['You have a Secret Santa', 'There’s a present waiting for you', 'Open', 'topresent'] : g?.state === 'opened' ? cost(g.t) ? [`Your ${low(g.t)}`, 'Already paid for. Comes with any order', 'View', 'topresent'] : [`Your free ${low(g.t)}`, `Free with any order of ₹${TREAT_AT} or more`, 'View', 'topresent']
      : g?.state === 'ordered' ? ['Who’s your Santa?', 'Open your present to find out', 'See', 'toreveal'] : S.order?.sent ? [`You’re ${S.order.sent}’s Secret Santa`, gifts[S.order.sent].state === 'revealed' ? 'The secret’s out' : 'They don’t know it’s you yet', 'View', 'leave']
      : S.order ? ['Be someone’s Secret Santa', 'Send a friend a free treat', 'Send', 'tosend'] : ['Santa ki job khali hai', 'Every order lets you send a free treat', 'How', 'how'];
    b.dataset.act = a; b.querySelector('strong').textContent = h; b.querySelector('small').textContent = p; b.querySelector('b').textContent = go;
  };
  const treatRow = () => { const t = treatIn(); if (!t) return ''; const [n, z] = TREATS[t.t];
    return `<div class="item ss-row ${t.left ? 'locked' : ''}"><div class="pic">${pack(t.t)}${ART.present}</div><div><h3>${n}</h3><small>${z}, from your Secret Santa</small>${t.left ? `<p>Add ₹${t.left} more to get this free</p>` : '<p>Order to see who sent it</p>'}</div><div class="end"><b>${cost(t.t) ? 'GIFT' : 'FREE'}</b></div>${STRING}</div>`; };

  const santaActs = {
    bigger: () => { openSheet(`<h2>Send something bigger</h2><p>You pay, so they can order anything to get it.</p><div class="ss-ways ss-gifts">${BIGGER.map(k => `<button data-act="treat" data-id="${k}"><i>${pack(k)}</i><span><strong>${TREATS[k][0]}</strong><small>${TREATS[k][1]}</small></span><b>₹${cost(k)}</b>${I.next}</button>`).join('')}</div>`, 'Send something bigger'); sheet.querySelector('.ss-gifts button').focus({ preventScroll: true }); },
    treat: d => { flow.t = d.id; document.querySelectorAll('.ss-treat').forEach(b => b.classList.toggle('on', b.dataset.id === d.id)); whoSheet(); },
    contacts: () => openBook(), shutbook: () => shutBook(),
    contact: d => { const no = taken(d.id); flow.typing = false; flow.to = no ? undefined : know(d.id); flow.end = ending(d.id); whoFor(no); shutBook(); if (!no) $('#live').textContent = `${d.id} chosen`; },
    typeit: () => { shutBook(); flow.typing = true; flow.to = undefined; whoFor(); $('#ssName').focus({ preventScroll: true }); },
    unwho: () => { flow.to = undefined; whoFor(); $('#ssFor button').focus({ preventScroll: true }); },
    clue: d => { flow.clue = $('#ssClue').value = flow.clue === CLUES[d.id] ? '' : CLUES[d.id]; ideas(); },
    gosend: () => {
      const { t, to } = flow; if (!t || !to || S.order.sent) return; know(to);
      // saved: the name came from the sender’s contacts, and "Mum" would give them away
      gifts[to] = { t, from: me, clue: (flow.clue || '').trim(), state: 'sent', web: !!flow.typing || !joined.has(to), saved: !flow.typing }; S.order.sent = to; if (to !== 'Aditi') friend = to; flow = {};
      if (cost(t)) { S.order.bill.total += cost(t); S.last = S.last.replace(/₹\d+/, `₹${S.order.bill.total}`); } // it goes on the bill of the order it was sent with
      opener = null; closeSheet(); if (still.matches) landed(); else { pickup(to); $('#live').textContent = 'Your present is being wrapped, then Santa picks it up'; } ss('send', '.ss-foot button').focus({ preventScroll: true }); chrome();
    },
    landed: () => landed(), leave: () => { S.trail = []; show('track'); }, tosend: () => { S.trail = []; show('send'); }, topresent: () => go('present'),
    peek: () => { const to = S.order.sent; if (to !== 'Aditi') friend = to; be(to); const st = mine().state; show(st === 'sent' ? (mine().web ? 'text' : 'lock') : ['ordered', 'revealed'].includes(st) ? 'reveal' : 'present'); },
    webgift: () => { S.trail = []; show('present'); },
    nomore: () => { mine().stopped = true; draw.text(); const c = el('text').querySelector('.tx-chat'); c.scrollTop = c.scrollHeight; el('text').querySelector('[data-act=webgift]').focus({ preventScroll: true }); $('#live').textContent = 'Done. You won’t get Secret Santa messages again.'; },
    getapp: () => openSheet('<h2>Get the Blinkit app</h2><p>In the real app, this opens the app store. Your present is tied to your number, so it’s waiting when you sign in.</p><button class="wide" data-act="gotapp">Continue in Blinkit</button>', 'Get the Blinkit app'),
    gotapp: () => { mine().web = false; joined.add(me); act.shop(); },
    notified: () => { S.trail = []; show('present'); },
    shop: () => { S.trail = []; show('home'); el('home').querySelector('#homeBody')?.scrollTo?.(0, 0); },
    toreveal: () => { S.trail = []; show('reveal'); },
    turn: () => {
      const g = mine(), t = ss('reveal', '.ss-tag'); if (g.state === 'revealed') return;
      // still on its way out of the box: keep the tap and turn it the moment it settles, so the name never comes first
      const rise = t.getAnimations().find(a => a.animationName === 'tag-up');
      if (rise) {
        if (rise.currentTime >= rise.effect.getTiming().delay && !t.dataset.wants) { t.dataset.wants = 1; rise.finished.then(() => { if (S.screen === 'reveal' && t.isConnected) act.turn(); }, () => {}); }
        return;
      }
      g.state = 'revealed'; sendThanks(g); t.classList.add('turned'); t.querySelector('.ss-side').inert = true; t.querySelector('.ss-flip').inert = false; confetti(el('reveal')); revealWords(); ss('reveal', '.ss-foot').animate([{ opacity: 0 }, { opacity: 1 }], { delay: 420, duration: 260, easing: 'ease', fill: 'backwards' }); // once the name can be read
      $('#live').textContent = `${g.from} was your Secret Santa`; },
    pass: () => { S.trail = []; show('send'); },
    how: () => openSheet(`<h2>How Secret Santa works</h2><ol class="ss-how"><li><b>Place any order.</b> You’ll get a present with three treats inside.</li><li><b>Send one to a friend.</b> It’s free for both of you, or you can pay for something bigger.</li><li><b>It joins their next order</b> of ₹${TREAT_AT} or more, or any order if you paid. Once they place it, they find out it was you.</li></ol><button class="wide" data-act="close">Start shopping</button>`, 'How Secret Santa works'),
    mute: () => openSheet('<h2>Stop Secret Santa presents?</h2><p>In the real app, friends wouldn’t be able to send you any more, and they wouldn’t be told why. This prototype keeps them on.</p><button class="wide" data-act="close">Got it</button>', 'Stop presents'),
  };

  /* ---------- actions ---------- */
  const act = {
    ...santaActs,
    mapsize: () => { const s = $('#map').classList.toggle('small'); $('#map button').setAttribute('aria-label', s ? 'Make the map bigger' : 'Make the map smaller'); },
    tiplate: d => { setTip(S.order.tip === +d.n ? 0 : +d.n); $(`#tkTip [data-n="${d.n}"]`).focus({ preventScroll: true }); $('#live').textContent = S.order.tip ? `₹${S.order.tip} tip added` : 'Tip removed'; },
    tipother: () => { openSheet(`<h2>Choose a tip</h2><p>All of it goes to your delivery partner.</p><label class="amount">₹<input id="amt" type="text" inputmode="numeric" maxlength="3" autocomplete="off" aria-label="Amount in rupees" value="${S.order.tip || ''}"></label><p id="amtHint" role="status">Between ₹1 and ₹500</p><button class="wide" data-act="tipamount">Add tip</button>`, 'Choose a tip'); $('#amt').focus({ preventScroll: true }); },
    tipamount: () => { const v = $('#amt').value.trim(); if (!/^\d+$/.test(v) || +v < 1 || +v > 500) { $('#amtHint').textContent = 'Enter a whole number from 1 to 500'; $('#amt').focus(); return; } closeSheet(); setTip(+v); $('#tkTip [data-act=tipother]').focus({ preventScroll: true }); },
    unfold: () => { const b = $('#tkSay [aria-expanded]'), open = b.getAttribute('aria-expanded') === 'false'; b.setAttribute('aria-expanded', open); $('#tkNotes').hidden = !open; },
    latenote: d => { const n = S.order.notes, i = n.indexOf(d.id), at = $('#tkNotes .notes').scrollLeft; i < 0 ? n.push(d.id) : n.splice(i, 1); noteBox(); $('#tkNotes .notes').scrollLeft = at; $(`#tkNotes [data-id="${d.id}"]`).focus({ preventScroll: true }); },
    receipt: () => { const o = S.order, b = o.bill, row = (t, v) => `<div><span>${t}</span><span>${v}</span></div>`;
      openSheet(`<div class="tk-bill"><h2>Your order</h2><div class="tk-lines">${o.lines.map(([id, k]) => `<div class="line"><i>${im(id)}</i><div><h3>${P[id].name}</h3><small>${P[id].size}${k > 1 ? ` × ${k}` : ''}</small></div><b>₹${P[id].price * k}</b></div>`).join('')}${o.treat ? `<div class="line"><i><img class="pk" src="img/cut/${mine().t}.webp" alt=""></i><div><h3>${TREATS[mine().t][0]}</h3><small>From your Secret Santa</small></div><b class="free">${cost(mine().t) ? 'GIFT' : 'FREE'}</b></div>` : ''}${o.sent && cost(gifts[o.sent].t) ? `<div class="line"><i><img class="pk" src="img/cut/${gifts[o.sent].t}.webp" alt=""></i><div><h3>${TREATS[gifts[o.sent].t][0]}</h3><small>Your present for ${o.sent}</small></div><b>₹${cost(gifts[o.sent].t)}</b></div>` : ''}</div>
        <div class="bill">${row('Items total', '₹' + b.items)}${row('Delivery charge', b.fee ? '₹' + b.fee : `<s>₹${DELIVERY}</s><em>FREE</em>`)}${row('Handling charge', '₹' + HANDLING)}${o.gift ? row('Gift packaging', '₹' + GIFT) : ''}${o.tip ? row('Tip for your delivery partner', '₹' + o.tip) : ''}${o.give ? row('Feeding India donation', '₹' + o.give) : ''}${o.sent && cost(gifts[o.sent].t) ? row(`Present for ${o.sent}`, '₹' + cost(gifts[o.sent].t)) : ''}<div class="sum"><span>Grand total</span><span>₹${b.total}</span></div></div><p>${paid(o)}</p></div><button class="wide" data-act="close">Close</button>`, 'Your order'); },
    help: () => openSheet('<h2>Help isn’t set up here</h2><p>In the real app, you’d chat with Blinkit support about missing items, changes or refunds.</p><button class="wide" data-act="close">Got it</button>', 'Help with this order'),
    go: d => go(d.to), back, tab: d => { S.trail = []; show(d.to); }, close: closeSheet, place,
    cat: d => { S.cat = d.id; S.screen === 'list' ? draw.list() : go('list'); },
    santa: () => S.order ? go('track') : act.cat({ id: 'gifts' }),
    upload: () => openSheet('<h2>Printing isn’t set up here</h2><p>This page is only here to complete the menu. Nothing can be uploaded in the prototype.</p><button class="wide" data-act="close">Got it</button>', 'Print'),
    wallet: () => openSheet('<h2>Your wallet</h2><p>Balance ₹0. There’s nothing in here yet.</p><button class="wide" data-act="close">Close</button>', 'Wallet'),
    fav: d => { S.fav.has(d.id) ? S.fav.delete(d.id) : S.fav.add(d.id); document.querySelectorAll(`.fav[data-id="${d.id}"]`).forEach(b => b.setAttribute('aria-pressed', S.fav.has(d.id))); },
    inc: d => change(d.id, 1), dec: d => change(d.id, -1),
    usual: () => ['milk', 'bread', 'eggs', 'oranges'].forEach(i => S.cart.has(i) || change(i, 1)),
    product: d => { const p = P[d.id]; openSheet(`<div class="big">${im(p.id)}</div><h2>${p.name}</h2><p>${p.size}. ${p.desc}</p><div class="buy">${price(p)}${qty(p.id)}</div>`, p.name); },
    address: () => openSheet(`<h2 style="margin-bottom:8px">Where should we deliver?</h2><div role="radiogroup" aria-label="Address">${Object.entries(HOMES).map(([k, [n, a]]) => `<button class="opt" role="radio" aria-checked="${k === S.addr}" data-act="setaddr" data-id="${k}">${I.pin}<span><strong>${n}</strong><small>${a}</small></span></button>`).join('')}</div>`, 'Delivery address'),
    setaddr: d => { S.addr = d.id; closeSheet(); document.querySelectorAll('.addr span').forEach(s => { s.innerHTML = where(); }); if (S.screen === 'cart') draw.cart(); },
    paysheet: () => openSheet(`<h2 style="margin-bottom:8px">Pay using</h2><div role="radiogroup" aria-label="Payment method">${Object.entries(PAYS).map(([k, [t, d]]) => `<button class="opt" role="radio" aria-checked="${k === S.pay}" data-act="method" data-id="${k}">${I[k]}<span><strong>${t}</strong><small>${d}</small></span></button>`).join('')}</div>`, 'Payment method'),
    method: d => { S.pay = d.id; closeSheet(); draw.cart(); },
// checkout extras: redraw, then put focus back on the control that was pressed
    give: d => { S[d.id] = S[d.id] === +d.n ? 0 : +d.n; recart(`[data-act=give][data-id=${d.id}][data-n="${d.n}"]`); },
    note: d => { S.notes.has(d.id) ? S.notes.delete(d.id) : S.notes.add(d.id); recart(`[data-act=note][data-id=${d.id}]`); },
    gift: () => { S.gift = !S.gift; recart('[data-act=gift]'); },
    wish: d => { S.fav.add(d.id); S.cart.delete(d.id); syncAll(); draw.cart(); chrome(); document.querySelectorAll(`.fav[data-id="${d.id}"]`).forEach(b => b.setAttribute('aria-pressed', true)); $('#live').textContent = `${P[d.id].name} moved to your wishlist`; },
    custom: d => { const t = d.id === 'tip'; openSheet(`<h2>${t ? 'Choose a tip' : 'Choose a donation'}</h2><p>${t ? 'All of it goes to your delivery partner.' : 'It’s added to this order’s total.'}</p><label class="amount">₹<input id="amt" type="text" inputmode="numeric" maxlength="3" autocomplete="off" aria-label="Amount in rupees" value="${S[d.id] || ''}"></label><p id="amtHint" role="status">Between ₹1 and ₹500</p><button class="wide" data-act="amount" data-id="${d.id}">${t ? 'Add tip' : 'Add donation'}</button>`, t ? 'Custom tip' : 'Custom donation'); $('#amt').focus({ preventScroll: true }); },
    amount: d => { const v = $('#amt').value.trim(); if (!/^\d+$/.test(v) || +v < 1 || +v > 500) { $('#amtHint').textContent = 'Enter a whole number from 1 to 500'; $('#amt').focus(); return; } S[d.id] = +v; closeSheet(); recart(`[data-act=custom][data-id=${d.id}]`); },
    coupons: () => openSheet('<h2>No coupons yet</h2><p>Free delivery is applied for you.</p><button class="wide" data-act="close">Got it</button>', 'Coupons'),
    soon: d => { const [h, p] = { call: ['Santa can’t pick up right now', 'He keeps both hands on the handlebars. In the real app, this would call your delivery partner.'], safe: ['Delivery partner safety', 'In the real app, this explains how partners are kept safe. The short distance makes deliveries quick, so nobody has to speed.'], gst: ['GSTIN isn’t set up here', 'In the real app you’d add your business tax number. This prototype doesn’t collect it.'], voice: ['Voice notes aren’t recorded here', 'In the real app you’d hold to leave a message for your delivery partner.'], else: ['Ordering for someone else', 'In the real app you’d add their name and number. This prototype doesn’t collect personal details.'] }[d.id]; openSheet(`<h2>${h}</h2><p>${p}</p><button class="wide" data-act="close">Got it</button>`, h); },
    hometab: d => { S.tab = d.id; homeBody(); },
    // side menu: pick up the right phone and set up whatever that screen needs
    jump: d => {
      closeSheet(); be(d.who); const sample = (o = {}) => { const mineNow = S.cart; S.cart = new Map([['cake', 1], ['lights', 1], ['milk', 1]]); S.order = { at: Date.now(), n: 3, ...kept(), ...o }; S.cart = mineNow; S.last = '3 items, sample order'; };
      if (d.who !== 'Aditi') {
        const g = gifts[me] ??= { t: 'ginger', from: 'Aditi', clue: CLUES[0] };
        if (['lock', 'text'].includes(d.to)) { g.web = d.to === 'text'; g.stopped = false; } else if (d.to !== 'present') g.web = false;
        if (d.to === 'reveal') { g.state = 'ordered'; sample({ treat: true }); } else g.state = d.to === 'cart' ? 'opened' : 'sent';
        if (d.to === 'cart' && !count()) { S.cart.set('popcorn', 1).set('oranges', 1); syncAll(); }
      } else {
        if (d.to === 'cart' && !count()) { S.cart.set('cake', 1).set('lights', 1).set('milk', 2); syncAll(); }
        if (['done', 'track'].includes(d.to) && !S.order || d.to === 'send') sample();
        if (d.to === 'send') flow = {};
      }
      S.trail = ['home'];
      if (S.screen === d.to) { draw[d.to]?.(); if (d.to === 'track') tick(); chrome(); } else show(d.to);
    },
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) act[b.dataset.act](b.dataset); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') shutBook() || closeSheet(); });

  /* ---------- start ---------- */
  let scale = 1;
  const fit = () => { scale = Math.min(1, (innerHeight - 24) / 880, (innerWidth - 20) / 427); document.documentElement.style.setProperty('--s', scale); };
  addEventListener('resize', fit); fit();
  $('#clock').textContent = new Date().toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit' });
  $('#hat').innerHTML = ART.hatOnly; $('#splashGround').innerHTML = ART.skyline;
  draw.home(); S.screen = 'none';
  document.querySelectorAll('.screen').forEach(s => { s.inert = s.id !== 's-splash'; });
  S.screen = 'splash'; el('splash').classList.add('on');
  // start the hat drop only once the wordmark's font is in and the first frame is painted
  Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]).then(() => setTimeout(() => {
    if (S.screen !== 'splash' || el('splash').classList.contains('play')) return;
    el('splash').classList.add('play'); splashTimer = setTimeout(() => go('home'), 2600);
  }, 80));
  chrome();
})();
