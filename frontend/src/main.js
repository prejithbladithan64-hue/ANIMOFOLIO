import { AnimationEngine, showToast } from './animations/engine.js';
import { getLang, setLang, t } from './i18n/translations.js';
import { FirebaseService } from './services/firebase.js';
import { renderHeader, renderMobileDrawer, renderFooter } from './components/Layout.js';

import { renderHomePage } from './pages/HomePage.js';
import { renderExplorePage } from './pages/ExplorePage.js';
import { renderCategoriesPage } from './pages/CategoriesPage.js';
import { renderAnimalProfilePage } from './pages/AnimalProfilePage.js';
import { renderComparePage } from './pages/ComparePage.js';
import { renderHabitatsPage } from './pages/HabitatsPage.js';
import { renderMapPage } from './pages/MapPage.js';
import { renderEndangeredPage } from './pages/EndangeredPage.js';
import { renderKnowledgePage } from './pages/KnowledgePage.js';
import { renderAboutPage } from './pages/AboutPage.js';
import { renderContactPage } from './pages/ContactPage.js';

let currentUser = null;
let favourites = [];
let activeCleanup = () => {};
let isFirstLoad = true;

function parseRoute() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [path] = raw.split('?');
  return path.startsWith('/') ? path : `/${path}`;
}

function resolvePage(route) {
  const ctx = { favourites, user: currentUser };
  if (route === '/') return renderHomePage(ctx);
  if (route === '/explore') return renderExplorePage(ctx);
  if (route === '/categories') return renderCategoriesPage(ctx);
  if (route.startsWith('/animal/')) {
    const id = route.replace('/animal/', '').trim();
    return renderAnimalProfilePage({ ...ctx, animalId: id });
  }
  if (route === '/compare') return renderComparePage(ctx);
  if (route === '/habitats') return renderHabitatsPage(ctx);
  if (route === '/map') return renderMapPage(ctx);
  if (route === '/endangered') return renderEndangeredPage(ctx);
  if (route === '/knowledge') return renderKnowledgePage(ctx);
  if (route === '/about') return renderAboutPage(ctx);
  if (route === '/contact') return renderContactPage(ctx);
  return renderHomePage(ctx);
}

function renderChrome(route) {
  const headerEl = document.getElementById('af-header');
  const drawerEl = document.getElementById('af-mobile-drawer');
  const footerEl = document.getElementById('af-footer');

  headerEl.innerHTML = renderHeader(route, currentUser);
  drawerEl.innerHTML = renderMobileDrawer(route);
  footerEl.innerHTML = renderFooter();

  // Language switcher
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = btn.getAttribute('data-set-lang');
      if (nextLang !== getLang()) {
        setLang(nextLang);
        navigate(parseRoute(), { skipTransition: true });
      }
    });
  });

  // Hamburger menu
  const burger = document.getElementById('af-hamburger');
  if (burger) {
    burger.addEventListener('click', () => {
      const open = drawerEl.classList.toggle('is-open');
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      drawerEl.setAttribute('aria-hidden', String(!open));
    });
  }
  drawerEl.querySelectorAll('[data-close-drawer]').forEach((a) => {
    a.addEventListener('click', () => {
      drawerEl.classList.remove('is-open');
      burger?.classList.remove('is-open');
    });
  });

  // Auth modal trigger (desktop + mobile drawer)
  const authBtn = document.getElementById('af-auth-btn');
  if (authBtn) {
    authBtn.addEventListener('click', openAuthModal);
  }
  const mobileAuthBtn = document.getElementById('af-mobile-auth-btn');
  if (mobileAuthBtn) {
    mobileAuthBtn.addEventListener('click', () => {
      drawerEl.classList.remove('is-open');
      burger?.classList.remove('is-open');
      openAuthModal();
    });
  }
}

