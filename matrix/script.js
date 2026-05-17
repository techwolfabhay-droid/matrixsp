/* ═══════════════════════════════════════════════
   MATRIX PETRO & SOLAR SOLUTIONS — script.js
   ═══════════════════════════════════════════════ */
 
'use strict';
 
/* ─────────────────────────────
   1. LOADER
───────────────────────────── */
(function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
 
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('done');
      setTimeout(triggerReveal, 300);
    }, 1800);
  });
 
  setTimeout(() => {
    loader.classList.add('done');
    setTimeout(triggerReveal, 300);
  }, 3500);
})();
 
 
/* ─────────────────────────────
   2. SCROLL PROGRESS BAR
───────────────────────────── */
(function initScrollBar() {
  const bar = document.getElementById('scrollBar');
  if (!bar) return;
 
  function updateBar() {
    const doc   = document.documentElement;
    const total = doc.scrollHeight - doc.clientHeight;
    const pct   = total > 0 ? (window.scrollY / total) * 100 : 0;
    bar.style.width = pct + '%';
  }
 
  window.addEventListener('scroll', updateBar, { passive: true });
})();
 
 
/* ─────────────────────────────
   3. NAVBAR — scroll class + active links
───────────────────────────── */
(function initNavbar() {
  const navbar  = document.getElementById('navbar');
  if (!navbar) return;
 
  const sections = ['about','solar','petroleum','process','gallery','contact'];
  const navLinks = document.querySelectorAll('.nav-links a[data-nav]');
  let   ticking  = false;
 
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
 
      let currentId = '';
      sections.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140 && rect.bottom > 140) currentId = id;
      });
 
      navLinks.forEach(a => {
        a.classList.toggle('active', a.dataset.nav === currentId);
      });
 
      ticking = false;
    });
  }
 
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
 
 
/* ─────────────────────────────
   4. MOBILE DRAWER
───────────────────────────── */
(function initDrawer() {
  const hamburger   = document.getElementById('hamburger');
  const drawer      = document.getElementById('drawer');
  const drawerClose = document.getElementById('drawerClose');
  const overlay     = document.getElementById('drawerOverlay');
  const drawerLinks = document.querySelectorAll('.drawer .dl');
 
  if (!hamburger || !drawer) return;
 
  function openDrawer() {
    drawer.classList.add('open');
    overlay.classList.add('show');
    hamburger.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
 
  function closeDrawer() {
    drawer.classList.remove('open');
    overlay.classList.remove('show');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  }
 
  hamburger.addEventListener('click', openDrawer);
  drawerClose.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);
  drawerLinks.forEach(a => a.addEventListener('click', closeDrawer));
})();
 
 
/* ─────────────────────────────
   5. REVEAL ANIMATIONS
───────────────────────────── */
function triggerReveal() {
  const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
 
  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('revealed'));
    return;
  }
 
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
 
  elements.forEach(el => observer.observe(el));
}
document.addEventListener('DOMContentLoaded', () => setTimeout(triggerReveal, 400));
 
 
/* ─────────────────────────────
   6. COUNTER ANIMATION
───────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('[data-target]');
  if (!counters.length) return;
 
  function animateCounter(el) {
    const target    = parseInt(el.dataset.target, 10);
    const duration  = 1800;
    const step      = 16;
    const increment = target / (duration / step);
    let current = 0;
 
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current);
    }, step);
  }
 
  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCounter);
    return;
  }
 
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
 
  counters.forEach(el => observer.observe(el));
})();
 
 
/* ─────────────────────────────
   7. HERO SLIDER
───────────────────────────── */
(function initHeroSlider() {
  const slides    = document.querySelectorAll('.hero-slide');
  const dots      = document.querySelectorAll('.hero-dot');
  const prevBtn   = document.getElementById('hsPrev');
  const nextBtn   = document.getElementById('hsNext');
  const slideLabel= document.getElementById('hSlideLabel');
  if (!slides.length) return;
 
  const labels = ['01 / 02 — Solar Division', '02 / 02 — Petroleum Division'];
  let current  = 0;
  let autoTimer;
 
  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
 
    current = (index + slides.length) % slides.length;
 
    slides[current].classList.add('active');
    dots[current].classList.add('active');
    if (slideLabel) slideLabel.textContent = labels[current];
 
    resetAuto();
  }
 
  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 6000);
  }
 
  if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));
 
  dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));
 
  let heroTouchX = 0;
  const heroEl = document.getElementById('hero');
  if (heroEl) {
    heroEl.addEventListener('touchstart', e => { heroTouchX = e.touches[0].clientX; }, { passive: true });
    heroEl.addEventListener('touchend', e => {
      const diff = heroTouchX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
    });
  }
 
  resetAuto();
})();
 
 
/* ─────────────────────────────
   8. SOLAR TABS
───────────────────────────── */
(function initSolarTabs() {
  const tabs   = document.querySelectorAll('.stab');
  const panels = document.querySelectorAll('.s-panel');
  if (!tabs.length) return;
 
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
 
      tabs.forEach(t => t.classList.toggle('active', t === tab));
 
      panels.forEach(p => {
        const isActive = p.id === 'tab-' + target;
        p.classList.toggle('active', isActive);
 
        if (isActive) {
          p.querySelectorAll('.reveal-left, .reveal-right, .reveal-up').forEach(el => {
            el.classList.remove('revealed');
            setTimeout(() => el.classList.add('revealed'), 50);
          });
        }
      });
    });
  });
})();
 
 
/* ─────────────────────────────
   9. PROJECT SLIDER (Petroleum)
───────────────────────────── */
(function initSlider() {
  const track    = document.getElementById('psTrack');
  const dotsWrap = document.getElementById('psDots');
  const prevBtn  = document.getElementById('psPrev');
  const nextBtn  = document.getElementById('psNext');
  if (!track) return;
 
  const slides  = track.querySelectorAll('.ps-slide');
  const total   = slides.length;
  let   current = 0;
  let   autoTimer;
 
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'ps-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });
 
  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsWrap.querySelectorAll('.ps-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
    resetAuto();
  }
 
  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }
 
  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));
 
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
  });
 
  resetAuto();
 
  const wrap = track.closest('.ps-wrap');
  if (wrap) {
    wrap.addEventListener('mouseenter', () => clearInterval(autoTimer));
    wrap.addEventListener('mouseleave', resetAuto);
  }
})();
 
 
/* ─────────────────────────────
   10. REVIEWS SLIDER
───────────────────────────── */
(function initReviewsSlider() {
  const section = document.querySelector('.sec-reviews');
  if (!section) return;
 
  const grid = section.querySelector('.reviews-grid');
  if (!grid) return;
 
  const allCards = Array.from(grid.querySelectorAll('.review-card'));
  if (!allCards.length) return;
 
  let autoTimer = null;
  let currentSlide = 0;
  let totalSlides = 0;
  let track = null;
  let dotsWrap = null;
 
  function getPerSlide() {
    return window.innerWidth < 700 ? 1 : 3;
  }
 
  function buildSlider() {
    clearInterval(autoTimer);
    currentSlide = 0;
 
    const perSlide = getPerSlide();
 
    const groups = [];
    for (let i = 0; i < allCards.length; i += perSlide) {
      groups.push(allCards.slice(i, i + perSlide));
    }
    totalSlides = groups.length;
 
    grid.innerHTML = '';
 
    const outerWrap = document.createElement('div');
    outerWrap.style.cssText = 'overflow:hidden;width:100%;';
 
    track = document.createElement('div');
    track.style.cssText = [
      'display:flex',
      'width:100%',
      'transition:transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)',
    ].join(';');
 
    groups.forEach(group => {
      const page = document.createElement('div');
      page.style.cssText = [
        'min-width:100%',
        'width:100%',
        'box-sizing:border-box',
        'display:grid',
        `grid-template-columns:repeat(${perSlide},1fr)`,
        'gap:20px',
        'align-items:stretch',
        'padding:4px 0 8px',
      ].join(';');
 
      group.forEach(card => {
        card.style.cssText = 'height:100%;box-sizing:border-box;';
        page.appendChild(card);
      });
 
      track.appendChild(page);
    });
 
    outerWrap.appendChild(track);
    grid.appendChild(outerWrap);
 
    dotsWrap = document.createElement('div');
    dotsWrap.style.cssText = [
      'display:flex',
      'justify-content:center',
      'gap:10px',
      'margin-top:24px',
    ].join(';');
 
    groups.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.style.cssText = [
        `width:${i === 0 ? '24px' : '8px'}`,
        'height:8px',
        `border-radius:${i === 0 ? '4px' : '50%'}`,
        `background:${i === 0 ? '#f97316' : '#cbd5e1'}`,
        'border:none',
        'cursor:pointer',
        'transition:all 0.3s ease',
        'padding:0',
      ].join(';');
      dot.setAttribute('aria-label', `Page ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
 
    grid.appendChild(dotsWrap);
 
    let touchStartX = 0;
    outerWrap.addEventListener('touchstart', e => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    outerWrap.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        goTo(diff > 0 ? currentSlide + 1 : currentSlide - 1);
      }
    });
 
    startAuto();
  }
 
  function goTo(index) {
    currentSlide = (index + totalSlides) % totalSlides;
    if (track) {
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    if (dotsWrap) {
      const dots = dotsWrap.querySelectorAll('button');
      dots.forEach((d, i) => {
        const isActive = i === currentSlide;
        d.style.width      = isActive ? '24px' : '8px';
        d.style.borderRadius = isActive ? '4px' : '50%';
        d.style.background = isActive ? '#f97316' : '#cbd5e1';
      });
    }
  }
 
  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(currentSlide + 1), 4500);
  }
 
  buildSlider();
 
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(buildSlider, 250);
  });
})();
 
 
/* ─────────────────────────────
   11. GALLERY FILTER
───────────────────────────── */
(function initGallery() {
  const filterBtns = document.querySelectorAll('.gf');
  const items      = document.querySelectorAll('#galGrid .gi');
  if (!filterBtns.length) return;
 
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
 
      filterBtns.forEach(b => b.classList.toggle('active', b === btn));
 
      items.forEach(item => {
        const match = filter === 'all' || item.dataset.cat === filter;
        if (match) {
          item.classList.remove('hidden');
          item.style.animation = 'panelIn 0.4s ease forwards';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
})();
 
 
/* ─────────────────────────────
   12. LIGHTBOX
───────────────────────────── */
(function initLightbox() {
  const lbox      = document.getElementById('lbox');
  const lboxImg   = document.getElementById('lboxImg');
  const lboxCap   = document.getElementById('lboxCap');
  const lboxClose = document.getElementById('lboxClose');
  const lboxBg    = document.getElementById('lboxBg');
  const lboxPrev  = document.getElementById('lboxPrev');
  const lboxNext  = document.getElementById('lboxNext');
  const items     = document.querySelectorAll('#galGrid .gi');
 
  if (!lbox) return;
 
  let visibleItems = [];
  let currentIdx   = 0;
 
  function getVisibleItems() {
    return Array.from(items).filter(el => !el.classList.contains('hidden'));
  }
 
  function openLightbox(idx) {
    visibleItems = getVisibleItems();
    currentIdx   = idx;
    showSlide(currentIdx);
    lbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
 
  function closeLightbox() {
    lbox.classList.remove('open');
    document.body.style.overflow = '';
  }
 
  function showSlide(idx) {
    const item  = visibleItems[idx];
    const img   = item.querySelector('img');
    const span  = item.querySelector('.gi-ov span');
    const small = item.querySelector('.gi-ov small');
 
    lboxImg.src         = img.src;
    lboxImg.alt         = img.alt;
    lboxCap.textContent = (span ? span.textContent : '') + (small ? ' · ' + small.textContent : '');
  }
 
  items.forEach(item => {
    item.addEventListener('click', () => {
      visibleItems = getVisibleItems();
      const visIdx = visibleItems.indexOf(item);
      if (visIdx !== -1) openLightbox(visIdx);
    });
  });
 
  lboxClose.addEventListener('click', closeLightbox);
  lboxBg.addEventListener('click', closeLightbox);
 
  lboxPrev.addEventListener('click', () => {
    currentIdx = (currentIdx - 1 + visibleItems.length) % visibleItems.length;
    showSlide(currentIdx);
  });
 
  lboxNext.addEventListener('click', () => {
    currentIdx = (currentIdx + 1) % visibleItems.length;
    showSlide(currentIdx);
  });
 
  document.addEventListener('keydown', e => {
    if (!lbox.classList.contains('open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  { currentIdx = (currentIdx - 1 + visibleItems.length) % visibleItems.length; showSlide(currentIdx); }
    if (e.key === 'ArrowRight') { currentIdx = (currentIdx + 1) % visibleItems.length; showSlide(currentIdx); }
  });
 
  let lbTouchX = 0;
  lbox.addEventListener('touchstart', e => { lbTouchX = e.touches[0].clientX; }, { passive: true });
  lbox.addEventListener('touchend', e => {
    const diff = lbTouchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      currentIdx = diff > 0
        ? (currentIdx + 1) % visibleItems.length
        : (currentIdx - 1 + visibleItems.length) % visibleItems.length;
      showSlide(currentIdx);
    }
  });
})();
 
 
/* ─────────────────────────────
   13. CONTACT FORM
   - Price range field
   - Send via WhatsApp button
   - Send via Email button
───────────────────────────── */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
 
  // ── CONFIG — sirf yahan number/email badlo ──
  const WA_NUMBER   = '919999999999';          // WhatsApp number (country code + number, no +)
  const EMAIL_TO    = 'info@matrixpetrosolar.in'; // Email address
 
  const nameInput  = form.querySelector('#cf-name');
  const phoneInput = form.querySelector('#cf-phone');
 
  // ── Price Range field inject karo (service field ke baad) ──
  const serviceField = form.querySelector('#cf-service');
  if (serviceField && !document.getElementById('cf-price')) {
    const priceWrapper = document.createElement('div');
    priceWrapper.className = 'cf-field';
    priceWrapper.innerHTML = `
      <label for="cf-price">Estimated Budget / Price Range</label>
      <select id="cf-price" name="price_range">
        <option value="">Select budget range...</option>
        <option value="Under ₹1 Lakh">Under ₹1 Lakh</option>
        <option value="₹1 – 5 Lakh">₹1 – 5 Lakh</option>
        <option value="₹5 – 10 Lakh">₹5 – 10 Lakh</option>
        <option value="₹10 – 25 Lakh">₹10 – 25 Lakh</option>
        <option value="₹25 – 50 Lakh">₹25 – 50 Lakh</option>
        <option value="₹50 Lakh – 1 Crore">₹50 Lakh – 1 Crore</option>
        <option value="Above ₹1 Crore">Above ₹1 Crore</option>
        <option value="Not decided yet">Not decided yet</option>
      </select>`;
    serviceField.closest('.cf-field').insertAdjacentElement('afterend', priceWrapper);
  }
 
  // ── Replace submit button with two buttons ──
  const oldBtn = form.querySelector('button[type="submit"]');
  if (oldBtn && !document.getElementById('cf-btn-wa')) {
    const btnWrap = document.createElement('div');
    btnWrap.className = 'cf-btn-row';
    btnWrap.innerHTML = `
      <button type="button" id="cf-btn-wa" class="btn-cf-wa">
        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
        Send on WhatsApp
      </button>
      <button type="button" id="cf-btn-email" class="btn-cf-email">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,4 12,13 22,4"/></svg>
        Send via Email
      </button>`;
    oldBtn.replaceWith(btnWrap);
  }
 
  // ── Validation ──
  function showError(input, message) {
    clearError(input);
    input.style.borderColor = '#ef4444';
    input.style.boxShadow   = '0 0 0 3px rgba(239,68,68,0.12)';
    const err = document.createElement('small');
    err.className   = 'cf-error';
    err.textContent = message;
    err.style.cssText = 'color:#ef4444;font-size:0.75rem;margin-top:4px;display:block;';
    input.parentNode.appendChild(err);
  }
 
  function clearError(input) {
    input.style.borderColor = '';
    input.style.boxShadow   = '';
    const prev = input.parentNode.querySelector('.cf-error');
    if (prev) prev.remove();
  }
 
  function validate() {
    let valid = true;
    clearError(nameInput);
    if (!nameInput.value.trim()) {
      showError(nameInput, 'Please enter your name.');
      valid = false;
    }
    clearError(phoneInput);
    const phone = phoneInput.value.replace(/\s+/g, '');
    if (!phone) {
      showError(phoneInput, 'Please enter your phone number.');
      valid = false;
    } else if (!/^[+]?[\d]{10,13}$/.test(phone)) {
      showError(phoneInput, 'Please enter a valid phone number.');
      valid = false;
    }
    return valid;
  }
 
  // ── Build message from form data ──
  function buildMessage() {
    const name    = (form.querySelector('#cf-name')?.value    || '').trim();
    const phone   = (form.querySelector('#cf-phone')?.value   || '').trim();
    const email   = (form.querySelector('#cf-email')?.value   || '').trim();
    const service = (form.querySelector('#cf-service')?.value || '').trim();
    const price   = (form.querySelector('#cf-price')?.value   || '').trim();
    const message = (form.querySelector('#cf-message')?.value || '').trim();
 
    return { name, phone, email, service, price, message };
  }
 
  // ── WhatsApp send ──
  function sendWhatsApp() {
    if (!validate()) return;
    const d = buildMessage();
    const text = [
      '🌟 *New Enquiry — Matrix Petro & Solar*',
      '',
      `👤 *Name:* ${d.name}`,
      `📞 *Phone:* ${d.phone}`,
      d.email   ? `📧 *Email:* ${d.email}`     : '',
      d.service ? `🔧 *Service:* ${d.service}` : '',
      d.price   ? `💰 *Budget:* ${d.price}`    : '',
      d.message ? `📝 *Details:* ${d.message}` : '',
    ].filter(Boolean).join('\n');
 
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener');
    showSuccess('whatsapp');
  }
 
  // ── Email send ──
  function sendEmail() {
    if (!validate()) return;
    const d = buildMessage();
    const subject = `New Enquiry from ${d.name} — Matrix Petro & Solar`;
    const body = [
      `New Enquiry — Matrix Petro & Solar Solutions`,
      ``,
      `Name    : ${d.name}`,
      `Phone   : ${d.phone}`,
      d.email   ? `Email   : ${d.email}`   : '',
      d.service ? `Service : ${d.service}` : '',
      d.price   ? `Budget  : ${d.price}`   : '',
      d.message ? `Details : ${d.message}` : '',
    ].filter(Boolean).join('\n');
 
    window.location.href = `mailto:${EMAIL_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showSuccess('email');
  }
 
  // ── Success screen ──
  function showSuccess(via) {
    const isWa = via === 'whatsapp';
    form.innerHTML = `
      <div style="text-align:center;padding:48px 24px;">
        <div style="width:64px;height:64px;border-radius:50%;background:${isWa ? '#dcfce7' : '#eff6ff'};display:flex;align-items:center;justify-content:center;margin:0 auto 20px;font-size:2rem;">${isWa ? '✅' : '📧'}</div>
        <h3 style="font-family:'Syne',sans-serif;font-size:1.4rem;color:#0f172a;margin-bottom:10px;">Enquiry ${isWa ? 'Sent on WhatsApp!' : 'Opened in Email!'}</h3>
        <p style="color:#64748b;font-size:0.9rem;line-height:1.6;">
          ${isWa
            ? 'WhatsApp window mein enquiry ready hai — bas Send dabao.<br/>Hamari team 24 ghante mein contact karegi.'
            : 'Aapka email client open ho gaya hai — bas Send dabao.<br/>Urgent ho toh WhatsApp pe bhi message kar sakte ho.'
          }
        </p>
        <a href="https://wa.me/${WA_NUMBER}" target="_blank"
           style="display:inline-flex;align-items:center;gap:8px;margin-top:24px;padding:12px 24px;background:#25D366;color:#fff;border-radius:8px;font-weight:600;font-size:0.9rem;text-decoration:none;">
          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
          Chat on WhatsApp
        </a>
      </div>`;
  }
 
  // ── Button listeners (event delegation — buttons inject hone ke baad bhi kaam karein) ──
  form.addEventListener('click', e => {
    if (e.target.closest('#cf-btn-wa'))    sendWhatsApp();
    if (e.target.closest('#cf-btn-email')) sendEmail();
  });
 
  // ── Clear errors on input ──
  form.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('input', () => clearError(el));
  });
})();
 
 
/* ─────────────────────────────
   14. FLOATING WHATSAPP BUTTON
───────────────────────────── */
(function initFloatWa() {
  const btn = document.getElementById('floatWa');
  if (!btn) return;
 
  function toggle() {
    btn.classList.toggle('visible', window.scrollY > 400);
  }
 
  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
})();
 
 
/* ─────────────────────────────
   15. SMOOTH SCROLL
───────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
 
 
/* ─────────────────────────────
   16. PROC CARDS — stagger delay
───────────────────────────── */
(function initProcCards() {
  document.querySelectorAll('.proc-card').forEach((card, i) => {
    card.style.transitionDelay = (i * 0.08) + 's';
  });
})();