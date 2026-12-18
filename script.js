/* B.ONE PARFUMS — page behaviour
   Phone number is the one published in the brand's own Instagram bio: 0674648849
   (Morocco), so the WhatsApp deep link is +212 674 648 849. */

(function () {
  var PHONE = '212674648849';

  function waLink(topic) {
    var msg = topic
      ? 'السلام عليكم، أرغب في معرفة تفاصيل ' + topic + ' والأسعار.'
      : 'السلام عليكم، أرغب في معرفة التشكيلة المتوفرة والأسعار.';
    return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg);
  }

  // In-page links that only jump to the contact block keep their anchor;
  // anything else with data-wa opens WhatsApp with a pre-filled message.
  document.querySelectorAll('[data-wa]').forEach(function (el) {
    var href = el.getAttribute('href') || '';
    var topic = el.getAttribute('data-wa-topic');
    if (href === '#contact') return;
    el.setAttribute('href', waLink(topic));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });

  var main = document.getElementById('wa-main');
  if (main) main.setAttribute('href', waLink());

  // Card links scroll to the contact block and carry their topic into its button
  document.querySelectorAll('[data-wa-topic]').forEach(function (el) {
    el.addEventListener('click', function () {
      if (main) main.setAttribute('href', waLink(el.getAttribute('data-wa-topic')));
    });
  });

  // Mobile nav
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Hero slider: crossfade with a slow scale drift, RTL order, dots + arrows,
  // swipe on touch, pause on hover and focus.
  var slider = document.getElementById('heroSlider');
  if (slider) {
    var art = slider.closest('.hero-art');
    var slides = Array.prototype.slice.call(slider.querySelectorAll('.slide'));
    var dots = Array.prototype.slice.call(document.querySelectorAll('.slider-dots .dot'));
    var prevBtn = slider.querySelector('.slider-arrow.prev');
    var nextBtn = slider.querySelector('.slider-arrow.next');
    var index = 0, timer = null, hovering = false, focused = false;
    var DELAY = 4800;
    var staticRender = /[?&]static=1/.test(location.search);
    var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    function paint() {
      slides.forEach(function (s, n) {
        s.classList.toggle('is-active', n === index);
        s.setAttribute('aria-hidden', n === index ? 'false' : 'true');
      });
      dots.forEach(function (d, n) {
        d.classList.toggle('is-active', n === index);
        d.setAttribute('aria-selected', n === index ? 'true' : 'false');
      });
      if (art) art.setAttribute('data-accent', slides[index].getAttribute('data-accent') || 'green');
    }
    function schedule() {
      clearTimeout(timer);
      timer = null;
      if (staticRender || reduceMotion || hovering || focused || document.hidden) return;
      timer = setTimeout(function () { go(index + 1); }, DELAY);
    }
    function go(i) {
      index = (i + slides.length) % slides.length;
      paint();
      schedule();
    }
    function stop() { clearTimeout(timer); timer = null; }

    if (prevBtn) prevBtn.addEventListener('click', function () { go(index - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { go(index + 1); });
    dots.forEach(function (d, n) {
      d.addEventListener('click', function () { go(n); });
    });

    slider.addEventListener('keydown', function (e) {
      // RTL: the slide on the left is the next one, so ArrowLeft advances.
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index + 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(index - 1); }
    });

    slider.addEventListener('mouseenter', function () { hovering = true; stop(); });
    slider.addEventListener('mouseleave', function () { hovering = false; schedule(); });
    slider.addEventListener('focusin', function () { focused = true; stop(); });
    slider.addEventListener('focusout', function () {
      if (!slider.contains(document.activeElement)) { focused = false; schedule(); }
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else schedule();
    });

    var startX = null, startY = null;
    slider.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse') return;
      startX = e.clientX; startY = e.clientY;
    });
    slider.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      startX = null; startY = null;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
      // RTL: dragging right pulls the next slide in from the left.
      if (dx > 0) go(index + 1); else go(index - 1);
    });

    var wanted = (location.search.match(/[?&]slide=(\d+)/) || [])[1];
    index = wanted ? (parseInt(wanted, 10) - 1) % slides.length : 0;
    paint();
    schedule();
  }

  // Reveal on scroll (skip when the page is captured as a static render)
  var items = document.querySelectorAll('.reveal');
  if (/[?&]static=1/.test(location.search)) {
    items.forEach(function (el) { el.classList.add('in'); });
    document.documentElement.classList.add('static-render');
    return;
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Fail-open: if the observer never fires (old browser, capture tool, slow
  // paint), anything already on screen is shown anyway. Off-screen sections
  // keep their scroll reveal.
  setTimeout(function () {
    items.forEach(function (el) {
      if (el.classList.contains('in')) return;
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('in');
    });
  }, 1200);

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
