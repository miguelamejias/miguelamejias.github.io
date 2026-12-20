/**
 * Shared Navigation, Footer & Bilingual (EN/ES) System
 * Design System: "The Master Blueprint"
 *
 * Injects consistent top navigation (with responsive mobile drawer + EN/ES toggle)
 * and footer across all portfolio pages.
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'mam_lang';

  // ── Configuration ─────────────────────────────────────────
  const LINKS = {
    linkedin: 'https://www.linkedin.com/in/migueamejias-mams/',
    github:   'https://github.com/miguelamejias',
    email:    'mailto:migueamejias.mams@gmail.com',
    contact:  'contact.html'
  };

  const NAV_ITEMS = [
    { key: 'home',     en: 'HOME',     es: 'INICIO',    href: 'index.html' },
    { key: 'cv',       en: 'CV',       es: 'CV',        href: 'cv.html' },
    { key: 'projects', en: 'PROJECTS', es: 'PROYECTOS', href: 'projects.html' },
    { key: 'blog',     en: 'BLOG',     es: 'BLOG',      href: 'blog.html' },
    { key: 'contact',  en: 'CONTACT',  es: 'CONTACTO',  href: 'contact.html' }
  ];

  // ── Language State ────────────────────────────────────────
  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
    return 'en';
  }

  function setLang(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    applyTranslations(lang);
    updateNavLabels(lang);
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
  }

  function toggleLang() {
    const next = getLang() === 'en' ? 'es' : 'en';
    setLang(next);
  }

  // Expose helper globally for page-specific dynamic renderers
  window.MAM_I18N = {
    getLang,
    setLang,
    toggleLang,
    applyTranslations
  };

  // ── Apply Translations to DOM ─────────────────────────────
  function applyTranslations(lang) {
    const activeLang = lang || getLang();

    document.querySelectorAll('[data-i18n-en][data-i18n-es]').forEach(el => {
      const val = activeLang === 'es' ? el.getAttribute('data-i18n-es') : el.getAttribute('data-i18n-en');
      if (val !== null) {
        if (el.hasAttribute('data-i18n-html')) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    });

    document.querySelectorAll('[data-i18n-placeholder-en][data-i18n-placeholder-es]').forEach(el => {
      const val = activeLang === 'es'
        ? el.getAttribute('data-i18n-placeholder-es')
        : el.getAttribute('data-i18n-placeholder-en');
      if (val !== null) el.setAttribute('placeholder', val);
    });
  }

  // ── Utility: detect current page ──────────────────────────
  function getCurrentPage() {
    const path = window.location.pathname;
    const file = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
    if (file === 'post.html') return 'blog.html';
    return file;
  }

  // ── Update Nav Labels on Lang Change ──────────────────────
  function updateNavLabels(lang) {
    const toggleBtns = document.querySelectorAll('.lang-toggle-btn');
    toggleBtns.forEach(btn => {
      btn.innerHTML = lang === 'en'
        ? `<span class="text-[#B0D500]">EN</span><span class="text-[#a78a81]/40"> / </span><span class="text-[#E5E2E1]/60">ES</span>`
        : `<span class="text-[#E5E2E1]/60">EN</span><span class="text-[#a78a81]/40"> / </span><span class="text-[#B0D500]">ES</span>`;
    });
  }

  // ── Build Navigation HTML ─────────────────────────────────
  function buildNav() {
    const current = getCurrentPage();
    const lang = getLang();

    const desktopLinks = NAV_ITEMS.map(item => {
      const isActive = current === item.href ||
        (current === '' && item.href === 'index.html');
      const label = lang === 'es' ? item.es : item.en;

      if (isActive) {
        return `<a data-i18n-en="${item.en}" data-i18n-es="${item.es}" class="font-['Archivo_Black'] tracking-tighter uppercase text-sm text-[#B7410E] border-b-2 border-[#B7410E] pb-1" href="${item.href}">${label}</a>`;
      }
      return `<a data-i18n-en="${item.en}" data-i18n-es="${item.es}" class="font-['Archivo_Black'] tracking-tighter uppercase text-sm text-[#E5E2E1] hover:text-[#B0D500] transition-colors" href="${item.href}">${label}</a>`;
    }).join('\n');

    const mobileLinks = NAV_ITEMS.map((item, idx) => {
      const isActive = current === item.href ||
        (current === '' && item.href === 'index.html');
      const code = `0${idx + 1}`;
      const label = lang === 'es' ? item.es : item.en;

      if (isActive) {
        return `<a class="flex items-center justify-between py-3 border-b border-[#58423a]/30 font-['Archivo_Black'] tracking-tighter uppercase text-lg text-[#B7410E]" href="${item.href}">
          <span data-i18n-en="${item.en}" data-i18n-es="${item.es}">${label}</span>
          <span class="font-['Fira_Code'] text-xs text-[#B0D500]">// ACTIVE_${code}</span>
        </a>`;
      }
      return `<a class="flex items-center justify-between py-3 border-b border-[#58423a]/20 font-['Archivo_Black'] tracking-tighter uppercase text-lg text-[#E5E2E1] hover:text-[#B0D500] transition-colors" href="${item.href}">
        <span data-i18n-en="${item.en}" data-i18n-es="${item.es}">${label}</span>
        <span class="font-['Fira_Code'] text-xs text-[#a78a81]/50">NODE_${code}</span>
      </a>`;
    }).join('\n');

    const ctaLabel = lang === 'es' ? 'CONECTAR_AHORA' : 'ESTABLISH_CONNECTION';
    const langBtnContent = lang === 'en'
      ? `<span class="text-[#B0D500]">EN</span><span class="text-[#a78a81]/40"> / </span><span class="text-[#E5E2E1]/60">ES</span>`
      : `<span class="text-[#E5E2E1]/60">EN</span><span class="text-[#a78a81]/40"> / </span><span class="text-[#B0D500]">ES</span>`;

    return `<!-- Unified Navigation -->
<nav id="site-nav" class="fixed top-0 left-0 w-full z-50 bg-[#131313]/85 backdrop-blur-md border-b border-[#B7410E]/10" role="navigation" aria-label="Main navigation">
  <div class="flex justify-between items-center px-6 md:px-8 py-4">
    <a href="index.html" class="font-['Archivo_Black'] text-xl md:text-2xl tracking-tighter text-[#E5E2E1] hover:text-[#B7410E] transition-colors">STRATEGY_ARCHITECT</a>
    <div class="hidden md:flex gap-8 items-center">
      ${desktopLinks}
    </div>
    <div class="flex items-center gap-3 md:gap-4">
      <button type="button" class="lang-toggle-btn border border-[#58423a]/50 bg-[#1c1b1b] px-3 py-1.5 font-['Fira_Code'] text-xs tracking-widest uppercase hover:border-[#B0D500] transition-colors" aria-label="Switch language EN/ES" title="Switch Language (EN / ES)">
        ${langBtnContent}
      </button>
      <a href="contact.html" data-i18n-en="ESTABLISH_CONNECTION" data-i18n-es="CONECTAR_AHORA" class="hidden sm:inline-block bg-[#B7410E] text-[#ffe2d9] px-5 py-2 font-['Archivo_Black'] text-xs tracking-widest uppercase hover:shadow-[0_0_15px_#B0D500] transition-all active:scale-95 duration-75">
        ${ctaLabel}
      </a>
      <button id="mobile-menu-toggle" type="button" class="md:hidden flex items-center justify-center p-2 border border-[#58423a]/40 text-[#E5E2E1] hover:text-[#B0D500] hover:border-[#B0D500] transition-colors" aria-label="Toggle navigation menu" aria-expanded="false">
        <span id="mobile-menu-icon" class="material-symbols-outlined">menu</span>
      </button>
    </div>
  </div>
  <!-- Mobile Drawer -->
  <div id="mobile-menu-drawer" class="hidden md:hidden bg-[#1c1b1b] border-t border-[#58423a]/30 px-6 py-6 space-y-4">
    <div class="font-['Fira_Code'] text-[10px] text-[#B0D500] tracking-widest uppercase mb-2">// SYSTEM_NAVIGATION_MATRIX</div>
    <div class="flex flex-col">
      ${mobileLinks}
    </div>
    <a href="contact.html" data-i18n-en="ESTABLISH_CONNECTION" data-i18n-es="CONECTAR_AHORA" class="block w-full text-center bg-[#B7410E] text-[#ffe2d9] py-4 mt-4 font-['Archivo_Black'] text-xs tracking-widest uppercase hover:shadow-[0_0_15px_#B0D500] transition-all">
      ${ctaLabel}
    </a>
  </div>
</nav>`;
  }

  // ── Build Footer HTML ─────────────────────────────────────
  function buildFooter() {
    const year = new Date().getFullYear();
    const lang = getLang();
    const rightsText = lang === 'es'
      ? `© ${year} MIGUEL ÁNGEL MEJÍA. TODOS LOS DERECHOS RESERVADOS.`
      : `© ${year} MIGUEL ÁNGEL MEJÍA. ALL RIGHTS RESERVED.`;

    return `<!-- Unified Footer -->
<footer id="site-footer" class="w-full py-12 px-8 flex flex-col md:flex-row justify-between items-center border-t border-[#B7410E]/10 bg-[#131313]" role="contentinfo">
  <div class="flex flex-col items-center md:items-start mb-6 md:mb-0">
    <a href="index.html" class="font-['Archivo_Black'] text-lg text-[#E5E2E1] mb-2 hover:text-[#B7410E] transition-colors">STRATEGY_ARCHITECT</a>
    <div data-i18n-en="© ${year} MIGUEL ÁNGEL MEJÍA. ALL RIGHTS RESERVED." data-i18n-es="© ${year} MIGUEL ÁNGEL MEJÍA. TODOS LOS DERECHOS RESERVADOS." class="font-['Fira_Code'] text-[10px] uppercase tracking-widest text-[#E5E2E1]/50">
      ${rightsText}
    </div>
  </div>
  <div class="flex flex-wrap justify-center gap-8">
    <a class="font-['Fira_Code'] text-[10px] uppercase tracking-widest text-[#E5E2E1]/50 hover:text-[#B0D500] transition-colors" href="${LINKS.linkedin}" target="_blank" rel="noopener noreferrer">LINKEDIN</a>
    <a class="font-['Fira_Code'] text-[10px] uppercase tracking-widest text-[#E5E2E1]/50 hover:text-[#B0D500] transition-colors" href="${LINKS.github}" target="_blank" rel="noopener noreferrer">GITHUB</a>
    <a class="font-['Fira_Code'] text-[10px] uppercase tracking-widest text-[#E5E2E1]/50 hover:text-[#B0D500] transition-colors" href="${LINKS.email}">EMAIL</a>
    <a class="font-['Fira_Code'] text-[10px] uppercase tracking-widest text-[#E5E2E1]/50 hover:text-[#B0D500] transition-colors" href="${LINKS.contact}">TERMINAL</a>
  </div>
</footer>`;
  }

  // ── Inject Components ─────────────────────────────────────
  function init() {
    // Remove existing top navigation bars
    const existingNavs = document.querySelectorAll('body > nav, body > header');
    existingNavs.forEach(el => {
      if (el.classList.contains('fixed') ||
          el.querySelector('a[href*="index.html"], a[href*="cv.html"], a[href*="projects.html"]') ||
          (el.textContent.includes('STRATEGY_ARCHITECT') && el.querySelector('a'))) {
        el.remove();
      }
    });

    // Remove existing footers
    const existingFooters = document.querySelectorAll('body > footer');
    existingFooters.forEach(el => el.remove());

    // Inject new NAV at top of body
    document.body.insertAdjacentHTML('afterbegin', buildNav());

    // Inject new FOOTER at bottom of body
    document.body.insertAdjacentHTML('beforeend', buildFooter());

    // Bind language toggle buttons
    document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
      btn.addEventListener('click', toggleLang);
    });

    // Bind mobile menu toggle
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-menu-drawer');
    const icon = document.getElementById('mobile-menu-icon');

    if (toggleBtn && drawer && icon) {
      toggleBtn.addEventListener('click', () => {
        const isHidden = drawer.classList.contains('hidden');
        if (isHidden) {
          drawer.classList.remove('hidden');
          toggleBtn.setAttribute('aria-expanded', 'true');
          icon.textContent = 'close';
        } else {
          drawer.classList.add('hidden');
          toggleBtn.setAttribute('aria-expanded', 'false');
          icon.textContent = 'menu';
        }
      });
    }

    // Apply current language on load
    const currentLang = getLang();
    document.documentElement.lang = currentLang;
    applyTranslations(currentLang);
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
