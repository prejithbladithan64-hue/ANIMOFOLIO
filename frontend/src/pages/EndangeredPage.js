import { ANIMALS } from '../data/animals.js';
import { getLang, t } from '../i18n/translations.js';
import { renderAnimalCard } from '../components/AnimalCard.js';

export function renderEndangeredPage({ favourites }) {
  const lang = getLang();
  const statuses = ['CR', 'EN', 'VU', 'NT', 'LC', 'DD'];

  return {
    html: `
      <section class="af-section-sm">
        <div class="af-container">
          <div class="af-eyebrow">IUCN RED LIST CATEGORIES & ASSESSMENT DATES</div>
          <h1 class="af-h1" style="font-size:clamp(2rem,4vw,3.2rem);" data-anim="blur-in">${t('nav.endangered', lang)}</h1>
          <p class="af-lead" style="margin-top:8px;margin-bottom:32px;">
            ${lang === 'ta'
              ? 'IUCN செம்பட்டியல் வகைப்பாடுகள் மற்றும் மதிப்பீட்டு தேதிகளுடன் இந்திய உயிரினங்களின் பாதுகாப்பு நிலை.'
              : 'Species organized by IUCN Red List category (CR, EN, VU, NT, LC, DD) with verified assessment dates.'}
          </p>

          ${statuses.map((st) => {
            const list = ANIMALS.filter((a) => a.iucnStatus === st);
            return `
              <section style="margin-bottom:46px;">
                <div style="display:flex;align-items:center;gap:12px;margin-bottom:18px;border-bottom:1px solid var(--border-subtle);padding-bottom:10px;">
                  <span class="af-badge af-badge-${st}" style="font-size:0.86rem;">${st}</span>
                  <h2 class="af-h3">${t(`iucn.${st}`, lang)}</h2>
                  <span style="margin-left:auto;font-family:var(--font-mono);font-size:0.8rem;color:var(--text-muted);">${list.length}</span>
                </div>
                <div class="af-grid-3" data-anim="stagger-grid">
                  ${list.map((a) => renderAnimalCard(a, { isFav: favourites.includes(a.id) })).join('')}
                </div>
              </section>
            `;
          }).join('')}
        </div>
      </section>
    `
  };
}
