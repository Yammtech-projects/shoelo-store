/* Demo auctions. Everything here is simulated in the visitor's own browser tab:
   times count from the first visit, bids live in sessionStorage, and one rival bidder answers back. */
const Auctions = (() => {
  const MIN = 60e3, HOUR = 60 * MIN, DAY = 24 * HOUR, SNIPE = 2 * MIN;
  const LIST = [
    {id:'a1', cond:'new', p:'bo4', size:'10', color:'Cognac', note:'Hand-burnished sample pair, 1 of 1', start:-DAY, end:42 * MIN, step:500, reserve:16500, buyNow:23000,
      bids:[['M***n',14000,6],['J***e',13500,14],['P***a',12500,31],['M***n',11000,58],['L***s',10000,140]]},
    {id:'a2', cond:'preloved', p:'lo2', size:'9.5', color:'Black', note:'Runway sample, worn once', start:-DAY, end:5 * HOUR, step:250, buyNow:8000,
      bids:[['L***s',5000,22],['P***a',4500,75],['J***e',4000,190]]},
    {id:'a3', cond:'new', p:'sn1', size:'11', color:'Orange', note:'Unreleased colourway', start:-DAY, end:2 * DAY, step:500,
      bids:[['J***e',8000,48],['M***n',7500,260]]},
    {id:'a4', cond:'leftover', p:'dr3', size:'10.5', color:'Brown', note:'Last pair of the season', start:-HOUR, end:3 * DAY, step:500, opening:8000, bids:[]},
    {id:'a5', cond:'new', p:'lo4', size:'9', color:'Cognac', note:'Numbered pair, 12 of 50', start:DAY, end:4 * DAY, step:500, opening:9000, bids:[]},
    {id:'a6', cond:'return', p:'bo1', size:'11', color:'Black', note:'Archive pair', start:-3 * DAY, end:-20 * MIN, step:500,
      bids:[['P***a',9500,24],['L***s',9000,29],['P***a',8000,300]]}
  ];
  const byAuc = Object.fromEntries(LIST.map(a => [a.id, a]));
  const KEY = 'shoelo-auctions-pkr';
  const load = () => { try { return JSON.parse(sessionStorage.getItem(KEY)); } catch { return null; } };
  const S = load() || {t0:Date.now(), a:{}};
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
  save();

  /* s = what has happened to this auction during the visit */
  const mine = a => S.a[a.id] || (S.a[a.id] = {bids:[], ext:0, rivals:0, bought:false});
  const startAt = a => S.t0 + a.start;
  const endAt = a => mine(a).endedAt || S.t0 + a.end + mine(a).ext;
  const bids = a => [...mine(a).bids, ...a.bids.map(([who, amt, ago]) => ({who, amt, at:S.t0 - ago * MIN}))];
  const state = a => Date.now() < startAt(a) ? 'upcoming' : Date.now() >= endAt(a) ? 'ended' : 'live';
  const top = a => bids(a)[0];
  const current = a => top(a)?.amt ?? a.opening;
  const nextMin = a => top(a) ? top(a).amt + a.step : a.opening;
  const met = a => !a.reserve || current(a) >= a.reserve;
  const won = a => state(a) === 'ended' && top(a)?.who === 'You' && (mine(a).bought || met(a));
  const UK = s => String(s - 1), EU = {9:'42', 9.5:'42.5', 10:'43', 10.5:'44', 11:'44.5'};
  const LABEL = {live:'Live', upcoming:'Coming soon', ended:'Ended'};

  const left = ms => {
    const s = Math.max(0, Math.floor(ms / 1000)), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
    return d ? `${d}d ${h}h ${m}m` : h ? `${h}h ${m}m ${x}s` : m ? `${m}m ${x}s` : `${x}s`;
  };
  const ago = t => {
    const s = Math.max(0, Math.round((Date.now() - t) / 1000));
    return s < 60 ? `${s}s ago` : s < 3600 ? `${Math.floor(s / 60)}m ago` : s < 86400 ? `${Math.floor(s / 3600)}h ago` : `${Math.floor(s / 86400)}d ago`;
  };
  const when = t => new Date(t).toLocaleString('en-US', {weekday:'short', hour:'numeric', minute:'2-digit'});

  function addBid(a, who, amt){
    const m = mine(a);
    m.bids.unshift({who, amt, at:Date.now()});
    const extended = endAt(a) - Date.now() < SNIPE;
    if (extended) m.ext += SNIPE - (endAt(a) - Date.now());
    save();
    return extended;
  }
  /* The rival answers the visitor's first two bids on each auction, then gives up, so a visitor can win. */
  function rival(a){
    const m = mine(a);
    if (m.rivals >= 2) return;
    m.rivals++; save();
    setTimeout(() => {
      if (state(a) !== 'live' || top(a)?.who !== 'You') return;
      if (a.buyNow && nextMin(a) >= a.buyNow) return;
      addBid(a, 'R***o', nextMin(a));
      const open = location.hash === '#a-' + a.id;
      if (open) { say(''); draw(a); } else toast(`You've been outbid on ${byId[a.p].name}`);
    }, 7000 + Math.random() * 4000);
  }

  /* ---------- cards and list ---------- */
  const cdAttr = a => state(a) === 'upcoming' ? startAt(a) : endAt(a);
  function card(a){
    const p = byId[a.p], st = state(a);
    return `<a class="auc-card" href="#a-${a.id}">
      <div class="auc-img"><img src="${img(p)}" alt="${p.name}" loading="lazy"><span class="state ${st}">${LABEL[st]}</span></div>
      <div class="auc-info"><h3>${p.name}</h3><small>US ${a.size} · ${a.color} · ${COND[a.cond].name}</small>
        <div class="auc-row">
          <div><span>${st === 'ended' ? 'Final' : top(a) ? 'Current bid' : 'Starting bid'}</span><b>${money(current(a))}</b></div>
          <div><span>${st === 'upcoming' ? 'Starts in' : st === 'ended' ? 'Ended' : 'Ends in'}</span><b class="cd" ${st === 'ended' ? '' : `data-cd="${cdAttr(a)}"`}>${st === 'ended' ? ago(endAt(a)) : left(cdAttr(a) - Date.now())}</b></div>
        </div>
      </div></a>`;
  }
  const pick = st => LIST.filter(a => state(a) === st).sort((a, b) => endAt(a) - endAt(b));
  const grid = l => `<div class="auc-grid">${l.map(card).join('')}</div>`;

  function homeHTML(){
    const l = pick('live').slice(0, 4);
    return l.length ? `<div class="sec"><div class="promo"><div><h2>Live auctions</h2><p>One-off pairs. Beat the top bid before the clock runs out.</p></div><a class="btn outline" href="#auctions">See all auctions</a></div>${grid(l)}</div>` : '';
  }
  /* for the 3D hero */
  const liveCount = () => pick('live').length;
  const liveFor = pid => { const a = pick('live').find(a => a.p === pid); return a && {id:a.id, min:nextMin(a)}; };
  function renderList(){
    const block = (t, st) => { const l = pick(st); return l.length ? `<div class="sec"><div class="sec-head"><h2>${t}</h2></div>${grid(l)}</div>` : ''; };
    $('view-auctions').innerHTML = `
    <div class="shop-hero"><div class="shop-hero-in">
      <div class="crumbs"><a href="#home">Home</a> / Auctions</div>
      <h1>Live <em>auctions</em></h1>
      <p>Limited pairs, samples and one-offs. The highest bid when the timer hits zero wins. A bid in the last 2 minutes extends the clock, so nobody gets sniped.</p>
    </div></div>
    ${block('Ending soon', 'live')}${block('Coming up', 'upcoming')}${block('Recently ended', 'ended')}`;
  }

  /* ---------- one auction ---------- */
  function renderOne(id){
    const a = byAuc[id], p = byId[a.p];
    const lots = pick('live');
    $('view-auction').innerHTML = `
    ${lots.length > 1 ? `<nav class="lots" aria-label="Live auctions">${lots.map(l => `<a class="lot ${l.id === id ? 'on' : ''}" href="#a-${l.id}" ${l.id === id ? 'aria-current="page"' : ''}><img src="${img(byId[l.p])}" alt=""><div><b>${byId[l.p].name}</b><span data-lot="${l.id}">${money(current(l))}</span></div></a>`).join('')}</nav>` : ''}
    <div class="pdp">
      <div class="gallery auc-gallery">
        <div class="g"><img src="${img(p)}" alt="${p.name}"></div>
        <div class="g"><img src="${img(p)}" alt="${p.name}, detail of the upper" style="transform:scale(1.7);object-position:35% 45%"></div>
        <div class="g"><img src="${img(p)}" alt="${p.name}, detail of the sole" style="transform:scale(1.7);object-position:70% 75%"></div>
        <div class="specs"><div><small>Size (US / UK / EU)</small><b>${a.size} / ${UK(a.size)} / ${EU[a.size]}</b></div><div><small>Condition</small><b>${COND[a.cond].name}</b></div><div><small>Colour</small><b>${a.color}</b></div><div><small>Pairs available</small><b>1</b></div></div>
      </div>
      <div class="buy bid-box">
        <div class="crumbs"><a href="#auctions">Auctions</a> / ${CATS[p.cat].name}</div>
        <span class="state" id="aState"></span>
        <h1>${p.name}</h1>
        <p class="auc-meta">Size ${a.size} · ${a.color} · ${a.note}</p>
        <div class="bid-stats">
          <div><span id="aCurLbl"></span><b id="aCur"></b><small id="aCount"></small></div>
          <div><span id="aTimeLbl"></span><b id="aTime"></b><small id="aEnds"></small></div>
        </div>
        <p class="reserve" id="aReserve" hidden></p>
        <p class="you" id="aYou" role="status" hidden></p>
        <div id="bidPanel" hidden>
        <div class="tabs" role="tablist"><button type="button" role="tab" id="tabBid" aria-controls="bidForm" aria-selected="true">Bid now</button><button type="button" role="tab" id="tabBuy" aria-controls="buyPane" aria-selected="false">${a.buyNow ? 'Buy or offer' : 'Make an offer'}</button></div>
        <form id="bidForm" class="bid-form" role="tabpanel" aria-labelledby="tabBid" novalidate>
          <label for="bidAmount">Your bid (minimum <span id="aMin"></span>)</label>
          <div class="bid-row"><span class="cur">PKR</span><input id="bidAmount" type="number" inputmode="numeric" step="1"><button class="btn" type="submit">Place bid</button></div>
          <div class="quick-bids" id="quickBids"></div>
        </form>
        <div id="buyPane" role="tabpanel" aria-labelledby="tabBuy" hidden>
          ${a.buyNow ? `<div class="buy-now"><div><span>Buy now, ends the auction</span><b>${money(a.buyNow)}</b></div><button class="btn block" type="button" id="buyNow">Buy now for ${money(a.buyNow)}</button></div>` : ''}
          <form class="offer" id="offerForm" novalidate>
            <label for="offerAmt">${a.buyNow ? 'Or send' : 'Send'} the seller an offer</label>
            <div class="bid-row"><span class="cur">PKR</span><input id="offerAmt" type="number" inputmode="numeric" step="1"><button class="btn" type="submit">Send offer</button></div>
          </form>
        </div>
        </div>
        <p class="bid-msg" id="bidMsg" role="status" hidden></p>
        <button class="btn block" id="payWin" type="button" hidden>Pay and add your address</button>
        <p class="help">Demo auction: bids are simulated and nothing is charged.</p>
        <div class="acc">
          <details open><summary>Bid history</summary><ol class="history" id="aHistory"></ol></details>
          <details><summary>How bidding works</summary><ul>
            <li>Each bid must be at least ${money(a.step)} more than the current bid.</li>
            <li>A bid in the last 2 minutes extends the auction, so everyone gets a fair chance to respond.</li>
            ${a.reserve ? "<li>This auction has a reserve price. If bidding doesn't reach it, the pair isn't sold.</li>" : ''}
            <li>When you win, you add your address and pay, like any other order.</li></ul></details>
          <details><summary>About this shoe</summary><p>${detail(p)}</p></details>
        </div>
      </div>
    </div>`;
    const tab = buy => { $('tabBid').setAttribute('aria-selected', !buy); $('tabBuy').setAttribute('aria-selected', buy); $('bidForm').hidden = buy; $('buyPane').hidden = !buy; say(''); };
    $('tabBid').onclick = () => tab(false); $('tabBuy').onclick = () => tab(true);
    $('offerForm').onsubmit = ev => {
      ev.preventDefault();
      const v = Math.floor(Number($('offerAmt').value));
      if (state(a) !== 'live') { draw(a); return; }
      if (!(v > current(a))) { say(`Offers need to be higher than the current bid of ${money(current(a))}.`, true); return; }
      if (a.buyNow && v >= a.buyNow) { say(`You can buy it right away for ${money(a.buyNow)}.`, true); return; }
      if (v > 500000) { say('That looks too high. Please check the amount.', true); return; }
      ev.target.reset(); say(`Offer of ${money(v)} sent to the seller. (Demo, nothing was sent.)`);
    };
    $('bidForm').onsubmit = ev => { ev.preventDefault(); bid(a, $('bidAmount').value); };
    $('quickBids').onclick = ev => { const b = ev.target.closest('[data-v]'); if (b) $('bidAmount').value = b.dataset.v; };
    $('payWin').onclick = () => {
      if (!cart.some(l => l.auc === a.id)) cart.push({id:a.p, size:a.size, color:a.color, qty:1, auc:a.id, price:current(a)});
      mine(a).claimed = true; save(); saveCart(); location.hash = 'checkout';
    };
    const bn = $('buyNow');
    if (bn) bn.onclick = () => {
      if (state(a) !== 'live') return;
      if (!bn.dataset.sure) {
        bn.dataset.sure = 1; bn.textContent = `Tap again to confirm: buy for ${money(a.buyNow)}`;
        setTimeout(() => { delete bn.dataset.sure; bn.textContent = `Buy now for ${money(a.buyNow)}`; }, 5000);
        return;
      }
      const m = mine(a);
      m.bids.unshift({who:'You', amt:a.buyNow, at:Date.now()}); m.bought = true; m.endedAt = Date.now(); save();
      say(''); draw(a);
    };
    draw(a);
  }
  function say(text, bad){ const m = $('bidMsg'); if (!m) return; m.textContent = text; m.hidden = !text; m.classList.toggle('bad', !!bad); }
  function bid(a, raw){
    const amt = Math.floor(Number(raw)), min = nextMin(a);
    if (state(a) !== 'live') { draw(a); return; }
    if (top(a)?.who === 'You') return say("You're already the highest bidder.", true);
    if (!raw || !Number.isFinite(amt)) return say('Please enter an amount.', true);
    if (amt < min) return say(`Your bid must be at least ${money(min)}.`, true);
    if (a.buyNow && amt >= a.buyNow) return say(`You can buy it right away for ${money(a.buyNow)} on the other tab.`, true);
    if (amt > 500000) return say('That looks too high. Please check the amount.', true);
    const extended = addBid(a, 'You', amt);
    say(extended ? 'Bid placed. The clock was extended by up to 2 minutes.' : 'Bid placed.');
    draw(a); rival(a);
  }
  function draw(a){
    if (!$('aCur')) return;
    const st = state(a), list = bids(a), lead = top(a)?.who === 'You', took = list.some(b => b.who === 'You');
    $('aState').textContent = LABEL[st]; $('aState').className = 'state ' + st; $('bidForm').dataset.st = st;
    $('aCurLbl').textContent = st === 'ended' ? 'Final bid' : list.length ? 'Current bid' : 'Starting bid';
    $('aCur').textContent = money(current(a));
    $('aCount').textContent = `${list.length} bid${list.length === 1 ? '' : 's'}`;
    $('aTimeLbl').textContent = st === 'upcoming' ? 'Starts in' : st === 'ended' ? 'Ended' : 'Time left';
    $('aEnds').textContent = st === 'upcoming' ? 'Starts ' + when(startAt(a)) : (st === 'ended' ? '' : 'Ends ') + when(endAt(a));
    $('bidPanel').hidden = st !== 'live';
    document.querySelectorAll('[data-lot]').forEach(e => e.textContent = money(current(byAuc[e.dataset.lot])));
    $('aMin').textContent = money(nextMin(a));
    $('bidAmount').min = nextMin(a);
    if (+$('bidAmount').value < nextMin(a)) $('bidAmount').value = nextMin(a);
    $('quickBids').innerHTML = [0, 1, 3].map(k => nextMin(a) + k * a.step).filter(v => !a.buyNow || v < a.buyNow).map(v => `<button type="button" data-v="${v}">${money(v)}</button>`).join('');
    const r = $('aReserve'); r.hidden = !a.reserve || st === 'upcoming';
    r.textContent = met(a) ? 'Reserve price met' : 'Reserve price not met yet'; r.classList.toggle('met', met(a));
    const y = $('aYou'), w = won(a);
    y.hidden = !took; y.className = 'you ' + (lead && (st !== 'ended' || w) ? 'good' : 'bad');
    y.textContent = w ? 'You won this auction!' : st === 'ended' ? (lead ? "You had the top bid, but the reserve wasn't met." : 'This one went to another bidder.') : lead ? "You're the highest bidder" : "You've been outbid. Bid again?";
    if (st === 'ended') say('');
    $('payWin').hidden = !w || !!mine(a).claimed && !cart.some(l => l.auc === a.id);
    $('aHistory').innerHTML = list.length ? list.map((b, i) => `<li class="${i ? '' : 'top'}"><span>${b.who}</span><b>${money(b.amt)}</b><small data-ago="${b.at}">${ago(b.at)}</small></li>`).join('') : `<li class="muted">${st === 'upcoming' ? 'Bidding has not started yet.' : 'No bids yet. Be the first.'}</li>`;
    tick();
  }

  /* one clock for every countdown on the page */
  function tick(){
    let expired = false;
    document.querySelectorAll('.view:not([hidden]) [data-cd]').forEach(e => {
      const ms = +e.dataset.cd - Date.now(); e.textContent = left(ms); e.classList.toggle('soon', ms < HOUR); if (ms <= 0) expired = true;
    });
    if (expired) { if (location.hash === '#auctions') renderList(); else if (!location.hash || ['#home', '#conditions'].includes(location.hash)) $('homeAuctions').innerHTML = homeHTML(); }
    const a = byAuc[location.hash.slice(3)];
    if (location.hash.startsWith('#a-') && a && $('aTime')) {
      const st = state(a);
      if ($('bidForm').dataset.st !== st) { draw(a); return; }
      const ms = (st === 'upcoming' ? startAt(a) : endAt(a)) - Date.now();
      $('aTime').textContent = st === 'ended' ? ago(endAt(a)) : left(ms);
      $('aTime').classList.toggle('soon', st === 'live' && ms < HOUR);
      document.querySelectorAll('#aHistory [data-ago]').forEach(e => e.textContent = ago(+e.dataset.ago));
    }
  }
  setInterval(tick, 1000);
  return {has:id => !!byAuc[id], name:id => byId[byAuc[id].p].name, homeHTML, liveCount, liveFor, renderList, renderOne};
})();
