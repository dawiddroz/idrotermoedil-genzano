/* main.js — non-GSAP: Lenis retry-loop, navbar, header, sticky CTA, lightbox, anchor, safety net */
(function () {
  'use strict';

  /* Lenis — UNA istanza, own rAF loop, retry 250ms */
  (function initLenis() {
    if (typeof Lenis === 'undefined') {
      if (window.__lenisRetries === undefined) window.__lenisRetries = 0;
      if (++window.__lenisRetries > 40) return;
      setTimeout(initLenis, 250);
      return;
    }
    window.lenis = new Lenis({
      duration: 1.2,
      easing: function (t) { return 1 - Math.pow(1 - t, 3); },
      smoothWheel: true
    });
    function raf(time) {
      window.lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    if (typeof ScrollTrigger !== 'undefined' && !window.__lenisSynced) {
      window.lenis.on('scroll', ScrollTrigger.update);
      window.__lenisSynced = true;
    }
  })();

  /* Burger mobile */
  var burger = document.getElementById('navBurger');
  var menu = document.getElementById('navMenu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    });
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.remove('is-open');
        burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        burger.setAttribute('aria-label', 'Apri il menu');
      });
    });
  }

  /* Header is-scrolled + sticky CTA */
  var header = document.getElementById('header');
  var stickyCta = document.getElementById('stickyCta');
  var heroEl = document.querySelector('.hero');
  var stickyThreshold = 600;

  function updateStickyThreshold() {
    if (heroEl) stickyThreshold = Math.max(heroEl.offsetHeight - 100, 200);
  }
  updateStickyThreshold();
  window.addEventListener('resize', updateStickyThreshold);

  function onScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (stickyCta) stickyCta.classList.toggle('is-visible', y > stickyThreshold);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Anchor smooth: Lenis se pronto, altrimenti scrollIntoView */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id === '#top' || id === '#') {
        e.preventDefault();
        if (window.lenis) window.lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (window.lenis) {
        window.lenis.scrollTo(target, { offset: -80, duration: 1.4 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* Lightbox gallery */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightbox.classList.add('is-open');
    if (window.lenis) window.lenis.stop();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    if (window.lenis) window.lenis.start();
  }

  document.querySelectorAll('.gallery-card').forEach(function (card) {
    card.addEventListener('click', function () {
      var img = card.querySelector('img');
      if (img) openLightbox(img.src, img.alt);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox || e.target === lightboxImg) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });

  /* Safety net 4s — GATED: rivela SOLO se initGSAP non è mai arrivato */
  setTimeout(function () {
    if (window.__gsapReady) return;
    var els = document.querySelectorAll(
      '.reveal, .hero__badge, .hero__title .word span, .hero__subtitle, .hero__cta, .hero__stats, .service-card, .gallery-card'
    );
    for (var i = 0; i < els.length; i++) {
      els[i].style.opacity = '1';
      els[i].style.transform = 'none';
    }
  }, 4000);
})();
