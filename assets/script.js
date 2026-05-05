// ============================================================
// Pornthep Nivatyakul — Personal site
// Language toggle + Lightbox
// ============================================================

(function () {
  // ---------- Language toggle ----------
  const KEY = 'pn-lang';
  const supported = ['en', 'th'];

  function getLang() {
    const stored = localStorage.getItem(KEY);
    if (supported.includes(stored)) return stored;
    const browser = (navigator.language || 'en').toLowerCase();
    return browser.startsWith('th') ? 'th' : 'en';
  }

  function applyLang(lang) {
    document.documentElement.lang = lang;
    document.body.setAttribute('data-active-lang', lang);
    // Show/hide blocks tagged with data-lang
    document.querySelectorAll('[data-lang]').forEach(el => {
      const elLang = el.getAttribute('data-lang');
      if (elLang === lang) el.classList.add('lang-visible');
      else el.classList.remove('lang-visible');
    });
    // Toggle button state
    document.querySelectorAll('.lang-toggle button').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-set-lang') === lang);
    });
    localStorage.setItem(KEY, lang);
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyLang(getLang());

    document.querySelectorAll('.lang-toggle button').forEach(btn => {
      btn.addEventListener('click', () => {
        applyLang(btn.getAttribute('data-set-lang'));
      });
    });

    // ---------- Lightbox for award images ----------
    const lightbox = document.querySelector('.lightbox');
    if (lightbox) {
      const lbImg = lightbox.querySelector('img');
      document.querySelectorAll('.award-card .image-wrap').forEach(wrap => {
        wrap.addEventListener('click', () => {
          const img = wrap.querySelector('img');
          if (!img) return;
          lbImg.src = img.src;
          lbImg.alt = img.alt;
          lightbox.classList.add('active');
        });
      });
      lightbox.addEventListener('click', () => lightbox.classList.remove('active'));
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') lightbox.classList.remove('active');
      });
    }

    // ---------- Mark active nav ----------
    const path = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav a').forEach(a => {
      const href = a.getAttribute('href');
      if (href === path || (path === '' && href === 'index.html')) {
        a.classList.add('active');
      }
    });
  });
})();
