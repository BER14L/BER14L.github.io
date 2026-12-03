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
  function menuLabel() {
    var lbl = menuBtn && menuBtn.querySelector('span');
    if (lbl && window.I18N) lbl.textContent = window.I18N.t(navEl.classList.contains('is-open') ? 'nav.close' : 'nav.menu');
  }
  function setMenu(open) {
    navEl.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuLabel();
    docEl.classList.toggle('menu-open', open);
    ['.skip', 'main', '.footer'].forEach(function (sel) { var el = document.querySelector(sel); if (el) el.inert = open; });
    /* the open menu scrolls itself (phone landscape); Lenis must let its wheel events through */
    navEl.toggleAttribute('data-lenis-prevent', open);
    if (window.__lenis) { if (open) window.__lenis.stop(); else window.__lenis.start(); }
  }
  window.addEventListener('langchange', menuLabel);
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

  /* ---------- hero intro: the name is on screen from the first paint ---------- */
  /* (it is also the LCP element). The laser makes one fast pass over the field and the
     name while the details settle in; any wheel, touch, key or click skips to the end. */
  var heroBits = gsap.utils.toArray('.hero__kicker, .hero__lede, .hero__data > div, .hero__cue, .nav');
  if (reduce) {
    /* reduced motion: no sweep, no travel; the details simply fade in */
    if (window.HeroField) window.HeroField.setScan(1);
    gsap.from(heroBits, { autoAlpha: 0, duration: .6, stagger: .04, delay: .1, ease: 'power1.out' });
  } else {
    var scan = document.querySelector('.hero__scan');
    var hero = document.querySelector('.hero');
    var s = { v: 0 };
    gsap.set(heroBits, { autoAlpha: 0, y: 14 });
    var tl = gsap.timeline({ delay: .1 });
    tl.set(scan, { autoAlpha: 1, y: 0 })
      .to(s, {
        v: 1, duration: .9, ease: 'power2.inOut',
        onUpdate: function () {
          gsap.set(scan, { y: s.v * hero.offsetHeight });
          if (window.HeroField) window.HeroField.setScan(s.v);
        }
      })
      .to(scan, { autoAlpha: 0, duration: .25 }, '-=.05')
      .to(heroBits, { autoAlpha: 1, y: 0, duration: .6, stagger: .04, ease: 'power3.out' }, .3);
    var skipEvents = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
    var unbindSkip = function () { skipEvents.forEach(function (e) { window.removeEventListener(e, skipIntro); }); };
    var skipIntro = function () { if (tl.progress() < 1) tl.progress(1); unbindSkip(); };
    skipEvents.forEach(function (e) { window.addEventListener(e, skipIntro, { passive: true }); });
    tl.eventCallback('onComplete', unbindSkip);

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
    requestAnimationFrame(function () { recheckFit(); ST.refresh(); });
  });

  /* ---------- generic reveals ---------- */
  /* reduced motion keeps the reveals as plain fades (no travel) */
  gsap.utils.toArray('.label, .jel__lede, .case__sub, .case__problem p, .tally, .case__constraints dl > div, .dec, .case__processText p, .case__mods, .about__body p, .record__lede, .record__row, .lab__copy > p, .lab__learn > div, .ledger dl > div, .skills__table tr, .row, .contact__ask, .contact__links li').forEach(function (el) {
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

  /* pin the JelPOS chapter only when it fits the screen: on short or narrow desktops
     (and in the longer Georgian copy) part of it would sit below the fold for the whole pin */
  var jelPin = document.querySelector('.jel__pin');
  function jelFits() { return Math.max(jelPin.offsetHeight, jelPin.scrollHeight) <= window.innerHeight + 1; }
  var fitState = null;
  function recheckFit() {
    if (fitState === null) return;
    if (jelFits() !== fitState) gsap.matchMediaRefresh();
  }

  var mm = gsap.matchMedia();
  mm.add({ desk: '(min-width: 1101px)', mob: '(max-width: 1100px)', rm: '(prefers-reduced-motion: reduce)' }, function (ctx) {
    var c = ctx.conditions;
    var pinned = c.desk && !c.rm;
    fitState = jelFits();

    /* JelPOS chapter */
    if (pinned && fitState) {
      ST.create({ trigger: '.jel__pin', start: 'top top', end: '+=180%', pin: true, onUpdate: function (st) { setScene(Math.min(3, Math.floor(st.progress * 4))); } });
    } else {
      scenes.forEach(function (s, i) { ST.create({ trigger: s, start: 'top 70%', end: 'bottom 40%', onToggle: function (st) { if (st.isActive) setScene(i); } }); });
    }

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

  /* ---------- topology maps (lab, JelPOS architecture) draw themselves ---------- */
  /* one timeline per svg: the case study ships a wide and a tall drawing, only one is shown */
  gsap.utils.toArray('.lab__map svg, .case__map svg').forEach(function (svg) {
    var wires = svg.querySelectorAll('.wires path');
    var nodes = svg.querySelectorAll('.n');
    wires.forEach(function (p) {
      var L = 2000;
      try { L = p.getTotalLength() || L; } catch (e) {}
      p.style.strokeDasharray = L; p.style.strokeDashoffset = L;
    });
    var each = 1.2 / Math.max(1, nodes.length);
    var mapTl = gsap.timeline({ scrollTrigger: { trigger: svg, start: 'top 80%', end: 'center 45%', scrub: true } });
    mapTl.from(nodes, { autoAlpha: 0, y: reduce ? 0 : 10, stagger: each, duration: .4 }, 0)
         .to(wires, { strokeDashoffset: 0, stagger: each, duration: .6, ease: 'none' }, .1);
  });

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

  /* refresh after fonts settle */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { recheckFit(); ST.refresh(); });
  window.addEventListener('load', function () { recheckFit(); ST.refresh(); });
  var fitTimer = 0;
  window.addEventListener('resize', function () { clearTimeout(fitTimer); fitTimer = setTimeout(recheckFit, 250); });
})();
