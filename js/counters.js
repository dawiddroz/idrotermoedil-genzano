/* counters.js — IntersectionObserver + rAF, zero GSAP, solo performance.now() */
(function () {
  'use strict';

  function animateCounter(el) {
    var target = parseFloat(el.dataset.count);
    var decimals = el.dataset.decimals ? parseInt(el.dataset.decimals, 10) : 0;
    var suffix = el.dataset.suffix || '';
    var animated = false;

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !animated) {
          animated = true;
          obs.disconnect();
          var start = performance.now();
          function tick() {
            var p = Math.min((performance.now() - start) / 1800, 1);
            var value = target * (1 - Math.pow(1 - p, 3));
            el.textContent = value.toFixed(decimals) + suffix;
            if (p < 1) {
              requestAnimationFrame(tick);
            } else {
              el.textContent = target.toFixed(decimals) + suffix;
            }
          }
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.3 });

    obs.observe(el);
  }

  function init() {
    document.querySelectorAll('.counter').forEach(animateCounter);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
