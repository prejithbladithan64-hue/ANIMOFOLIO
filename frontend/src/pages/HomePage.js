import { ANIMALS, CATEGORY_LIST } from '../data/animals.js';
import { getAnimalMedia } from '../data/animalMedia.js';
import { getLang, t } from '../i18n/translations.js';
import { renderAnimalCard } from '../components/AnimalCard.js';
import { mountHeroBiomeScene } from '../three/HeroBiomeScene.js';

export function renderHomePage({ favourites }) {
  const lang = getLang();
  const featured = ANIMALS.slice(0, 6);
  const endangered = ANIMALS.filter((a) => ['CR', 'EN'].includes(a.iucnStatus)).slice(0, 4);
  const stats = t('stats.items', lang);

  return {
    html: `
      <!-- 1. Cinematic 5-Layer Signature Tiger Hero -->
      <section class="af-hero af-signature-hero">
        <div id="af-hero-3d" class="af-hero-canvas-wrap" aria-hidden="true"></div>

        <!-- Layer 3: Exact Signature Bengal Tiger Emerging Seamlessly from Forest -->
        <div class="af-signature-tiger-layer" id="af-signature-tiger-layer">
          <img
            src="${import.meta.env.BASE_URL}assets/signature-tiger.jpg"
            alt="Bengal Tiger (Panthera tigris tigris) emerging from Indian forest"
            class="af-signature-tiger-img"
          />
          <div class="af-signature-tiger-blend" aria-hidden="true"></div>
        </div>

        <div class="af-hero-overlay"></div>

        <!-- Layer 5: Left-Hand Editorial Content -->
        <div class="af-container af-hero-content-wrap">
          <div class="af-hero-left">
            <div class="af-eyebrow" data-anim="blur-in">${t('hero.eyebrow', lang)}</div>
            <h1 class="af-h1 af-gradient-text" data-anim="word-reveal">${t('hero.title', lang)}</h1>
            <p class="af-lead" style="margin-top:18px;" data-anim="slide-up">${t('hero.subtitle', lang)}</p>
            <div class="af-hero-actions" data-anim="slide-up">
              <a href="#/explore" class="af-btn af-btn-primary" data-magnetic>${t('hero.ctaExplore', lang)} →</a>
              <a href="#/categories" class="af-btn af-btn-emerald" data-magnetic>${t('nav.categories', lang)}</a>
              <a href="#/map" class="af-btn af-btn-ghost" data-magnetic>${t('hero.ctaMap', lang)}</a>
            </div>
            <div style="margin-top:22px;display:flex;flex-wrap:wrap;align-items:center;gap:12px;">
              <span class="af-badge af-badge-EN">Panthera tigris tigris</span>
              <a href="#/animal/bengal-tiger" style="font-size:0.84rem;color:var(--accent-gold);text-decoration:underline;">
                ${lang === 'ta' ? 'வங்காளப் புலி விவரம் காண்க →' : 'Inspect Bengal Tiger Dossier →'}
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Moving Marquee Strip -->
      <div class="af-marquee" aria-hidden="true">
        <div class="af-marquee-track">
          ${[...ANIMALS, ...ANIMALS].slice(0, 24).map((a) => `
            <span class="af-marquee-item">
              <b>${a.commonName[lang] || a.commonName.en}</b>
              <span>(${a.scientificName})</span>
              <span class="af-badge af-badge-${a.iucnStatus}">${a.iucnStatus}</span>
            </span>
          `).join('')}
        </div>
      </div>

      <!-- 3. Featured Indian Animals -->
      <section class="af-section">
        <div class="af-container">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:32px;">
            <div>
              <div class="af-eyebrow">${lang === 'ta' ? 'சிறப்பு இந்திய விலங்குகள்' : 'Featured Indian Fauna'}</div>
              <h2 class="af-h2" data-anim="slide-up">${lang === 'ta' ? 'இந்திய வனஉயிர் சின்னங்கள்' : 'Flagship Species of India'}</h2>
            </div>
            <a href="#/explore" class="af-btn af-btn-ghost">${lang === 'ta' ? 'அனைத்தையும் காண்க' : 'View Full Catalogue'} →</a>
          </div>
          <div class="af-grid-3" data-anim="stagger-grid">
            ${featured.map((a) => renderAnimalCard(a, { isFav: favourites.includes(a.id) })).join('')}
          </div>
        </div>
      </section>

      <!-- 4. Wildlife Category 3D Flip Cards -->
      <section class="af-section" style="background:rgba(11,25,19,0.55);border-top:1px solid var(--border-subtle);border-bottom:1px solid var(--border-subtle);">
        <div class="af-container">
          <div class="af-eyebrow">${lang === 'ta' ? 'வகைப்பாட்டுப் பிரிவுகள்' : 'Taxonomic Diversity'}</div>
          <h2 class="af-h2" style="margin-bottom:28px;" data-anim="slide-up">
            ${lang === 'ta' ? '7 முக்கிய விலங்கியல் பிரிவுகள்' : 'Seven Major Animal Groups'}
          </h2>
          <div class="af-grid-4" data-anim="stagger-grid">
            ${CATEGORY_LIST.map((cat) => {
              const count = ANIMALS.filter((a) => a.category === cat.id).length;
              return `
                <div class="af-flip-card">
                  <div class="af-flip-inner">
                    <div class="af-flip-front">
                      <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--accent-gold);text-transform:uppercase;">${cat.id.replace('_', ' ')}</span>
                      <div>
                        <h3 class="af-h3">${lang === 'ta' ? cat.ta : cat.en}</h3>
                        <p style="font-size:0.84rem;color:var(--text-muted);margin-top:6px;">${count} ${lang === 'ta' ? 'ஆவணப்படுத்தப்பட்ட இனங்கள்' : 'initial verified profiles'}</p>
                      </div>
                      <span style="font-size:0.78rem;color:var(--accent-emerald);">Hover / Tap to inspect →</span>
                    </div>
                    <div class="af-flip-back">
                      <div>
                        <h4 style="color:var(--accent-gold);margin-bottom:8px;">${lang === 'ta' ? cat.ta : cat.en}</h4>
                        <p style="font-size:0.86rem;color:var(--text-mist);">
                          ${lang === 'ta'
                            ? 'சரிபார்க்கப்பட்ட வகைப்பாட்டியல், 3D உடற்கூறியல் மற்றும் IUCN பாதுகாப்புத் தரவுகளுடன்.'
                            : 'Explore verified taxonomy, 3D morphology, and IUCN Red List records.'}
                        </p>
                      </div>
                      <a href="#/categories?group=${cat.id}" class="af-btn af-btn-emerald af-btn-sm">${lang === 'ta' ? 'பிரிவைக் காண்க' : 'Open Group'} →</a>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- 5. Verified Biodiversity Statistics -->
      <section class="af-section">
        <div class="af-container">
          <div class="af-eyebrow">${t('stats.eyebrow', lang)}</div>
          <h2 class="af-h2" data-anim="slide-up">${t('stats.title', lang)}</h2>
          <p class="af-lead" style="margin-top:10px;margin-bottom:32px;">${t('stats.note', lang)}</p>
          <div class="af-grid-4" data-anim="stagger-grid">
            ${stats.map((item) => `
              <div class="af-card" style="padding:24px;">
                <div style="font-family:var(--font-display);font-size:2.7rem;font-weight:700;color:var(--accent-gold);" data-counter="${item.value}" data-suffix="${item.suffix}">
                  0
                </div>
                <div style="font-weight:600;margin:8px 0 6px;">${item.label}</div>
                <div style="font-size:0.76rem;font-family:var(--font-mono);color:var(--text-muted);">${item.source}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 6. Endangered Spotlight & Secondary Forest Explorer Mascot -->
      <section class="af-section" style="padding-top:20px;">
        <div class="af-container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:24px;flex-wrap:wrap;gap:12px;">
            <div>
              <div class="af-eyebrow">${lang === 'ta' ? 'பாதுகாப்பு முன்னுரிமை' : 'Conservation Urgency'}</div>
              <h2 class="af-h2">${lang === 'ta' ? 'அழியும் நிலையிலுள்ள இந்திய உயிரினங்கள்' : 'Endangered Wildlife Spotlight'}</h2>
            </div>
            <a href="#/endangered" class="af-btn af-btn-primary af-btn-sm">${t('nav.endangered', lang)} →</a>
          </div>
          <div class="af-grid-4" data-anim="stagger-grid">
            ${endangered.map((a) => renderAnimalCard(a, { isFav: favourites.includes(a.id) })).join('')}
          </div>

          <!-- Secondary 3D Forest Explorer Mascot Portal -->
          <div class="af-card" style="margin-top:44px;padding:24px;display:grid;grid-template-columns:160px 1fr;gap:24px;align-items:center;" id="af-mascot-portal">
            <div style="width:160px;height:160px;border-radius:18px;overflow:hidden;border:1px solid var(--border-gold);box-shadow:0 14px 32px rgba(0,0,0,0.45);background:#070e0b;">
              <img src="${import.meta.env.BASE_URL}assets/forest-explorer-mascot.jpg" alt="ANIMOFOLIO Forest Explorer Field Guide Mascot" loading="lazy" style="width:100%;height:100%;object-fit:cover;" />
            </div>
            <div>
              <div class="af-eyebrow">${lang === 'ta' ? 'வன ஆய்வு வழிகாட்டி' : 'Field Discovery Companion'}</div>
              <h3 class="af-h3" style="margin-bottom:8px;">
                ${lang === 'ta' ? 'இந்திய வனஉயிர் ஆராய்ச்சிப் பயணம்' : 'Curiosity, Field Research & Conservation'}
              </h3>
              <p style="font-size:0.92rem;color:var(--text-mist);max-width:62ch;margin-bottom:14px;">
                ${lang === 'ta'
                  ? 'இந்தியாவின் 10 உயிர்ப்புவியியல் மண்டலங்கள், IUCN செம்பட்டியல் தரவுகள் மற்றும் இரு இனங்களுக்கு இடையிலான அறிவியல் ஒப்பீடுகளை ஆராயுங்கள்.'
                  : 'Navigate India’s 10 biogeographic zones, compare species metrics side by side, and inspect verified IUCN conservation assessments.'}
              </p>
              <div style="display:flex;flex-wrap:wrap;gap:10px;">
                <a href="#/compare" class="af-btn af-btn-emerald af-btn-sm">${t('nav.compare', lang)} ⇄</a>
                <a href="#/knowledge" class="af-btn af-btn-ghost af-btn-sm">${t('nav.knowledge', lang)} →</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `,
    onMount: () => {
      const stage = document.getElementById('af-hero-3d');
      const tigerLayer = document.getElementById('af-signature-tiger-layer');
      const onScroll = () => {
        if (!tigerLayer) return;
        const fade = Math.max(0.15, 1 - window.scrollY / 680);
        tigerLayer.style.opacity = String(fade);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      const cleanupScene = mountHeroBiomeScene(stage);
      return () => {
        window.removeEventListener('scroll', onScroll);
        cleanupScene();
      };
    }
  };
}
