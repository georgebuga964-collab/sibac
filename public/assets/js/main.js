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
