import { ANIMALS, CATEGORY_LIST } from '../data/animals.js';
import { getLang, t } from '../i18n/translations.js';
import { renderAnimalCard } from '../components/AnimalCard.js';
import { AnimationEngine } from '../animations/engine.js';

export function renderCategoriesPage({ favourites }) {
  const lang = getLang();
  const hashQuery = window.location.hash.split('?')[1] || '';
  const params = new URLSearchParams(hashQuery);
  const requestedGroup = params.get('group');
  const initialGroup = CATEGORY_LIST.some((c) => c.id === requestedGroup)
    ? requestedGroup
    : CATEGORY_LIST[0].id;

  return {
    html: `
      <section class="af-section-sm">
        <div class="af-container">
          <div class="af-eyebrow">${lang === 'ta' ? '3D வகைப்பாட்டுக் காட்சியகம்' : 'Spatial Taxonomic Gallery'}</div>
          <h1 class="af-h1" style="font-size:clamp(2rem,4vw,3.2rem);" data-anim="blur-in">${t('nav.categories', lang)}</h1>
          <p class="af-lead" style="margin-top:8px;margin-bottom:26px;">
            ${lang === 'ta'
              ? 'ஒரு பிரிவைத் தேர்ந்தெடுத்தவுடன் அந்தப் பிரிவின் உயிரினங்கள் மட்டும் உடனடியாகக் காட்டப்படும்.'
              : 'Select any taxonomic group to inspect its species immediately—no scrolling through unrelated categories.'}
          </p>

          <!-- Spatial Category Selector Cards -->
          <div class="af-grid-4" style="gap:12px;margin-bottom:32px;" role="tablist" aria-label="Animal Categories">
            ${CATEGORY_LIST.map((cat) => {
              const count = ANIMALS.filter((a) => a.category === cat.id).length;
              const isSelected = cat.id === initialGroup;
              return `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${isSelected}"
                  data-cat-select="${cat.id}"
                  class="af-card"
                  data-tilt
                  style="padding:16px 18px;text-align:left;cursor:pointer;border-color:${isSelected ? 'var(--accent-gold)' : 'var(--border-subtle)'};background:${isSelected ? 'linear-gradient(155deg, rgba(46,196,134,0.16), rgba(11,25,19,0.95))' : ''};"
                >
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                    <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--accent-gold);text-transform:uppercase;">${cat.id.replace('_', ' ')}</span>
                    <span class="af-badge af-badge-LC">${count}</span>
                  </div>
                  <div style="font-family:var(--font-display);font-size:1.25rem;font-weight:600;color:var(--text-ivory);">
                    ${lang === 'ta' ? cat.ta : cat.en}
                  </div>
                </button>
              `;
            }).join('')}
          </div>

          <!-- Active Single-Category Gallery -->
          <div id="af-active-cat-header" style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--border-subtle);padding-bottom:12px;margin-bottom:24px;"></div>
          <div id="af-active-cat-grid" class="af-grid-3"></div>
        </div>
      </section>
    `,
    onMount: () => {
      let currentGroup = initialGroup;
      const headerEl = document.getElementById('af-active-cat-header');
      const gridEl = document.getElementById('af-active-cat-grid');

      const renderGroup = (groupId) => {
        currentGroup = groupId;
        const cat = CATEGORY_LIST.find((c) => c.id === groupId) || CATEGORY_LIST[0];
        const list = ANIMALS.filter((a) => a.category === cat.id);

        document.querySelectorAll('[data-cat-select]').forEach((btn) => {
          const act = btn.getAttribute('data-cat-select') === groupId;
          btn.setAttribute('aria-selected', String(act));
          btn.style.borderColor = act ? 'var(--accent-gold)' : 'var(--border-subtle)';
          btn.style.background = act ? 'linear-gradient(155deg, rgba(46,196,134,0.16), rgba(11,25,19,0.95))' : '';
        });

        headerEl.innerHTML = `
          <h2 class="af-h2" style="font-size:1.95rem;">${lang === 'ta' ? cat.ta : cat.en}</h2>
          <span class="af-badge af-badge-LC">${list.length} ${lang === 'ta' ? 'இனங்கள்' : 'species'}</span>
        `;
        gridEl.innerHTML = list.map((a) => renderAnimalCard(a, { isFav: favourites.includes(a.id) })).join('');
        AnimationEngine.hydratePageAnimations(gridEl);
      };

      document.querySelectorAll('[data-cat-select]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const next = btn.getAttribute('data-cat-select');
          if (next !== currentGroup) {
            renderGroup(next);
          }
        });
      });

      renderGroup(initialGroup);
      return () => {};
    }
  };
}
