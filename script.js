/**
 * Rukn Al Tawar Businessmen Services - Interactive JS Logic
 * Authorized Channel Partner of Sharjah Economic Development Department (SEDD)
 */

function initApp() {
  // Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // Mobile Menu Toggle
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenu) {
        mobileMenu.classList.add('hidden');
      }
    });
  });

  // Scroll Transformation: Turn Header White on Scroll
  const mainNavbar = document.getElementById('main-navbar');
  const topBar = document.getElementById('top-bar');
  const scrollTopBtn = document.getElementById('scroll-to-top');

  window.addEventListener('scroll', () => {
    // Header white background transformation
    if (window.scrollY > 40) {
      mainNavbar?.classList.add('scrolled-header');
      topBar?.classList.add('scrolled-topbar');
    } else {
      mainNavbar?.classList.remove('scrolled-header');
      topBar?.classList.remove('scrolled-topbar');
    }

    // Scroll to top button visibility
    if (window.scrollY > 300) {
      scrollTopBtn?.classList.add('visible');
    } else {
      scrollTopBtn?.classList.remove('visible');
    }
  });

  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Contact Form Submission Handler for altawardhd@gmail.com
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = document.getElementById('submit-btn');
      if (submitBtn) {
        submitBtn.disabled = true;
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>SENDING...</span>';

        const formData = new FormData(contactForm);

        try {
          const response = await fetch('https://formsubmit.co/ajax/altawardhd@gmail.com', {
            method: 'POST',
            body: formData,
            headers: {
              'Accept': 'application/json'
            }
          });

          if (response.ok || response.status === 200) {
            showNotification('Thank you! Your assessment inquiry has been submitted to Rukn Al Tawar. Our team will contact you shortly.', 'success');
            contactForm.reset();
          } else {
            contactForm.submit();
          }
        } catch (err) {
          console.log('AJAX error, falling back to form submit:', err);
          contactForm.submit();
        } finally {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }
      }
    });
  }

  // Auto-start hero slideshow, preload images & dots
  preloadHeroImages();
  renderHeroDots();
  resetHeroTimer();
  setupHeroTouchSwipe();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// Services Data Store with SEDD & Rukn Al Tawar details
const servicesData = {
  setup: {
    icon: "building-2",
    badge: "Authorized SEDD Channel Partner",
    title: "Business Setup & Company Formation in Sharjah & UAE",
    p1: "At RUKN AL TAWAR BUSINESSMEN SERVICES, as an Authorized Channel Partner of the Sharjah Economic Development Department (SEDD), we specialize in providing fast, hassle-free business setup and trade license processing across Sharjah and all UAE Emirates.",
    p2: "Whether you are establishing a new Mainland LLC, Free Zone entity, or sole establishment, our experienced team ensures 100% investor ownership options, proper activity selection, and full regulatory compliance.",
    subtitle: "Key Solutions Included:",
    list: [
      "Sharjah Economic Development Department (SEDD) Trade License Processing",
      "100% Foreign Investor Ownership & Activity Selection Guidance",
      "Drafting Contract of LLC, Memorandum of Association (MOA) & Contract of Sale",
      "Trade Name Approval, Initial Approval & License Renewal/Amendments"
    ]
  },
  pro: {
    icon: "shield-check",
    badge: "Ministries & Municipalities Clearing",
    title: "Government Liaison & Corporate PRO Services",
    p1: "Our experienced team simplifies government procedures, handling all your official documentation, approvals, and clearances directly with UAE ministries and municipal departments.",
    p2: "We save you time and reduce administrative burdens so you can focus on growing your business with peace of mind.",
    subtitle: "Key Solutions Included:",
    list: [
      "Tasheel, Amer, GDRFA & Municipality Approvals",
      "Establishment Card (Immigration & Labour) Issuance & Renewal",
      "Trade License Modifications, Partner Addition & Quota Applications",
      "Civil Defence & Environmental Health Clearances"
    ]
  },
  visa: {
    icon: "user-check",
    badge: "Golden Visas & Family Residency",
    title: "Visa Processing & Residence Services",
    p1: "We process employment visas, investor golden visas (10-Year), family residence visas, and maid visas with speed and accuracy.",
    p2: "From medical fitness typing to Emirates ID registration and status changes, we guide you through every step.",
    subtitle: "Key Solutions Included:",
    list: [
      "Investor & Partner Golden Visas (10-Year Residency)",
      "Employee & Staff Residence Visa Issuance & Stamping",
      "Family & Dependent Visa Sponsorship Processing",
      "Medical Fitness Typing & Emirates ID Registration"
    ]
  },
  attestation: {
    icon: "award",
    badge: "MOFA & Legal Legalization",
    title: "Document Typing & Official Attestation Services",
    p1: "We offer professional document typing and multi-country certificate attestation for educational degrees, commercial documents, and personal certificates.",
    p2: "Every document is handled with strict legal accuracy and submitted for MOFA and embassy legalizations.",
    subtitle: "Key Solutions Included:",
    list: [
      "Educational Degree & Diploma Certificate Attestation",
      "Personal Marriage, Birth & Police Clearance Legalization",
      "Commercial Contract & Power of Attorney Legal Drafting & Typing",
      "Embassy & Ministry of Foreign Affairs (MOFA) Stamp Legalization"
    ]
  },
  rta: {
    icon: "car",
    badge: "Roads & Transport Authority Clearing",
    title: "RTA Letters & Online Services",
    p1: "Dealing with Roads and Transport Authority (RTA) requirements is quick and error-free with Rukn Al Tawar Businessmen Services.",
    p2: "We manage online applications, document uploads, NOC letter requests, and traffic fine inquiries efficiently.",
    subtitle: "Key Solutions Included:",
    list: [
      "Issuance of NOC letters for vehicle registration, transfer, or export",
      "Online submission of RTA service requests and document uploads",
      "Assistance with traffic fine inquiries and secure online payments",
      "Commercial Fleet & Transport Permit Approvals"
    ]
  }
};

