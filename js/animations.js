/* animations.js — GSAP ScrollTrigger: reveal once:true (MAI onLeaveBack), parallax */
(function () {
  'use strict';

  (function initGSAP() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      if (window.__gsapRetries === undefined) window.__gsapRetries = 0;
      if (++window.__gsapRetries > 32) return;
      setTimeout(initGSAP, 250);
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    /* Sync Lenis (in entrambi i retry-loop, flag anti-doppione) */
    if (window.lenis && !window.__lenisSynced) {
      window.lenis.on('scroll', ScrollTrigger.update);
      window.__lenisSynced = true;
    }

    /* Pre-hide: CSS default 1, qui set 0 subito dopo registerPlugin (niente flash) */
    gsap.set('.reveal', { opacity: 0, y: 40 });
    gsap.set('.reveal-grid > *', { opacity: 0, y: 40 });

    /* Griglie: stagger sui children, once:true */
    document.querySelectorAll('.reveal-grid').forEach(function (grid) {
      ScrollTrigger.create({
        trigger: grid,
        start: 'top 82%',
        once: true,
        onEnter: function () {
          gsap.fromTo(
            grid.children,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'power3.out' }
          );
        }
      });
    });

    /* Singoli .reveal FUORI dalle griglie (fix Sciamanna: due passate, mai una sola) */
    document.querySelectorAll('.reveal').forEach(function (el) {
      if (el.closest('.reveal-grid')) return;
      ScrollTrigger.create({
        trigger: el,
        start: 'top 82%',
        once: true,
        onEnter: function () {
          gsap.fromTo(
            el,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
          );
        }
      });
    });

    /* Parallax sottile — immagine "Chi siamo" (scrub, non reveal) */
    var aboutImg = document.querySelector('.about__media img');
    if (aboutImg) {
      gsap.fromTo(
        aboutImg,
        { yPercent: -10, scale: 1.15 },
        {
          yPercent: 10,
          scale: 1.15,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about__media',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    }

    window.__gsapReady = true;
    ScrollTrigger.refresh();
  })();
})();
