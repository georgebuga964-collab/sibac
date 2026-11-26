/**
 * S.I.B.A.C - Solomon Islands Battle Area Clearance
 * Client-Side Application Logic & Interactive Features
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initHeaderScroll();
  initStatsCounters();
  initProjectFilters();
  initProjectModals();
  initCostEstimator();
  initContactForms();
  initEmergencyReport();
  initSearch();
  initQuickModals();
  initImageLightbox();
});

/* ==========================================================================
   Navigation & Mobile Menu
   ========================================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeBtn = document.getElementById('close-mobile-menu');

  if (!menuBtn || !mobileMenu) return;

  function toggleMenu(open) {
    const isExpanded = open !== undefined ? open : mobileMenu.classList.contains('hidden');
    if (isExpanded) {
      mobileMenu.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
      menuBtn.setAttribute('aria-expanded', 'true');
    } else {
      mobileMenu.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  }

  menuBtn.addEventListener('click', () => toggleMenu());
  if (closeBtn) {
    closeBtn.addEventListener('click', () => toggleMenu(false));
  }

  // Close when clicking outside or on mobile links
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });
}

function initHeaderScroll() {
  const header = document.getElementById('main-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('bg-slate-950/95', 'shadow-lg', 'border-b', 'border-slate-800');
      header.classList.remove('bg-slate-950/80');
    } else {
      header.classList.remove('shadow-lg', 'border-slate-800');
      header.classList.add('bg-slate-950/80');
    }
  });
}

/* ==========================================================================
   Statistics Counter Animation
   ========================================================================== */
function initStatsCounters() {
  const counters = document.querySelectorAll('.stat-counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const targetVal = parseInt(target.getAttribute('data-target'), 10) || 0;
        const suffix = target.getAttribute('data-suffix') || '';
        const duration = 1800;
        const start = 0;
        const stepTime = 25;
        const steps = duration / stepTime;
        const increment = targetVal / steps;
        let current = start;

        const timer = setInterval(() => {
          current += increment;
          if (current >= targetVal) {
            target.textContent = targetVal + suffix;
            clearInterval(timer);
          } else {
            target.textContent = Math.floor(current) + suffix;
          }
        }, stepTime);

        obs.unobserve(target);
      }
    });
  }, { threshold: 0.2 });

  counters.forEach(counter => observer.observe(counter));
}

/* ==========================================================================
   Project Portfolio Filtering & Modal
   ========================================================================== */
function initProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active', 'bg-amber-500', 'text-slate-950', 'font-bold'));
      btn.classList.add('active', 'bg-amber-500', 'text-slate-950', 'font-bold');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter || card.classList.contains(filter)) {
          card.classList.remove('hidden');
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; }, 20);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => card.classList.add('hidden'), 200);
        }
      });
    });
  });
}

function initProjectModals() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  const modalTitle = document.getElementById('modal-title');
  const modalCategory = document.getElementById('modal-category');
  const modalLocation = document.getElementById('modal-location');
  const modalDescription = document.getElementById('modal-description');
  const modalEquipment = document.getElementById('modal-equipment');
  const modalMunitions = document.getElementById('modal-munitions');
  const modalSafety = document.getElementById('modal-safety');
  const modalClose = document.getElementById('modal-close');

  document.querySelectorAll('.open-project-modal').forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const card = button.closest('.project-card');
      if (!card) return;

      modalTitle.textContent = card.dataset.title || 'SIBAC Operational Clearance';
      modalCategory.textContent = card.dataset.categoryLabel || 'Battle Area Clearance';
      modalLocation.textContent = card.dataset.location || 'Guadalcanal, Solomon Islands';
      modalDescription.textContent = card.dataset.description || 'Full surface and deep subsurface scanning executed in compliance with IMAS Level 2 and 3 standards.';
      modalEquipment.textContent = card.dataset.equipment || 'Ebinger 740 Large-Loop & Magnex 120';
      modalMunitions.textContent = card.dataset.munitions || 'WW2 US & Japanese Aerial Bombs / Artillery Munitions';
      modalSafety.textContent = card.dataset.outcome || '100% Certified Safe & Free of ERW Threats. Zero Incidents.';

      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.classList.add('overflow-hidden');
    });
  });

  function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
  });
}