// Compact Interactive Tab Switcher Handler
function selectServiceTab(serviceKey) {
  const data = servicesData[serviceKey] || servicesData.setup;

  // Update Sidebar Tabs Active Styling
  const tabBtns = document.querySelectorAll('.service-tab-btn');
  tabBtns.forEach(btn => {
    btn.classList.remove('active');
    btn.classList.add('text-slate-700');
  });

  const activeTab = document.getElementById(`tab-${serviceKey}`);
  if (activeTab) {
    activeTab.classList.add('active');
    activeTab.classList.remove('text-slate-700');
  }

  // Update Showcase Card Content
  const badgeEl = document.getElementById('showcase-badge');
  const titleEl = document.getElementById('showcase-title');
  const p1El = document.getElementById('showcase-p1');
  const p2El = document.getElementById('showcase-p2');
  const subheadEl = document.getElementById('showcase-subhead');
  const listEl = document.getElementById('showcase-list');
  const iconEl = document.getElementById('showcase-icon');

  if (badgeEl) badgeEl.textContent = data.badge;
  if (titleEl) titleEl.textContent = data.title;
  if (p1El) p1El.textContent = data.p1;
  if (p2El) p2El.textContent = data.p2;
  if (subheadEl) subheadEl.textContent = data.subtitle;

  if (iconEl) {
    iconEl.setAttribute('data-lucide', data.icon);
  }

  if (listEl) {
    listEl.innerHTML = data.list.map(item => `
      <li class="flex items-start gap-2 bg-slate-50 p-2.5 rounded border border-slate-100">
        <i data-lucide="check" class="w-4 h-4 text-[#65b27a] shrink-0 mt-0.5"></i>
        <span>${item}</span>
      </li>
    `).join('');
  }

  if (window.lucide) {
    lucide.createIcons();
  }
}

function switchService(serviceKey) {
  selectServiceTab(serviceKey);
}

