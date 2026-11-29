/* Ported from design-canvas/project/Main.dc.html — no libraries. */
class Site {
  constructor() {
    this.state = { menu: false, step: 0, sheet: 0, time: this.tbilisi(), filter: 'all', copied: '', poster: false, hz: false, cursor: false, js: false };
    this.toggleMenu = () => this.setState({ menu: !this.state.menu });
    this.closeMenu = () => this.setState({ menu: false });
    this.onMenuKey = (e) => { if (e && e.key === 'Escape') this.setState({ menu: false }); };
    this.copyEmail = () => {
      const addr = 'k.jeladze@kalusoft.com';
      const done = (ok) => {
        this.setState({ copied: ok ? 'ok' : 'no' });
        clearTimeout(this.copyT);
        this.copyT = setTimeout(() => this.setState({ copied: '' }), 2600);
      };
      try { navigator.clipboard.writeText(addr).then(() => done(true), () => done(false)); }
      catch (err) { done(false); }
    };
  }

  tbilisi() {
    try { return new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tbilisi', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()); }
    catch (e) { return ''; }
  }

  renderVals() {
    const s = this.state;
    const t = (x) => (window.LANG ? window.LANG.t(x) : x);
    const ka = !!(window.LANG && window.LANG.lang === 'ka');
    const SH = [['01', 'ა', 'Load-bearing software'], ['02', 'ბ', 'Index'], ['03', 'გ', 'JelPOS'], ['04', 'დ', 'VELL'], ['05', 'ე', 'About'], ['06', 'ვ', 'Approach'], ['07', 'ზ', 'Interests'], ['08', 'ჱ', 'Contact']];
    const sh = SH[s.sheet] || SH[0];
    const cls = ['site'];
    if (s.js) cls.push('is-js');
    if (s.poster) cls.push('is-poster');
    if (s.hz) cls.push('is-hz');
    if (s.cursor) cls.push('has-cursor');
    if (s.menu) cls.push('menu-open');
    const on = (i) => (s.step === i ? ' is-on' : '');
    const dn = (i) => (i <= s.step ? ' is-done' : '');
    const STEPS = ['Take the order', 'Read the floor', 'Fire to the kitchen', 'Let the table order', 'Keep selling offline'];
    const ALTS = [
      'JelPOS till screen: coffee products on the left, the ticket for table 7 on the right totalling 51.70 lari.',
      'JelPOS floor plan: tables in the main hall and terrace marked free, seated, ordered or waiting on the bill; table 7 selected.',
      'JelPOS kitchen display: four tickets, oldest first, the oldest highlighted as late and a new QR order arriving.',
      'JelPOS QR ordering: a table card with a QR code, a guest menu on a phone, and the order arriving at the till.',
      'JelPOS offline mode: four sales queued in the outbox while offline, then replayed and marked synced when the connection returns.'
    ];
    const T = [
      ['Sync engines', 'se'], ['Multi-tenancy', 'infra'], ['LLM tooling', 'ai'], ['Offline-first web apps', 'web'],
      ['Data modelling', 'se'], ['Firestore security rules', 'infra'], ['IndexedDB', 'web'], ['Agents in real workflows', 'ai'],
      ['Conflict resolution', 'se'], ['Content Security Policy', 'infra'], ['Web performance', 'web'], ['Retrieval', 'ai'],
      ['Testing what the rules allow', 'se'], ['Hardening headers', 'infra'], ['Accessibility', 'web'], ['Search by meaning', 'ai'],
      ['API design', 'se'], ['Observability', 'infra'], ['Variable fonts', 'web'], ['Plain JavaScript', 'se'],
      ['Deploy pipelines', 'infra'], ['Motion on the web', 'web']
    ];
    const F = [['all', 'All'], ['se', 'Software engineering'], ['infra', 'Infrastructure'], ['ai', 'AI'], ['web', 'Web']];
    const pad = (n) => (n < 10 ? '0' + n : '' + n);
    const terms = T.map((t, i) => ({ name: t[0], no: pad(i + 1), cls: 'term' + (s.filter === 'all' || s.filter === t[1] ? ' is-on' : '') }));
    const filters = F.map((f) => ({
      label: t(f[1]),
      count: pad(f[0] === 'all' ? T.length : T.filter((t) => t[1] === f[0]).length),
      pressed: s.filter === f[0] ? 'true' : 'false',
      pick: () => this.setState({ filter: f[0] })
    }));
    const shown = s.filter === 'all' ? T.length : T.filter((t) => t[1] === s.filter).length;
    const fl = F.find((f) => f[0] === s.filter);
    return {
      accent: '#B43A26',
      rootClass: cls.join(' '),
      sheetNo: sh[0], sheetGeo: sh[1], sheetName: t(sh[2]),
      time: s.time || '--:--',
      menuOpen: s.menu,
      menuLabel: t(s.menu ? 'Close' : 'Menu'),
      menuExpanded: s.menu ? 'true' : 'false',
      toggleMenu: this.toggleMenu, closeMenu: this.closeMenu, onMenuKey: this.onMenuKey,
      on0: on(0), on1: on(1), on2: on(2), on3: on(3), on4: on(4),
      d0: dn(0), d1: dn(1), d2: dn(2), d3: dn(3), d4: dn(4),
      stepNo: pad(s.step + 1), stepName: t(STEPS[s.step]), screenAlt: t(ALTS[s.step]),
      terms: terms, filters: filters,
      filterSummary: ka
        ? t(fl ? fl[1] : 'All') + ': მონიშნულია ' + shown + ' ინტერესი ' + T.length + '-დან.'
        : (fl ? fl[1] : 'All') + ': ' + shown + ' of ' + T.length + ' interests highlighted.',
      copyEmail: this.copyEmail,
      copyLabel: t(s.copied === 'ok' ? 'Copied ✓' : 'Copy address'),
      copyNote: s.copied === 'ok' ? t('On your clipboard') : s.copied === 'no' ? t('Copy is blocked here. Select the address above.') : ''
    };
  }

  hzOk() { return !!(this.mqHz && this.mqHz.matches) && !this.reduce && !this.poster; }

  componentDidMount() {
    const w = window;
    const mm = (q) => (w.matchMedia ? w.matchMedia(q) : { matches: false });
    this.reduce = mm('(prefers-reduced-motion: reduce)').matches;
    this.fine = mm('(hover: hover) and (pointer: fine)').matches;
    this.poster = w.innerHeight > 2200;
    this.mqHz = mm('(min-width: 900px)');
    this.px = -10000; this.py = -10000; this.lx = 0; this.ly = 0;
    this.aN = 0.5; this.letF = []; this.dirty = true; this.mv = false;
    this.railX = 0; this.railT = 0; this.hzDist = 0; this.lit = -1; this.hp = 0;
    this.setState({ js: true, poster: this.poster, hz: this.hzOk(), cursor: this.fine && !this.reduce && !this.poster, time: this.tbilisi() });
    this.clock = setInterval(() => { const t = this.tbilisi(); if (t !== this.state.time) this.setState({ time: t }); }, 15000);
    this.onScroll = () => { this.dirty = true; };
    this.onResize = () => { this.measure(); this.dirty = true; };
    this.onMove = (e) => { this.px = e.clientX; this.py = e.clientY; this.target(e.target); };
    this.onOut = (e) => { if (!e.relatedTarget && this.el && this.el.cur) this.el.cur.setAttribute('data-mode', 'off'); };
    this.onHz = () => this.setState({ hz: this.hzOk() });
    this.onLang = () => { if (this.el) this.pickWords(); this.setState({}); requestAnimationFrame(() => { this.measure(); this.dirty = true; }); };
    w.addEventListener('langchange', this.onLang);
    w.addEventListener('scroll', this.onScroll, { passive: true, capture: true });
    w.addEventListener('resize', this.onResize);
    w.addEventListener('pointermove', this.onMove, { passive: true });
    w.addEventListener('pointerout', this.onOut);
    if (this.mqHz.addEventListener) this.mqHz.addEventListener('change', this.onHz);
    this.raf0 = requestAnimationFrame(() => {
      this.collect();
      this.measure();
      const tick = (t) => { this.frame(t); this.raf = requestAnimationFrame(tick); };
      this.raf = requestAnimationFrame(tick);
    });
  }

  componentDidUpdate(pp, ps) {
    if (ps.hz !== this.state.hz) requestAnimationFrame(() => { this.measure(); this.dirty = true; });
    if (ps.menu !== this.state.menu) {
      document.documentElement.style.overflow = this.state.menu ? 'hidden' : '';
      const open = this.state.menu;
      /* aria-modal menu: keep Tab and screen readers out of the page behind it */
      document.querySelectorAll('main, .skip').forEach((el) => { el.inert = open; });
      requestAnimationFrame(() => {
        const t = open ? document.querySelector('.menu a') : document.querySelector('.nav__btn');
        if (t && t.focus && (open || document.activeElement === document.body)) t.focus();
      });
    }
  }

  componentWillUnmount() {
    const w = window;
    cancelAnimationFrame(this.raf0); cancelAnimationFrame(this.raf);
    clearInterval(this.clock); clearTimeout(this.copyT);
    w.removeEventListener('scroll', this.onScroll, { capture: true });
    w.removeEventListener('resize', this.onResize);
    w.removeEventListener('pointermove', this.onMove);
    w.removeEventListener('pointerout', this.onOut);
    w.removeEventListener('langchange', this.onLang);
    if (this.mqHz && this.mqHz.removeEventListener) this.mqHz.removeEventListener('change', this.onHz);
    if (this.io) this.io.disconnect();
    if (this.ro) this.ro.disconnect();
    document.documentElement.style.overflow = '';
  }

  collect() {
    const q = (s) => document.querySelector(s);
    const qa = (s) => Array.prototype.slice.call(document.querySelectorAll(s));
    this.el = {
      hero: q('[data-hero]'), beam: q('[data-beam]'), bPath: q('[data-b-path]'), bArrow: q('[data-b-arrow]'),
      bLine: q('[data-b-line]'), bP: q('[data-b-p]'), bMom: q('[data-b-mom]'), bDa: q('[data-b-da]'), bDb: q('[data-b-db]'),
      bTick: q('[data-b-tick]'), bTa: q('[data-b-ta]'), bTb: q('[data-b-tb]'),
      readA: q('[data-read-a]'), readM: q('[data-read-m]'), readP: q('[data-read-p]'),
      jel: q('[data-jel]'), vell: q('[data-vell]'), track: q('[data-track]'), stage: q('[data-rstage]'),
      rail: q('[data-rail]'), rbar: q('[data-rbar]'),
      cur: q('[data-cur-root]'), curH: q('[data-cur-h]'), curV: q('[data-cur-v]'), curDot: q('[data-cur-dot]'), curLab: q('[data-cur-lab]'),
      peek: q('[data-peek-box]')
    };
    this.letters = qa('[data-flex]');
    this.steps = qa('[data-step]');
    this.sheets = qa('[data-sheet]');
    this.pickWords();
    this.mags = qa('[data-mag]');
    this.views = qa('[data-view]');
    const rev = qa('[data-reveal]');
    if (this.reduce || this.poster || !('IntersectionObserver' in window)) {
      rev.forEach((el) => el.setAttribute('data-in', ''));
    } else {
      this.io = new IntersectionObserver((es) => {
        es.forEach((en) => { if (en.isIntersecting) { en.target.setAttribute('data-in', ''); this.io.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
      rev.forEach((el) => this.io.observe(el));
    }
    if ('ResizeObserver' in window) {
      this.ro = new ResizeObserver(() => this.measure());
      this.views.forEach((v) => this.ro.observe(v));
    }
  }

  /* two About paragraphs exist (EN, KA); animate the one that is displayed */
  pickWords() {
    const all = Array.prototype.slice.call(document.querySelectorAll('[data-words]'));
    const w = all.find((el) => el.getClientRects().length) || all[0] || null;
    this.el.words = w;
    this.wordEls = w ? Array.prototype.slice.call(w.querySelectorAll('.w')) : [];
    this.lit = -1; this.dirty = true;
  }

  measure() {
    const e = this.el; if (!e) return;
    this.views.forEach((v) => v.style.setProperty('--s', (v.clientWidth / 1000).toFixed(4)));
    if (e.track && e.rail && e.stage) {
      if (this.state.hz) {
        e.track.style.height = '';
        this.hzDist = Math.max(0, e.rail.scrollWidth - e.stage.clientWidth);
        e.track.style.height = (e.stage.offsetHeight + this.hzDist) + 'px';
      } else {
        e.track.style.height = '';
        e.rail.style.transform = '';
        this.hzDist = 0; this.railX = 0; this.railT = 0;
      }
    }
  }

  frame(t) {
    const e = this.el; if (!e) return;
    const vh = window.innerHeight;
    if (this.dirty) { this.dirty = false; this.scrollWork(vh); }
    if (e.hero) {
      const r = e.hero.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) {
        if (!this.reduce) this.letters_(t, r);
        this.beam_(t, r);
      }
    }
    if (this.state.hz && e.rail) {
      const d = this.railT - this.railX;
      if (Math.abs(d) > 0.3) {
        this.railX += d * 0.14;
        e.rail.style.transform = 'translate3d(' + (-this.railX).toFixed(1) + 'px,0,0)';
      }
    }
    if (this.state.cursor) this.cursor_();
  }

  scrollWork(vh) {
    const e = this.el;
    const cl = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
    if (e.hero) {
      const r = e.hero.getBoundingClientRect();
      this.hp = cl(-r.top / Math.max(1, r.height));
      e.hero.style.setProperty('--hp', this.hp.toFixed(4));
    }
    let sh = 0;
    this.sheets.forEach((el) => { if (el.getBoundingClientRect().top < vh * 0.45) sh = +el.getAttribute('data-sheet'); });
    let st = 0;
    if (!this.poster) this.steps.forEach((el, i) => { if (el.getBoundingClientRect().top < vh * 0.55) st = i; });
    if (sh !== this.state.sheet || st !== this.state.step) this.setState({ sheet: sh, step: st });
    if (e.jel) {
      const r = e.jel.getBoundingClientRect();
      e.jel.style.setProperty('--jp', (this.poster ? 1 : cl((vh - r.top) / (vh * 0.9))).toFixed(4));
    }
    if (e.vell) {
      const r = e.vell.getBoundingClientRect();
      e.vell.style.setProperty('--vp', (this.poster ? 0.4 : cl((vh * 0.9 - r.top) / (vh * 1.2))).toFixed(4));
    }
    if (e.track && e.rail) {
      if (this.state.hz && e.stage) {
        const r = e.track.getBoundingClientRect();
        const span = Math.max(1, r.height - e.stage.offsetHeight);
        const p = cl(-r.top / span);
        this.railT = p * this.hzDist;
        if (e.rbar) e.rbar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      } else if (e.rbar) {
        const m = e.rail.scrollWidth - e.rail.clientWidth;
        e.rbar.style.transform = 'scaleX(' + (m > 0 ? cl(e.rail.scrollLeft / m) : 0).toFixed(4) + ')';
      }
    }
    if (e.words && this.wordEls.length) {
      const r = e.words.getBoundingClientRect();
      const n = this.wordEls.length;
      const p = this.reduce || this.poster ? 1 : cl((vh * 0.82 - r.top) / (r.height + vh * 0.2));
      const lit = Math.round(p * n);
      if (lit !== this.lit) {
        this.wordEls.forEach((wd, i) => { if (i < lit) wd.setAttribute('data-lit', ''); else wd.removeAttribute('data-lit'); });
        this.lit = lit;
      }
    }
  }

  letters_(t, hr) {
    const L = this.letters; if (!L.length) return;
    const inside = this.fine && this.py >= hr.top && this.py <= hr.bottom;
    const tg = [];
    if (inside) {
      for (let i = 0; i < L.length; i++) {
        const b = L[i].getBoundingClientRect();
        const dx = this.px - (b.left + b.width / 2);
        const dy = this.py - (b.top + b.height / 2);
        tg.push(Math.exp(-(dx * dx) / 45000 - (dy * dy) / 160000));
      }
    } else {
      for (let i = 0; i < L.length; i++) tg.push(0.28 + 0.28 * Math.sin(t / 900 - i * 0.6));
    }
    for (let i = 0; i < L.length; i++) {
      const c = this.letF[i] == null ? tg[i] : this.letF[i];
      const v = c + (tg[i] - c) * 0.1;
      if (this.letF[i] == null || Math.abs(v - c) > 0.0015) { this.letF[i] = v; L[i].style.setProperty('--f', v.toFixed(3)); }
    }
  }

  beam_(t, hr) {
    const e = this.el; if (!e.bPath || !e.beam) return;
    let tg;
    const inside = this.fine && this.py >= hr.top && this.py <= hr.bottom;
    if (inside) {
      const sv = e.beam.getBoundingClientRect();
      const k = sv.width / 600;
      tg = (this.px - sv.left - 40 * k) / (520 * k);
    } else {
      tg = this.reduce ? 0.5 : 0.5 + 0.3 * Math.sin(t / 2400);
    }
    tg = tg < 0.08 ? 0.08 : tg > 0.92 ? 0.92 : tg;
    this.aN += (tg - this.aN) * (this.reduce ? 1 : 0.08);
    const a = this.aN, b = 1 - a, load = 0.3 + 0.7 * (this.hp || 0);
    const key = a.toFixed(3) + '|' + load.toFixed(3);
    if (key === this.beamKey) return;
    this.beamKey = key;
    const amp = (10 + 30 * load) * 48;
    const def = (u) => (u <= a ? (b * u * (1 - b * b - u * u)) / 6 : (a * (1 - u) * (1 - a * a - (1 - u) * (1 - u))) / 6);
    let d = '';
    for (let k = 0; k <= 52; k++) {
      const u = k / 52;
      d += (k ? ' L' : 'M') + (40 + u * 520).toFixed(1) + ' ' + (130 + amp * def(u)).toFixed(1);
    }
    e.bPath.setAttribute('d', d);
    const ax = 40 + a * 520, ay = amp * def(a);
    e.bArrow.setAttribute('transform', 'translate(' + ax.toFixed(1) + ' ' + ay.toFixed(1) + ')');
    const len = 34 + 44 * load;
    e.bLine.setAttribute('y1', (118 - len).toFixed(1));
    e.bP.setAttribute('y', (114 - len).toFixed(1));
    const pk = 190 + 48 * load * (a * b / 0.25);
    e.bMom.setAttribute('points', '40,190 ' + ax.toFixed(1) + ',' + pk.toFixed(1) + ' 560,190');
    e.bDa.setAttribute('x2', ax.toFixed(1));
    e.bDb.setAttribute('x1', ax.toFixed(1));
    e.bTick.setAttribute('x1', ax.toFixed(1));
    e.bTick.setAttribute('x2', ax.toFixed(1));
    e.bTa.setAttribute('x', ((40 + ax) / 2).toFixed(1));
    e.bTb.setAttribute('x', ((ax + 560) / 2).toFixed(1));
    if (e.readA) e.readA.textContent = 'a = ' + a.toFixed(2) + ' L';
    if (e.readM) e.readM.textContent = 'M max = ' + (a * b).toFixed(3) + ' PL';
    if (e.readP) e.readP.textContent = 'P × ' + load.toFixed(2);
  }

  target(el) {
    const e = this.el; if (!e || !el || !el.closest) return;
    const a = el.closest('a,button');
    const mode = a ? 'link' : el.closest('[data-cad]') ? 'cad' : '';
    this.cMode = mode;
    this.cLab = a ? a.getAttribute('data-cur') || '' : '';
    if (e.cur && e.cur.getAttribute('data-mode') !== mode) e.cur.setAttribute('data-mode', mode);
    if (e.peek) {
      const pk = el.closest('[data-peek]');
      const v = pk ? pk.getAttribute('data-peek') : '';
      if (e.peek.getAttribute('data-show') !== v) e.peek.setAttribute('data-show', v);
    }
    this.mv = true;
  }

  cursor_() {
    const e = this.el; if (!e.curDot || this.px < -9000) return;
    const x = this.px, y = this.py;
    e.curDot.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    e.curH.style.transform = 'translate3d(0,' + y + 'px,0)';
    e.curV.style.transform = 'translate3d(' + x + 'px,0,0)';
    this.lx += (x - this.lx) * 0.22;
    this.ly += (y - this.ly) * 0.22;
    e.curLab.style.transform = 'translate3d(' + (this.lx + 18).toFixed(1) + 'px,' + (this.ly + 16).toFixed(1) + 'px,0)';
    const p4 = (n) => { const s = '' + Math.max(0, Math.round(n)); return '0000'.slice(s.length) + s; };
    const txt = this.cMode === 'cad' ? 'X ' + p4(x) + '  Y ' + p4(y) : (this.cLab || '');
    if (txt !== this.lastLab) { e.curLab.textContent = txt; this.lastLab = txt; }
    if (e.peek) e.peek.style.transform = 'translate3d(' + (this.lx + 30).toFixed(1) + 'px,' + (this.ly - 105).toFixed(1) + 'px,0)';
    if (this.mv) {
      this.mv = false;
      this.mags.forEach((m) => {
        const inn = m.firstElementChild; if (!inn) return;
        const r = m.getBoundingClientRect();
        const dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2);
        if (Math.abs(dx) < r.width / 2 + 60 && Math.abs(dy) < r.height / 2 + 50) inn.style.transform = 'translate3d(' + (dx * 0.2).toFixed(1) + 'px,' + (dy * 0.3).toFixed(1) + 'px,0)';
        else if (inn.style.transform) inn.style.transform = '';
      });
    }
  }

  setState(p) {
    const prev = Object.assign({}, this.state);
    this.state = Object.assign({}, this.state, p);
    this.render();
    if (this.mounted) this.componentDidUpdate({}, prev);
  }

  render() {
    const v = this.renderVals(), s = this.state, d = document;
    if (!this.dom) {
      const qa = (q) => Array.prototype.slice.call(d.querySelectorAll(q));
      this.dom = {
        root: d.querySelector('.site'), binds: qa('[data-bind]'), btn: d.querySelector('[data-toggle-menu]'),
        menu: d.getElementById('site-menu'), steps: qa('[data-step]'), scrs: qa('.scr'), segs: qa('.seg'),
        views: qa('[data-view]'), chips: qa('[data-filter]'), cats: qa('[data-cat]')
      };
    }
    const m = this.dom;
    const attr = (el, k, val) => { if (el && el.getAttribute(k) !== val) el.setAttribute(k, val); };
    if (m.root && m.root.className !== v.rootClass) m.root.className = v.rootClass;
    m.binds.forEach((el) => {
      const t = v[el.getAttribute('data-bind')];
      const x = t == null ? '' : String(t);
      if (el.textContent !== x) el.textContent = x;
    });
    attr(m.btn, 'aria-expanded', v.menuExpanded);
    if (m.menu && m.menu.hidden === !!v.menuOpen) m.menu.hidden = !v.menuOpen;
    m.steps.forEach((el, i) => el.classList.toggle('is-on', i === s.step));
    m.scrs.forEach((el, i) => el.classList.toggle('is-on', i === s.step));
    m.segs.forEach((el, i) => el.classList.toggle('is-done', i <= s.step));
    m.views.forEach((el) => attr(el, 'aria-label', v.screenAlt));
    m.chips.forEach((el) => attr(el, 'aria-pressed', el.getAttribute('data-filter') === s.filter ? 'true' : 'false'));
    m.cats.forEach((el) => { const c = el.getAttribute('data-cat'); el.classList.toggle('is-on', s.filter === 'all' || s.filter === c); });
  }
}

(function boot() {
  const site = new Site();
  site.render();
  document.addEventListener('click', (e) => {
    const t = e.target && e.target.closest ? e.target.closest('[data-toggle-menu],[data-close-menu],[data-copy],[data-filter]') : null;
    if (!t) return;
    if (t.hasAttribute('data-toggle-menu')) site.toggleMenu();
    else if (t.hasAttribute('data-close-menu')) site.closeMenu();
    else if (t.hasAttribute('data-copy')) site.copyEmail();
    else site.setState({ filter: t.getAttribute('data-filter') });
  });
  /* Escape closes the menu wherever focus is, including the Close button in the header */
  document.addEventListener('keydown', (e) => { if (site.state.menu) site.onMenuKey(e); });
  site.componentDidMount();
  site.mounted = true;
})();
