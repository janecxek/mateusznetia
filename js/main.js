/* FINAL – Netia: v2 base + v1 hero + v3 picker & pocket rows */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASEF = t => 1 - Math.pow(1 - t, 4);
  const EASE = 'cubic-bezier(.22,1,.36,1)';
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const lenis = () => (window.MotionKit && window.MotionKit.lenis) || null;
  let locks = 0;
  const lock = on => {
    locks = Math.max(0, locks + (on ? 1 : -1));
    const l = lenis(), locked = locks > 0;
    if (l) locked ? l.stop() : l.start();
    document.documentElement.style.overflow = locked ? 'hidden' : '';
  };

  /* ---------- nav solid + mobile bar ---------- */
  const nav = $('#nav'), bar = $('#bar'), hero = $('.hero'), final = $('.final'), foot = $('.foot');
  const onScroll = () => {
    nav.classList.toggle('is-solid', scrollY > 40);
    const pastHero = scrollY > hero.offsetHeight * 0.6;
    const fr = final.getBoundingClientRect();
    const overFinal = fr.top < innerHeight && fr.bottom > 0;
    const overFoot = foot.getBoundingClientRect().top < innerHeight - 40;
    bar.classList.toggle('is-on', pastHero && !overFinal && !overFoot && !document.body.classList.contains('menu-open'));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- one glowing CTA at a time ---------- */
  const glows = $$('.glow');
  const pickGlow = () => {
    const vh = innerHeight; let best = null, bd = Infinity;
    glows.forEach(b => {
      const r = b.getBoundingClientRect();
      if (r.width === 0 || r.bottom < 70 || r.top > vh) return;
      const d = b.classList.contains('nav__cta') ? 1e6 : Math.abs(r.top + r.height / 2 - vh * 0.55);
      if (d < bd) { bd = d; best = b; }
    });
    glows.forEach(b => b.classList.toggle('is-glow', b === best && !reduce));
  };
  let gq = false;
  addEventListener('scroll', () => { if (!gq) { gq = true; requestAnimationFrame(() => { pickGlow(); gq = false; }); } }, { passive: true });
  addEventListener('resize', pickGlow); setTimeout(pickGlow, 300);

  /* ---------- hero router: grows a little with scroll ---------- */
  const hr = $('#heroRouter');
  if (hr && !reduce) {
    const tick = () => {
      const r = hero.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (innerHeight * 0.9)));
      hr.style.transform = `translate3d(0, ${(p * -24).toFixed(1)}px, 0) scale(${(1 + p * 0.14).toFixed(4)})`;
    };
    addEventListener('scroll', () => requestAnimationFrame(tick), { passive: true }); tick();
  }

  /* ---------- Netia dot band: ONE straight diagonal from the hero's top-right, down-left until it
     leaves the left edge (around the top of "Pakiety"). Performance: the dot pattern is drawn once
     into a canvas tile (one period P), used as a repeating background of a single strip that slides
     by exactly P with a CSS transform -> one composited layer, no per-dot DOM. ---------- */
  const band = $('#pdots');
  if (band && document.documentElement.getAttribute('data-hero') === '2') {
    const cols = ['#00B8C7', '#29A9E0', '#0072BC', '#6B3FA0', '#B5308C', '#E4007C', '#F06EAA', '#3FC8D8'];
    const hash = (i, j) => { let h = (i * 374761393 + j * 668265263) ^ 0x5bd1e995; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
    const tiles = {};
    const tile = (S, N, HALF) => {
      const key = S + '/' + HALF; if (tiles[key]) return tiles[key];
      const P = S * N, H = Math.ceil(2 * HALF + 2 * S), dpr = Math.min(2, window.devicePixelRatio || 1);
      const cv = document.createElement('canvas'); cv.width = Math.round(P * dpr); cv.height = Math.round(H * dpr);
      const cx = cv.getContext('2d'); cx.scale(dpr, dpr);
      const jMax = Math.floor(HALF / (S * 0.866)), sc = S / 34;
      for (let j = -jMax; j <= jMax; j++) {
        const pp = j * S * 0.866, k = 1 - Math.abs(pp) / HALF;
        for (let i = 0; i < N; i++) {
          const rj = hash(i, j + 50), rc = hash(i + 101, j + 7);
          if (k < 0.25 && rj > 0.55) continue;
          const r = (1.8 + k * k * 12 * (0.75 + rj * 0.4)) * sc;
          const x = i * S + (j & 1 ? S / 2 : 0), y = H / 2 + pp;
          cx.globalAlpha = 0.28 + k * 0.62; cx.fillStyle = cols[Math.floor((i / N) * cols.length * 2 + rc * 2.2) % cols.length];
          for (const dx of [-P, 0, P]) { cx.beginPath(); cx.arc(x + dx, y, r, 0, Math.PI * 2); cx.fill(); }   // wrap -> seamless tile
        }
      }
      let url = ''; try { url = cv.toDataURL('image/webp', 0.92); } catch (e) {}
      if (!url || url.indexOf('image/webp') < 0) url = cv.toDataURL('image/png');
      return (tiles[key] = { url, P, H });
    };
    let io = null;
    const build = () => {
      const W = document.documentElement.clientWidth, vh = innerHeight, mob = W <= 720;
      const S = mob ? 24 : 34, N = 24, HALF = mob ? 100 : 170;
      const T = tile(S, N, HALF);
      const light = $('main > section.grey, main > section.light');
      const exitY = light ? light.getBoundingClientRect().top + scrollY + (mob ? 40 : 80) : vh * 2.4;
      const xA = mob ? W * 1.15 : W * 1.18;                       // passes the top edge just right of the viewport
      const dx = -xA, dy = exitY, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len;
      const pad = HALF * 2.2;
      const sx = xA - ux * pad, sy = -uy * pad;                    // start above/right of the page
      const L = len + pad * 2;
      const ang = Math.atan2(uy, ux) * 180 / Math.PI;
      const hero = $('.hero'), h1 = $('.h-hero'), fine = $('.hero__fine');
      const hr = h1.getBoundingClientRect(), fr = fine.getBoundingClientRect();
      band.style.height = Math.ceil(exitY + HALF * 3) + 'px';
      band.style.setProperty('--hx', (hr.left + hr.width / 2) + 'px');
      band.style.setProperty('--hy', (hr.top + scrollY + hr.height * 0.75) + 'px');
      band.style.setProperty('--fx', (fr.left + fr.width / 2) + 'px');
      band.style.setProperty('--fy', (fr.top + scrollY + fr.height / 2) + 'px');
      band.innerHTML = `<div class="band__rot" style="left:${sx.toFixed(1)}px;top:${(sy - T.H / 2).toFixed(1)}px;width:${L.toFixed(0)}px;height:${T.H}px;transform:rotate(${ang.toFixed(3)}deg)">` +
        `<div class="band__strip" style="left:${-T.P}px;width:${(L + T.P).toFixed(0)}px;background-image:url(${T.url});background-size:${T.P}px ${T.H}px;--p:${T.P}px"></div></div>`;
      if (io) io.disconnect();
      if ('IntersectionObserver' in window) { io = new IntersectionObserver(es => es.forEach(en => band.classList.toggle('is-off', !en.isIntersecting))); io.observe(band); }
    };
    let tmr = 0, sig = '';
    const later = () => { clearTimeout(tmr); tmr = setTimeout(() => { const l = $('main > section.grey, main > section.light'); const s = innerWidth + 'x' + innerHeight + '@' + Math.round(l ? l.getBoundingClientRect().top + scrollY : 0); if (s !== sig) { sig = s; build(); } }, 250); };
    addEventListener('resize', later); addEventListener('load', later);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
    later();
    document.addEventListener('visibilitychange', () => band.classList.toggle('is-tab-hidden', document.hidden));
  }

  /* ---------- animated numbers ---------- */
  const tweenNum = (el, to, D = 800) => {
    const from = parseFloat(el.dataset.v ?? el.textContent) || 0;
    el.dataset.v = to;
    if (reduce || from === to) { el.textContent = to; return; }
    const t0 = performance.now();
    cancelAnimationFrame(el._raf);
    const step = n => { const p = Math.min(1, (n - t0) / D); el.textContent = Math.round(from + (to - from) * EASEF(p)); if (p < 1) el._raf = requestAnimationFrame(step); };
    el._raf = requestAnimationFrame(step);
  };

  /* ---------- price toggle ---------- */
  const tog = $('.toggle');
  const setMode = mode => {
    tog.classList.toggle('is-later', mode === 'later');
    $$('.toggle__b', tog).forEach(b => { const on = b.dataset.mode === mode; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); });
    $$('.price').forEach(p => {
      tweenNum($('.num', p), parseFloat($('.num', p).dataset[mode]), 900);
      p.classList.add('is-swap');
      setTimeout(() => { $$('[data-start-t]', p).forEach(t => t.textContent = t.dataset[mode + 'T']); p.classList.remove('is-swap'); }, 260);
    });
  };
  $$('.toggle__b', tog).forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));

  /* ---------- steps line ---------- */
  const steps = $('#steps'), fill = $('#stepsFill'), stepEls = $$('.step', steps);
  const stepTick = () => {
    const r = steps.getBoundingClientRect(), vh = innerHeight;
    const p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (r.height * 0.9 + vh * 0.15)));
    fill.style.transform = innerWidth <= 720 ? `scaleY(${p})` : `scaleX(${p})`;
    stepEls.forEach((s, i) => s.classList.toggle('is-lit', p >= i / (stepEls.length - 1) - 0.02 && p > 0.02));
  };
  addEventListener('scroll', () => requestAnimationFrame(stepTick), { passive: true });
  addEventListener('resize', stepTick); stepTick();

  /* ---------- FAQ ---------- */
  $$('.acc__i').forEach(i => $('.acc__q', i).addEventListener('click', () => {
    const open = !i.classList.contains('is-open');
    $$('.acc__i.is-open').forEach(o => { if (o !== i) { o.classList.remove('is-open'); $('.acc__q', o).setAttribute('aria-expanded', 'false'); } });
    i.classList.toggle('is-open', open);
    $('.acc__q', i).setAttribute('aria-expanded', open);
  }));

  /* ---------- mobile menu ---------- */
  const burger = $('#burger'), menu = $('#menu');
  const menuOpen = () => menu.classList.contains('is-open');
  const setMenu = on => {
    if (on === menuOpen()) return;
    menu.classList.toggle('is-open', on);
    menu.setAttribute('aria-hidden', !on);
    burger.setAttribute('aria-expanded', on);
    burger.setAttribute('aria-label', on ? 'Zamknij menu' : 'Otwórz menu');
    document.body.classList.toggle('menu-open', on);
    lock(on); onScroll();
  };
  burger.addEventListener('click', () => setMenu(!menuOpen()));
  document.addEventListener('click', e => { if (e.target.closest('.menu a[href^="#"]') && menuOpen()) setMenu(false); }, true);
  addEventListener('resize', () => { if (innerWidth > 1100 && menuOpen()) setMenu(false); });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    if (lenis()) return;
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const t = id === '#top' ? document.body : $(id);
    if (!t) return; e.preventDefault();
    scrollTo({ top: t === document.body ? 0 : t.getBoundingClientRect().top + scrollY - 80, behavior: reduce ? 'auto' : 'smooth' });
  }));

  /* ---------- picker (from v3) ---------- */
  const PK = {
    i300: { name: 'Internet do 300 Mb/s', speed: 300, tv: 'Bez telewizji', big: 30, sub: 'miesięcznie, od pierwszego miesiąca', then: null, thenTxt: 'Najtańsze wejście do Netii.', feats: ['Router Wi-Fi w cenie', 'Dostęp do aplikacji Netia GO'], say: 'Internet do 300 Mb/s za 30 zł' },
    t300: { name: 'Internet do 300 Mb/s + 93 kanały', speed: 300, tv: '93 kanały TV', big: 40, sub: 'miesięcznie', then: null, thenTxt: 'Giganagrywarka (100 h nagrywania) za 5 zł.', feats: ['Router WiFi, dekoder Netia Player i Netia GO w cenie', 'HBO Max, Disney+ i SkyShowtime opcjonalnie'], say: 'Internet 300 Mb/s + 93 kanały za 40 zł' },
    t1000: { name: 'Internet do 1000 Mb/s + TV', speed: 1000, tv: '93 kanały TV', big: 0, sub: 'przez 6 mies.', then: 70, thenTxt: 'od 7. miesiąca', feats: ['Router Wi-Fi 6 w cenie', 'Dekoder w cenie'], say: 'Internet do 1000 Mb/s + TV (93 kanały)' },
    t2000: { name: 'Internet do 2000 Mb/s + TV', speed: 2000, tv: '92 kanały TV', badge: true, big: 0, sub: 'przez 6 mies.', then: 85, thenTxt: 'od 7. miesiąca', feats: ['Router Wi-Fi 7 (Combo z ONT) w cenie', 'Dekoder w cenie', '2 Gb/s dostępne w technologii PON'], say: 'Internet do 2000 Mb/s + TV (92 kanały)' }
  };
  const MAP = {
    'net-s': ['i300', 'Na 1–2 osoby to najprostszy wybór: 30 zł od pierwszego miesiąca.'],
    'net-m': ['t1000', 'Szybsze łącza Netia ma w pakietach z telewizją. Przy 3–4 osobach polecam 1000 Mb/s.'],
    'net-l': ['t2000', 'Przy 5 i więcej urządzeniach polecam najszybsze łącze. Netia ma je w pakiecie z telewizją.'],
    'tv-s': ['t300', 'Internet i telewizja za 40 zł miesięcznie.'],
    'tv-m': ['t1000', 'Chcesz więcej kanałów? Jest też 1000 Mb/s + 186 kanałów: 0 zł do 12 mies., potem 140 zł/mies.'],
    'tv-l': ['t2000', 'Najlepsza cena za prędkość: po 6 miesiącach za 0 zł płacisz 85 zł/mies. za łącze do 2000 Mb/s.']
  };
  const sel = { need: store.get('netia-need', 'tv'), people: store.get('netia-people', 'm') };
  if (!['net', 'tv'].includes(sel.need)) sel.need = 'tv';
  if (!['s', 'm', 'l'].includes(sel.people)) sel.people = 'm';
  let current = PK.t1000;
  const R = { badge: $('.r-badge'), name: $('.r-name'), speed: $('.r-speed'), tv: $('.r-tv'), num: $('.r-num'), sub: $('.r-sub'), then: $('.r-then'), feats: $('.r-feats'), why: $('.r-why'), say: $('.r-say') };
  const render = animate => {
    const [key, why] = MAP[sel.need + '-' + sel.people];
    const p = PK[key]; current = p;
    const apply = () => {
      R.badge.hidden = !p.badge;
      R.name.textContent = p.name;
      tweenNum(R.speed, p.speed, 700);
      R.tv.textContent = p.tv;
      tweenNum(R.num, p.big, 700);
      R.sub.textContent = p.sub;
      if (p.then != null) {
        let n2 = $('.r-num2', R.then);
        if (!n2) { R.then.innerHTML = 'potem <b class="r-num2" data-v="0">0</b> zł/mies. <span></span>'; n2 = $('.r-num2', R.then); }
        $('span', R.then).textContent = p.thenTxt;
        tweenNum(n2, p.then, 700);
      } else R.then.textContent = p.thenTxt;
      R.feats.innerHTML = p.feats.map(f => '<li>' + f + '</li>').join('');
      R.why.textContent = why;
      R.say.textContent = p.say;
    };
    if (!animate || reduce) { apply(); return; }
    const fadeEls = [R.name, R.tv, R.sub, R.then, R.feats, R.why];
    fadeEls.forEach(el => el.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(6px)' }], { duration: 160, easing: EASE, fill: 'forwards' }));
    setTimeout(() => { apply(); fadeEls.forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { duration: 450, delay: i * 30, easing: EASE, fill: 'forwards' })); }, 160);
  };
  $$('.q').forEach(q => {
    const key = q.dataset.q, opts = $$('.opt', q);
    const mark = () => opts.forEach(o => o.setAttribute('aria-checked', String(o.dataset.v === sel[key])));
    mark();
    opts.forEach(o => o.addEventListener('click', () => { if (sel[key] === o.dataset.v) return; sel[key] = o.dataset.v; store.set('netia-' + key, o.dataset.v); mark(); render(true); }));
    q.addEventListener('keydown', e => {
      if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
      const i = opts.findIndex(o => o.dataset.v === sel[key]);
      const n = opts[(i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : opts.length - 1)) % opts.length];
      e.preventDefault(); n.focus(); n.click();
    });
  });
  R.speed.dataset.v = R.speed.textContent; R.num.dataset.v = R.num.textContent;
  const n2i = $('.r-num2'); if (n2i) n2i.dataset.v = n2i.textContent;
  render(false);

  /* ---------- modals ---------- */
  let lastFocus = null;
  const zoomBtn = $('#zoomBtn'), chScroll = $('#chScroll');
  const setZoom = on => { chScroll.classList.toggle('is-zoom', on); zoomBtn.setAttribute('aria-pressed', on); zoomBtn.textContent = on ? 'Pomniejsz' : 'Powiększ'; };
  const openModal = (id, pkg) => {
    const m = $('#m-' + id); if (!m || m.classList.contains('is-open')) return;
    if (menuOpen()) setMenu(false);
    if (id === 'callback') { const pk = $('.cb-pkg', m); pk.hidden = !pkg; if (pkg) $('b', pk).textContent = pkg; }
    if (id === 'kanaly') { setZoom(false); chScroll.scrollTop = 0; }
    m._lastFocus = document.activeElement;
    m.classList.add('is-open'); m.style.zIndex = 80 + $$('.modal.is-open').length; m.setAttribute('aria-hidden', 'false'); lock(true);
    setTimeout(() => { const f = $('input,button.modal__x', m); f && f.focus({ preventScroll: true }); }, 120);
  };
  const closeModal = m => {
    if (!m || !m.classList.contains('is-open')) return;
    m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true'); lock(false);
    const lf = m._lastFocus; m.style.zIndex = '';
    lf && lf.focus && lf.focus({ preventScroll: true });
  };
  $$('[data-callback]').forEach(b => b.addEventListener('click', () => openModal('callback', b.hasAttribute('data-from-picker') ? current.say : '')));
  $$('[data-modal]').forEach(b => b.addEventListener('click', () => openModal(b.dataset.modal)));
  $$('.modal').forEach(m => $$('[data-close]', m).forEach(c => c.addEventListener('click', () => closeModal(m))));
  zoomBtn.addEventListener('click', () => setZoom(!chScroll.classList.contains('is-zoom')));
  $('#chImg').addEventListener('click', e => {
    const was = chScroll.classList.contains('is-zoom');
    const r = e.currentTarget.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
    setZoom(!was);
    if (!was) requestAnimationFrame(() => { chScroll.scrollLeft = fx * chScroll.scrollWidth - chScroll.clientWidth / 2; chScroll.scrollTop = fy * chScroll.scrollHeight - chScroll.clientHeight / 2; });
  });
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = $$('.modal.is-open'); if (open.length) return closeModal(open.sort((a, b) => (+b.style.zIndex || 0) - (+a.style.zIndex || 0))[0]);
    if (menuOpen()) setMenu(false);
  });

  /* ---------- callback forms (demo) ---------- */
  const toast = $('#toast'); let tt;
  const showToast = msg => { toast.textContent = msg; toast.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('is-on'), 4200); };
  $$('form.cb').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    ['name', 'phone'].forEach(n => {
      const i = f.elements[n], v = i.value.trim();
      const bad = n === 'phone' ? v.replace(/\D/g, '').length < 9 : v.length < 2;
      i.classList.toggle('is-err', bad); if (bad && ok) { i.focus(); ok = false; }
    });
    if (!ok) { showToast('Podaj imię i numer telefonu (9 cyfr).'); return; }
    const cbx = f.elements.consent, err = $('.cb__err', f);
    if (cbx && !cbx.checked) {
      err.hidden = false; cbx.setAttribute('aria-invalid', 'true'); f.classList.add('cb--need-consent');
      cbx.focus({ preventScroll: true }); return;
    }
    f.reset();
    const m = f.closest('.modal'); if (m) closeModal(m);
    showToast('Dziękuję! Oddzwonię w ciągu [czas – do potwierdzenia]');
  }));
  $$('form.cb input').forEach(i => i.addEventListener('input', () => i.classList.remove('is-err')));
  $$('form.cb input[name=consent]').forEach(c => c.addEventListener('change', () => { const f = c.form; if (c.checked) { $('.cb__err', f).hidden = true; c.removeAttribute('aria-invalid'); f.classList.remove('cb--need-consent'); } }));

  /* ---------- router tile: gentle scroll tilt on touch ---------- */
  const rimg = $('#routerImg');
  if (rimg && matchMedia('(hover: none)').matches && !reduce) {
    addEventListener('scroll', () => requestAnimationFrame(() => {
      const r = rimg.getBoundingClientRect(), c = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      rimg.parentElement.style.transform = `perspective(900px) rotateX(${(c * 8).toFixed(2)}deg)`;
    }), { passive: true });
  }
})();