// Modal Helpers
function openBrochureModal() {
  const modal = document.getElementById('brochure-modal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function closeBrochureModal() {
  const modal = document.getElementById('brochure-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function handleBrochureDownload(event) {
  event.preventDefault();
  closeBrochureModal();
  showNotification('Downloading Rukn Al Tawar Businessmen Services Profile & Brochure...', 'info');
  
  const link = document.createElement('a');
  link.href = 'assets/images/hero_business.png';
  link.download = 'Rukn_Al_Tawar_Businessmen_Services_Brochure.png';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Toast Notification Helper
function showNotification(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `fixed bottom-6 right-6 z-50 px-6 py-3 rounded text-white text-sm font-medium shadow-lg transition-all duration-300 transform translate-y-10 opacity-0 ${
    type === 'success' ? 'bg-[#65b27a]' : 'bg-slate-800'
  }`;
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.remove('translate-y-10', 'opacity-0');
  }, 10);
  
  setTimeout(() => {
    toast.classList.add('translate-y-10', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// ==================== HERO BANNER SLIDESHOW SYSTEM ====================
const heroSlides = [
  {
    bg: 'assets/images/hero_skyline_bg.png',
    badgeIcon: 'award',
    badgeText: 'Authorized Channel Partner of SEDD Sharjah',
    title: 'Rukn Al Tawar Businessmen Services',
    desc: 'Fast, reliable, and professional business setup, trade license processing, PRO services, document typing & visas in Sharjah & across the UAE.',
    btnText: 'Explore Specializations',
    btnLink: '#contact',
    serviceKey: 'setup'
  },
  {
    bg: 'assets/images/hero_slide_setup.png',
    badgeIcon: 'building-2',
    badgeText: 'Business Setup & Company Formation',
    title: 'Start & Scale Your Business in Sharjah & UAE',
    desc: 'Complete mainland LLC, free zone setup, 100% investor ownership, activity selection & Sharjah Economic Development Department (SEDD) trade license processing.',
    btnText: 'Business Setup Details',
    btnLink: '#contact',
    serviceKey: 'setup'
  },
  {
    bg: 'assets/images/hero_slide_pro.png',
    badgeIcon: 'shield-check',
    badgeText: 'Government Liaison & PRO Services',
    title: 'Fast Government Approvals & PRO Clearances',
    desc: 'Tasheel, Amer, GDRFA, establishment cards, municipality clearances, trade license amendments & official ministry paperwork handled seamlessly.',
    btnText: 'Corporate PRO Services',
    btnLink: '#contact',
    serviceKey: 'pro'
  },
  {
    bg: 'assets/images/hero_slide_visa.png',
    badgeIcon: 'user-check',
    badgeText: 'Visa Processing & Residency',
    title: 'Golden Visas, Employee Visas & Family Residency',
    desc: '10-year Golden Visas, corporate employment visas, family residence visas, medical fitness typing, and Emirates ID registration with speed.',
    btnText: 'Visa Processing Details',
    btnLink: '#contact',
    serviceKey: 'visa'
  },
  {
    bg: 'assets/images/service_moi_rta.png',
    badgeIcon: 'award',
    badgeText: 'Document Typing & Official Attestation',
    title: 'Legal Document Typing & MOFA Attestation',
    desc: 'Educational degree attestation, marriage certificate legalization, power of attorney legal drafting, typing & Ministry of Foreign Affairs verification.',
    btnText: 'Attestation Services',
    btnLink: '#contact',
    serviceKey: 'attestation'
  },
  {
    bg: 'assets/images/service_other_govt.png',
    badgeIcon: 'car',
    badgeText: 'Roads & Transport Authority Clearing',
    title: 'RTA NOC Letters & Traffic Fine Clearances',
    desc: 'Vehicle registration NOCs, driver permissions, traffic fine inquiries, online service applications & RTA approvals cleared error-free.',
    btnText: 'RTA & Online Services',
    btnLink: '#contact',
    serviceKey: 'rta'
  }
];

const heroPreloadedCache = [];
function preloadHeroImages() {
  heroSlides.forEach(slide => {
    if (slide.bg) {
      const img = new Image();
      img.src = slide.bg;
      heroPreloadedCache.push(img);
    }
  });
}

let currentHeroSlide = 0;
let heroSlideTimer = null;

let activeBgLayer = 1;

function renderHeroDots() {
  const dotsContainer = document.getElementById('hero-slide-dots');
  if (!dotsContainer) return;

  dotsContainer.innerHTML = heroSlides.map((_, index) => `
    <button onclick="goToHeroSlide(${index})" aria-label="Slide ${index + 1}" class="h-2.5 rounded-full transition-all duration-300 ${index === currentHeroSlide ? 'bg-[#65b27a] w-8 hero-dot-active-bar' : 'bg-white/40 hover:bg-white/80 w-2.5'}"></button>
  `).join('');
}

function updateHeroSlide(index) {
  if (index < 0) index = heroSlides.length - 1;
  if (index >= heroSlides.length) index = 0;
  currentHeroSlide = index;

  const slide = heroSlides[currentHeroSlide];

  const bg1 = document.getElementById('hero-bg-1');
  const bg2 = document.getElementById('hero-bg-2');
  
  const badgeEl = document.getElementById('hero-slide-badge');
  const badgeIconEl = document.getElementById('hero-slide-badge-icon');
  const badgeTextEl = document.getElementById('hero-slide-badge-text');
  const titleEl = document.getElementById('hero-slide-title');
  const dividerEl = document.getElementById('hero-slide-divider');
  const descEl = document.getElementById('hero-slide-desc');
  const linkTextEl = document.getElementById('hero-slide-link-text');
  const linkEl = document.getElementById('hero-slide-link');

  const animatedEls = [badgeEl, titleEl, dividerEl, descEl, linkEl].filter(Boolean);

  // Trigger Exit Fade & Slide Out
  animatedEls.forEach(el => {
    el.classList.remove('hero-anim-in-badge', 'hero-anim-in-title', 'hero-anim-in-divider', 'hero-anim-in-desc', 'hero-anim-in-cta');
    el.classList.add('hero-anim-out');
  });

  // Smooth Background Dual-Layer Crossfade
  const nextBgLayer = activeBgLayer === 1 ? bg2 : bg1;
  const currentBgLayer = activeBgLayer === 1 ? bg1 : bg2;

  if (nextBgLayer) {
    nextBgLayer.style.backgroundImage = `url('${slide.bg}')`;
    nextBgLayer.classList.remove('opacity-0');
    nextBgLayer.classList.add('opacity-100');
  }
  if (currentBgLayer) {
    currentBgLayer.classList.remove('opacity-100');
    currentBgLayer.classList.add('opacity-0');
  }
  activeBgLayer = activeBgLayer === 1 ? 2 : 1;

  // Staggered Entrance Animations & Content Update
  setTimeout(() => {
    if (badgeIconEl) badgeIconEl.setAttribute('data-lucide', slide.badgeIcon);
    if (badgeTextEl) badgeTextEl.textContent = slide.badgeText;
    if (titleEl) titleEl.textContent = slide.title;
    if (descEl) descEl.textContent = slide.desc;
    if (linkTextEl) linkTextEl.textContent = slide.btnText;

    if (linkEl) {
      linkEl.setAttribute('href', '#contact');
      linkEl.onclick = null;
    }

    if (window.lucide) lucide.createIcons();

    // Flush reflow so the browser applies style changes cleanly without un-styled flashes/flicker
    animatedEls.forEach(el => {
      el.classList.remove('hero-anim-out');
      void el.offsetWidth;
    });

    if (badgeEl) badgeEl.classList.add('hero-anim-in-badge');
    if (titleEl) titleEl.classList.add('hero-anim-in-title');
    if (dividerEl) dividerEl.classList.add('hero-anim-in-divider');
    if (descEl) descEl.classList.add('hero-anim-in-desc');
    if (linkEl) linkEl.classList.add('hero-anim-in-cta');

    renderHeroDots();
  }, 220);
}

function nextHeroSlide() {
  updateHeroSlide(currentHeroSlide + 1);
  resetHeroTimer();
}

function prevHeroSlide() {
  updateHeroSlide(currentHeroSlide - 1);
  resetHeroTimer();
}

function goToHeroSlide(index) {
  updateHeroSlide(index);
  resetHeroTimer();
}

function resetHeroTimer() {
  if (heroSlideTimer) clearInterval(heroSlideTimer);
  heroSlideTimer = setInterval(() => {
    nextHeroSlide();
  }, 6000);
}

function setupHeroTouchSwipe() {
  const heroSection = document.getElementById('home');
  if (!heroSection) return;

  let touchStartX = 0;
  let touchEndX = 0;
  let touchStartY = 0;
  let touchEndY = 0;

  heroSection.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  heroSection.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;

    // Trigger if horizontal swipe distance > 35px and more horizontal than vertical
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 35) {
      if (diffX < 0) {
        nextHeroSlide();
      } else {
        prevHeroSlide();
      }
    }
  }
}
