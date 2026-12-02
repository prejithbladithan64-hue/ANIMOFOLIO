import { HABITATS } from '../data/habitats.js';
import { getAnimalById } from '../data/animals.js';
import { getLang, t } from '../i18n/translations.js';

export function renderHabitatsPage() {
  const lang = getLang();

  return {
    html: `
      <section class="af-section-sm">
        <div class="af-container">
          <div class="af-eyebrow">${lang === 'ta' ? 'இந்தியாவின் சூழலியல் மண்டலங்கள்' : 'Indian Ecosystems & Biomes'}</div>
          <h1 class="af-h1" style="font-size:clamp(2rem,4vw,3.2rem);" data-anim="blur-in">${t('nav.habitats', lang)}</h1>
          <p class="af-lead" style="margin-top:8px;margin-bottom:32px;">
            ${lang === 'ta'
              ? 'பசுமைமாறா மழைக்காடுகள், இமயமலை, தார் பாலைவனம், நதிகள் மற்றும் கடற்கரை அலையாத்தி காடுகள்.'
              : 'Explore India’s diverse wildlife biomes—from high Himalayan alpine ridges to Sundarbans mangroves and Western Ghats rainforests.'}
          </p>

          <div class="af-grid-2" data-anim="stagger-grid">
            ${HABITATS.map((h) => `
              <article class="af-card" style="padding:26px;border-top:3px solid ${h.biomeColor};">
                <div style="font-family:var(--font-mono);font-size:0.76rem;color:var(--accent-gold);margin-bottom:6px;">
                  ${h.region[lang] || h.region.en}
                </div>
                <h2 class="af-h3" style="margin-bottom:8px;">${h.name[lang] || h.name.en}</h2>
                <div style="font-size:0.84rem;color:var(--accent-emerald);margin-bottom:10px;">
                  ${h.climate[lang] || h.climate.en}
                </div>
                <p style="font-size:0.92rem;color:var(--text-mist);margin-bottom:16px;">
                  ${h.description[lang] || h.description.en}
                </p>
                <div style="display:flex;flex-wrap:wrap;gap:8px;">
                  ${h.keySpeciesIds.map((id) => {
                    const sp = getAnimalById(id);
                    if (!sp) return '';
                    return `<a href="#/animal/${sp.id}" class="af-btn af-btn-ghost af-btn-sm">${sp.commonName[lang] || sp.commonName.en} →</a>`;
                  }).join('')}
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `
  };
}
