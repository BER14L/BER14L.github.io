/* Footer KJ mark (Lottie, built in EffectCraft: tools/effectcraft/kj-mark.jsx).
   lottie_light is fetched only when the footer is near; the mark plays once on entry.
   Reduced motion: it appears on its final frame, no playback. */
(function () {
  'use strict';
  var el = document.querySelector('.footer__mark[data-lottie]');
  if (!el || !('IntersectionObserver' in window)) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SRC = 'https://cdn.jsdelivr.net/npm/lottie-web@5.12.2/build/player/lottie_light.min.js';
  var anim = null, wantPlay = false;

  function load() {
    var s = document.createElement('script');
    s.src = SRC; s.async = true;
    s.onload = function () {
      anim = window.lottie.loadAnimation({
        container: el, renderer: 'svg', loop: false, autoplay: false, path: el.getAttribute('data-lottie'),
        rendererSettings: { preserveAspectRatio: 'xMinYMid meet' }
      });
      anim.addEventListener('DOMLoaded', function () {
        if (reduce) anim.goToAndStop(anim.totalFrames - 1, true);
        else if (wantPlay) anim.play();
      });
    };
    document.head.appendChild(s);
  }

  new IntersectionObserver(function (en, io) {
    if (en[0].isIntersecting) { io.disconnect(); load(); }
  }, { rootMargin: '600px 0px' }).observe(el);

  new IntersectionObserver(function (en, io) {
    if (!en[0].isIntersecting) return;
    io.disconnect();
    wantPlay = true;
    if (anim && anim.isLoaded && !reduce) anim.play();
  }, { threshold: 0.6 }).observe(el);
})();