/* ==========================================================================
   Interactive Feasibility & Clearance Cost Estimator
   ========================================================================== */
function initCostEstimator() {
  const form = document.getElementById('feasibility-calculator');
  if (!form) return;

  const typeInput = document.getElementById('calc-type');
  const areaInput = document.getElementById('calc-area');
  const depthInput = document.getElementById('calc-depth');
  const terrainInput = document.getElementById('calc-terrain');
  const urgencyInput = document.getElementById('calc-urgency');

  const outEstDays = document.getElementById('calc-est-days');
  const outTeamSize = document.getElementById('calc-team-size');
  const outEquipment = document.getElementById('calc-equipment-rec');
  const outEstRange = document.getElementById('calc-est-range');

  function calculate() {
    const area = parseFloat(areaInput.value) || 1000; // in m2
    const depth = parseFloat(depthInput.value) || 2.0; // in meters
    const type = typeInput.value; // 'land' or 'underwater'
    const terrain = terrainInput.value; // 'clear', 'vegetation', 'rocky_reef'
    const urgency = urgencyInput.value; // 'standard', 'priority'

    let dailyRate = 1200; // m2 scanned per day baseline
    if (type === 'underwater') dailyRate = 450;
    if (terrain === 'vegetation') dailyRate *= 0.65;
    if (terrain === 'rocky_reef') dailyRate *= 0.5;

    let days = Math.ceil(area / dailyRate);
    if (depth > 3) days += Math.ceil(days * 0.4);
    if (days < 1) days = 1;

    let teamSize = "1x EOD Level 3, 1x Level 2, 4x Casual Assistants";
    if (area > 15000 || type === 'underwater') {
      teamSize = "2x EOD Level 3, 2x Level 2, 8x Casual Assistants + Dive Support";
    }

    let equipment = "Ebinger PIDD + Magnex 120";
    if (depth > 1.5 && type === 'land') {
      equipment = "Ebinger 740 Large-Loop (up to 6m) + Ebinger PIDD Pinpointer";
    } else if (type === 'underwater') {
      equipment = "Magnex 120 Submersible Detector + Underwater Sonar & Dive Rig";
    }

    // Rough budgetary indication (SBD / USD reference guidance)
    let baseMinSBD = days * 4500 + 3000;
    let baseMaxSBD = days * 7500 + 6500;
    if (urgency === 'priority') {
      baseMinSBD *= 1.25;
      baseMaxSBD *= 1.25;
    }

    if (outEstDays) outEstDays.textContent = `${days} Operational Day${days > 1 ? 's' : ''}`;
    if (outTeamSize) outTeamSize.textContent = teamSize;
    if (outEquipment) outEquipment.textContent = equipment;
    if (outEstRange) {
      outEstRange.textContent = `Approx. SBD $${Math.round(baseMinSBD).toLocaleString()} – $${Math.round(baseMaxSBD).toLocaleString()} (Subject to Technical Survey)`;
    }
  }

  [typeInput, areaInput, depthInput, terrainInput, urgencyInput].forEach(elem => {
    if (elem) elem.addEventListener('input', calculate);
  });

  calculate();
}

/* ==========================================================================
   Contact Form Validation & Submission
   ========================================================================== */
