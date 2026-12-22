/* ---------- data ---------- */
const COLORS = {
  Black:'#111111', Brown:'#6b4026', Cognac:'#9a4f1f', Tan:'#c08a57', White:'#f3f2ee', Cream:'#e9dfcc',
  Navy:'#1f2a44', Olive:'#5f5c3b', Orange:'#e2712b', Multi:'linear-gradient(135deg,#d65a4a,#e8b84a,#4a8fd6)'
};
const CATS = {
  sneakers:{name:'Sneakers', blurb:'Clean court styles, knit slip-ons and everyday runners.'},
  boots:{name:'Boots', blurb:'Chelseas, lace-ups and brogue boots built for cold weather and long days.'},
  loafers:{name:'Loafers', blurb:'Penny, bit and woven loafers that work from the office to the weekend.'},
  dress:{name:'Dress shoes', blurb:'Oxfords, derbies and wingtips for suits, weddings and big days.'},
  sandals:{name:'Sandals & slides', blurb:'Slides and sport sandals for the pool, the beach and the city.'}
};
const P = [
  {id:'sn1',cat:'sneakers',name:'Volt Runner',price:120,colors:['White','Orange'],tag:'New'},
  {id:'sn2',cat:'sneakers',name:'Court Classic',price:95,colors:['White','Cream'],tag:'Best seller'},
  {id:'sn4',cat:'sneakers',name:'Mesa Low Sneaker',price:110,colors:['White','Tan']},
  {id:'sn6',cat:'sneakers',name:'Flow Knit Slip-On',price:85,sale:65,colors:['Olive','Black']},
  {id:'bo1',cat:'boots',name:'Harlan Lace-Up Boot',price:185,colors:['Black','Brown'],tag:'Best seller'},
  {id:'bo2',cat:'boots',name:'Arlo Suede Chelsea',price:165,colors:['Tan','Black'],tag:'New'},
  {id:'bo3',cat:'boots',name:'Ridge Trail Boot',price:175,colors:['Olive','Brown']},
  {id:'bo4',cat:'boots',name:'Wexford Brogue Boot',price:210,colors:['Cognac'],tag:'Best seller'},
  {id:'bo6',cat:'boots',name:'Ranger Work Boot',price:160,sale:120,colors:['Brown']},
  {id:'lo1',cat:'loafers',name:'Milan Penny Loafer',price:140,colors:['Black','Brown'],tag:'Best seller'},
  {id:'lo2',cat:'loafers',name:'Velvet Smoking Slipper',price:150,colors:['Black'],tag:'New'},
  {id:'lo3',cat:'loafers',name:'Riviera Woven Loafer',price:135,colors:['Black','Tan']},
  {id:'lo4',cat:'loafers',name:'Siena Horsebit Loafer',price:160,colors:['Cognac','Black'],tag:'Best seller'},
  {id:'lo5',cat:'loafers',name:'Capri Suede Bit Loafer',price:155,colors:['Tan'],tag:'New'},
  {id:'lo6',cat:'loafers',name:'Hudson Penny Loafer',price:145,colors:['Brown','Black']},
  {id:'lo7',cat:'loafers',name:'Soho Suede Driver',price:120,sale:89,colors:['Tan','Navy']},
  {id:'dr1',cat:'dress',name:'Kingsley Oxford',price:175,colors:['Cognac','Black'],tag:'Best seller'},
  {id:'dr2',cat:'dress',name:'Marlow Derby',price:150,colors:['Navy','Black']},
  {id:'dr3',cat:'dress',name:'Ashford Wingtip',price:190,colors:['Brown'],tag:'New'},
  {id:'dr4',cat:'dress',name:'Belmont Wingtip Oxford',price:185,colors:['Tan','Brown']},
  {id:'dr5',cat:'dress',name:'Carter Cap-Toe',price:165,colors:['Brown','Black']},
  {id:'dr6',cat:'dress',name:'Ellis Plain-Toe Derby',price:155,sale:115,colors:['Brown']},
  {id:'dr7',cat:'dress',name:'Preston Derby',price:160,colors:['Cognac','Brown']},
  {id:'sl1',cat:'sandals',name:'Coast Strap Slide',price:65,colors:['Black'],tag:'New'},
  {id:'sl3',cat:'sandals',name:'Pool Slide',price:45,colors:['Black','White'],tag:'Best seller'},
  {id:'sl5',cat:'sandals',name:'Harbor Sport Sandal',price:70,colors:['White','Orange']},
  {id:'sl6',cat:'sandals',name:'Tulum Woven Slide',price:80,sale:59,colors:['Multi']}
];
const byId = Object.fromEntries(P.map(p => [p.id, p]));
const SIZES = ['7','7.5','8','8.5','9','9.5','10','10.5','11','11.5','12','13'];
const EDITS = {
  all:{name:"Men's shoes",blurb:'Every style in the shop, from sneakers to wingtips.',f:()=>true},
  new:{name:'New arrivals',blurb:'The latest pairs to land this season.',f:p=>p.tag==='New'},
  best:{name:'Best sellers',blurb:'The pairs customers come back for.',f:p=>p.tag==='Best seller'},
  sale:{name:'Sale',blurb:'Up to 30% off selected styles while sizes last.',f:p=>p.sale},
  brown:{name:'The brown edit',blurb:'Cognac, tan and chocolate leathers that go with everything.',f:p=>p.colors.some(c=>['Brown','Cognac','Tan'].includes(c))},
  black:{name:'All black',blurb:'Black shoes for every dress code.',f:p=>p.colors.includes('Black')}
};
for (const k in CATS) EDITS[k] = {name:CATS[k].name, blurb:CATS[k].blurb, f:p=>p.cat===k};
const PROMOS = [
  'Free shipping on orders over $150',
  'Winter sale: up to 30% off selected boots and loafers',
  'Free returns within 30 days',
  'New arrivals every Friday. Join the list for first access'
];

