import { getLang, t } from '../i18n/translations.js';
import { getAnimalMedia } from '../data/animalMedia.js';

export function renderAnimalCard(animal, { isFav = false } = {}) {
  const lang = getLang();
  const name = animal.commonName[lang] || animal.commonName.en;
  const altName = lang === 'ta' ? animal.commonName.en : animal.tamilName;
  const catLabel = t(`categories.${animal.category}`, lang);
  const statusLabel = t(`iucn.${animal.iucnStatus}`, lang);
  const media = getAnimalMedia(animal.id);
  const imgSrc = media?.main || '';

  return `
    <article class="af-card" data-tilt data-cursor="INSPECT" data-animal-id="${animal.id}">
      <div class="af-card-media" style="background: radial-gradient(circle at 30% 30%, ${animal.primaryColor}33, #08120e 85%);">
        ${
          imgSrc
            ? `<img
                src="${imgSrc}"
                alt="${animal.commonName.en} (${animal.scientificName})"
                loading="lazy"
                decoding="async"
                referrerpolicy="no-referrer"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
              />
              <div class="af-img-fallback" style="display:none;position:absolute;inset:0;align-items:center;justify-content:center;flex-direction:column;padding:16px;text-align:center;color:var(--text-muted);font-size:0.8rem;">
                <span>Photograph Unavailable</span>
                <span style="font-family:var(--font-mono);font-size:0.72rem;margin-top:4px;">${animal.scientificName}</span>
              </div>`
            : `<div class="af-img-fallback" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;padding:16px;text-align:center;color:var(--text-muted);font-size:0.8rem;">
                <span>Photograph Unavailable</span>
                <span style="font-family:var(--font-mono);font-size:0.72rem;margin-top:4px;">${animal.scientificName}</span>
              </div>`
        }
        <div style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(7,14,11,0.38) 0%, transparent 45%, rgba(7,14,11,0.75) 100%);pointer-events:none;"></div>
        <div style="position:absolute;top:12px;left:12px;z-index:2;">
          <span class="af-badge af-badge-${animal.iucnStatus}">${animal.iucnStatus}</span>
        </div>
        <div style="position:absolute;bottom:10px;left:12px;z-index:2;font-family:var(--font-mono);font-size:0.7rem;color:var(--text-ivory);background:rgba(7,14,11,0.72);padding:3px 8px;border-radius:999px;border:1px solid var(--border-subtle);">
          ${catLabel}
        </div>
        <button
          type="button"
          class="af-fav-btn"
          data-fav-toggle="${animal.id}"
          aria-label="${isFav ? t('common.removeFavourite', lang) : t('common.addFavourite', lang)}"
          style="position:absolute;top:12px;right:12px;z-index:2;width:36px;height:36px;border-radius:50%;background:rgba(7,14,11,0.75);border:1px solid var(--border-subtle);display:grid;place-items:center;color:${isFav ? 'var(--accent-gold)' : 'var(--text-mist)'};"
        >
          ${isFav ? '★' : '☆'}
        </button>
      </div>
      <div class="af-card-body">
        <div style="font-size:0.78rem;font-family:var(--font-mono);color:var(--accent-gold);font-style:italic;margin-bottom:4px;">
          ${animal.scientificName}
        </div>
        <h3 class="af-h3" style="font-size:1.38rem;margin-bottom:4px;">${name}</h3>
        <div style="font-size:0.86rem;color:var(--text-muted);margin-bottom:12px;">${altName}</div>
        <p style="font-size:0.86rem;color:var(--text-mist);margin-bottom:16px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">
          ${animal.profile.physicalCharacteristics[lang] || animal.profile.physicalCharacteristics.en}
        </p>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;border-top:1px solid var(--border-subtle);padding-top:12px;margin-top:auto;">
          <span style="font-size:0.75rem;color:var(--text-muted);">${statusLabel}</span>
          <a href="#/animal/${animal.id}" class="af-btn af-btn-ghost af-btn-sm" data-magnetic>
            ${t('common.viewProfile', lang)} →
          </a>
        </div>
      </div>
    </article>
  `;
}