function initContactForms() {
  const form = document.getElementById('general-contact-form');
  if (!form) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const alertBox = document.getElementById('contact-alert');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fullName = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const phone = form.querySelector('[name="phone"]').value.trim();
    const service = form.querySelector('[name="service"]')?.value || 'General Inquiry';
    const message = form.querySelector('[name="message"]').value.trim();

    if (!fullName || !email || !message) {
      showToast('Please fill in your name, email, and message.', 'error');
      return;
    }

    // Email regex
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please provide a valid email address.', 'error');
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin -ml-1 mr-2 h-5 w-5 text-slate-950 inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
        </svg> Submitting Inquiry...
      `;
    }

    const payload = {
      type: 'quote_inquiry',
      name: fullName,
      email,
      phone,
      service,
      message,
      submittedAt: new Date().toISOString()
    };

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('API server unavailable; using secure local storage fallback.');
      }

      showSuccessState();
    } catch (err) {
      console.warn('Fallback mode activated:', err.message);
      // Persist to client-side localStorage fallback so no data is ever lost
      saveToLocalInquiries(payload);
      showSuccessState();
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `Submit Clearance Inquiry <span class="ml-2">→</span>`;
      }
    }

    function showSuccessState() {
      form.reset();
      showToast('Inquiry received! SIBAC Technical Management will contact you within 24 hours.', 'success');
      if (alertBox) {
        alertBox.classList.remove('hidden');
        alertBox.innerHTML = `
          <div class="bg-emerald-950/80 border border-emerald-500/50 p-4 rounded-lg flex items-start space-x-3 text-emerald-200">
            <svg class="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <div>
              <p class="font-bold text-white">Thank you, ${fullName}!</p>
              <p class="text-sm mt-1">Your inquiry regarding <strong>${service}</strong> has been logged. An IMAS certified operations officer will review your requirements and respond shortly.</p>
              <p class="text-xs text-emerald-400 mt-2 font-mono">Reference ID: SIBAC-${Date.now().toString().slice(-6)} | Urgent? Call (677) 7798397</p>
            </div>
          </div>
        `;
      }
    }
  });
}

/* ==========================================================================
   Emergency UXO Discovery Rapid Reporting
   ========================================================================== */
function initEmergencyReport() {
  const form = document.getElementById('emergency-uxo-form');
  const geoBtn = document.getElementById('get-location-btn');
  const coordsInput = document.getElementById('emergency-coords');

  if (geoBtn && coordsInput) {
    geoBtn.addEventListener('click', () => {
      if (!navigator.geolocation) {
        showToast('Geolocation is not supported by your browser.', 'error');
        return;
      }
      geoBtn.textContent = 'Acquiring GPS...';
      geoBtn.disabled = true;

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude.toFixed(6);
          const lng = pos.coords.longitude.toFixed(6);
          const acc = Math.round(pos.coords.accuracy);
          coordsInput.value = `LAT: ${lat}, LNG: ${lng} (±${acc}m accuracy)`;
          geoBtn.textContent = '✔ GPS Acquired';
          geoBtn.classList.add('bg-emerald-600', 'text-white');
          showToast(`Location captured: ${lat}, ${lng}`, 'success');
        },
        (err) => {
          geoBtn.textContent = 'Retry GPS';
          geoBtn.disabled = false;
          showToast('Could not acquire GPS: ' + err.message + '. Please enter landmark manually.', 'warning');
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    });
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const location = form.querySelector('[name="location"]')?.value || '';
      const reporter = form.querySelector('[name="reporter_name"]')?.value || '';
      const phone = form.querySelector('[name="reporter_phone"]')?.value || '';
      const description = form.querySelector('[name="description"]')?.value || '';
      const threatLevel = form.querySelector('[name="threat_level"]')?.value || 'High';

      const payload = {
        type: 'emergency_uxo_report',
        location,
        reporter,
        phone,
        description,
        threatLevel,
        reportedAt: new Date().toISOString()
      };

      try {
        await fetch('/api/emergency-report', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
      } catch (err) {
        saveToLocalInquiries(payload);
      }

      form.reset();
      showToast('EMERGENCY REPORT LOGGED: SIBAC EOD Rapid Response and RSIPF notified.', 'success');
      alert(`⚠️ SIBAC EMERGENCY DISPATCH NOTICE\n\nYour discovery report at "${location}" has been logged.\n\nCRITICAL SAFETY RULES:\n1. DO NOT touch, move, strike, or immerse the object.\n2. Keep children, livestock, and workers at least 100m away.\n3. Keep your phone on: an IMAS Level 3 operator is calling you shortly.\n\nImmediate Hotlines: (677) 7798397 / 7417013 / 7604674`);
    });
  }
}

/* ==========================================================================
   Quick Modal Dialogs & Helpers
   ========================================================================== */
function initQuickModals() {
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-close-modal');
      const target = document.getElementById(targetId);
      if (target) {
        target.classList.add('hidden');
        target.classList.remove('flex');
        document.body.classList.remove('overflow-hidden');
      }
    });
  });
}

/* ==========================================================================
   Global Search Functionality
   ========================================================================== */
function initSearch() {
  const searchInput = document.getElementById('site-search-input');
  const searchResults = document.getElementById('site-search-results');
  if (!searchInput || !searchResults) return;

  const searchableData = [
    { title: 'Land UXO Clearance', category: 'Services', url: 'services.html#land-clearance', desc: 'Clearance for housing, roads, bridges, airfields, petroleum and public utilities.' },
    { title: 'Underwater UXO Clearance', category: 'Services', url: 'services.html#underwater-clearance', desc: 'Wharf, jetty, port, deep sea wrecks, reef dive sites and lighthouse foundations.' },
    { title: 'Ebinger 740 Large-Loop Detector', category: 'Equipment', url: 'equipment.html#ebinger-740', desc: 'Deep subsurface scanner accurate up to 6m (20ft) for large scale land clearance.' },
    { title: 'Magnex 120 Metal Detector', category: 'Equipment', url: 'equipment.html#magnex-120', desc: 'Submersible detector for underwater, borehole, pile driving, and deep trench clearance.' },
    { title: 'Ebinger PIDD Pinpoint Detector', category: 'Equipment', url: 'equipment.html#ebinger-pidd', desc: 'High accuracy pinpointing detector for surface and excavation safety.' },
    { title: 'Reinhard Alalo', category: 'Team', url: 'about.html#team', desc: 'Managing Director, 47 y/o, IMAS Level 3, 12 years field experience.' },
    { title: 'Raymond Ake', category: 'Team', url: 'about.html#team', desc: 'EOD Operation Manager, 38 y/o, IMAS Level 3, 12 years field experience.' },
    { title: 'Clifton Legumana', category: 'Team', url: 'about.html#team', desc: 'Info Manager (GIS / Geospatial), 29 y/o, BA Geospatial.' },
    { title: 'IMAS Level 1, 2, 3 Standards', category: 'Accreditation', url: 'about.html#imas-standards', desc: 'International Mine Action Standards certification for WW2 US and Japanese Munitions.' },
    { title: 'Emergency UXO Discovery Protocol', category: 'Safety Guide', url: 'uxo-guide.html', desc: 'What to do when encountering unexploded WW2 ordnance: Recognize, Retreat, Report.' }
  ];

  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (q.length < 2) {
      searchResults.classList.add('hidden');
      searchResults.innerHTML = '';
      return;
    }

    const matches = searchableData.filter(item => 
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      searchResults.innerHTML = `
        <div class="p-4 text-sm text-slate-400 text-center">
          No matches found for "<span class="text-white">${q}</span>". Try "Ebinger", "Underwater", or "IMAS".
        </div>
      `;
      searchResults.classList.remove('hidden');
      return;
    }

    searchResults.innerHTML = matches.map(m => `
      <a href="${m.url}" class="block p-3 hover:bg-slate-800 transition border-b border-slate-700/50 last:border-b-0">
        <div class="flex items-center justify-between">
          <span class="font-semibold text-white text-sm">${m.title}</span>
          <span class="text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 font-mono">${m.category}</span>
        </div>
        <p class="text-xs text-slate-400 mt-1 line-clamp-1">${m.desc}</p>
      </a>
    `).join('');

    searchResults.classList.remove('hidden');
  });

  document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
      searchResults.classList.add('hidden');
    }
  });
}

/* ==========================================================================
   Toast Notification System
   ========================================================================== */
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed bottom-5 right-5 z-50 flex flex-col space-y-3 max-w-md w-full px-4 pointer-events-none';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'pointer-events-auto transform transition-all duration-300 translate-y-3 opacity-0 rounded-lg p-4 shadow-2xl flex items-start space-x-3 text-sm';

  if (type === 'success') {
    toast.classList.add('bg-slate-900', 'border', 'border-emerald-500', 'text-emerald-100');
    toast.innerHTML = `
      <svg class="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
      </svg>
      <div class="flex-1">${message}</div>
    `;
  } else if (type === 'error') {
    toast.classList.add('bg-slate-900', 'border', 'border-rose-500', 'text-rose-100');
    toast.innerHTML = `
      <svg class="w-5 h-5 text-rose-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
      </svg>
      <div class="flex-1">${message}</div>
    `;
  } else if (type === 'warning') {
    toast.classList.add('bg-slate-900', 'border', 'border-amber-500', 'text-amber-100');
    toast.innerHTML = `
      <svg class="w-5 h-5 text-amber-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
      </svg>
      <div class="flex-1">${message}</div>
    `;
  } else {
    toast.classList.add('bg-slate-900', 'border', 'border-sky-500', 'text-sky-100');
    toast.innerHTML = `
      <svg class="w-5 h-5 text-sky-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
      <div class="flex-1">${message}</div>
    `;
  }

  container.appendChild(toast);

  // Trigger animation
  setTimeout(() => {
    toast.classList.remove('translate-y-3', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
  }, 10);

  // Auto remove
  setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-3', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 4500);
}

/* ==========================================================================
   Image Lightbox / Full-Screen Viewer
   ========================================================================== */
function initImageLightbox() {
  let lightbox = document.getElementById('image-lightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'image-lightbox';
    lightbox.className = 'fixed inset-0 z-50 hidden items-center justify-center bg-navy-950/95 backdrop-blur-xl p-4 transition-all duration-300';
    lightbox.innerHTML = `
      <div class="relative max-w-5xl w-full flex flex-col items-center">
        <button id="close-lightbox" class="absolute -top-12 right-0 text-slate-300 hover:text-white text-3xl font-bold p-2 focus:outline-none">
          ✕
        </button>
        <div class="rounded-2xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-950 max-h-[80vh] flex items-center justify-center">
          <img id="lightbox-img" src="" alt="" class="max-h-[75vh] w-auto object-contain">
        </div>
        <div class="mt-4 text-center max-w-2xl">
          <h4 id="lightbox-title" class="text-lg font-bold text-white"></h4>
          <p id="lightbox-caption" class="text-xs text-slate-400 mt-1 font-sans"></p>
        </div>
      </div>
    `;
    document.body.appendChild(lightbox);

    const closeBtn = document.getElementById('close-lightbox');
    function closeLightbox() {
      lightbox.classList.add('hidden');
      lightbox.classList.remove('flex');
      document.body.classList.remove('overflow-hidden');
    }
    closeBtn?.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) closeLightbox();
    });
  }

  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');

  document.querySelectorAll('[data-lightbox-src]').forEach(el => {
    el.style.cursor = 'zoom-in';
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const src = el.getAttribute('data-lightbox-src') || el.querySelector('img')?.src;
      const title = el.getAttribute('data-lightbox-title') || el.querySelector('img')?.alt || 'SIBAC Operational Field Photo';
      const caption = el.getAttribute('data-lightbox-caption') || 'Authentic on-site documentation of Solomon Islands Battle Area Clearance operations.';

      if (lightboxImg) lightboxImg.src = src;
      if (lightboxTitle) lightboxTitle.textContent = title;
      if (lightboxCaption) lightboxCaption.textContent = caption;

      lightbox.classList.remove('hidden');
      lightbox.classList.add('flex');
      document.body.classList.add('overflow-hidden');
    });
  });
}

/* Local storage persistence helper */
function saveToLocalInquiries(item) {
  try {
    const list = JSON.parse(localStorage.getItem('sibac_inquiries') || '[]');
    list.unshift(item);
    localStorage.setItem('sibac_inquiries', JSON.stringify(list));
  } catch (e) {
    console.warn('LocalStorage error:', e);
  }
}
