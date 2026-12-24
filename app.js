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
const COND = {
  new:{name:'Brand new', key:'brandnew', title:'Never worn', blurb:'Unworn and in the original box, with every tag still on.', note:'Unworn, in the original box.'},
  preloved:{name:'Pre-loved', key:'preloved', title:'Gently used', blurb:'Worn before, then cleaned, checked and graded. The best value on the site.', note:'Worn before. Cleaned and checked, with light signs of wear.'},
  leftover:{name:'Factory leftover', key:'leftover', title:'New, no box', blurb:'Extra pairs from the factory run. Never worn, they just come without the box.', note:'Never worn. Comes without the original box.'},
  return:{name:'Store return', key:'return', title:'Like new', blurb:'Sent back to a shop after little or no wear, then inspected and cleaned.', note:'Returned to a shop after little or no wear. Inspected and cleaned.'}
};
const condBadge = c => `<span class="cond ${c}">${COND[c].name}</span>`;
const P = [
  {id:'sn1',cond:'new',cat:'sneakers',name:'Volt Runner',price:14500,colors:['White','Orange'],tag:'Best seller'},
  {id:'sn2',cond:'return',cat:'sneakers',name:'Court Classic',price:7500,colors:['White','Cream'],tag:'Best seller'},
  {id:'sn4',cond:'new',cat:'sneakers',name:'Mesa Low Sneaker',price:13500,colors:['White','Tan'],tag:'Best seller'},
  {id:'sn6',cond:'leftover',cat:'sneakers',name:'Flow Knit Slip-On',price:8500,sale:6500,colors:['Olive','Black'],tag:'New'},
  {id:'bo1',cond:'new',cat:'boots',name:'Harlan Lace-Up Boot',price:21500,colors:['Black','Brown'],tag:'Best seller'},
  {id:'bo2',cond:'return',cat:'boots',name:'Arlo Suede Chelsea',price:12000,colors:['Tan','Black'],tag:'Best seller'},
  {id:'bo3',cond:'preloved',cat:'boots',name:'Ridge Trail Boot',price:8000,colors:['Olive','Brown']},
  {id:'bo4',cond:'new',cat:'boots',name:'Wexford Brogue Boot',price:25000,colors:['Cognac'],tag:'Best seller'},
  {id:'bo6',cond:'preloved',cat:'boots',name:'Ranger Work Boot',price:6000,sale:4500,colors:['Brown']},
  {id:'lo1',cond:'new',cat:'loafers',name:'Milan Penny Loafer',price:16500,colors:['Black','Brown'],tag:'Best seller'},
  {id:'lo2',cond:'new',cat:'loafers',name:'Velvet Smoking Slipper',price:17500,colors:['Black'],tag:'New'},
  {id:'lo3',cond:'leftover',cat:'loafers',name:'Riviera Woven Loafer',price:11000,colors:['Black','Tan']},
  {id:'lo4',cond:'new',cat:'loafers',name:'Siena Horsebit Loafer',price:18500,colors:['Cognac','Black'],tag:'Best seller'},
  {id:'lo5',cond:'new',cat:'loafers',name:'Capri Suede Bit Loafer',price:18000,colors:['Tan'],tag:'New'},
  {id:'lo6',cond:'return',cat:'loafers',name:'Hudson Penny Loafer',price:10000,colors:['Brown','Black']},
  {id:'lo7',cond:'preloved',cat:'loafers',name:'Soho Suede Driver',price:2500,sale:1500,colors:['Tan','Navy']},
  {id:'dr1',cond:'new',cat:'dress',name:'Kingsley Oxford',price:20500,colors:['Cognac','Black'],tag:'Best seller'},
  {id:'dr2',cond:'return',cat:'dress',name:'Marlow Derby',price:10500,colors:['Navy','Black']},
  {id:'dr3',cond:'new',cat:'dress',name:'Ashford Wingtip',price:22500,colors:['Brown'],tag:'New'},
  {id:'dr4',cond:'preloved',cat:'dress',name:'Belmont Wingtip Oxford',price:7500,colors:['Tan','Brown']},
  {id:'dr5',cond:'leftover',cat:'dress',name:'Carter Cap-Toe',price:14000,colors:['Brown','Black']},
  {id:'dr6',cond:'preloved',cat:'dress',name:'Ellis Plain-Toe Derby',price:5500,sale:4000,colors:['Brown']},
  {id:'dr7',cond:'leftover',cat:'dress',name:'Preston Derby',price:13000,colors:['Cognac','Brown']},
  {id:'sl1',cond:'new',cat:'sandals',name:'Coast Strap Slide',price:7500,colors:['Black'],tag:'New'},
  {id:'sl3',cond:'new',cat:'sandals',name:'Pool Slide',price:6000,colors:['Black','White'],tag:'Best seller'},
  {id:'sl5',cond:'return',cat:'sandals',name:'Harbor Sport Sandal',price:3000,colors:['White','Orange']},
  {id:'sl6',cond:'leftover',cat:'sandals',name:'Tulum Woven Slide',price:5500,sale:4000,colors:['Multi']}
];
const byId = Object.fromEntries(P.map(p => [p.id, p]));
const SIZES = ['7','7.5','8','8.5','9','9.5','10','10.5','11','11.5','12','13'];
const EDITS = {
  all:{name:"Men's shoes",blurb:'Every style in the shop, from sneakers to wingtips.',f:()=>true},
  new:{name:'New in',blurb:'The latest pairs to land this season.',f:p=>p.tag==='New'},
  best:{name:'Best sellers',blurb:'The pairs customers come back for.',f:p=>p.tag==='Best seller'},
  sale:{name:'Sale',blurb:'Up to 30% off selected styles while sizes last.',f:p=>p.sale},
  brown:{name:'The brown edit',blurb:'Cognac, tan and chocolate leathers that go with everything.',f:p=>p.colors.some(c=>['Brown','Cognac','Tan'].includes(c))},
  black:{name:'All black',blurb:'Black shoes for every dress code.',f:p=>p.colors.includes('Black')}
};
for (const c in COND) EDITS[COND[c].key] = {name:COND[c].name, blurb:COND[c].blurb, f:p=>p.cond===c, cond:c};
for (const k in CATS) EDITS[k] = {name:CATS[k].name, blurb:CATS[k].blurb, f:p=>p.cat===k};
/* ---------- helpers ---------- */
const $ = id => document.getElementById(id);
const money = n => 'PKR\u00a0' + Math.round(n).toLocaleString('en-US');
const img = p => `img/${p.id}.jpg`;
const FREE = 3000, SHIP = 300, EXPRESS = 700; // delivery: free from FREE upwards
const cost = p => p.sale || p.price;
const store = {
  get(k, d){ try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
let cart = store.get('shoelo-cart-pkr', []).filter(l => byId[l.id]);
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
  return `<article class="card">
    <a class="card-img" href="#p-${p.id}" tabindex="-1"><span class="badges">${condBadge(p.cond)}${p.sale ? `<span class="cond off">${Math.round((1 - p.sale / p.price) * 100)}% off</span>` : ''}</span><img src="${img(p)}" alt="${p.name}" loading="lazy"></a>
    <button class="heart ${on ? 'on' : ''}" data-wish="${p.id}" aria-label="${on ? 'Remove from' : 'Add to'} wishlist" aria-pressed="${on}">${icon.heart}</button>
    <div class="card-info">
      <a href="#p-${p.id}"><h3>${p.name}</h3></a>
      <div class="card-foot"><div class="price">${priceHTML(p)}</div><button class="quick" data-quick="${p.id}" aria-label="Add ${p.name}, size 10, to your bag" title="Add size 10 to bag">Add+</button></div>
    </div>
  </article>`;
}
/* the condition buttons: All, Brand new, Pre-loved, Factory leftover, Store return */
const pills = on => `<div class="pills" role="group" aria-label="Filter by condition">${[['', 'All'], ...Object.entries(COND).map(([k, c]) => [k, c.name])].map(([k, n]) => `<button type="button" class="pill ${k === on ? 'on' : ''}" data-cond="${k}" aria-pressed="${k === on}">${n}</button>`).join('')}</div>`;
const markPill = (box, c) => box.querySelectorAll('.pill').forEach(b => { const on = b.dataset.cond === c; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });

/* ---------- home ---------- */
let homeCond = '';
function drawDrops(){
  const list = P.filter(p => !homeCond || p.cond === homeCond).sort((a, b) => (b.tag === 'New') - (a.tag === 'New')).slice(0, 8);
  $('drops').innerHTML = list.map(card).join('');
  $('dropsAll').href = '#shop-' + (homeCond ? COND[homeCond].key : 'all');
}
function renderHome(){
  const strip = Object.values(COND).map(c => `<a href="#shop-${c.key}">${c.name}</a>`).join('') + Object.keys(CATS).map(k => `<a href="#shop-${k}">${CATS[k].name}</a>`).join('') + '<a href="#auctions">Live auctions</a>';
  const from = c => money(Math.min(...P.filter(p => p.cond === c).map(cost)));
  /* photo and words for each box in "Know your kicks" */
  const BOX = [
    ['new', 'bo1', '50% 66%', 'Deadstock', 'Unworn and in the original box, with every tag still on.'],
    ['leftover', 'dr7', '18% 50%', 'New, no box', 'Extra pairs from the factory run. Never worn, just missing the box.'],
    ['return', 'lo6', '50% 62%', 'Like new', 'Sent back to a shop after little or no wear, then cleaned and inspected.'],
    ['preloved', 'home/worn', '50% 40%', 'Gently used', 'Worn but well kept. Cleaned, checked and graded before it goes on sale.']
  ];
  const range = c => { const v = P.filter(p => p.cond === c).map(cost); return `${money(Math.min(...v))} to ${money(Math.max(...v))}`; };
  const boxes = BOX.map(([k, i, pos, title, text]) => `<a href="#shop-${COND[k].key}"><div class="pic"><img src="img/${i}.jpg" alt="" style="object-position:${pos}"></div><div class="box-info"><span class="cond">${COND[k].name}</span><h3>${title}</h3><p>${text}</p><b>${range(k)}</b></div></a>`).join('');
  const tiles = [['loafers','home/loafers','50% 70%'],['boots','home/boots','50% 85%'],['sneakers','home/sneakers','92% 100%'],['dress','home/dress','30% 100%'],['sandals','sl1','50% 50%']]
    .map(([k, i, pos], n) => `<a class="tile ${n < 2 ? 'big' : ''}" href="#shop-${k}"><img src="img/${i}.jpg" alt="" loading="lazy" style="object-position:${pos}"><b>Shop ${CATS[k].name}</b></a>`).join('');
  $('view-home').innerHTML = `
  ${Hero.html()}

  <div class="strip"><div class="run"><div>${strip}</div><div aria-hidden="true" inert>${strip}</div></div></div>

  <div class="sec tight" id="kicks"><div class="sec-head"><div><h2>Know your kicks</h2><p>Four conditions, so there is a pair for every budget.</p></div></div><div class="boxes">${boxes}</div></div>

  <div id="homeAuctions">${Auctions.homeHTML()}</div>

  <div class="sec"><h2 class="sr">Shop by category</h2><div class="tiles">${tiles}</div></div>

  <div class="banner"><img src="img/home/street.jpg" alt="" loading="lazy"><div><h2>Worn in,<br>not worn out</h2><p>Pre-loved pairs, cleaned and checked by hand, from ${from('preloved')}.</p><a class="btn light" href="#shop-preloved">Shop pre-loved</a></div></div>

  <div class="sec">
    <div class="sec-head"><h2>New arrivals</h2><a class="see-all" id="dropsAll" href="#shop-all">View all</a></div>
    ${pills(homeCond)}
    <div class="grid" id="drops"></div>
  </div>

  <div class="perks">
    <div><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.6-4.6M8 10.5l2 2 3.2-3.6"/></svg><h3>Every pair checked</h3><p>We look over each pair and tell you its condition before it goes on sale.</p></div>
    <div><svg viewBox="0 0 24 24"><path d="m14 4 6 6M12 6l6 6M10 8l6 6 2-2-6-6zM12.500 11.500 4 20M13 21h8"/></svg><h3>Fair auctions</h3><p>A late bid adds time to the clock, so nobody can snatch a pair in the last second.</p></div>
    <div><svg viewBox="0 0 24 24"><path d="M2 7h12v9H2zM14 10h4l4 3v3h-8z"/><circle cx="7" cy="18" r="2"/><circle cx="17.500" cy="18" r="2"/></svg><h3>Free delivery</h3><p>On orders above ${money(FREE)}. Standard delivery takes 3 to 5 business days.</p></div>
    <div><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 3-6.200"/><path d="M4 4v5h5"/></svg><h3>Easy returns</h3><p>Send unworn pairs back within 30 days for free.</p></div>
  </div>`;
  drawDrops();
  $('view-home').querySelector('.pills').onclick = ev => { const b = ev.target.closest('.pill'); if (!b) return; homeCond = b.dataset.cond; markPill(b.parentElement, homeCond); drawDrops(); };
  Hero.mount();
}

/* ---------- shop ---------- */
let F = {};
function resetFilters(){ F = {sizes:new Set(), colors:new Set(), price:'', cats:new Set(), cond:'', sort:'feat'}; }
function renderShop(key){
  const e = EDITS[key] || EDITS.all;
  const base = P.filter(e.f);
  const colors = [...new Set(base.flatMap(p => p.colors))];
  const catList = Object.keys(CATS).filter(k => base.some(p => p.cat === k));
  const chips = ['all', ...Object.keys(CATS), 'sale'].map(k => `<a class="chip ${k === key ? 'on' : ''}" href="#shop-${k}">${EDITS[k].name === "Men's shoes" ? 'All' : EDITS[k].name}</a>`).join('');
  $('view-shop').innerHTML = `
  <div class="shop-hero"><div class="shop-hero-in">
    <div class="crumbs"><a href="#home">Home</a> / ${e.name}</div>
    <h1>${e.name}</h1><p>${e.blurb}</p>
    <div class="chips">${chips}</div>
  </div></div>
  <div class="shop">
    ${pills(e.cond || F.cond)}
    <aside class="filters" id="filters" aria-label="Filters">
      ${catList.length > 1 ? `<fieldset><legend>Category</legend>${catList.map(k => `<label><input type="checkbox" data-f="cats" value="${k}"> ${CATS[k].name}</label>`).join('')}</fieldset>` : ''}
      <fieldset><legend>Size (US)</legend><div class="sizes">${SIZES.map(s => `<button type="button" data-f="sizes" value="${s}" aria-pressed="false">${s}</button>`).join('')}</div></fieldset>
      <fieldset><legend>Colour</legend><div class="dots">${colors.map(c => `<button type="button" data-f="colors" value="${c}" title="${c}" aria-label="${c}" aria-pressed="false" style="background:${COLORS[c]}"></button>`).join('')}</div></fieldset>
      <fieldset><legend>Price</legend>
        ${[['','Any price'],['0-8000',`Under ${money(8000)}`],['8000-16000',`${money(8000)} to ${money(16000)}`],['16000-999999',`${money(16000)} and up`]].map(([v, l]) => `<label><input type="radio" name="price" data-f="price" value="${v}" ${v === '' ? 'checked' : ''}> ${l}</label>`).join('')}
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
      (!F.cond || p.cond === F.cond) &&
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
  $('view-shop').querySelector('.pills').onclick = ev => {
    const b = ev.target.closest('.pill'); if (!b) return;
    const c = b.dataset.cond;
    if (e.cond || key === 'all') { location.hash = 'shop-' + (c ? COND[c].key : 'all'); return; }
    F.cond = c; markPill(b.parentElement, c); draw();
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
      <div class="crumbs"><a href="#home">Home</a> / <a href="#shop-${p.cat}">${CATS[p.cat].name}</a></div>
      ${condBadge(p.cond)}
      <h1>${p.name}</h1>
      <div class="price">${priceHTML(p)}</div>
      <p class="cond-note">${COND[p.cond].note}</p>
      <div class="lbl"><span>Colour: <span id="pdColor">${color}</span></span></div>
      <div class="color-pick">${p.colors.map((c, i) => `<button type="button" data-color="${c}" class="${i ? '' : 'on'}" aria-label="${c}" aria-pressed="${!i}" style="background:${COLORS[c]}"></button>`).join('')}</div>
      <div class="lbl"><span>Size (US): <span id="pdSize">Select a size</span></span><a href="#p-${p.id}" id="sizeGuide">Size guide</a></div>
      <div class="size-pick">${SIZES.map(s => `<button type="button" data-size="${s}" aria-pressed="false" ${soldOut(p, s) ? 'disabled aria-label="Size ' + s + ', sold out"' : ''}>${s}</button>`).join('')}</div>
      <p class="size-err" id="sizeErr" hidden>Please choose a size.</p>
      <div class="buy-row">
        <button class="btn" id="addBtn" type="button">Add to bag, ${money(cost(p))}</button>
        <button class="heart ${on ? 'on' : ''}" data-wish="${p.id}" aria-label="${on ? 'Remove from' : 'Add to'} wishlist" aria-pressed="${on}">${icon.heart}</button>
      </div>
      <div class="ship-note"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>Free delivery above ${money(FREE)} and free 30-day returns</div>
      <div class="acc">
        <details open><summary>Details</summary><p>${detail(p)}</p></details>
        <details><summary>Materials and care</summary><ul><li>Upper: ${p.cat === 'sneakers' ? 'leather and textile' : p.cat === 'sandals' ? 'moulded rubber and synthetic' : 'full-grain leather or suede'}</li><li>Lining: ${p.cat === 'sandals' ? 'none' : 'leather'}</li><li>Sole: ${p.cat === 'dress' ? 'leather with rubber heel cap' : 'rubber'}</li><li>Wipe clean; use a suede brush on suede.</li></ul></details>
        <details id="sizeDetails"><summary>Size and fit</summary><p>True to size. Between sizes? Go half a size down in loafers and half a size up in boots.</p></details>
        <details><summary>Shipping and returns</summary><p>Standard delivery is free above ${money(FREE)} and takes 3 to 5 business days. Express takes 1 to 2. Return unworn pairs within 30 days for free.</p></details>
      </div>
    </div>
  </div>
  <div class="sec">
    <div class="sec-head"><h2>You may also <em>like</em></h2><a class="see-all" href="#shop-${p.cat}">Shop all ${CATS[p.cat].name.toLowerCase()}</a></div>
    <div class="grid">${related.map(card).join('')}</div>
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
  <div class="shop-hero"><div class="shop-hero-in"><div class="crumbs"><a href="#home">Home</a> / Wishlist</div><h1>Your wishlist</h1><p>${list.length ? `${list.length} saved ${list.length === 1 ? 'style' : 'styles'}. Saved on this device only.` : 'Tap the heart on any style to save it here.'}</p></div></div>
  <div class="sec" style="padding-top:28px">${list.length ? `<div class="grid">${list.map(card).join('')}</div>` : `<div class="empty"><a class="btn" href="#shop-best">Shop best sellers</a></div>`}</div>`;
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
const lineCost = l => l.price ?? cost(byId[l.id]); // auction wins keep their winning price
const sub = () => cart.reduce((s, l) => s + lineCost(l) * l.qty, 0);
const qtyTotal = () => cart.reduce((s, l) => s + l.qty, 0);
function addToCart(id, size, color){
  const l = cart.find(x => !x.auc && x.id === id && x.size === size && x.color === color);
  l ? l.qty++ : cart.push({id, size, color, qty:1});
  saveCart();
  toast(`${byId[id].name}, size ${size}, added to your bag`);
}
function saveCart(){ store.set('shoelo-cart-pkr', cart); counts(); drawCart(); if (location.hash === '#checkout') drawSummary(); }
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
        <b>${money(lineCost(l) * l.qty)}</b></div>
        <button class="rm" data-rm="${i}">Remove</button>`}
    </div>
    ${compact ? `<b>${money(lineCost(l) * l.qty)}</b>` : ''}
  </div>`;
}
function drawCart(){
  const s = sub(), n = qtyTotal();
  $('cartItemsLabel').textContent = n ? `(${n})` : '';
  $('shipBar').innerHTML = s >= FREE ? `<b>You've unlocked free delivery.</b><div class="meter"><i style="width:100%"></i></div>` :
    `You're <b>${money(FREE - s)}</b> away from free delivery<div class="meter"><i style="width:${Math.min(100, s / FREE * 100)}%"></i></div>`;
  $('cartBody').innerHTML = cart.length ? cart.map((l, i) => lineHTML(l, i)).join('') :
    `<div class="drawer-empty"><p>Your bag is empty.</p><a class="btn" href="#shop-new" data-close>Shop new arrivals</a></div>`;
  $('cartFoot').innerHTML = cart.length ? `<div class="tot"><span>Subtotal</span><span>${money(s)}</span></div><p>Shipping is worked out at checkout.</p><a class="btn block" href="#checkout" data-close>Checkout</a>` : '';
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
$('nav').addEventListener('click', ev => { const a = ev.target.closest('a'); if (!a) return; closeNav(); if (a.getAttribute('href') === location.hash) route(); });
$('scrim').onclick = () => { closeCart(); closeNav(); };

/* search */
function openSearch(){ $('search').hidden = false; $('searchInput').value = ''; drawSearch(); $('searchInput').focus(); }
function closeSearch(){ $('search').hidden = true; }
function drawSearch(){
  const q = $('searchInput').value.trim().toLowerCase();
  const list = q ? P.filter(p => (p.name + ' ' + CATS[p.cat].name + ' ' + COND[p.cond].name + ' ' + p.colors.join(' ')).toLowerCase().includes(q)) : P.filter(p => p.tag === 'Best seller');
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

/* global clicks: wishlist, quick add */
document.addEventListener('click', ev => {
  const w = ev.target.closest('[data-wish]'); if (w) { ev.preventDefault(); toggleWish(w.dataset.wish); return; }
  const qa = ev.target.closest('[data-quick]'); if (qa) {
    const p = byId[qa.dataset.quick];
    if (soldOut(p, '10')) { location.hash = 'p-' + p.id; return; }
    addToCart(p.id, '10', p.colors[0]); openCart(); return;
  }
});

/* ---------- checkout ---------- */
function shipCost(){ return $('shipExp').checked ? EXPRESS : sub() >= FREE ? 0 : SHIP; }
function drawSummary(){
  const s = sub(), sh = shipCost();
  $('shipStdPrice').textContent = s >= FREE ? 'Free' : money(SHIP);
  $('shipExpPrice').textContent = money(EXPRESS);
  $('coSummary').innerHTML = `<h2>Order summary</h2>
    ${cart.length ? cart.map((l, i) => lineHTML(l, i, true)).join('') : '<p>Your bag is empty. <a href="#shop-all">Keep shopping</a></p>'}
    <div style="margin-top:12px">
    <div class="sum-row"><span>Subtotal</span><span>${money(s)}</span></div>
    <div class="sum-row"><span>Shipping</span><span>${sh ? money(sh) : 'Free'}</span></div>
    <div class="sum-row big"><span>Total</span><span>${money(s + sh)}</span></div></div>`;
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

/* newsletter */
$('newsForm').addEventListener('submit', ev => {
  ev.preventDefault();
  if (!/^\S+@\S+\.\S+$/.test($('newsEmail').value)) { $('newsEmail').focus(); return; }
  $('newsMsg').hidden = false; ev.target.reset();
});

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
  document.body.dataset.view = view;
  closeNav(); closeSearch();
  scrollTo(0, 0);
  if (h === 'conditions') $('kicks').scrollIntoView();
}
addEventListener('hashchange', route);
counts(); drawCart(); route();
