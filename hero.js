/* 3D hero. The section is taller than the screen and its content is pinned, so scrolling turns the shoes.
   Each shoe is a cut-out photo (img/hero/<id>.webp) turned in 3D space on a platform. The photo itself is never bent. */
const Hero = (() => {
  const TOP = [
    {id:'bo4', line:'Hand-burnished leather on a stacked, stitched sole.'},
    {id:'sn1', line:'Suede, mesh and leather panels on a chunky, cushioned sole.'},
    {id:'lo4', line:'Polished cognac leather with a brass horsebit.'},
    {id:'sn4', line:'Soft white leather and tan panels. Goes with everything.'},
    {id:'bo2', line:'Italian-style suede with easy pull-on sides.'}
  ];
  const N = TOP.length;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const smooth = x => x * x * (3 - 2 * x);
  let root, pin, shoes = [], shown = 0, mx = 0, my = 0, px = 0, py = 0, running = false, active = -1, seen = null;

  /* ---------- markup ---------- */
  function html(){
    const panels = TOP.map((t, i) => {
      const p = byId[t.id], a = Auctions.liveFor(t.id);
      return `<div class="h3-panel" data-k="${i + 1}">
        <p class="h3-rank">Top shoe ${i + 1} of ${N}</p>
        <h2>${p.name}</h2>
        <p class="h3-line">${t.line}</p>
        <div class="h3-price">${priceHTML(p)} ${condBadge(p.cond)}</div>
        <div class="ctas"><a class="btn" href="#p-${p.id}">Shop this pair</a>${a ? `<a class="btn ghost" href="#a-${a.id}">Bid from ${money(a.min)}</a>` : ''}</div>
      </div>`;
    }).join('');
    return `<section class="h3" id="hero3d" aria-label="Our top shoes" style="--n:${N}">
      <div class="h3-pin">
        <div class="h3-glow"></div><div class="h3-word" aria-hidden="true"></div><div class="h3-floor"><i></i></div><div class="h3-shadow"></div>
        <div class="h3-shoes" aria-hidden="true">${TOP.map(t => `<img src="img/hero/${t.id}.webp" alt="" draggable="false">`).join('')}</div>
        <div class="h3-copy">
          <div class="h3-panel" data-k="0">
            <p class="pill-live"><i class="live-dot"></i>${Auctions.liveCount()} auctions live now</p>
            <h1>Great shoes. <em>Your price.</em></h1>
            <p class="h3-line">Brand new, pre-loved, factory leftovers and store returns. Buy a pair now, or bid on a one-off.</p>
            <div class="ctas"><a class="btn" href="#shop-all">Shop now</a><a class="btn ghost" href="#auctions">Live auctions</a></div>
            <div class="h3-stats"><div><b>${P.length}</b><span>Styles</span></div><div><b>${Object.keys(COND).length}</b><span>Conditions</span></div><div><b>30</b><span>Day returns</span></div></div>
          </div>${panels}
        </div>
        <div class="h3-dots" role="group" aria-label="Jump to a top shoe">${TOP.map((t, i) => `<button type="button" data-k="${i + 1}" aria-label="${byId[t.id].name}">${i + 1}</button>`).join('')}</div>
        <p class="h3-hint" aria-hidden="true">Scroll to see our top ${N}</p>
      </div>
    </section>`;
  }

  /* ---------- scroll position ---------- */
  const travel = () => Math.max(1, root.offsetHeight - pin.offsetHeight);
  const stick = () => parseFloat(getComputedStyle(pin).top) || 0;
  const raw = () => clamp((stick() - root.getBoundingClientRect().top) / travel(), 0, 1) * N;
  /* rest on each shoe for a moment, then turn to the next one */
  const dwell = s => { const f = Math.floor(s); return f + smooth(clamp((s - f - .22) / .56, 0, 1)); };
  function goTo(k){
    if (calm.matches) { shown = k; setActive(k); wake(); return; }
    scrollTo({top:scrollY + root.getBoundingClientRect().top - stick() + travel() * k / N, behavior:'smooth'});
  }
  function setActive(k){
    if (k === active) return; active = k;
    root.querySelectorAll('.h3-panel').forEach(e => { const on = +e.dataset.k === k; e.classList.toggle('on', on); e.inert = !on; });
    root.querySelectorAll('.h3-dots button').forEach(e => { const on = +e.dataset.k === k; e.classList.toggle('on', on); on ? e.setAttribute('aria-current', 'true') : e.removeAttribute('aria-current'); });
    root.classList.toggle('moved', k > 0);
    root.querySelector('.h3-word').textContent = CATS[byId[TOP[Math.max(0, k - 1)].id].cat].name.split(' ')[0];
  }

  /* ---------- drawing ---------- */
  function pose(i, time){
    const o = i - Math.max(0, shown - 1), intro = clamp(1 - shown, 0, 1), sway = calm.matches ? 0 : 1;
    const a = Math.abs(o);
    return {
      o, fade:1 - smooth(clamp((a - .28) / .44, 0, 1)),
      x:o * 1.15, z:-a * .55,
      ry:o * .95 - intro * .16 + (Math.sin(time / 2300) * .06 + px * .15) * sway,
      rx:(py * .05 + Math.sin(time / 3100) * .012) * sway
    };
  }
  function frame(time){
    if (!running) return;
    if (!root.isConnected || root.closest('[hidden]')) { running = false; return; }
    if (!calm.matches) { const goal = dwell(raw()); shown += (goal - shown) * .16; if (Math.abs(goal - shown) < .0005) shown = goal; }
    px += (mx - px) * .07; py += (my - py) * .07;
    setActive(Math.round(shown));
    root.style.setProperty('--turn', shown.toFixed(3));
    root.style.setProperty('--px', px.toFixed(3)); root.style.setProperty('--py', py.toFixed(3));
    root.style.setProperty('--sh', Math.max(...TOP.map((_, i) => pose(i, time).fade)).toFixed(3));
    draw(time);
    if (calm.matches) { running = false; return; }
    requestAnimationFrame(frame);
  }
  function draw(time){
    shoes.forEach((im, i) => {
      const p = pose(i, time);
      im.style.visibility = p.fade > .01 ? 'visible' : 'hidden';
      im.style.opacity = p.fade;
      im.style.transform = `translate(-50%,-100%) translate3d(${(p.x * 85).toFixed(2)}%,0,${(p.z * 420).toFixed(1)}px) rotateX(${p.rx.toFixed(4)}rad) rotateY(${p.ry.toFixed(4)}rad)`;
    });
  }
  function wake(){ if (!running && root?.isConnected) { running = true; requestAnimationFrame(frame); } }

  /* ---------- start ---------- */
  function mount(){
    root = $('hero3d'); pin = root.querySelector('.h3-pin'); shoes = [...root.querySelectorAll('.h3-shoes img')];
    active = -1; running = false; shown = calm.matches ? 0 : dwell(raw());
    root.classList.toggle('calm', calm.matches);
    setActive(Math.round(shown));
    root.querySelector('.h3-dots').onclick = ev => { const b = ev.target.closest('button'); if (b) goTo(+b.dataset.k); };
    pin.onpointermove = ev => { if (ev.pointerType !== 'mouse') return; const r = pin.getBoundingClientRect(); mx = (ev.clientX - r.left) / r.width * 2 - 1; my = (ev.clientY - r.top) / r.height * 2 - 1; };
    pin.onpointerleave = () => { mx = my = 0; };
    wake();
    seen?.disconnect();
    seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) wake(); else running = false; });
    seen.observe(root);
  }
  addEventListener('resize', wake);
  return {html, mount};
})();
