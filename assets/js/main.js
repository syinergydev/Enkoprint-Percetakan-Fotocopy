/* Rejeki Cetak — interaksi & animasi */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nav = document.querySelector('.nav');

  /* ---------- navbar: transparan di atas hero, solid saat scroll ---------- */
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle('solid', window.scrollY > 40 || !document.querySelector('.hero'));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- menu mobile ---------- */
  var burger = document.querySelector('.burger');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* ---------- dropdown ---------- */
  var items = document.querySelectorAll('.menu > li.has-dd');
  items.forEach(function (li) {
    var btn = li.querySelector(':scope > button');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var willOpen = !li.classList.contains('open');
      items.forEach(function (o) { o.classList.remove('open'); o.querySelector(':scope > button').setAttribute('aria-expanded', 'false'); });
      if (willOpen) { li.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
    if (window.matchMedia('(hover:hover)').matches) {
      li.addEventListener('mouseenter', function () { li.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); });
      li.addEventListener('mouseleave', function () { li.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); });
    }
  });
  document.addEventListener('click', function () {
    items.forEach(function (o) { o.classList.remove('open'); });
  });

  /* tutup menu mobile saat link di-klik */
  document.querySelectorAll('.menu a').forEach(function (a) {
    a.addEventListener('click', function () { if (nav) nav.classList.remove('menu-open'); });
  });

  /* tandai link aktif */
  var here = (location.pathname.split('/').pop() || 'index.html');
  document.querySelectorAll('.menu a[href]').forEach(function (a) {
    if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
  });

  /* ---------- hero carousel: 3 foto, ganti tiap 5 detik, crossfade ---------- */
  var slides = document.querySelectorAll('.hero .slide');
  if (slides.length) {
    var idx = 0, timer = null, hasGsap = !!window.gsap && !reduce;

    function kenBurns(slide) {
      if (!hasGsap) return;
      var img = slide.querySelector('img');
      gsap.fromTo(img, { scale: 1.09 }, { scale: 1, duration: 6.2, ease: 'none', overwrite: true });
    }
    function show(i) {
      slides.forEach(function (s, k) { s.classList.toggle('active', k === i); });
      kenBurns(slides[i]);
    }
    function next() { idx = (idx + 1) % slides.length; show(idx); }
    function start() { stop(); timer = setInterval(next, 5000); }
    function stop() { if (timer) clearInterval(timer); timer = null; }

    show(0);
    start();
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });
  }

  /* ---------- animasi masuk (GSAP + ScrollTrigger) ---------- */
  if (window.gsap && !reduce) {
    document.documentElement.classList.add('reveal-ready');
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    gsap.from('.nav', { yPercent: -100, duration: .8, ease: 'power3.out', clearProps: 'transform' });
    var heroIn = document.querySelector('.hero-text');
    if (heroIn) {
      gsap.from(heroIn.children, { y: 28, opacity: 0, duration: 1, ease: 'power3.out', stagger: .12, delay: .15 });
    }

    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      gsap.from(el, {
        y: 42, opacity: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 86%', once: true }
      });
    });

    /* gambar: reveal dengan skala halus */
    document.querySelectorAll('.media img').forEach(function (img) {
      gsap.fromTo(img, { scale: 1.12 }, {
        scale: 1, duration: 1.6, ease: 'power2.out',
        scrollTrigger: { trigger: img, start: 'top 90%', once: true }
      });
    });

    /* daftar bertahap */
    document.querySelectorAll('[data-stagger]').forEach(function (wrap) {
      gsap.from(wrap.children, {
        y: 22, opacity: 0, duration: .8, ease: 'power3.out', stagger: .1,
        scrollTrigger: { trigger: wrap, start: 'top 88%', once: true }
      });
    });
  }
})();
