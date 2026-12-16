/* Vessa Pharma — Minimal, dependency-free interactive behavior (TR & EN) */
(function () {
  'use strict';

  var WA_PHONE = '905324082111';
  var CONTACT_EMAIL = 'info@vessapharma.com';
  var IS_EN = (document.documentElement.lang || 'tr').toLowerCase().indexOf('en') === 0;

  /* 1. Sticky Header Elevation */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 2. Mobile Navigation Drawer */
  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.focus();
      }
    });
  }

  /* 3. Interactive Product Category Tabs */
  document.querySelectorAll('[data-tabs]').forEach(function (root) {
    var btns = root.querySelectorAll('[role="tab"]');
    var panels = root.querySelectorAll('[role="tabpanel"]');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('aria-controls');
        btns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        panels.forEach(function (p) {
          p.classList.toggle('is-active', p.id === targetId);
        });
      });
    });
  });

  /* 4. Interactive Quote / Brief Configurator (WhatsApp + Email + Copy) */
  document.querySelectorAll('[data-quote-builder]').forEach(function (form) {
    var readInitial = function (groupName, multi) {
      var group = form.querySelector('[data-chip-group="' + groupName + '"]');
      if (!group) return multi ? [] : '';
      var selected = Array.prototype.slice.call(group.querySelectorAll('.chip.is-selected')).map(function (c) {
        return c.getAttribute('data-value') || c.textContent.trim();
      });
      return multi ? selected : (selected[0] || '');
    };

    var state = {
      model: readInitial('model', false),
      categories: readInitial('categories', true),
      quantity: readInitial('quantity', false),
      extras: readInitial('extras', true)
    };

    var outModel = form.querySelector('[data-out="model"]');
    var outCats = form.querySelector('[data-out="categories"]');
    var outQty = form.querySelector('[data-out="quantity"]');
    var outExtras = form.querySelector('[data-out="extras"]');
    var copyStatus = form.querySelector('[data-copy-status]');

    var emptyCatLabel = IS_EN ? 'Not specified' : 'Belirtilmedi';
    var emptyExtrasLabel = IS_EN ? 'Manufacturing only' : 'Sadece üretim';

    var syncSummary = function () {
      if (outModel) outModel.textContent = state.model || emptyCatLabel;
      if (outCats) outCats.textContent = state.categories.length ? state.categories.join(', ') : emptyCatLabel;
      if (outQty) outQty.textContent = state.quantity || emptyCatLabel;
      if (outExtras) outExtras.textContent = state.extras.length ? state.extras.join(', ') : emptyExtrasLabel;
    };

    form.querySelectorAll('[data-chip-group]').forEach(function (group) {
      var key = group.getAttribute('data-chip-group');
      var multi = group.getAttribute('data-multi') === 'true';
      group.querySelectorAll('.chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          var val = chip.getAttribute('data-value') || chip.textContent.trim();
          if (multi) {
            var idx = state[key].indexOf(val);
            if (idx > -1) {
              state[key].splice(idx, 1);
              chip.classList.remove('is-selected');
              chip.setAttribute('aria-pressed', 'false');
            } else {
              state[key].push(val);
              chip.classList.add('is-selected');
              chip.setAttribute('aria-pressed', 'true');
            }
          } else {
            state[key] = val;
            group.querySelectorAll('.chip').forEach(function (c) {
              var sel = c === chip;
              c.classList.toggle('is-selected', sel);
              c.setAttribute('aria-pressed', String(sel));
            });
          }
          syncSummary();
        });
      });
    });

    var buildMessage = function () {
      var name = (form.querySelector('[name="name"]') || {}).value || '';
      var contact = (form.querySelector('[name="contact"]') || {}).value || '';
      var notes = (form.querySelector('[name="notes"]') || {}).value || '';

      var lines = IS_EN
        ? [
            'Hello Vessa Pharma team, I would like to request a quote and initial consultation for cosmetic contract manufacturing:',
            '',
            '• Manufacturing Model: ' + (state.model || emptyCatLabel),
            '• Product Categories: ' + (state.categories.length ? state.categories.join(', ') : emptyCatLabel),
            '• Estimated Batch Quantity: ' + (state.quantity || emptyCatLabel),
            '• Support Scope: ' + (state.extras.length ? state.extras.join(', ') : emptyExtrasLabel)
          ]
        : [
            'Merhaba Vessa Pharma ekibi, fason üretim için ön teklif ve görüşme talep ediyorum:',
            '',
            '• Üretim Modeli: ' + (state.model || emptyCatLabel),
            '• Ürün Grubu: ' + (state.categories.length ? state.categories.join(', ') : emptyCatLabel),
            '• Tahmini Parti Adedi: ' + (state.quantity || emptyCatLabel),
            '• Destek Kapsamı: ' + (state.extras.length ? state.extras.join(', ') : emptyExtrasLabel)
          ];

      if (name.trim()) lines.push((IS_EN ? '• Name / Brand: ' : '• Ad / Marka: ') + name.trim());
      if (contact.trim()) lines.push((IS_EN ? '• Contact: ' : '• İletişim: ') + contact.trim());
      if (notes.trim()) lines.push((IS_EN ? '• Project Notes: ' : '• Proje Notu: ') + notes.trim());
      lines.push('', IS_EN ? 'Thank you.' : 'Teşekkürler.');
      return lines.join('\n');
    };

    var waBtn = form.querySelector('[data-action="whatsapp"]');
    if (waBtn) {
      waBtn.addEventListener('click', function (e) {
        e.preventDefault();
        var msg = buildMessage();
        var url = 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(msg);
        window.open(url, '_blank', 'noopener,noreferrer');
      });
    }

    var mailBtn = form.querySelector('[data-action="email"]');
    if (mailBtn) {
      mailBtn.addEventListener('click', function (e) {
        e.preventDefault();
        var name = (form.querySelector('[name="name"]') || {}).value || (IS_EN ? 'New Project' : 'Yeni Proje');
        var subject = (IS_EN ? 'Contract Manufacturing Quote Request — ' : 'Fason Üretim Teklif Talebi — ') + name.trim();
        var body = buildMessage();
        window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      });
    }

    var copyBtn = form.querySelector('[data-action="copy"]');
    if (copyBtn) {
      copyBtn.addEventListener('click', function (e) {
        e.preventDefault();
        var msg = buildMessage();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(msg).then(function () {
            if (copyStatus) {
              copyStatus.textContent = IS_EN
                ? 'Project summary copied — you can paste it anywhere.'
                : 'Proje özeti kopyalandı — dilediğiniz kanaldan iletebilirsiniz.';
            }
            setTimeout(function () { if (copyStatus) copyStatus.textContent = ''; }, 4000);
          });
        } else if (copyStatus) {
          copyStatus.textContent = IS_EN
            ? 'Clipboard unavailable; please use the WhatsApp or Email button.'
            : 'Tarayıcı panoya erişemedi; WhatsApp veya E-posta butonunu kullanabilirsiniz.';
        }
      });
    }

    syncSummary();
  });

  /* 5. Progressive Scroll Reveal (eager rootMargin so tall mobile sections never stay hidden) */
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-ready');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px 100px 0px' });

    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      io.observe(el);
    });
  }
})();
