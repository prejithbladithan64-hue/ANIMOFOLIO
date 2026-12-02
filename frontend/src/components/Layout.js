import { getLang, t } from '../i18n/translations.js';

export function renderHeader(currentRoute, user) {
  const lang = getLang();
  const isActive = (prefix) =>
    prefix === '/' ? (currentRoute === '/' ? 'is-active' : '') : (currentRoute.startsWith(prefix) ? 'is-active' : '');

  return `
    <div class="af-header-inner">
      <a href="#/" class="af-brand" aria-label="ANIMOFOLIO Home">
        <span class="af-brand-mark" style="border-radius:50%;overflow:hidden;border:1.5px solid var(--accent-gold);box-shadow:0 4px 14px rgba(212,168,83,0.28);">
          <img src="${import.meta.env.BASE_URL}assets/animofolio-emblem.jpg" alt="ANIMOFOLIO Tiger Emblem" style="width:100%;height:100%;object-fit:cover;" />
        </span>
        <span>${t('brand', lang)}</span>
      </a>

      <nav class="af-nav" aria-label="Primary Navigation">
        <a href="#/" class="af-nav-link ${isActive('/')}">${t('nav.home', lang)}</a>
        <a href="#/explore" class="af-nav-link ${isActive('/explore')}">${t('nav.explore', lang)}</a>
        <a href="#/categories" class="af-nav-link ${isActive('/categories')}">${t('nav.categories', lang)}</a>
        <a href="#/habitats" class="af-nav-link ${isActive('/habitats')}">${t('nav.habitats', lang)}</a>
        <a href="#/map" class="af-nav-link ${isActive('/map')}">${t('nav.map', lang)}</a>

        <div class="af-nav-dropdown">
          <button type="button" class="af-nav-link" aria-haspopup="true" aria-expanded="false">
            ${t('nav.more', lang)} ▾
          </button>
          <div class="af-dropdown-menu" role="menu">
            <a href="#/compare" class="af-dropdown-item" role="menuitem">${t('nav.compare', lang)} <span>⇄</span></a>
            <a href="#/endangered" class="af-dropdown-item" role="menuitem">${t('nav.endangered', lang)} <span>IUCN</span></a>
            <a href="#/knowledge" class="af-dropdown-item" role="menuitem">${t('nav.knowledge', lang)} <span>◈</span></a>
            <a href="#/about" class="af-dropdown-item" role="menuitem">${t('nav.about', lang)} <span>ⓘ</span></a>
            <a href="#/contact" class="af-dropdown-item" role="menuitem">${t('nav.contact', lang)} <span>✉</span></a>
          </div>
        </div>
      </nav>

      <div class="af-header-actions">
        <div class="af-lang-switch" role="group" aria-label="Language Switcher">
          <button type="button" class="af-lang-btn ${lang === 'en' ? 'is-active' : ''}" data-set-lang="en">EN</button>
          <button type="button" class="af-lang-btn ${lang === 'ta' ? 'is-active' : ''}" data-set-lang="ta">தமிழ்</button>
        </div>

        <button type="button" id="af-auth-btn" class="af-btn af-btn-ghost af-btn-sm">
          ${user ? `● ${user.email.split('@')[0]}` : t('common.signIn', lang)}
        </button>

        <button type="button" id="af-hamburger" class="af-hamburger" aria-label="Toggle Menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  `;
}

export function renderMobileDrawer(currentRoute) {
  const lang = getLang();
  const links = [
    ['/', t('nav.home', lang)],
    ['/explore', t('nav.explore', lang)],
    ['/categories', t('nav.categories', lang)],
    ['/habitats', t('nav.habitats', lang)],
    ['/map', t('nav.map', lang)],
    ['/compare', t('nav.compare', lang)],
    ['/endangered', t('nav.endangered', lang)],
    ['/knowledge', t('nav.knowledge', lang)],
    ['/about', t('nav.about', lang)],
    ['/contact', t('nav.contact', lang)]
  ];
  return (
    links
      .map(
        ([path, label]) => `
          <a href="#${path}" class="af-mobile-link ${currentRoute === path ? 'is-active' : ''}" data-close-drawer>
            <span>${label}</span><span>→</span>
          </a>
        `
      )
      .join('') +
    `<button type="button" id="af-mobile-auth-btn" class="af-btn af-btn-emerald" style="margin-top:10px;width:100%;">${t('common.signIn', lang)}</button>`
  );
}

export function renderFooter() {
  const lang = getLang();
  return `
    <div class="af-container">
      <div class="af-footer-grid">
        <div>
          <div class="af-brand" style="margin-bottom:12px;">${t('brand', lang)}</div>
          <p style="color:var(--text-mist);font-size:0.9rem;max-width:36ch;margin-bottom:14px;">
            ${t('tagline', lang)}
          </p>
          <p style="color:var(--text-muted);font-size:0.8rem;max-width:44ch;">
            ${t('common.incompleteCatalogNotice', lang)}
          </p>
        </div>
        <div>
          <h4 style="color:var(--accent-gold);margin-bottom:12px;font-size:0.86rem;text-transform:uppercase;letter-spacing:0.1em;">
            ${lang === 'ta' ? 'ஆய்வுப் பக்கங்கள்' : 'Discovery'}
          </h4>
          <div style="display:flex;flex-direction:column;gap:8px;font-size:0.9rem;color:var(--text-mist);">
            <a href="#/explore">${t('nav.explore', lang)}</a>
            <a href="#/categories">${t('nav.categories', lang)}</a>
            <a href="#/habitats">${t('nav.habitats', lang)}</a>
            <a href="#/map">${t('nav.map', lang)}</a>
          </div>
        </div>
        <div>
          <h4 style="color:var(--accent-gold);margin-bottom:12px;font-size:0.86rem;text-transform:uppercase;letter-spacing:0.1em;">
            ${lang === 'ta' ? 'அறிவியல் & ஒப்பீடு' : 'Research'}
          </h4>
          <div style="display:flex;flex-direction:column;gap:8px;font-size:0.9rem;color:var(--text-mist);">
            <a href="#/compare">${t('nav.compare', lang)}</a>
            <a href="#/endangered">${t('nav.endangered', lang)}</a>
            <a href="#/knowledge">${t('nav.knowledge', lang)}</a>
            <a href="#/about">${t('nav.about', lang)}</a>
            <a href="#/contact">${t('nav.contact', lang)}</a>
          </div>
        </div>
        <div>
          <h4 style="color:var(--accent-gold);margin-bottom:12px;font-size:0.86rem;text-transform:uppercase;letter-spacing:0.1em;">
            ${lang === 'ta' ? 'அறிவியல் ஆதாரங்கள்' : 'Primary Sources'}
          </h4>
          <div style="display:flex;flex-direction:column;gap:6px;font-size:0.82rem;color:var(--text-muted);">
            <span>• IUCN Red List of Threatened Species</span>
            <span>• Zoological Survey of India (ZSI)</span>
            <span>• Wildlife Institute of India (WII)</span>
            <span>• National Biodiversity Authority (NBA)</span>
            <span>• MoEFCC, Government of India</span>
          </div>
        </div>
      </div>
      <div style="border-top:1px solid var(--border-subtle);padding-top:20px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;font-size:0.82rem;color:var(--text-muted);">
        <span>© ${new Date().getFullYear()} ANIMOFOLIO — Indian 3D Wildlife Encyclopedia</span>
        <span>${t('common.vetDisclaimer', lang)}</span>
      </div>
    </div>
  `;
}
