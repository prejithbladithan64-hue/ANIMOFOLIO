import { ANIMALS, CATEGORY_LIST, searchAnimals } from '../data/animals.js';
import { HABITATS } from '../data/habitats.js';
import { getLang, t } from '../i18n/translations.js';
import { renderAnimalCard } from '../components/AnimalCard.js';

export function renderExplorePage({ favourites }) {
  const lang = getLang();
  const regions = [...new Set(ANIMALS.flatMap((a) => a.regions))];

  return {
    html: `
      <section class="af-section-sm">
        <div class="af-container">
          <div class="af-eyebrow">${lang === 'ta' ? 'இந்திய வனஉயிர் தொகுப்பு' : 'Scalable Indian Fauna Index'}</div>
          <h1 class="af-h1" style="font-size:clamp(2rem,4vw,3.2rem);" data-anim="blur-in">${t('nav.explore', lang)}</h1>
          <p class="af-lead" style="margin-top:8px;margin-bottom:24px;">${t('common.incompleteCatalogNotice', lang)}</p>

          <!-- Search & Filter Bar -->
          <div class="af-card" style="padding:20px;margin-bottom:28px;">
            <div class="af-grid-4" style="gap:14px;">
              <input id="af-search-input" type="search" class="af-select" placeholder="${t('common.searchPlaceholder', lang)}" aria-label="Search animals" />
              <select id="af-filter-cat" class="af-select" aria-label="Filter by category">
                <option value="all">${t('common.allCategories', lang)}</option>
                ${CATEGORY_LIST.map((c) => `<option value="${c.id}">${lang === 'ta' ? c.ta : c.en}</option>`).join('')}
              </select>
              <select id="af-filter-habitat" class="af-select" aria-label="Filter by habitat">
                <option value="all">${t('common.allHabitats', lang)}</option>
                ${HABITATS.map((h) => `<option value="${h.id}">${h.name[lang] || h.name.en}</option>`).join('')}
              </select>
              <select id="af-filter-status" class="af-select" aria-label="Filter by IUCN status">
                <option value="all">${t('common.allStatuses', lang)}</option>
                ${['CR', 'EN', 'VU', 'NT', 'LC', 'DD'].map((s) => `<option value="${s}">${s} — ${t(`iucn.${s}`, lang)}</option>`).join('')}
              </select>
            </div>
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-top:14px;">
              <div style="display:flex;gap:10px;align-items:center;">
                <select id="af-filter-region" class="af-select" style="width:auto;" aria-label="Filter by region">
                  <option value="all">${t('common.allRegions', lang)}</option>
                  ${regions.map((r) => `<option value="${r}">${r}</option>`).join('')}
                </select>
                <select id="af-sort-by" class="af-select" style="width:auto;" aria-label="Sort species">
                  <option value="name">${t('common.sortName', lang)}</option>
                  <option value="status">${t('common.sortStatus', lang)}</option>
                </select>
              </div>
              <div id="af-explore-count" style="font-family:var(--font-mono);font-size:0.84rem;color:var(--accent-gold);"></div>
            </div>
          </div>

          <div id="af-explore-grid" class="af-grid-3"></div>
        </div>
      </section>
    `,
    onMount: () => {
      const qEl = document.getElementById('af-search-input');
      const catEl = document.getElementById('af-filter-cat');
      const habEl = document.getElementById('af-filter-habitat');
      const regEl = document.getElementById('af-filter-region');
      const stEl = document.getElementById('af-filter-status');
      const sortEl = document.getElementById('af-sort-by');
      const grid = document.getElementById('af-explore-grid');
      const countEl = document.getElementById('af-explore-count');

      const update = () => {
        const list = searchAnimals({
          query: qEl.value,
          category: catEl.value,
          habitat: habEl.value,
          region: regEl.value,
          status: stEl.value,
          sort: sortEl.value,
          lang
        });
        countEl.textContent = `${list.length} ${lang === 'ta' ? 'இனங்கள் கண்டறியப்பட்டன' : 'species matched'}`;
        grid.innerHTML = list.length
          ? list.map((a) => renderAnimalCard(a, { isFav: favourites.includes(a.id) })).join('')
          : `<div class="af-card" style="padding:32px;grid-column:1/-1;text-align:center;color:var(--text-muted);">No species matched your filter criteria.</div>`;
      };

      [qEl, catEl, habEl, regEl, stEl, sortEl].forEach((el) => el.addEventListener('input', update));
      update();
      return () => {};
    }
  };
}
