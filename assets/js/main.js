/* Vessa Pharma — Interactive UX: Nav, Tabs, Lightbox, Timeline Planner & Quote API (TR & EN) */
(function () {
  'use strict';

  var WA_PHONE = '905324082111';
  var CONTACT_EMAIL = 'info@vessapharma.com';
  var QUOTE_ENDPOINT = '/api/quote';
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

  /* 4. Accessible Certificate Lightbox */
  var lightboxTriggers = document.querySelectorAll('[data-lightbox]');
  if (lightboxTriggers.length) {
    var lb = document.createElement('div');
    lb.className = 'lightbox-backdrop';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-hidden', 'true');
    lb.innerHTML =
      '<div class="lightbox-dialog">' +
        '<div class="lightbox-head">' +
          '<div class="lightbox-head-txt"><strong data-lb-title></strong><span data-lb-meta></span></div>' +
          '<button type="button" class="lightbox-close" aria-label="' + (IS_EN ? 'Close preview' : 'Önizlemeyi kapat') + '">×</button>' +
        '</div>' +
        '<div class="lightbox-body"><img data-lb-img alt=""></div>' +
      '</div>';
    document.body.appendChild(lb);

    var lbTitle = lb.querySelector('[data-lb-title]');
    var lbMeta = lb.querySelector('[data-lb-meta]');
    var lbImg = lb.querySelector('[data-lb-img]');
    var lbClose = lb.querySelector('.lightbox-close');
    var lastFocus = null;

    var closeLb = function () {
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };

    lightboxTriggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        lastFocus = btn;
        lbImg.src = btn.getAttribute('data-lightbox') || '';
        lbImg.alt = btn.getAttribute('data-lightbox-title') || '';
        lbTitle.textContent = btn.getAttribute('data-lightbox-title') || '';
        lbMeta.textContent = btn.getAttribute('data-lightbox-meta') || '';
        lb.classList.add('is-open');
        lb.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        lbClose.focus();
      });
    });

    lbClose.addEventListener('click', closeLb);
    lb.addEventListener('click', function (e) {
      if (e.target === lb) closeLb();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lb.classList.contains('is-open')) closeLb();
    });
  }

  /* 5. Interactive Launch Timeline & Readiness Planner (Real Parallel Critical-Path Math) */
  document.querySelectorAll('[data-timeline-calc]').forEach(function (calc) {
    var st = { model: 'custom', skus: '2-3', qty: '500', box: 'label' };

    var outTime = calc.querySelector('[data-plan="timeline"]');
    var outVessel = calc.querySelector('[data-plan="vessel"]');
    var outList = calc.querySelector('[data-plan="checklist"]');
    var outNote = calc.querySelector('[data-plan="note"]');

    var renderPlan = function () {
      // Critical path in working days / weeks:
      // Parallel prep: bottles (2-3d), raw materials (~1w), labels (~1w), folding box (~2w if boxed).
      // Production & filling: 2-3 days (runs without waiting for box; boxing adds 1-2d once box arrives).
      // Sample / R&D phase precedes procurement.
      var minW = 0;
      var maxW = 0;

      // 1. Formulation / sample approval time (weeks)
      var rdMin = 0, rdMax = 0;
      if (st.model === 'white') {
        rdMin = 0; rdMax = 0.5; // 1-3 days sample sign-off
      } else if (st.model === 'transfer') {
        rdMin = 0.5; rdMax = 1; // 3-5 days formula & pilot verification
      } else {
        // Custom R&D: rapid lab iterations (up to 2 alternatives/day + client testing)
        rdMin = st.skus === '1' ? 0.5 : (st.skus === '2-3' ? 1 : 1.5);
        rdMax = st.skus === '1' ? 1.5 : (st.skus === '2-3' ? 2 : 2.5);
      }

      // 2. Parallel procurement + production + filling (weeks)
      // Label-only critical path: ~1w procurement + 2-3d production = ~1.5-2w
      // Boxed critical path: ~2w box print (parallel w/ production) + 1-2d boxing = ~2.5-3w
      var prodMin = st.box === 'boxed' ? 2 : 1.5;
      var prodMax = st.box === 'boxed' ? 3 : 2;

      // Small buffer for larger SKU counts (4-6 SKUs)
      var skuBuf = st.skus === '4-6' ? 0.5 : 0;

      minW = Math.max(2, Math.round(rdMin + prodMin + skuBuf));
      maxW = Math.max(minW + 1, Math.ceil(rdMax + prodMax + skuBuf));

      var weeks = IS_EN ? (minW + ' – ' + maxW + ' Weeks') : (minW + ' – ' + maxW + ' Hafta');
      var vessel = '';
      var items = [];
      var note = '';

      if (st.qty === '250') {
        vessel = IS_EN ? '40 L 304L Pilot Kettle' : '40 L 304L Pilot Kazan';
        note = IS_EN
          ? 'Parallel flow: bottles (2–3d), raw materials & labels (~1w), optional folding boxes (~2w) run together; filling takes 2–3 days. 250-unit pilot runs are verified per formula.'
          : 'Paralel akış: şişe (2–3 gün), hammadde ve etiket (~1 hafta), varsa kutu (~2 hafta) birlikte yürür; üretim ve dolum 2–3 günde tamamlanır. 250 adet pilot opsiyonu formüle göre değerlendirilir.';
      } else if (st.qty === '500') {
        vessel = IS_EN ? '40 L / 200 L Jacketed 304L' : '40 L / 200 L Ceketli 304L';
        note = IS_EN
          ? 'Parallel flow: bottles (2–3d), raw materials & labels (~1w) and optional boxes (~2w) run simultaneously — production does not wait for boxes, and tests/ÜTS start immediately.'
          : 'Paralel akış: şişe (2–3 gün), hammadde ve etiket (~1 hafta) ile varsa kutu (~2 hafta) aynı anda ilerler; üretim kutuyu beklemez, testler ve ÜTS kaydı üretimle birlikte hızla yürütülür.';
      } else if (st.qty === '1500') {
        vessel = IS_EN ? '200 L Homogenizer Vessel' : '200 L Homojenizatörlü Kazan';
        note = IS_EN
          ? 'Optimized raw material and packaging carton economics with parallel procurement and 2–3 day filling turnaround.'
          : 'Paralel tedarik ve 2–3 günlük dolum akışıyla optimize hammadde/ambalaj birim maliyeti ve düzenli tekrar sipariş planlaması.';
      } else {
        vessel = IS_EN ? '200 L – 500 L Commercial' : '200 L – 500 L Seri Üretim';
        note = IS_EN
          ? 'Full commercial efficiency in 304L jacketed homogenizer tanks with anchor & scraper agitation and parallel packaging prep.'
          : 'Ceketli, homojenizatörlü, çapa-sıyırıcı karıştırıcılı 304L kazanlarda tam endüstriyel seri üretim ve paralel ambalaj planlaması.';
      }

      if (IS_EN) {
        if (st.model === 'custom') items.push('Rapid pharmacist-led R&D & sample sign-off (multiple lab iterations per week)');
        else if (st.model === 'white') items.push('Ready-to-brand sample sign-off (1–3 business days)');
        else items.push('Formula verification & 40 L pilot confirmation (3–5 business days)');
        items.push(st.box === 'boxed'
          ? 'Parallel procurement: bottles (2–3d), raw materials & labels (~1w), folding boxes (~2w)'
          : 'Parallel procurement: bottles (2–3d), raw materials & printed labels (~1 week)');
        items.push('GMP manufacturing & filling (2–3 days) with full Batch Manufacturing Record');
        items.push('Immediate post-production stability/microbiology testing, safety file & ÜTS / export docs');
      } else {
        if (st.model === 'custom') items.push('Hızlı eczacı Ar-Ge ve numune onayı (haftada çoklu alternatifle hızlı revizyon)');
        else if (st.model === 'white') items.push('Hazır formül numune değerlendirme ve onay (1–3 iş günü)');
        else items.push('Mevcut reçete doğrulama ve 40 L pilot kontrolü (3–5 iş günü)');
        items.push(st.box === 'boxed'
          ? 'Paralel tedarik: şişe (2–3 gün), hammadde ve etiket (~1 hafta), özel kutu (~2 hafta)'
          : 'Paralel tedarik: şişe (2–3 gün), hammadde ve etiket baskısı (~1 hafta)');
        items.push('ISO 22716 (GMP) üretim ve dolum (2–3 gün) — üretim kutu baskısını beklemez');
        items.push('Üretim sonrası hemen başlayan testler, ÜGD ve hızlı TİTCK ÜTS bildirimi');
      }

      if (outTime) outTime.textContent = weeks;
      if (outVessel) outVessel.textContent = vessel;
      if (outNote) outNote.textContent = note;
      if (outList) {
        outList.innerHTML = items.map(function (t) { return '<li>' + t + '</li>'; }).join('');
      }
    };

    calc.querySelectorAll('[data-plan-group]').forEach(function (grp) {
      var key = grp.getAttribute('data-plan-group');
      grp.querySelectorAll('.chip').forEach(function (chip) {
        chip.addEventListener('click', function () {
          st[key] = chip.getAttribute('data-plan-val');
          grp.querySelectorAll('.chip').forEach(function (c) {
            var active = c === chip;
            c.classList.toggle('is-selected', active);
            c.setAttribute('aria-pressed', String(active));
          });
          renderPlan();
        });
      });
    });

    var transferBtn = calc.querySelector('[data-transfer-quote]');
    if (transferBtn) {
      transferBtn.addEventListener('click', function (e) {
        var targetQuote = document.querySelector('[data-quote-builder]');
        if (!targetQuote) return;
        e.preventDefault();

        var modelIndex = st.model === 'custom' ? 0 : (st.model === 'white' ? 1 : 2);
        var qtyIndex = st.qty === '250' ? 0 : (st.qty === '500' ? 1 : (st.qty === '1500' ? 2 : 3));

        var mChips = targetQuote.querySelectorAll('[data-chip-group="model"] .chip');
        var qChips = targetQuote.querySelectorAll('[data-chip-group="quantity"] .chip');
        if (mChips[modelIndex]) mChips[modelIndex].click();
        if (qChips[qtyIndex]) qChips[qtyIndex].click();

        var notesEl = targetQuote.querySelector('[name="notes"]');
        if (notesEl && !notesEl.value.trim()) {
          notesEl.value = IS_EN
            ? ('Planned SKU count: ' + st.skus + ' SKUs (' + (outTime ? outTime.textContent : '') + ' target).')
            : ('Planlanan ürün sayısı: ' + st.skus + ' SKU (tahmini ' + (outTime ? outTime.textContent : '') + ' takvim).');
        }

        var sec = targetQuote.closest('section') || targetQuote;
        sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    renderPlan();
  });

  /* 6. Interactive Quote / Brief Configurator (WhatsApp + Direct Worker API + mailto fallback + Copy) */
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
    var feedbackBox = form.querySelector('[data-form-feedback]');

    var emptyCatLabel = IS_EN ? 'Not specified' : 'Belirtilmedi';
    var emptyExtrasLabel = IS_EN ? 'Manufacturing only' : 'Sadece üretim';

    var showFeedback = function (msg, kind) {
      if (!feedbackBox) {
        if (copyStatus) copyStatus.textContent = msg;
        return;
      }
      feedbackBox.textContent = msg;
      feedbackBox.className = 'form-feedback is-show ' + (kind === 'ok' ? 'is-ok' : 'is-warn');
    };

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

    var getFields = function () {
      return {
        name: ((form.querySelector('[name="name"]') || {}).value || '').trim(),
        contact: ((form.querySelector('[name="contact"]') || {}).value || '').trim(),
        notes: ((form.querySelector('[name="notes"]') || {}).value || '').trim(),
        website: ((form.querySelector('[name="website"]') || {}).value || '').trim()
      };
    };

    var buildMessage = function () {
      var f = getFields();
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

      if (f.name) lines.push((IS_EN ? '• Name / Brand: ' : '• Ad / Marka: ') + f.name);
      if (f.contact) lines.push((IS_EN ? '• Contact: ' : '• İletişim: ') + f.contact);
      if (f.notes) lines.push((IS_EN ? '• Project Notes: ' : '• Proje Notu: ') + f.notes);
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
        var f = getFields();
        var contactInput = form.querySelector('[name="contact"]');
        if (!f.contact) {
          showFeedback(
            IS_EN
              ? 'Please enter your email or phone number so we can reply to your quote request.'
              : 'Size dönüş yapabilmemiz için lütfen telefon veya e-posta bilginizi yazın.',
            'warn'
          );
          if (contactInput) contactInput.focus();
          return;
        }

        var origText = mailBtn.textContent;
        mailBtn.disabled = true;
        mailBtn.textContent = IS_EN ? 'Sending...' : 'Gönderiliyor...';

        var payload = {
          lang: IS_EN ? 'en' : 'tr',
          model: state.model || emptyCatLabel,
          categories: state.categories.length ? state.categories.join(', ') : emptyCatLabel,
          quantity: state.quantity || emptyCatLabel,
          extras: state.extras.length ? state.extras.join(', ') : emptyExtrasLabel,
          name: f.name || (IS_EN ? 'Not provided' : 'Belirtilmedi'),
          contact: f.contact,
          notes: f.notes,
          website: f.website,
          pageUrl: window.location.href
        };

        var fallbackMailto = function () {
          var subject = (IS_EN ? 'Contract Manufacturing Quote Request — ' : 'Fason Üretim Teklif Talebi — ') + (f.name || (IS_EN ? 'New Project' : 'Yeni Proje'));
          var body = buildMessage();
          showFeedback(
            IS_EN
              ? 'Opening your email app — or use the WhatsApp button above for instant delivery.'
              : 'E-posta uygulamanız açılıyor — isterseniz yukarıdaki WhatsApp butonuyla anında da gönderebilirsiniz.',
            'warn'
          );
          window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        };

        if (typeof window.fetch === 'function') {
          fetch(QUOTE_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          }).then(function (res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return res.json();
          }).then(function (data) {
            if (data && data.ok) {
              showFeedback(
                IS_EN
                  ? 'Thank you! Your project brief has been sent directly to info@vessapharma.com. We will reply within 1 business day.'
                  : 'Teşekkürler! Proje özetiniz doğrudan info@vessapharma.com adresine iletildi. 1 iş günü içinde dönüş yapacağız.',
                'ok'
              );
            } else {
              fallbackMailto();
            }
          }).catch(function () {
            fallbackMailto();
          }).finally(function () {
            mailBtn.disabled = false;
            mailBtn.textContent = origText;
          });
        } else {
          mailBtn.disabled = false;
          mailBtn.textContent = origText;
          fallbackMailto();
        }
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

  /* 7. Progressive Scroll Reveal */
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
