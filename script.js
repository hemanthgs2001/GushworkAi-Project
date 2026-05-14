/**
 * script.js  –  Mangalam HDPE Pipes
 *
 * 1.  Smooth scroll for all anchor links (nav, footer, buttons)
 * 2.  Sticky header – shows after hero fold, hides on scroll-up
 * 3.  Image carousel – prev/next + thumbnail click
 * 4.  Thumbnail hover zoom overlay
 * 5.  Applications carousel – prev/next
 * 6.  Manufacturing process tabs + panel arrows
 * 7.  FAQ accordion
 * 8.  Mobile hamburger
 * 9.  Testimonials auto-scroll
 * 10. Catalogue + contact form handling
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────────────────────────────
     1.  SMOOTH SCROLL – every <a href="#...">
     Closes mobile menu automatically on click.
  ────────────────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();

      // Close mobile nav
      document.getElementById('mobNav')?.classList.remove('open');
      document.getElementById('hamburger')?.classList.remove('open');

      const hdrH = document.querySelector('.main-hdr')?.offsetHeight || 68;
      const top  = target.getBoundingClientRect().top + window.scrollY - hdrH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ──────────────────────────────────────────────────────
     2.  STICKY HEADER
     Appears when past hero bottom; disappears on scroll-up.
  ────────────────────────────────────────────────────── */
  const stickyHdr = document.getElementById('stickyHdr');
  const heroSec   = document.getElementById('hero');
  let   prevY     = window.scrollY;

  window.addEventListener('scroll', () => {
    const curY = window.scrollY;
    const heroH = heroSec
      ? heroSec.getBoundingClientRect().bottom + curY
      : window.innerHeight;

    if (curY > heroH) {
      stickyHdr.classList.toggle('show', curY >= prevY);
    } else {
      stickyHdr.classList.remove('show');
    }
    prevY = curY;
  }, { passive: true });


  /* ──────────────────────────────────────────────────────
     3 + 4.  IMAGE CAROUSEL + ZOOM OVERLAY
  ────────────────────────────────────────────────────── */
  const track      = document.getElementById('carouselTrack');
  const slides     = track ? [...track.querySelectorAll('.c-slide')] : [];
  const thumbs     = [...document.querySelectorAll('.thumb')];
  const zoomOverlay = document.getElementById('zoomOverlay');
  const zoomImg    = document.getElementById('zoomImg');
  const btnPrev    = document.getElementById('cPrev');
  const btnNext    = document.getElementById('cNext');
  let   cur        = 0;

  function goTo(i) {
    const n = slides.length;
    if (!n) return;
    cur = ((i % n) + n) % n;
    track.style.transform = `translateX(-${cur * 100}%)`;
    thumbs.forEach(t => t.classList.toggle('active', +t.dataset.idx === cur));
  }

  btnPrev?.addEventListener('click', () => { goTo(cur - 1); resetCT(); });
  btnNext?.addEventListener('click', () => { goTo(cur + 1); resetCT(); });

  thumbs.forEach(t => {
    // Click → navigate
    t.addEventListener('click', () => { goTo(+t.dataset.idx); resetCT(); });
    // Hover → zoom
    t.addEventListener('mouseenter', () => {
      if (!zoomOverlay || !zoomImg) return;
      zoomImg.src = t.dataset.src;
      zoomOverlay.classList.add('on');
    });
    t.addEventListener('mouseleave', () => zoomOverlay?.classList.remove('on'));
  });
  zoomOverlay?.addEventListener('click', () => zoomOverlay.classList.remove('on'));

  // Auto-advance
  let ct = setInterval(() => goTo(cur + 1), 4000);
  function resetCT() { clearInterval(ct); ct = setInterval(() => goTo(cur + 1), 4000); }
  goTo(0);


  /* ──────────────────────────────────────────────────────
     5.  APPLICATIONS CAROUSEL
  ────────────────────────────────────────────────────── */
  const appsTrack = document.getElementById('appsTrack');
  const appPrev   = document.getElementById('appPrev');
  const appNext   = document.getElementById('appNext');
  let   appsOff   = 0;

  const appCardW = () => {
    const c = appsTrack?.querySelector('.app-card');
    return c ? c.offsetWidth + 20 : 292;
  };
  const appMaxOff = () => {
    if (!appsTrack) return 0;
    const n = appsTrack.querySelectorAll('.app-card').length;
    return Math.max(0, n * appCardW() - (appsTrack.parentElement?.offsetWidth || 900));
  };

  appNext?.addEventListener('click', () => {
    appsOff = Math.min(appsOff + appCardW(), appMaxOff());
    appsTrack.style.transform = `translateX(-${appsOff}px)`;
  });
  appPrev?.addEventListener('click', () => {
    appsOff = Math.max(appsOff - appCardW(), 0);
    appsTrack.style.transform = `translateX(-${appsOff}px)`;
  });


  /* ──────────────────────────────────────────────────────
     6.  MANUFACTURING PROCESS TABS + PANEL ARROWS
  ────────────────────────────────────────────────────── */
  const procTabs   = [...document.querySelectorAll('.proc-tab')];
  const procPanels = [...document.querySelectorAll('.proc-panel')];

  function showTab(i) {
    i = ((i % procTabs.length) + procTabs.length) % procTabs.length;
    procTabs.forEach((t, idx)   => t.classList.toggle('active', idx === i));
    procPanels.forEach((p, idx) => p.classList.toggle('active', idx === i));
    // scroll active tab into view (mobile)
    procTabs[i]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }

  procTabs.forEach((tab, i) => tab.addEventListener('click', () => showTab(i)));

  document.querySelectorAll('.p-arr').forEach(btn => {
    btn.addEventListener('click', () => {
      const cur = procTabs.findIndex(t => t.classList.contains('active'));
      showTab(btn.dataset.dir === 'prev' ? cur - 1 : cur + 1);
    });
  });


  /* ──────────────────────────────────────────────────────
     7.  FAQ ACCORDION
  ────────────────────────────────────────────────────── */
  document.getElementById('faqList')?.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q').addEventListener('click', () => {
      const was = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!was) item.classList.add('open');
    });
  });


  /* ──────────────────────────────────────────────────────
     8.  MOBILE HAMBURGER
  ────────────────────────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const mobNav    = document.getElementById('mobNav');
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobNav.classList.toggle('open');
  });


  /* ──────────────────────────────────────────────────────
     9.  TESTIMONIALS AUTO-SCROLL
  ────────────────────────────────────────────────────── */
  const testiTrack = document.getElementById('testiTrack');
  let   testiOff   = 0;

  const testiCardW = () => {
    const c = testiTrack?.querySelector('.testi-card');
    return c ? c.offsetWidth + 20 : 316;
  };
  const testiMaxOff = () => {
    if (!testiTrack) return 0;
    const n = testiTrack.querySelectorAll('.testi-card').length;
    return Math.max(0, n * testiCardW() - (testiTrack.parentElement?.offsetWidth || 900));
  };

  setInterval(() => {
    if (!testiTrack) return;
    testiOff = testiOff >= testiMaxOff() ? 0 : testiOff + testiCardW();
    testiTrack.style.transform = `translateX(-${testiOff}px)`;
  }, 3200);


  /* ──────────────────────────────────────────────────────
     10a. CATALOGUE FORM
  ────────────────────────────────────────────────────── */
  const catSubmit = document.getElementById('catSubmit');
  const catEmail  = document.getElementById('catEmail');

  catSubmit?.addEventListener('click', () => {
    const v = catEmail.value.trim();
    if (!v || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      catEmail.classList.add('err');
      catEmail.focus();
      return;
    }
    catEmail.classList.remove('err');
    catSubmit.textContent = '✓ Sent!';
    catSubmit.style.background = '#059669';
    setTimeout(() => {
      catSubmit.textContent = 'Request Catalogue';
      catSubmit.style.background = '';
      catEmail.value = '';
    }, 2500);
  });
  catEmail?.addEventListener('input', () => catEmail.classList.remove('err'));


  /* ──────────────────────────────────────────────────────
     10b. CONTACT FORM
  ────────────────────────────────────────────────────── */
  document.querySelector('.form-submit')?.addEventListener('click', function () {
    const inputs = document.querySelectorAll('.s-contact .form-input');
    let ok = true;
    inputs.forEach(inp => {
      if (!inp.value.trim()) { inp.style.borderColor = '#EF4444'; ok = false; }
      else inp.style.borderColor = '';
    });
    if (ok) {
      this.textContent = '✓ Request Sent!';
      this.style.background = '#059669';
      inputs.forEach(i => { i.value = ''; i.style.borderColor = ''; });
      setTimeout(() => {
        this.textContent = 'Request Custom Quote';
        this.style.background = '';
      }, 2500);
    }
  });

});


