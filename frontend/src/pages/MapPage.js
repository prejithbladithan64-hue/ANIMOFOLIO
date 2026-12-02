import { ANIMALS, getAnimalById } from '../data/animals.js';
import { getLang, t } from '../i18n/translations.js';

// Project India lat [6..37], lon [68..98] onto SVG [0..560, 0..600]
function projectCoord(lat, lon) {
  const x = ((lon - 67.5) / (98.0 - 67.5)) * 520 + 20;
  const y = ((37.2 - lat) / (37.2 - 6.5)) * 560 + 20;
  return [Math.round(x), Math.round(y)];
}

export function renderMapPage() {
  const lang = getLang();

  return {
    html: `
      <section class="af-section-sm">
        <div class="af-container">
          <div class="af-eyebrow">${lang === 'ta' ? 'புவியியல் பரவல் வரைபடம்' : 'Biogeographical Distribution'}</div>
          <h1 class="af-h1" style="font-size:clamp(2rem,4vw,3.2rem);" data-anim="blur-in">${t('nav.map', lang)}</h1>
          <p class="af-lead" style="margin-top:8px;margin-bottom:24px;">
            ${lang === 'ta'
              ? 'தற்போதைய உறுதிப்படுத்தப்பட்ட வாழ்விடப் பரவலையும் வரலாற்றுப் பரவலையும் தெளிவாக வேறுபடுத்திப் பாருங்கள்.'
              : 'Inspect documented species locations across India. Present-day confirmed distribution is strictly separated from historical range.'}
          </p>

          <div class="af-card" style="padding:20px;margin-bottom:24px;display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;">
            <select id="af-map-species" class="af-select" style="max-width:340px;" aria-label="Select species for map">
              <option value="all">${lang === 'ta' ? 'அனைத்து சிறப்பு இனங்களும்' : 'All Featured Species'}</option>
              ${ANIMALS.map((a) => `<option value="${a.id}">${a.commonName[lang] || a.commonName.en} (${a.scientificName})</option>`).join('')}
            </select>

            <div style="display:flex;gap:16px;flex-wrap:wrap;font-size:0.84rem;">
              <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
                <input type="checkbox" id="af-map-present" checked />
                <span style="width:12px;height:12px;border-radius:50%;background:var(--accent-emerald);display:inline-block;"></span>
                <span>${t('common.presentRange', lang)}</span>
              </label>
              <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
                <input type="checkbox" id="af-map-historical" checked />
                <span style="width:12px;height:12px;border-radius:50%;border:2px dashed var(--accent-gold);display:inline-block;"></span>
                <span>${t('common.historicalRange', lang)}</span>
              </label>
            </div>
          </div>

          <div class="af-grid-2" style="align-items:start;">
            <div class="af-card" style="padding:18px;background:#08140f;">
              <svg id="af-india-svg" viewBox="0 0 560 600" style="width:100%;height:auto;max-height:580px;" role="img" aria-label="Interactive Map of India Wildlife Distribution">
                <!-- Stylized India Mainland & Island Polygon -->
                <path d="M185,32 L225,28 L255,62 L240,95 L285,128 L335,148 L395,152 L442,135 L485,155 L498,185 L462,218 L438,205 L418,245 L385,255 L392,295 L345,335 L292,390 L248,455 L220,525 L202,555 L186,522 L152,440 L132,355 L92,295 L56,265 L85,235 L68,205 L118,162 L145,112 L162,65 Z"
                  fill="#10271d" stroke="#2ec486" stroke-opacity="0.45" stroke-width="2"/>
                <!-- Andaman & Nicobar -->
                <circle cx="465" cy="465" r="7" fill="#10271d" stroke="#2ec486" stroke-opacity="0.45"/>
                <circle cx="472" cy="500" r="6" fill="#10271d" stroke="#2ec486" stroke-opacity="0.45"/>
                <!-- Lakshadweep -->
                <circle cx="122" cy="495" r="5" fill="#10271d" stroke="#2ec486" stroke-opacity="0.45"/>
                <g id="af-map-pins"></g>
              </svg>
            </div>

            <div class="af-card" style="padding:24px;" id="af-map-details">
              <div class="af-eyebrow">${lang === 'ta' ? 'பரவல் விவரம்' : 'Location Inspector'}</div>
              <h2 class="af-h3">${lang === 'ta' ? 'வரைபடப் புள்ளியைக் கிளிக் செய்யவும்' : 'Click Any Map Marker'}</h2>
              <p style="color:var(--text-mist);margin-top:8px;">
                ${lang === 'ta'
                  ? 'பச்சைப் புள்ளிகள் தற்போதைய உறுதிப்படுத்தப்பட்ட வாழ்விடங்களையும், பொன்னிற வளையங்கள் வரலாற்றுப் பரவலையும் குறிக்கின்றன.'
                  : 'Emerald markers denote present-day confirmed populations; dashed gold rings denote historical range where species have been extirpated or reduced.'}
              </p>
              <div id="af-map-selected" style="margin-top:20px;"></div>
            </div>
          </div>
        </div>
      </section>
    `,
    onMount: () => {
      const sel = document.getElementById('af-map-species');
      const chkPres = document.getElementById('af-map-present');
      const chkHist = document.getElementById('af-map-historical');
      const pinsG = document.getElementById('af-map-pins');
      const selectedEl = document.getElementById('af-map-selected');

      const draw = () => {
        const list = sel.value === 'all' ? ANIMALS : [getAnimalById(sel.value)].filter(Boolean);
        let svgHtml = '';

        list.forEach((animal) => {
          if (chkHist.checked && animal.mapCoords?.historical) {
            animal.mapCoords.historical.forEach(([lat, lon, label]) => {
              const [x, y] = projectCoord(lat, lon);
              svgHtml += `
                <circle cx="${x}" cy="${y}" r="12" fill="rgba(212,168,83,0.12)" stroke="#d4a853" stroke-width="1.5" stroke-dasharray="3 3"
                  style="cursor:pointer;" data-pin-animal="${animal.id}" data-pin-type="historical" data-pin-label="${label}" />
              `;
            });
          }
          if (chkPres.checked && animal.mapCoords?.present) {
            animal.mapCoords.present.forEach(([lat, lon, label]) => {
              const [x, y] = projectCoord(lat, lon);
              svgHtml += `
                <circle cx="${x}" cy="${y}" r="6.5" fill="#2ec486" stroke="#070e0b" stroke-width="2"
                  style="cursor:pointer;" data-pin-animal="${animal.id}" data-pin-type="present" data-pin-label="${label}" />
              `;
            });
          }
        });

        pinsG.innerHTML = svgHtml;
        pinsG.querySelectorAll('[data-pin-animal]').forEach((el) => {
          el.addEventListener('click', () => {
            const sp = getAnimalById(el.getAttribute('data-pin-animal'));
            const pType = el.getAttribute('data-pin-type');
            const pLabel = el.getAttribute('data-pin-label');
            if (!sp) return;
            selectedEl.innerHTML = `
              <div style="padding:16px;border-radius:14px;background:rgba(255,255,255,0.04);border:1px solid ${pType === 'present' ? 'var(--border-emerald)' : 'var(--border-gold)'};">
                <div style="font-family:var(--font-mono);font-size:0.75rem;color:${pType === 'present' ? 'var(--accent-emerald)' : 'var(--accent-gold)'};">
                  ${pType === 'present' ? t('common.presentRange', lang) : t('common.historicalRange', lang)}
                </div>
                <h3 class="af-h3" style="margin:6px 0;">${sp.commonName[lang] || sp.commonName.en}</h3>
                <div style="font-size:0.86rem;color:var(--text-mist);margin-bottom:12px;">${pLabel}</div>
                <a href="#/animal/${sp.id}" class="af-btn af-btn-emerald af-btn-sm">${t('common.viewProfile', lang)} →</a>
              </div>
            `;
          });
        });
      };

      [sel, chkPres, chkHist].forEach((el) => el.addEventListener('change', draw));
      draw();
      return () => {};
    }
  };
}