function openAuthModal() {
  const lang = getLang();
  const root = document.getElementById('af-modal-root');
  if (!root) return;

  if (currentUser) {
    root.innerHTML = `
      <div class="af-modal-box">
        <h2 class="af-h3" style="margin-bottom:8px;">${currentUser.email}</h2>
        <p style="color:var(--text-mist);margin-bottom:18px;">${favourites.length} ${lang === 'ta' ? 'சேமிக்கப்பட்ட உயிரினங்கள்' : 'saved favourite species'}</p>
        <div style="display:flex;gap:10px;justify-content:flex-end;">
          <button type="button" id="af-modal-close" class="af-btn af-btn-ghost af-btn-sm">Close</button>
          <button type="button" id="af-do-logout" class="af-btn af-btn-primary af-btn-sm">${t('common.signOut', lang)}</button>
        </div>
      </div>
    `;
    root.classList.add('is-open');
    document.getElementById('af-modal-close').onclick = () => root.classList.remove('is-open');
    document.getElementById('af-do-logout').onclick = async () => {
      await FirebaseService.logout();
      root.classList.remove('is-open');
      showToast('Signed out.');
    };
    return;
  }

  root.innerHTML = `
    <div class="af-modal-box">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <h2 class="af-h3">${t('common.signIn', lang)}</h2>
        <button type="button" id="af-modal-close" style="font-size:1.2rem;">✕</button>
      </div>
      <p style="font-size:0.85rem;color:var(--text-mist);margin-bottom:16px;">
        ${FirebaseService.isConfigured
          ? 'Sign in with Firebase Authentication to sync your favourite species across devices.'
          : 'Firebase cloud keys are not set in .env yet — local browser favourites remain active.'}
      </p>
      <form id="af-auth-form">
        <div class="af-field">
          <input id="af-auth-email" type="email" class="af-input" placeholder=" " required />
          <label for="af-auth-email" class="af-float-label">Email</label>
        </div>
        <div class="af-field">
          <input id="af-auth-pass" type="password" class="af-input" placeholder=" " required minlength="6" />
          <label for="af-auth-pass" class="af-float-label">Password</label>
        </div>
        <div style="display:flex;gap:10px;">
          <button type="submit" class="af-btn af-btn-emerald af-btn-sm" style="flex:1;">Sign In</button>
          <button type="button" id="af-auth-signup" class="af-btn af-btn-ghost af-btn-sm" style="flex:1;">Create Account</button>
        </div>
      </form>
    </div>
  `;
  root.classList.add('is-open');
  document.getElementById('af-modal-close').onclick = () => root.classList.remove('is-open');

  const form = document.getElementById('af-auth-form');
  form.onsubmit = async (e) => {
    e.preventDefault();
    try {
      await FirebaseService.signIn(
        document.getElementById('af-auth-email').value,
        document.getElementById('af-auth-pass').value
      );
      root.classList.remove('is-open');
      showToast('Signed in successfully.');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };
  document.getElementById('af-auth-signup').onclick = async () => {
    try {
      await FirebaseService.signUp(
        document.getElementById('af-auth-email').value,
        document.getElementById('af-auth-pass').value
      );
      root.classList.remove('is-open');
      showToast('Researcher account created!');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };
}

function bindGlobalDelegation() {
  document.body.addEventListener('click', async (e) => {
    const favBtn = e.target.closest('[data-fav-toggle]');
    if (!favBtn) return;
    const animalId = favBtn.getAttribute('data-fav-toggle');
    const saved = await FirebaseService.toggleFavourite(currentUser?.uid || null, animalId);
    favourites = await FirebaseService.getFavourites(currentUser?.uid || null);
    showToast(saved ? 'Added to favourites' : 'Removed from favourites');
    if (favBtn.textContent.trim().length <= 2) {
      favBtn.textContent = saved ? '★' : '☆';
      favBtn.style.color = saved ? 'var(--accent-gold)' : 'var(--text-mist)';
    } else {
      const lang = getLang();
      favBtn.textContent = saved ? `★ ${t('common.removeFavourite', lang)}` : `☆ ${t('common.addFavourite', lang)}`;
    }
  });
}

async function navigate(route, { skipTransition = false } = {}) {
  const main = document.getElementById('af-main');
  if (!main) return;

  const swap = () => {
    if (typeof activeCleanup === 'function') {
      try { activeCleanup(); } catch { /* ignore */ }
    }
    renderChrome(route);
    const page = resolvePage(route);
    main.innerHTML = page.html;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    activeCleanup = page.onMount ? page.onMount() : () => {};
    AnimationEngine.hydratePageAnimations(main);
  };

  if (isFirstLoad || skipTransition) {
    isFirstLoad = false;
    swap();
  } else {
    const mode = route.startsWith('/animal/') ? 'circular' : 'curtain';
    await AnimationEngine.runPageTransition(mode, swap);
  }
}

async function bootstrap() {
  setLang(getLang());
  AnimationEngine.initGlobal();
  bindGlobalDelegation();

  favourites = await FirebaseService.getFavourites(null);
  FirebaseService.onAuthChange(async (user) => {
    currentUser = user;
    favourites = await FirebaseService.getFavourites(user?.uid || null);
    renderChrome(parseRoute());
  });

  window.addEventListener('hashchange', () => navigate(parseRoute()));
  await navigate(parseRoute(), { skipTransition: true });
}

bootstrap();
