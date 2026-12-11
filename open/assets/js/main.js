/* =========================================================
   SONG NA YE — Portfolio interactions
   ========================================================= */
(function () {
  'use strict';

  var doc = document;
  var body = doc.body;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function markActive(id) {
    navLinks.forEach(function (a) {
      a.classList.toggle('is-active', id !== null && a.getAttribute('data-nav') === id);
    });
  }

  /* ---------------- Nav ---------------- */
  var nav = doc.getElementById('nav');
  var burger = doc.getElementById('burger');
  var mobileMenu = doc.getElementById('mobileMenu');
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll('.nav__menu a'));
  var toTop = doc.getElementById('toTop');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle('is-solid', y > 48);
    if (toTop) toTop.classList.toggle('is-visible', y > 700);
    if (y < window.innerHeight * 0.6) markActive(null);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* mobile menu */
  function setMenu(open) {
    if (!mobileMenu || !burger) return;
    mobileMenu.classList.toggle('is-open', open);
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    body.style.overflow = open ? 'hidden' : '';
  }
  if (burger) {
    burger.addEventListener('click', function () {
      setMenu(!mobileMenu.classList.contains('is-open'));
    });
  }
  if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
  }
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (mobileMenu && mobileMenu.classList.contains('is-open')) setMenu(false);
    }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1024 && mobileMenu && mobileMenu.classList.contains('is-open')) setMenu(false);
  });

  /* active section */
  var sections = ['about', 'portfolio', 'lecture', 'video', 'contact']
    .map(function (id) { return doc.getElementById(id); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var navObs = new IntersectionObserver(function (entries) {
      var visible = entries
        .filter(function (en) { return en.isIntersecting; })
        .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; })[0];
      if (visible) markActive(visible.target.id);
    }, { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.2, 0.6] });
    sections.forEach(function (s) { navObs.observe(s); });
  }

  /* to top */
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------------- Reveal ---------------- */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll('[data-reveal]'));
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          revObs.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { revObs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------------- Hero slider ---------------- */
  var slides = Array.prototype.slice.call(doc.querySelectorAll('.hero__slide'));
  var dots = Array.prototype.slice.call(doc.querySelectorAll('#heroDots button'));
  var heroIndex = doc.getElementById('heroIndex');
  var current = 0;
  var heroTimer = null;

  function showSlide(i) {
    if (!slides.length) return;
    current = (i + slides.length) % slides.length;
    slides.forEach(function (s, idx) { s.classList.toggle('is-active', idx === current); });
    dots.forEach(function (d, idx) {
      d.classList.toggle('is-active', idx === current);
      d.setAttribute('aria-selected', idx === current ? 'true' : 'false');
    });
    if (heroIndex) heroIndex.textContent = ('0' + (current + 1)).slice(-2);
  }
  function startHero() {
    if (reduceMotion || slides.length < 2) return;
    stopHero();
    heroTimer = window.setInterval(function () { showSlide(current + 1); }, 6000);
  }
  function stopHero() {
    if (heroTimer) window.clearInterval(heroTimer);
    heroTimer = null;
  }
  dots.forEach(function (d, idx) {
    d.addEventListener('click', function () { showSlide(idx); startHero(); });
  });
  startHero();
  doc.addEventListener('visibilitychange', function () {
    if (doc.hidden) stopHero(); else startHero();
  });

  /* ---------------- Portfolio filter ---------------- */
  var tabs = Array.prototype.slice.call(doc.querySelectorAll('.tab'));
  var cats = Array.prototype.slice.call(doc.querySelectorAll('.cat'));
  var portfolioSection = doc.getElementById('portfolio');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var filter = tab.getAttribute('data-filter');
      tabs.forEach(function (t) { t.classList.toggle('is-active', t === tab); });
      cats.forEach(function (cat) {
        var show = filter === 'all' || cat.getAttribute('data-cat') === filter;
        cat.classList.toggle('is-hidden', !show);
      });
      var tabsTop = doc.getElementById('tabs');
      if (tabsTop && portfolioSection) {
        var rect = tabsTop.getBoundingClientRect();
        if (rect.top < 60 || rect.top > 200) {
          var top = tabsTop.getBoundingClientRect().top + window.scrollY - 68;
          window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
        }
      }
    });
  });

  /* ---------------- Lightbox ---------------- */
  var lbItems = Array.prototype.slice.call(doc.querySelectorAll('[data-lightbox]'));
  var lightbox = doc.getElementById('lightbox');
  var lbImg = doc.getElementById('lbImg');
  var lbCap = doc.getElementById('lbCap');
  var lbClose = doc.getElementById('lbClose');
  var lbPrev = doc.getElementById('lbPrev');
  var lbNext = doc.getElementById('lbNext');
  var lbIndex = 0;
  var lastFocus = null;

  function openLightbox(item) {
    lbIndex = lbItems.indexOf(item);
    renderLightbox();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    body.style.overflow = 'hidden';
    lastFocus = doc.activeElement;
    if (lbClose) lbClose.focus();
  }
  function renderLightbox() {
    var item = lbItems[lbIndex];
    if (!item) return;
    var src = item.getAttribute('data-src') || item.getAttribute('src');
    var full = item.getAttribute('data-full') || src;
    lbImg.src = full;
    lbImg.alt = item.getAttribute('alt') || '';
    lbCap.textContent = item.getAttribute('data-caption') || '';
    var multi = lbItems.length > 1;
    lbPrev.style.display = multi ? '' : 'none';
    lbNext.style.display = multi ? '' : 'none';
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function stepLightbox(dir) {
    lbIndex = (lbIndex + dir + lbItems.length) % lbItems.length;
    renderLightbox();
  }
  lbItems.forEach(function (item) {
    item.addEventListener('click', function (e) {
      e.preventDefault();
      openLightbox(item);
    });
  });
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', function () { stepLightbox(-1); });
  if (lbNext) lbNext.addEventListener('click', function () { stepLightbox(1); });
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  /* ---------------- Video modal ---------------- */
  var vmodal = doc.getElementById('vmodal');
  var vmFrame = doc.getElementById('vmFrame');
  var vmClose = doc.getElementById('vmClose');
  var videoThumb = doc.getElementById('videoThumb');
  var VIDEO_ID = 'fhI9BafdYHw';

  function openVideo() {
    if (!vmodal) return;
    vmFrame.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + VIDEO_ID +
      '?autoplay=1&rel=0" title="송나예 진행 영상" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    vmodal.classList.add('is-open');
    vmodal.setAttribute('aria-hidden', 'false');
    body.style.overflow = 'hidden';
    if (vmClose) vmClose.focus();
  }
  function closeVideo() {
    if (!vmodal) return;
    vmodal.classList.remove('is-open');
    vmodal.setAttribute('aria-hidden', 'true');
    vmFrame.innerHTML = '';
    body.style.overflow = '';
    if (videoThumb) videoThumb.focus();
  }
  if (videoThumb) videoThumb.addEventListener('click', openVideo);
  if (vmClose) vmClose.addEventListener('click', closeVideo);
  if (vmodal) {
    vmodal.addEventListener('click', function (e) {
      if (e.target === vmodal) closeVideo();
    });
  }

  /* ---------------- Keyboard ---------------- */
  doc.addEventListener('keydown', function (e) {
    var lbOpen = lightbox && lightbox.classList.contains('is-open');
    var vmOpen = vmodal && vmodal.classList.contains('is-open');
    if (e.key === 'Escape') {
      if (lbOpen) closeLightbox();
      if (vmOpen) closeVideo();
    }
    if (lbOpen) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); }
    }
  });

  /* ---------------- Smooth anchor fallback for reduced motion ---------------- */
  if (reduceMotion) {
    doc.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id.length > 1) {
          var target = doc.querySelector(id);
          if (target) {
            e.preventDefault();
            target.scrollIntoView();
            history.replaceState(null, '', id);
          }
        }
      });
    });
  }

  /* ---------------- If images fail, mark for styling ---------------- */
  doc.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () {
      img.setAttribute('data-broken', 'true');
      console.warn('Image failed:', img.currentSrc || img.src);
    });
  });
})();