/* ══════════════════════════════════════════════════════════
   MODALS
   Modal 1: Catalogue  → #openCatalogueModal  (Download Full Technical Datasheet)
   Modal 2: Quote/Call → #openQuoteModal      (Request a Quote)
══════════════════════════════════════════════════════════ */
(function () {

  /* helpers */
  function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.add('open');
    document.body.classList.add('modal-open');
    const first = m.querySelector('input');
    if (first) setTimeout(() => first.focus(), 60);
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.remove('open');
    if (!document.querySelector('.modal-backdrop.open')) {
      document.body.classList.remove('modal-open');
    }
  }

  /* ── MODAL 1 — Catalogue Download ─────────────────────── */
  document.getElementById('openCatalogueModal')
    ?.addEventListener('click', () => openModal('catalogueModal'));

  document.getElementById('closeCatalogueModal')
    ?.addEventListener('click', () => closeModal('catalogueModal'));

  document.getElementById('catalogueModal')
    ?.addEventListener('click', e => { if (e.target.id === 'catalogueModal') closeModal('catalogueModal'); });

  document.getElementById('catalogueSubmit')?.addEventListener('click', () => {
    const emailEl = document.getElementById('catalogueEmail');
    const btn     = document.getElementById('catalogueSubmit');
    const val     = emailEl?.value.trim();
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      emailEl?.classList.add('input-error');
      emailEl?.focus();
      return;
    }
    emailEl.classList.remove('input-error');
    btn.textContent = '✓ Check your inbox!';
    btn.classList.add('success');
    setTimeout(() => {
      closeModal('catalogueModal');
      btn.textContent = 'Download Brochure';
      btn.classList.remove('success');
      emailEl.value = '';
      const ph = document.getElementById('cataloguePhone');
      if (ph) ph.value = '';
    }, 1800);
  });

  document.getElementById('catalogueEmail')
    ?.addEventListener('input', e => e.target.classList.remove('input-error'));

  /* ── MODAL 2 — Request a Call Back ────────────────────── */
  document.getElementById('openQuoteModal')
    ?.addEventListener('click', () => openModal('quoteModal'));

  document.getElementById('closeQuoteModal')
    ?.addEventListener('click', () => closeModal('quoteModal'));

  document.getElementById('quoteModal')
    ?.addEventListener('click', e => { if (e.target.id === 'quoteModal') closeModal('quoteModal'); });

  document.getElementById('quoteSubmit')?.addEventListener('click', () => {
    const nameEl  = document.getElementById('quoteName');
    const emailEl = document.getElementById('quoteEmail');
    const btn     = document.getElementById('quoteSubmit');
    let ok = true;

    [nameEl, emailEl].forEach(el => {
      if (!el?.value.trim()) { el?.classList.add('input-error'); ok = false; }
      else el?.classList.remove('input-error');
    });
    if (emailEl?.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
      emailEl.classList.add('input-error'); ok = false;
    }
    if (!ok) return;

    btn.textContent = '✓ Request Submitted!';
    btn.classList.add('success');
    setTimeout(() => {
      closeModal('quoteModal');
      btn.textContent = 'Submit Form';
      btn.classList.remove('success');
      ['quoteName','quoteCompany','quoteEmail','quotePhone'].forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.value = ''; el.classList.remove('input-error'); }
      });
    }, 1800);
  });

  ['quoteName','quoteCompany','quoteEmail','quotePhone'].forEach(id =>
    document.getElementById(id)?.addEventListener('input', e => e.target.classList.remove('input-error'))
  );

  /* ── Escape key closes any open modal ─────────────────── */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.open')
        .forEach(m => m.classList.remove('open'));
      document.body.classList.remove('modal-open');
    }
  });

}());