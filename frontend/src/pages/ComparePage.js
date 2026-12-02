import { ANIMALS, getAnimalById } from '../data/animals.js';
import { getLang, t } from '../i18n/translations.js';

export function renderComparePage() {
  const lang = getLang();

  return {
    html: `
      <section class="af-section-sm">
        <div class="af-container">
          <div class="af-eyebrow">${lang === 'ta' ? 'அறிவியல் ஒப்பீட்டு ஆய்வகம்' : 'Quantitative Species Comparison'}</div>
          <h1 class="af-h1" style="font-size:clamp(2rem,4vw,3.2rem);" data-anim="blur-in">${t('nav.compare', lang)}</h1>
          <p class="af-lead" style="margin-top:8px;margin-bottom:28px;">
            ${lang === 'ta'
              ? 'இரு இந்திய விலங்குகளின் உயரம், எடை, ஆயுட்காலம், வேகம், உணவு மற்றும் பாதுகாப்பு நிலையை ஒப்பிடுங்கள்.'
              : 'Compare any two Indian species across body size, weight, lifespan, speed, diet, habitat, strengths, behaviour, and IUCN status.'}
          </p>

          <div class="af-card" style="padding:20px;margin-bottom:28px;">
            <div class="af-grid-2">
              <div>
                <label for="af-cmp-a" style="display:block;font-size:0.82rem;color:var(--accent-gold);margin-bottom:6px;">
                  ${lang === 'ta' ? 'விலங்கு A' : 'Species A'}
                </label>
                <select id="af-cmp-a" class="af-select">
                  ${ANIMALS.map((a, idx) => `<option value="${a.id}" ${idx === 0 ? 'selected' : ''}>${a.commonName[lang] || a.commonName.en} (${a.scientificName})</option>`).join('')}
                </select>
              </div>
              <div>
                <label for="af-cmp-b" style="display:block;font-size:0.82rem;color:var(--accent-emerald);margin-bottom:6px;">
                  ${lang === 'ta' ? 'விலங்கு B' : 'Species B'}
                </label>
                <select id="af-cmp-b" class="af-select">
                  ${ANIMALS.map((a, idx) => `<option value="${a.id}" ${idx === 4 ? 'selected' : ''}>${a.commonName[lang] || a.commonName.en} (${a.scientificName})</option>`).join('')}
                </select>
              </div>
            </div>
          </div>

          <div id="af-cmp-output"></div>
        </div>
      </section>
    `,
    onMount: () => {
      const selA = document.getElementById('af-cmp-a');
      const selB = document.getElementById('af-cmp-b');
      const out = document.getElementById('af-cmp-output');

      const renderBar = (label, valA, valB, unit) => {
        const max = Math.max(valA, valB, 1);
        const pctA = Math.round((valA / max) * 100);
        const pctB = Math.round((valB / max) * 100);
        return `
          <div style="margin-bottom:18px;">
            <div style="display:flex;justify-content:space-between;font-size:0.85rem;margin-bottom:6px;">
              <span style="color:var(--accent-gold);font-family:var(--font-mono);">${valA.toLocaleString()} ${unit}</span>
              <span style="font-weight:600;">${label}</span>
              <span style="color:var(--accent-emerald);font-family:var(--font-mono);">${valB.toLocaleString()} ${unit}</span>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <div style="background:rgba(255,255,255,0.06);height:10px;border-radius:99px;overflow:hidden;display:flex;justify-content:flex-end;">
                <div style="width:${pctA}%;background:var(--accent-gold);transition:width 0.6s ease;"></div>
              </div>
              <div style="background:rgba(255,255,255,0.06);height:10px;border-radius:99px;overflow:hidden;">
                <div style="width:${pctB}%;background:var(--accent-emerald);transition:width 0.6s ease;"></div>
              </div>
            </div>
          </div>
        `;
      };

      const update = () => {
        const a = getAnimalById(selA.value);
        const b = getAnimalById(selB.value);
        if (!a || !b) return;
        const rows = [
          [t('profileSections.diet', lang), a.profile.diet[lang] || a.profile.diet.en, b.profile.diet[lang] || b.profile.diet.en],
          [t('profileSections.habitat', lang), a.profile.habitat[lang] || a.profile.habitat.en, b.profile.habitat[lang] || b.profile.habitat.en],
          [t('profileSections.strengths', lang), a.profile.strengths[lang] || a.profile.strengths.en, b.profile.strengths[lang] || b.profile.strengths.en],
          [t('profileSections.behaviour', lang), a.profile.behaviour[lang] || a.profile.behaviour.en, b.profile.behaviour[lang] || b.profile.behaviour.en],
          [t('profileSections.conservationStatus', lang), `${a.iucnStatus} (${a.iucnAssessmentDate})`, `${b.iucnStatus} (${b.iucnAssessmentDate})`]
        ];

        out.innerHTML = `
          <div class="af-card" style="padding:24px;margin-bottom:24px;">
            <h2 class="af-h3" style="margin-bottom:18px;text-align:center;">
              ${a.commonName[lang] || a.commonName.en} <span style="color:var(--text-muted);">vs</span> ${b.commonName[lang] || b.commonName.en}
            </h2>
            ${renderBar(lang === 'ta' ? 'உயரம் / நீளம்' : 'Height / Length (Typical)', a.metrics.heightCm, b.metrics.heightCm, 'cm')}
            ${renderBar(lang === 'ta' ? 'எடை' : 'Body Weight (Typical)', a.metrics.weightKg, b.metrics.weightKg, 'kg')}
            ${renderBar(lang === 'ta' ? 'சராசரி ஆயுள்' : 'Average Lifespan', a.metrics.lifespanYears, b.metrics.lifespanYears, 'yrs')}
            ${renderBar(lang === 'ta' ? 'அதிகபட்ச வேகம்' : 'Estimated Peak Speed', a.metrics.speedKmh, b.metrics.speedKmh, 'km/h')}
          </div>

          <div class="af-grid-2">
            ${rows.map(([label, va, vb]) => `
              <div class="af-card" style="padding:20px;grid-column:1/-1;">
                <div style="font-family:var(--font-mono);font-size:0.8rem;color:var(--accent-gold);margin-bottom:10px;">${label}</div>
                <div class="af-grid-2" style="gap:16px;">
                  <div style="padding:12px;border-radius:10px;background:rgba(212,168,83,0.08);border:1px solid var(--border-gold);font-size:0.9rem;">${va}</div>
                  <div style="padding:12px;border-radius:10px;background:rgba(46,196,134,0.08);border:1px solid var(--border-emerald);font-size:0.9rem;">${vb}</div>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      };

      selA.addEventListener('change', update);
      selB.addEventListener('change', update);
      update();
      return () => {};
    }
  };
}
