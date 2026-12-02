import { KNOWLEDGE_ARTICLES } from '../data/knowledge.js';
import { getLang, t } from '../i18n/translations.js';

export function renderKnowledgePage() {
  const lang = getLang();

  return {
    html: `
      <section class="af-section-sm">
        <div class="af-container">
          <div class="af-eyebrow">${lang === 'ta' ? 'அறிவியல் & பாதுகாப்பு ஆய்வுகள்' : 'Scientific Research & Conservation'}</div>
          <h1 class="af-h1" style="font-size:clamp(2rem,4vw,3.2rem);" data-anim="blur-in">${t('nav.knowledge', lang)}</h1>
          <p class="af-lead" style="margin-top:8px;margin-bottom:32px;">
            ${lang === 'ta'
              ? 'இந்திய வனஉயிர் உயிர்ப்புவியியல், IUCN மதிப்பீட்டு முறைகள் மற்றும் கால்நடை மீட்பு நெறிமுறைகள்.'
              : 'Peer-reviewed zoological frameworks, IUCN criteria, and authorized veterinary wildlife rescue principles.'}
          </p>

          <div style="display:flex;flex-direction:column;gap:20px;margin-bottom:40px;" data-anim="stagger-grid">
            ${KNOWLEDGE_ARTICLES.map((art, idx) => `
              <article class="af-accordion-item ${idx === 0 ? 'is-open' : ''}">
                <button type="button" class="af-accordion-trigger" data-acc-toggle>
                  <div>
                    <div style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent-gold);margin-bottom:4px;">
                      ${art.category[lang] || art.category.en} • ${art.date}
                    </div>
                    <div style="font-size:1.15rem;">${art.title[lang] || art.title.en}</div>
                  </div>
                  <span style="color:var(--accent-emerald);">▾</span>
                </button>
                <div class="af-accordion-body">
                  <p style="margin-bottom:10px;color:var(--text-ivory);font-weight:500;">${art.summary[lang] || art.summary.en}</p>
                  <p style="margin-bottom:12px;">${art.body[lang] || art.body.en}</p>
                  <div style="font-family:var(--font-mono);font-size:0.78rem;color:var(--accent-gold);">Source: ${art.source}</div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `,
    onMount: () => {
      document.querySelectorAll('[data-acc-toggle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          btn.closest('.af-accordion-item').classList.toggle('is-open');
        });
      });
      return () => {};
    }
  };
}