/* ---------- helpers ---------- */
const $ = id => document.getElementById(id);
const money = n => '$' + n.toFixed(2).replace(/\.00$/, '');
const money2 = n => '$' + n.toFixed(2);
const img = p => `img/${p.id}.jpg`;
const cost = p => p.sale || p.price;
const store = {
  get(k, d){ try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
let cart = store.get('shoelo-cart', []).filter(l => byId[l.id]);
let wish = store.get('shoelo-wish', []).filter(id => byId[id]);
const soldOut = (p, s) => (p.id.charCodeAt(2) + SIZES.indexOf(s) * 7) % 11 === 0;
const icon = {
  heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>'
};

function toast(msg){
  const t = $('toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 2400);
}

/* ---------- product card ---------- */
function priceHTML(p){
  return p.sale ? `<span class="now">${money(p.sale)}</span><s>${money(p.price)}</s>` : money(p.price);
}
function card(p){
  const on = wish.includes(p.id);
  const badge = p.sale ? `<span class="badge sale">${Math.round((1 - p.sale / p.price) * 100)}% off</span>` : p.tag ? `<span class="badge">${p.tag}</span>` : '';
  return `<article class="card">
    <a class="card-img" href="#p-${p.id}">${badge}<img src="${img(p)}" alt="${p.name}" loading="lazy"></a>
    <button class="heart ${on ? 'on' : ''}" data-wish="${p.id}" aria-label="${on ? 'Remove from' : 'Add to'} wishlist" aria-pressed="${on}">${icon.heart}</button>
    <button class="quick" data-quick="${p.id}">Quick add, size 10</button>
    <div class="card-info">
      <a href="#p-${p.id}"><h3>${p.name}</h3></a>
      <div class="cat-name">${CATS[p.cat].name}</div>
      <div class="price">${priceHTML(p)}</div>
      <div class="swatches">${p.colors.map(c => `<span class="sw" style="background:${COLORS[c]}" title="${c}"></span>`).join('')}<small>${p.colors.length > 1 ? p.colors.length + ' colours' : p.colors[0]}</small></div>
    </div>
  </article>`;
}
function rail(id, list){
  return `<div class="rail-wrap"><div class="rail" id="${id}" tabindex="0" aria-label="Products, scroll sideways">${list.map(card).join('')}</div></div>`;
}
function railBtns(id){
  return `<div class="rail-btns"><button data-rail="${id}" data-dir="-1" aria-label="Previous products">&#8592;</button><button data-rail="${id}" data-dir="1" aria-label="Next products">&#8594;</button></div>`;
}

/* ---------- home ---------- */
function renderHome(){
  const catTiles = [
    ['sneakers','sn2'],['boots','bo2'],['loafers','lo4'],['dress','dr1'],['sandals','sl1']
  ].map(([k, i]) => `<a class="cat" href="#shop-${k}"><div class="cat-img"><img src="img/${i}.jpg" alt="${CATS[k].name}" loading="lazy"></div><b>${CATS[k].name}</b><span>${P.filter(p => p.cat === k).length} styles</span></a>`).join('');
  const colorTiles = [
    ['brown','Brown leather','lo6',COLORS.Brown],['black','All black','lo1',COLORS.Black],
    ['sale','Suede on sale','lo7',COLORS.Tan],['new','Fresh whites','sn4',COLORS.White]
  ].map(([k, n, i, c]) => `<a class="color" href="#shop-${k}"><div><img src="img/${i}.jpg" alt="${n}" loading="lazy"></div><b><i style="background:${c};box-shadow:inset 0 0 0 1px rgba(0,0,0,.2)"></i>${n}</b></a>`).join('');

  $('view-home').innerHTML = `
  <div class="hero">
    <div class="hero-pic"><img src="img/he3.jpg" alt="Man in a camel overcoat and brown leather shoes walking down stone steps"></div>
    <div class="hero-copy">
      <p class="kick">New season, new pairs</p>
      <h1>Built for the city, made to last</h1>
      <p>Leather boots, polished loafers and clean sneakers, cut in Italian-style lasts and finished by hand.</p>
      <div class="ctas"><a class="btn" href="#shop-new">Shop new arrivals</a><a class="btn ghost" href="#auctions">See live auctions</a></div>
    </div>
  </div>

  <div class="sec">
    <div class="sec-head"><h2>Shop by category</h2><a href="#shop-all">Shop all men's</a></div>
    <div class="cats">${catTiles}</div>
  </div>

  <div class="sec">
    <div class="sec-head"><h2>New arrivals</h2>${railBtns('railNew')}</div>
    ${rail('railNew', P.filter(p => p.tag === 'New'))}
  </div>

  ${Auctions.homeHTML()}

  <div class="sec">
    <div class="split">
      <a class="tile" href="#shop-loafers"><img src="img/he5.jpg" alt="Man in a three-piece suit and brown loafers leaning on a shop front" loading="lazy"><div><h3>Loafers</h3><span>Shop loafers</span></div></a>
      <a class="tile" href="#shop-sneakers"><img src="img/he2.jpg" alt="Man in a white polo and red sneakers sitting on a ledge" loading="lazy"><div><h3>Sneakers</h3><span>Shop sneakers</span></div></a>
    </div>
  </div>

  <div class="edit">
    <div class="edit-pic"><img src="img/he6.jpg" alt="Man in a black overcoat walking through a stone courtyard" loading="lazy"></div>
    <div class="edit-copy">
      <h2>The dark-weather edit</h2>
      <p>Black leather, rubber soles and weatherproof suede for the cold months. Ready for rain, built for the commute.</p>
      <div class="ctas"><a class="btn light" href="#shop-black">Shop all black</a></div>
    </div>
  </div>

  <div class="sec">
    <div class="sec-head"><h2>Shop the colour edit</h2></div>
    <div class="colors">${colorTiles}</div>
  </div>

  <div class="sec">
    <div class="sec-head"><h2>Best sellers</h2>${railBtns('railBest')}</div>
    ${rail('railBest', P.filter(p => p.tag === 'Best seller'))}
  </div>`;
}

/* ---------- shop ---------- */
let F = {};
function resetFilters(){ F = {sizes:new Set(), colors:new Set(), price:'', cats:new Set(), sort:'feat'}; }
function renderShop(key){
  const e = EDITS[key] || EDITS.all;
  const base = P.filter(e.f);
  const colors = [...new Set(base.flatMap(p => p.colors))];
  const catList = Object.keys(CATS).filter(k => base.some(p => p.cat === k));
  const chips = ['all', ...Object.keys(CATS), 'sale'].map(k => `<a class="chip ${k === key ? 'on' : ''}" href="#shop-${k}">${EDITS[k].name === "Men's shoes" ? 'All' : EDITS[k].name}</a>`).join('');
  $('view-shop').innerHTML = `
  <div class="shop-hero"><div class="shop-hero-in">
    <div class="crumbs"><a href="#home">Men</a> / ${e.name}</div>
    <h1>${e.name}</h1><p>${e.blurb}</p>
    <div class="chips">${chips}</div>
  </div></div>
  <div class="shop">
    <aside class="filters" id="filters" aria-label="Filters">
      ${catList.length > 1 ? `<fieldset><legend>Category</legend>${catList.map(k => `<label><input type="checkbox" data-f="cats" value="${k}"> ${CATS[k].name}</label>`).join('')}</fieldset>` : ''}
      <fieldset><legend>Size (US)</legend><div class="sizes">${SIZES.map(s => `<button type="button" data-f="sizes" value="${s}" aria-pressed="false">${s}</button>`).join('')}</div></fieldset>
      <fieldset><legend>Colour</legend><div class="dots">${colors.map(c => `<button type="button" data-f="colors" value="${c}" title="${c}" aria-label="${c}" aria-pressed="false" style="background:${COLORS[c]}"></button>`).join('')}</div></fieldset>
      <fieldset><legend>Price</legend>
        ${[['','Any price'],['0-100','Under $100'],['100-150','$100 to $150'],['150-999','$150 and up']].map(([v, l]) => `<label><input type="radio" name="price" data-f="price" value="${v}" ${v === '' ? 'checked' : ''}> ${l}</label>`).join('')}
      </fieldset>
      <button class="clear" id="clearF" type="button">Clear all filters</button>
    </aside>
    <div>
      <div class="bar">
        <button class="btn ghost filter-toggle" id="filterToggle" type="button" aria-expanded="false">Filters</button>
        <span id="resCount"></span>
        <label class="sr" for="sortSel">Sort by</label>
        <select id="sortSel">
          <option value="feat">Sort: Featured</option>
          <option value="new">Newest</option>
          <option value="lo">Price, low to high</option>
          <option value="hi">Price, high to low</option>
        </select>
      </div>
      <div class="grid" id="grid"></div>
    </div>
  </div>`;
  const draw = () => {
    let list = base.filter(p =>
      (!F.cats.size || F.cats.has(p.cat)) &&
      (!F.colors.size || p.colors.some(c => F.colors.has(c))) &&
      (!F.sizes.size || [...F.sizes].some(s => !soldOut(p, s))) &&
      (!F.price || (([a, b]) => cost(p) >= a && cost(p) < b)(F.price.split('-').map(Number))));
    if (F.sort === 'lo') list = [...list].sort((a, b) => cost(a) - cost(b));
    if (F.sort === 'hi') list = [...list].sort((a, b) => cost(b) - cost(a));
    if (F.sort === 'new') list = [...list].sort((a, b) => (b.tag === 'New') - (a.tag === 'New'));
    $('resCount').textContent = `${list.length} ${list.length === 1 ? 'style' : 'styles'}`;
    $('grid').innerHTML = list.length ? list.map(card).join('') : `<p class="empty">No styles match those filters. <button class="clear" type="button" data-clear>Clear filters</button></p>`;
  };
  const filters = $('filters');
  filters.addEventListener('click', ev => {
    const b = ev.target.closest('button[data-f]'); if (!b) return;
    const set = F[b.dataset.f]; set.has(b.value) ? set.delete(b.value) : set.add(b.value);
    b.classList.toggle('on'); b.setAttribute('aria-pressed', b.classList.contains('on'));
    draw();
  });
  filters.addEventListener('change', ev => {
    const i = ev.target; if (!i.dataset.f) return;
    if (i.dataset.f === 'price') F.price = i.value;
    else i.checked ? F[i.dataset.f].add(i.value) : F[i.dataset.f].delete(i.value);
    draw();
  });
  const clear = () => { resetFilters(); renderShop(key); };
  $('clearF').onclick = clear;
  $('grid').addEventListener('click', ev => { if (ev.target.closest('[data-clear]')) clear(); });
  $('sortSel').value = F.sort;
  $('sortSel').onchange = ev => { F.sort = ev.target.value; draw(); };
  $('filterToggle').onclick = ev => {
    const open = filters.classList.toggle('open'); ev.target.setAttribute('aria-expanded', open);
  };
  draw();
}

/* ---------- product page ---------- */
function renderProduct(id){
  const p = byId[id]; if (!p) return renderHome();
  let color = p.colors[0], size = '';
  const related = P.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
  const on = wish.includes(p.id);
  $('view-product').innerHTML = `
  <div class="pdp">
    <div class="gallery">
      <div class="g"><img src="${img(p)}" alt="${p.name}"></div>
      <div class="g"><img src="${img(p)}" alt="${p.name}, detail of the upper" style="transform:scale(1.7);object-position:35% 45%"></div>
      <div class="g"><img src="${img(p)}" alt="${p.name}, detail of the sole" style="transform:scale(1.7);object-position:70% 75%"></div>
    </div>
    <div class="buy">
      <div class="crumbs"><a href="#home">Men</a> / <a href="#shop-${p.cat}">${CATS[p.cat].name}</a></div>
      ${p.tag ? `<span class="chip on" style="min-height:28px;padding:0 10px;font-size:13px">${p.tag}</span>` : ''}
      <h1>${p.name}</h1>
      <div class="price">${priceHTML(p)}</div>
      <div class="lbl"><span>Colour: <span id="pdColor">${color}</span></span></div>
      <div class="color-pick">${p.colors.map((c, i) => `<button type="button" data-color="${c}" class="${i ? '' : 'on'}" aria-label="${c}" aria-pressed="${!i}" style="background:${COLORS[c]}"></button>`).join('')}</div>
      <div class="lbl"><span>Size (US): <span id="pdSize">Select a size</span></span><a href="#p-${p.id}" id="sizeGuide">Size guide</a></div>
      <div class="size-pick">${SIZES.map(s => `<button type="button" data-size="${s}" aria-pressed="false" ${soldOut(p, s) ? 'disabled aria-label="Size ' + s + ', sold out"' : ''}>${s}</button>`).join('')}</div>
      <p class="size-err" id="sizeErr" hidden>Please choose a size.</p>
      <div class="buy-row">
        <button class="btn" id="addBtn" type="button">Add to bag, ${money(cost(p))}</button>
        <button class="heart ${on ? 'on' : ''}" data-wish="${p.id}" aria-label="${on ? 'Remove from' : 'Add to'} wishlist" aria-pressed="${on}">${icon.heart}</button>
      </div>
      <div class="ship-note"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>Free shipping over $150 and free 30-day returns</div>
      <div class="acc">
        <details open><summary>Details</summary><p>${detail(p)}</p></details>
        <details><summary>Materials and care</summary><ul><li>Upper: ${p.cat === 'sneakers' ? 'leather and textile' : p.cat === 'sandals' ? 'moulded rubber and synthetic' : 'full-grain leather or suede'}</li><li>Lining: ${p.cat === 'sandals' ? 'none' : 'leather'}</li><li>Sole: ${p.cat === 'dress' ? 'leather with rubber heel cap' : 'rubber'}</li><li>Wipe clean; use a suede brush on suede.</li></ul></details>
        <details id="sizeDetails"><summary>Size and fit</summary><p>True to size. Between sizes? Go half a size down in loafers and half a size up in boots.</p></details>
        <details><summary>Shipping and returns</summary><p>Standard shipping is free over $150 and takes 3 to 5 business days. Express takes 1 to 2. Return unworn pairs within 30 days for free.</p></details>
      </div>
    </div>
  </div>
  <div class="sec">
    <div class="sec-head"><h2>You may also like</h2><a href="#shop-${p.cat}">Shop all ${CATS[p.cat].name.toLowerCase()}</a></div>
    <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">${related.map(card).join('')}</div>
  </div>`;
  const v = $('view-product');
  v.querySelector('.color-pick').onclick = ev => {
    const b = ev.target.closest('button'); if (!b) return;
    v.querySelectorAll('.color-pick button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    color = b.dataset.color; $('pdColor').textContent = color;
  };
  v.querySelector('.size-pick').onclick = ev => {
    const b = ev.target.closest('button'); if (!b || b.disabled) return;
    v.querySelectorAll('.size-pick button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    size = b.dataset.size; $('pdSize').textContent = size; $('sizeErr').hidden = true;
  };
  $('sizeGuide').onclick = ev => { ev.preventDefault(); const d = $('sizeDetails'); d.open = true; d.scrollIntoView({block:'center'}); };
  $('addBtn').onclick = () => {
    if (!size) { $('sizeErr').hidden = false; return; }
    addToCart(p.id, size, color); openCart();
  };
}
function detail(p){
  const d = {
    sneakers:'A low-profile sneaker with a padded collar, cushioned insole and grippy cupsole. Easy with denim, chinos or tailoring.',
    boots:'A sturdy boot on a stacked heel with a weather-ready rubber sole. Breaks in quickly and only gets better with wear.',
    loafers:'An unlined slip-on with a flexible sole, made to be worn with or without socks from spring through autumn.',
    dress:'Built on a sleek last with a Goodyear-style welt, so the sole can be replaced. Pairs with suits and sharp separates.',
    sandals:'A cushioned footbed with a contoured arch, quick-drying straps and a non-slip outsole.'
  };
  return d[p.cat];
}

/* ---------- wishlist ---------- */
function renderWishlist(){
  const list = wish.map(id => byId[id]);
  $('view-wishlist').innerHTML = `
  <div class="shop-hero"><div class="shop-hero-in"><div class="crumbs"><a href="#home">Men</a> / Wishlist</div><h1>Your wishlist</h1><p>${list.length ? `${list.length} saved ${list.length === 1 ? 'style' : 'styles'}. Saved on this device only.` : 'Tap the heart on any style to save it here.'}</p></div></div>
  <div class="sec" style="padding-top:28px">${list.length ? `<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">${list.map(card).join('')}</div>` : `<div class="empty"><a class="btn" href="#shop-best">Shop best sellers</a></div>`}</div>`;
}
function toggleWish(id){
  const i = wish.indexOf(id);
  i < 0 ? wish.push(id) : wish.splice(i, 1);
  store.set('shoelo-wish', wish);
  document.querySelectorAll(`[data-wish="${id}"]`).forEach(b => {
    const on = i < 0; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    b.setAttribute('aria-label', (on ? 'Remove from' : 'Add to') + ' wishlist');
  });
  toast(i < 0 ? `${byId[id].name} saved to your wishlist` : `${byId[id].name} removed from your wishlist`);
  counts();
  if (location.hash === '#wishlist') renderWishlist();
}

/* ---------- cart ---------- */
const FREE = 150;
const lineCost = l => l.price ?? cost(byId[l.id]); // auction wins keep their winning price
const sub = () => cart.reduce((s, l) => s + lineCost(l) * l.qty, 0);
const qtyTotal = () => cart.reduce((s, l) => s + l.qty, 0);
function addToCart(id, size, color){
  const l = cart.find(x => !x.auc && x.id === id && x.size === size && x.color === color);
  l ? l.qty++ : cart.push({id, size, color, qty:1});
  saveCart();
  toast(`${byId[id].name}, size ${size}, added to your bag`);
}
function saveCart(){ store.set('shoelo-cart', cart); counts(); drawCart(); if (location.hash === '#checkout') drawSummary(); }
function counts(){
  const c = qtyTotal(), w = wish.length;
  $('cartCount').textContent = c; $('cartCount').hidden = !c;
  $('wishCount').textContent = w; $('wishCount').hidden = !w;
}
function lineHTML(l, i, compact){
  const p = byId[l.id];
  return `<div class="line">
    <a href="#p-${p.id}"><img src="${img(p)}" alt="${p.name}"></a>
    <div>
      <h4>${p.name}</h4><small>${l.auc ? 'Auction win · ' : ''}${l.color} · Size ${l.size}${compact ? ' · Qty ' + l.qty : ''}</small>
      ${compact ? '' : `<div class="line-row">
        ${l.auc ? '<span></span>' : `<div class="qty"><button data-q="${i}" data-d="-1" aria-label="Decrease quantity">&minus;</button><span>${l.qty}</span><button data-q="${i}" data-d="1" aria-label="Increase quantity">+</button></div>`}
        <b>${money2(lineCost(l) * l.qty)}</b></div>
        <button class="rm" data-rm="${i}">Remove</button>`}
    </div>
    ${compact ? `<b>${money2(lineCost(l) * l.qty)}</b>` : ''}
  </div>`;
}
function drawCart(){
  const s = sub(), n = qtyTotal();
  $('cartItemsLabel').textContent = n ? `(${n})` : '';
  $('shipBar').innerHTML = s >= FREE ? `<b>You've unlocked free shipping.</b><div class="meter"><i style="width:100%"></i></div>` :
    `You're <b>${money2(FREE - s)}</b> away from free shipping<div class="meter"><i style="width:${Math.min(100, s / FREE * 100)}%"></i></div>`;
  $('cartBody').innerHTML = cart.length ? cart.map((l, i) => lineHTML(l, i)).join('') :
    `<div class="drawer-empty"><p>Your bag is empty.</p><a class="btn" href="#shop-new" data-close>Shop new arrivals</a></div>`;
  $('cartFoot').innerHTML = cart.length ? `<div class="tot"><span>Subtotal</span><span>${money2(s)}</span></div><p>Shipping and taxes are worked out at checkout.</p><a class="btn block" href="#checkout" data-close>Checkout</a>` : '';
}
$('cartBody').addEventListener('click', ev => {
  const q = ev.target.closest('[data-q]'), r = ev.target.closest('[data-rm]');
  if (q) { const l = cart[+q.dataset.q]; l.qty += +q.dataset.d; if (l.qty < 1) cart.splice(+q.dataset.q, 1); saveCart(); }
  if (r) { cart.splice(+r.dataset.rm, 1); saveCart(); }
});

/* overlays */
let lastFocus;
function overlay(el, open){
  el.classList.toggle('open', open); el.setAttribute('aria-hidden', !open);
  $('scrim').hidden = !open;
  document.body.style.overflow = open ? 'hidden' : '';
}
function openCart(){ lastFocus = document.activeElement; closeNav(); overlay($('cart'), true); $('cartClose').focus(); }
function closeCart(){ overlay($('cart'), false); lastFocus?.focus?.(); }
function openNav(){ $('nav').classList.add('open'); $('burger').setAttribute('aria-expanded', true); $('scrim').hidden = false; }
function closeNav(){ $('nav').classList.remove('open'); $('burger').setAttribute('aria-expanded', false); if (!$('cart').classList.contains('open')) $('scrim').hidden = true; }
$('cartBtn').onclick = openCart;
$('cartClose').onclick = closeCart;
$('cart').addEventListener('click', ev => { if (ev.target.closest('[data-close]')) closeCart(); });
$('burger').onclick = () => $('nav').classList.contains('open') ? closeNav() : openNav();
$('nav').addEventListener('click', ev => { if (ev.target.closest('a')) closeNav(); });
$('scrim').onclick = () => { closeCart(); closeNav(); };

/* search */
function openSearch(){ $('search').hidden = false; $('searchInput').value = ''; drawSearch(); $('searchInput').focus(); }
function closeSearch(){ $('search').hidden = true; }
function drawSearch(){
  const q = $('searchInput').value.trim().toLowerCase();
  const list = q ? P.filter(p => (p.name + ' ' + CATS[p.cat].name + ' ' + p.colors.join(' ')).toLowerCase().includes(q)) : P.filter(p => p.tag === 'Best seller');
  $('searchRes').innerHTML = (q ? `<p>${list.length} results for “${q.replace(/[&<>"']/g, '')}”</p>` : '<p>Popular right now</p>') +
    list.map(p => `<a href="#p-${p.id}"><img src="${img(p)}" alt="" loading="lazy">${p.name}<br><b>${priceHTML(p)}</b></a>`).join('');
}
$('searchBtn').onclick = openSearch;
$('searchClose').onclick = closeSearch;
$('searchInput').oninput = drawSearch;
$('searchRes').addEventListener('click', ev => { if (ev.target.closest('a')) closeSearch(); });
addEventListener('keydown', ev => {
  if (ev.key !== 'Escape') return;
  closeSearch(); closeNav(); if ($('cart').classList.contains('open')) closeCart();
});

/* global clicks: wishlist, quick add, rails */
document.addEventListener('click', ev => {
  const w = ev.target.closest('[data-wish]'); if (w) { ev.preventDefault(); toggleWish(w.dataset.wish); return; }
  const qa = ev.target.closest('[data-quick]'); if (qa) {
    const p = byId[qa.dataset.quick];
    if (soldOut(p, '10')) { location.hash = 'p-' + p.id; return; }
    addToCart(p.id, '10', p.colors[0]); openCart(); return;
  }
  const r = ev.target.closest('[data-rail]'); if (r) {
    const el = $(r.dataset.rail); el.scrollBy({left: +r.dataset.dir * el.clientWidth * 0.8, behavior:'smooth'});
  }
});
document.addEventListener('keydown', ev => {
  const el = ev.target.closest?.('.rail'); if (!el) return;
  if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') { ev.preventDefault(); el.scrollBy({left:(ev.key === 'ArrowRight' ? 1 : -1) * el.clientWidth * 0.8, behavior:'smooth'}); }
});

/* ---------- checkout ---------- */
function shipCost(){ return $('shipExp').checked ? 18 : sub() >= FREE ? 0 : 8; }
function drawSummary(){
  const s = sub(), sh = shipCost(), tax = Math.round(s * 0.08 * 100) / 100;
  $('shipStdPrice').textContent = s >= FREE ? 'Free' : '$8.00';
  $('coSummary').innerHTML = `<h2>Order summary</h2>
    ${cart.length ? cart.map((l, i) => lineHTML(l, i, true)).join('') : '<p>Your bag is empty. <a href="#shop-all">Keep shopping</a></p>'}
    <div style="margin-top:12px">
    <div class="sum-row"><span>Subtotal</span><span>${money2(s)}</span></div>
    <div class="sum-row"><span>Shipping</span><span>${sh ? money2(sh) : 'Free'}</span></div>
    <div class="sum-row"><span>Estimated tax (8%)</span><span>${money2(tax)}</span></div>
    <div class="sum-row big"><span>Total</span><span>${money2(s + sh + tax)}</span></div></div>`;
  $('checkoutForm').querySelector('button[type=submit]').disabled = !cart.length;
}
$('shipStd').onchange = $('shipExp').onchange = drawSummary;
$('checkoutForm').addEventListener('submit', ev => {
  ev.preventDefault();
  const f = ev.target; let ok = true;
  f.querySelectorAll('input[required]').forEach(i => {
    const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value));
    i.classList.toggle('bad', bad); if (bad) ok = false;
  });
  $('coErr').hidden = ok;
  if (!ok) { f.querySelector('.bad')?.focus(); return; }
  const no = 'SH-' + (10000 + Math.floor(Math.random() * 90000));
  $('thanksText').textContent = `Order number ${no}, ${qtyTotal()} ${qtyTotal() === 1 ? 'item' : 'items'}. In the live store a confirmation email would go to ${$('coEmail').value} now.`;
  cart = []; saveCart(); f.reset(); drawSummary();
  location.hash = 'thanks';
});
$('checkoutForm').addEventListener('input', ev => ev.target.classList.remove('bad'));

/* newsletter + promo */
$('newsForm').addEventListener('submit', ev => {
  ev.preventDefault();
  if (!/^\S+@\S+\.\S+$/.test($('newsEmail').value)) { $('newsEmail').focus(); return; }
  $('newsMsg').hidden = false; ev.target.reset();
});
let pi = 0;
const promo = d => { pi = (pi + d + PROMOS.length) % PROMOS.length; $('promoText').textContent = PROMOS[pi]; };
$('promoPrev').onclick = () => promo(-1);
$('promoNext').onclick = () => promo(1);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(() => promo(1), 5000);

/* ---------- router ---------- */
function route(){
  const h = location.hash.slice(1) || 'home';
  let view = 'home';
  if (h.startsWith('shop-')) { view = 'shop'; resetFilters(); renderShop(h.slice(5)); }
  else if (h.startsWith('p-') && byId[h.slice(2)]) { view = 'product'; renderProduct(h.slice(2)); }
  else if (h === 'auctions') { view = 'auctions'; Auctions.renderList(); }
  else if (h.startsWith('a-') && Auctions.has(h.slice(2))) { view = 'auction'; Auctions.renderOne(h.slice(2)); }
  else if (h === 'wishlist') { view = 'wishlist'; renderWishlist(); }
  else if (h === 'checkout') { view = 'checkout'; drawSummary(); }
  else if (h === 'thanks') view = 'thanks';
  else renderHome();
  document.querySelectorAll('.view').forEach(v => v.hidden = v.id !== 'view-' + view);
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + h));
  document.title = ({shop:(EDITS[h.slice(5)] || EDITS.all).name + ' | ', product:(byId[h.slice(2)]?.name || '') + ' | ', checkout:'Checkout | ', wishlist:'Wishlist | ', auctions:'Auctions | ', auction:view === 'auction' ? 'Auction: ' + Auctions.name(h.slice(2)) + ' | ' : ''}[view] || '') + "Shoelo men's shoes";
  closeNav(); closeSearch();
  scrollTo(0, 0);
}
addEventListener('hashchange', route);
counts(); drawCart(); route();
