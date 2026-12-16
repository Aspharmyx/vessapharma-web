/* v2: mobile nav + below-the-fold reveal. No dependencies. */
(function () {
  var btn = document.querySelector('.burger');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
    });
  }

  if (!('IntersectionObserver' in window)) { return; }
  // Never hide anything that is already on screen at load.
  var vh = window.innerHeight || document.documentElement.clientHeight;
  var items = Array.prototype.filter.call(
    document.querySelectorAll('.sec-head, .svc-row, .step, .spec, .plates, .certs, .faq details'),
    function (el) { return el.getBoundingClientRect().top > vh * 0.95; }
  );
  if (!items.length) { return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
  items.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
})();
