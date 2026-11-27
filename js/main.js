/* Motion system: Lenis (sole smooth-scroll engine) + GSAP ScrollTrigger. */
(function () {
  'use strict';
  var docEl = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;

  /* ---------- clock (Tbilisi) ---------- */
  var clock = document.getElementById('clock');
  var fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tbilisi', hour: '2-digit', minute: '2-digit' });
  function tick() { if (clock) { clock.textContent = fmt.format(new Date()); } }
  tick(); setInterval(tick, 20000);

  /* ---------- small-screen menu (works without GSAP) ---------- */
  var menuBtn = document.querySelector('.nav__menu');
  var navEl = document.querySelector('.nav');
  /* while the full-screen menu is open the page behind it is inert and does not scroll */
  function setMenu(open) {
    navEl.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    docEl.classList.toggle('menu-open', open);
    ['main', '.footer'].forEach(function (sel) { var el = document.querySelector(sel); if (el) el.inert = open; });
    if (window.__lenis) { if (open) window.__lenis.stop(); else window.__lenis.start(); }
  }
  function closeMenu() {
    if (!navEl.classList.contains('is-open')) return;
    setMenu(false);
  }
  window.closeMenu = closeMenu;
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      var open = !navEl.classList.contains('is-open');
      setMenu(open);
      if (open) { var first = navEl.querySelector('.nav__links a'); if (first) first.focus(); }
    });
    navEl.querySelectorAll('.nav__links a').forEach(function (a) { a.addEventListener('click', closeMenu); });
    window.matchMedia('(min-width: 861px)').addEventListener('change', function (e) { if (e.matches) closeMenu(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && navEl.classList.contains('is-open')) { closeMenu(); menuBtn.focus(); } });
  }

  /* ---------- index accordion (works without GSAP) ---------- */
  document.querySelectorAll('.row__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var row = btn.closest('.row');
      var open = !row.classList.contains('is-open');
      row.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      setTimeout(function () { if (window.ScrollTrigger) window.ScrollTrigger.refresh(); }, 600);
    });
  });

  /* ---------- VELL looks from the Maison Vell sprite sheet ---------- */
  var SHEET = { src: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_042056_1a704ff7-b0e5-4a9f-bbda-62392b819fb6.png&w=3840&q=85', w: 960, h: 540 };
  var LOOKS = [
    { n: '15', t: 'Blush feather jacket and satin trousers', x: 12, y: 48, w: 164, h: 448 },
    { n: '16', t: 'Sage pleated gown', x: 178, y: 48, w: 152, h: 448 },
    { n: '17', t: 'Champagne satin trench', x: 331, y: 48, w: 139, h: 448 },
    { n: '18', t: 'Blush billow blouse and trousers', x: 476, y: 48, w: 157, h: 448 },
    { n: '19', t: 'Powder-blue coat', x: 634, y: 48, w: 133, h: 448 },
    { n: '20', t: 'Ivory ruffle gown', x: 767, y: 48, w: 189, h: 448 }
  ];
  var track = document.querySelector('.vell__track');
  var lookEls = [];
  if (track) {
    LOOKS.forEach(function (l) {
      var el = document.createElement('div');
      el.className = 'look';
      el.style.backgroundImage = 'url("' + SHEET.src + '")';
      el.style.backgroundSize = (SHEET.w / l.w * 100) + '% auto';
      el.style.backgroundPosition = (l.x / (SHEET.w - l.w) * 100) + '% ' + (l.y / (SHEET.h - l.h) * 100) + '%';
      el.style.aspectRatio = l.w + ' / ' + l.h;
      track.appendChild(el);
      lookEls.push(el);
    });
  }
  var lookNo = document.getElementById('lookNo'), lookTitle = document.getElementById('lookTitle');
  var GAP = 520; // depth between looks (px)
  function placeLooks(p) {
    if (reduce) { /* reduced motion: no depth travel, looks crossfade in place */
      var at = p * (LOOKS.length - 1), fi = Math.round(at);
      lookEls.forEach(function (el, i) {
        el.style.transform = 'translate3d(-50%,0,0)';
        el.style.opacity = Math.min(1, Math.max(0, 1.5 - Math.abs(at - i) * 2)).toFixed(3);
        el.style.zIndex = String(i === fi ? 2 : 1);
      });
      if (lookNo && LOOKS[fi]) { lookNo.textContent = LOOKS[fi].n; lookTitle.textContent = LOOKS[fi].t; }
      return;
    }
    var travel = GAP * (LOOKS.length - 1) + 380;
    var front = 0, best = Infinity;
    lookEls.forEach(function (el, i) {
      var z = -i * GAP + p * travel;
      var side = (i % 2 ? 1 : -1) * 12;
      var op = z > 260 ? Math.max(0, 1 - (z - 260) / 220) : Math.min(1, 1 + (z + GAP * 3.4) / GAP);
      el.style.transform = 'translate3d(calc(-50% + ' + side + '%),0,' + z + 'px)';
      el.style.opacity = op.toFixed(3);
      el.style.zIndex = String(1000 + Math.round(z));
      var d = Math.abs(z - 120);
      if (d < best && op > .2) { best = d; front = i; }
    });
    if (lookNo && LOOKS[front]) { lookNo.textContent = LOOKS[front].n; lookTitle.textContent = LOOKS[front].t; }
  }
  placeLooks(0);

  /* ---------- word splitting with an unsplit accessible copy ---------- */
  function split(el) {
    var text = el.textContent.trim();
    el.textContent = '';
    var sr = document.createElement('span');
    sr.className = 'visually-hidden';
    sr.textContent = text;
    var vis = document.createElement('span');
    vis.setAttribute('aria-hidden', 'true');
    text.split(/\s+/).forEach(function (word, i, all) {
      var w = document.createElement('span');
      w.className = 'w';
      w.style.overflow = 'hidden';
      w.style.verticalAlign = 'top';
      var wi = document.createElement('span');
      wi.className = 'wi';
      wi.style.display = 'inline-block';
      wi.textContent = word;
      w.appendChild(wi);
      vis.appendChild(w);
      if (i < all.length - 1) vis.appendChild(document.createTextNode(' '));
    });
    el.appendChild(sr);
    el.appendChild(vis);
    return vis.querySelectorAll('.wi');
  }

  if (!window.gsap || !window.ScrollTrigger) { docEl.classList.add('no-motion'); return; }
  var gsap = window.gsap, ST = window.ScrollTrigger;
  gsap.registerPlugin(ST);

  /* ---------- Lenis ---------- */
  var lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    window.__lenis = lenis;
    lenis.on('scroll', ST.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }
  /* anchor jumps: measure the absolute position ourselves (pin spacers confuse element targets) */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      var target = id === '#top' ? null : document.querySelector(id);
      if (id !== '#top' && !target) return;
      e.preventDefault();
      closeMenu();
      var y = target ? target.getBoundingClientRect().top + window.scrollY : 0;
      if (lenis) lenis.scrollTo(y, { duration: 1.4, force: true });
      else window.scrollTo(0, y);
      if (target) { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
    });
  });

  /* ---------- hero intro: the laser prints the name ---------- */
  var rows = gsap.utils.toArray('.hero__row');
  var heroBits = gsap.utils.toArray('.hero__kicker, .hero__lede, .hero__data > div, .hero__cue, .nav');
  if (reduce) {
    /* reduced motion: the name and the details fade in, nothing sweeps or travels */
    if (window.HeroField) window.HeroField.setScan(1);
    gsap.set(rows, { clipPath: 'none' });
    gsap.fromTo(rows, { autoAlpha: 0 }, { autoAlpha: 1, duration: .8, stagger: .15, delay: .1, ease: 'power1.out' });
    gsap.from(heroBits, { autoAlpha: 0, duration: .8, stagger: .05, delay: .4, ease: 'power1.out' });
  } else {
    var scan = document.querySelector('.hero__scan');
    var hero = document.querySelector('.hero');
    var s = { v: 0 };
    gsap.set(heroBits, { autoAlpha: 0, y: 14 });
    var tl = gsap.timeline({ delay: .25 });
    tl.set(scan, { autoAlpha: 1, y: 0 })
      .to(s, {
        v: 1, duration: 1.9, ease: 'power2.inOut',
        onUpdate: function () {
          var y = s.v * hero.offsetHeight;
          gsap.set(scan, { y: y });
          if (window.HeroField) window.HeroField.setScan(s.v);
          rows.forEach(function (r) {
            var top = r.getBoundingClientRect().top - hero.getBoundingClientRect().top;
            var pct = Math.max(0, Math.min(100, 100 - (y - top) / r.offsetHeight * 100));
            r.style.clipPath = 'inset(0 0 ' + pct + '% 0)';
          });
        }
      })
      .to(scan, { autoAlpha: 0, duration: .4 }, '-=.1')
      .to(heroBits, { autoAlpha: 1, y: 0, duration: .9, stagger: .06, ease: 'power3.out' }, '-=.7');

    gsap.to('.hero__name', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__field', { opacity: .25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* ---------- split headings ---------- */
  var splitTweens = [];
  function buildSplits(final) {
    splitTweens.forEach(function (t) { if (t.scrollTrigger) t.scrollTrigger.kill(); t.kill(); });
    splitTweens = [];
    document.querySelectorAll('[data-split]').forEach(function (el) {
      var words = split(el);
      if (final) return;
      var tw;
      if (reduce && !el.classList.contains('manifesto__text')) {
        tw = gsap.from(words, { opacity: 0, duration: .8, stagger: .03, ease: 'power1.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      } else if (el.classList.contains('manifesto__text')) {
        gsap.set(words, { opacity: .12 });
        tw = gsap.to(words, { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
      } else {
        gsap.set(words, { yPercent: 105 });
        tw = gsap.to(words, { yPercent: 0, duration: 1, stagger: .045, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
      }
      splitTweens.push(tw);
    });
  }
  buildSplits(false);
  window.addEventListener('langchange', function () {
    buildSplits(true);
    if (window.HeroField) window.HeroField.setScan(1);
    rows.forEach(function (r) { r.style.clipPath = 'inset(0 0 0% 0)'; });
    requestAnimationFrame(function () { ST.refresh(); });
  });

  /* ---------- generic reveals ---------- */
  /* reduced motion keeps the reveals as plain fades (no travel) */
  gsap.utils.toArray('.label, .jel__lede, .vell__lede, .about__body p, .lab__copy > p, .ledger dl > div, .skills__table tr, .row, .contact__links li').forEach(function (el) {
    gsap.from(el, { y: reduce ? 0 : 24, autoAlpha: 0, duration: reduce ? .7 : .9, ease: reduce ? 'power1.out' : 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
  {
    /* manifesto layers: the laser runs along the stack */
    var layers = gsap.utils.toArray('.manifesto__layers li');
    gsap.to(layers, { '--p': 1, stagger: .5, ease: 'none', scrollTrigger: { trigger: '.manifesto__layers', start: 'top 92%', end: 'top 50%', scrub: true } });
    /* receipt prints */
    if (!reduce) gsap.fromTo('.receipt__paper', { yPercent: -100 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.receipt', start: 'top 85%', end: 'top 35%', scrub: true } });
  }

  /* ---------- layout-dependent scenes ---------- */
  var scenes = gsap.utils.toArray('.jel__scene');
  function setScene(i) { scenes.forEach(function (s, j) { s.classList.toggle('is-active', j === i); }); }

  var mm = gsap.matchMedia();
  mm.add({ desk: '(min-width: 1101px)', mob: '(max-width: 1100px)', rm: '(prefers-reduced-motion: reduce)' }, function (ctx) {
    var c = ctx.conditions;
    var pinned = c.desk && !c.rm;

    /* JelPOS chapter */
    if (pinned) {
      ST.create({ trigger: '.jel__pin', start: 'top top', end: '+=180%', pin: true, onUpdate: function (st) { setScene(Math.min(3, Math.floor(st.progress * 4))); } });
    } else {
      scenes.forEach(function (s, i) { ST.create({ trigger: s, start: 'top 70%', end: 'bottom 40%', onToggle: function (st) { if (st.isActive) setScene(i); } }); });
    }

    /* VELL runway */
    ST.create({
      trigger: pinned ? '.vell__stage' : '.vell__runway',
      start: pinned ? 'top top' : 'top 80%',
      end: pinned ? '+=220%' : 'bottom 20%',
      pin: pinned ? '.vell__stage' : false,
      scrub: true,
      onUpdate: function (st) { placeLooks(st.progress); }
    });

    /* Approach: horizontal track */
    var trackEl = document.querySelector('.approach__track');
    if (pinned) {
      document.querySelector('.approach').classList.remove('no-pin');
      var dist = function () { return Math.max(0, trackEl.scrollWidth - window.innerWidth); };
      gsap.to(trackEl, { x: function () { return -dist(); }, ease: 'none', scrollTrigger: { trigger: '.approach__pin', start: 'top top', end: function () { return '+=' + dist(); }, pin: true, scrub: true, invalidateOnRefresh: true } });
      gsap.fromTo('.approach__progress span', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.approach__pin', start: 'top top', end: function () { return '+=' + dist(); }, scrub: true, invalidateOnRefresh: true } });
    } else {
      document.querySelector('.approach').classList.add('no-pin');
      gsap.utils.toArray('.step').forEach(function (st) { gsap.from(st, { y: c.rm ? 0 : 30, autoAlpha: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: st, start: 'top 88%', once: true } }); });
    }
    return function () { gsap.set('.approach__track', { clearProps: 'transform' }); };
  });

  /* ---------- lab topology draws itself ---------- */
  var wires = gsap.utils.toArray('.lab__map .wires path');
  var nodes = gsap.utils.toArray('.lab__map .n');
  {
    wires.forEach(function (p) { var L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
    var labTl = gsap.timeline({ scrollTrigger: { trigger: '.lab__map', start: 'top 80%', end: 'center 45%', scrub: true } });
    labTl.from(nodes, { autoAlpha: 0, y: 10, stagger: .15, duration: .4 }, 0)
         .to(wires, { strokeDashoffset: 0, stagger: .12, duration: .6, ease: 'none' }, .1);
  }

  /* ---------- cursor + magnetic (fine pointers) ---------- */
  if (finePointer && !reduce) {
    var cur = document.querySelector('.cursor'), label = cur.querySelector('.cursor__label');
    var cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
    window.addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; cur.classList.add('is-on'); }, { passive: true });
    document.addEventListener('pointerleave', function () { cur.classList.remove('is-on'); });
    gsap.ticker.add(function () { cx += (tx - cx) * .22; cy += (ty - cy) * .22; cur.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)'; });
    document.addEventListener('pointerover', function (e) {
      var el = e.target.closest('a, button');
      cur.classList.toggle('is-hover', !!el);
      label.textContent = el && el.classList.contains('row__btn') ? (window.I18N && window.I18N.lang === 'ka' ? 'გახსნა' : 'OPEN') : '';
    });
    document.querySelectorAll('.magnetic').forEach(function (m) {
      m.addEventListener('pointermove', function (e) {
        var r = m.getBoundingClientRect();
        gsap.to(m, { x: (e.clientX - r.left - r.width / 2) * .3, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4, ease: 'power3.out' });
      });
      m.addEventListener('pointerleave', function () { gsap.to(m, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1,.45)' }); });
    });
  }

  /* refresh after fonts and the sprite sheet settle */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ST.refresh(); });
  window.addEventListener('load', function () { ST.refresh(); });
})();
