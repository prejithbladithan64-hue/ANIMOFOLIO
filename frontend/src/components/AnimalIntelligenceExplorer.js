import { getLang } from '../i18n/translations.js';
import { getAnimalIntelligence } from '../data/animalIntelligence.js';
import { getAnimalMedia } from '../data/animalMedia.js';

export function renderIntelligenceExplorer(animal) {
  const lang = getLang();
  const intel = getAnimalIntelligence(animal);
  if (!intel) return '';

  return `
    <div class="af-card" id="af-intel-explorer" style="padding:22px;display:flex;flex-direction:column;height:100%;">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
        <div>
          <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--accent-gold);letter-spacing:0.1em;text-transform:uppercase;">
            ${lang === 'ta' ? 'விலங்கு நுண்ணறிவு & உடற்கூறியல் ஆய்வகம்' : 'ANIMAL INTELLIGENCE & ANATOMY EXPLORER'}
          </div>
          <h2 class="af-h3" style="margin-top:2px;">${animal.commonName[lang] || animal.commonName.en}</h2>
        </div>

        <div class="af-lang-switch" role="group" aria-label="Unit System">
          <button type="button" class="af-lang-btn is-active" data-unit-mode="metric">Metric</button>
          <button type="button" class="af-lang-btn" data-unit-mode="imperial">Imperial</button>
        </div>
      </div>

      <!-- Scientific Specification Tabs -->
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px;border-bottom:1px solid var(--border-subtle);padding-bottom:12px;" role="tablist">
        ${[
          ['overview', lang === 'ta' ? 'உடற்கூறியல் & திறன்கள்' : 'Hotspots & Abilities'],
          ['measurements', lang === 'ta' ? 'அளவீடுகள் & ஒப்பீடு' : 'Measurements & Scale'],
          ['sensory', lang === 'ta' ? 'உணர்வு & அறிவு' : 'Sensory & Mind'],
          ['anatomy', lang === 'ta' ? 'வகுப்பு உடற்கூறியல்' : 'Class Anatomy'],
          ['conservation', lang === 'ta' ? 'பாதுகாப்பு நிலை' : 'Conservation']
        ]
          .map(
            ([id, label], idx) => `
            <button type="button" role="tab" aria-selected="${idx === 0}" data-intel-tab="${id}" class="af-btn ${idx === 0 ? 'af-btn-emerald' : 'af-btn-ghost'} af-btn-sm" style="padding:6px 12px;font-size:0.78rem;">
              ${label}
            </button>
          `
          )
          .join('')}
      </div>

      <!-- Tab Content Area -->
      <div id="af-intel-body" style="flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:14px;"></div>

      <!-- Compact Developer & Admin Technical Panel -->
      <details style="margin-top:16px;border-top:1px solid var(--border-subtle);padding-top:12px;font-size:0.78rem;color:var(--text-muted);">
        <summary style="cursor:pointer;font-family:var(--font-mono);color:var(--text-mist);user-select:none;">
          ⚙ ${lang === 'ta' ? 'நிர்வாகி & 3D GLB தொழில்நுட்ப விவரம்' : 'Developer & Admin Pipeline Info'}
        </summary>
        <div style="margin-top:10px;padding:12px;border-radius:10px;background:rgba(255,255,255,0.03);border:1px solid var(--border-subtle);display:grid;gap:6px;font-family:var(--font-mono);font-size:0.74rem;">
          <div>3D GLB Asset: <span style="color:var(--accent-gold);">Pending verified GLB</span> (Firebase Storage: <code>models_3d/${animal.id}.glb</code>)</div>
          <div>Verification: <span style="color:var(--accent-emerald);">${intel.verification.status}</span> (${intel.verification.lastVerified})</div>
          <div>Taxon Adaptation: <span>${animal.category}</span> • Schema v2.0</div>
        </div>
      </details>
    </div>
  `;
}

export function mountIntelligenceExplorer(animal) {
  const explorer = document.getElementById('af-intel-explorer');
  const bodyEl = document.getElementById('af-intel-body');
  const hotspotLayer = document.getElementById('af-photo-hotspots');
  if (!explorer || !bodyEl) return () => {};

  const lang = getLang();
  const intel = getAnimalIntelligence(animal);
  const media = getAnimalMedia(animal.id);
  let activeTab = 'overview';
  let unitMode = 'metric';
  let activeHotspot = intel.hotspots[0] || null;

  const fmtVal = (m, val) => {
    if (unitMode === 'imperial' && m.imperialFactor !== 1) {
      return `${(val * m.imperialFactor).toFixed(1)} ${m.imperialUnit}`;
    }
    return `${val} ${m.unit}`;
  };

  const getHotspotExplanation = (hs) => {
    if (!hs) return '';
    if (hs.key === 'vision') return intel.sensory.vision || intel.sensory.primary || animal.profile.physicalCharacteristics[lang];
    if (hs.key === 'hearing') return intel.sensory.hearing || animal.profile.communication[lang];
    if (hs.key === 'power') return intel.classModules[1]?.body || animal.profile.strengths[lang];
    if (hs.key === 'footprint') return intel.classModules[0]?.body || animal.profile.behaviour[lang];
    if (hs.key === 'wings') return intel.classModules[0]?.body || animal.profile.physicalCharacteristics[lang];
    if (hs.key === 'integument' || hs.key === 'spine' || hs.key === 'locomotion' || hs.key === 'sensory') {
      return intel.classModules[0]?.body || animal.profile.physicalCharacteristics[lang];
    }
    return animal.profile.physicalCharacteristics[lang] || animal.profile.physicalCharacteristics.en;
  };

  const renderHotspotsOnPhoto = () => {
    if (!hotspotLayer) return;
    hotspotLayer.innerHTML = intel.hotspots
      .map(
        (hs) => `
        <button
          type="button"
          data-hs-id="${hs.id}"
          aria-label="${hs.label[lang] || hs.label.en}"
          title="${hs.label[lang] || hs.label.en}"
          style="position:absolute;left:${hs.x}%;top:${hs.y}%;transform:translate(-50%,-50%);width:26px;height:26px;border-radius:50%;background:${activeHotspot?.id === hs.id ? 'var(--accent-gold)' : 'rgba(7,14,11,0.82)'};border:2px solid var(--accent-gold);color:${activeHotspot?.id === hs.id ? '#070e0b' : 'var(--accent-gold)'};font-size:0.72rem;font-weight:700;display:grid;place-items:center;box-shadow:0 0 14px rgba(212,168,83,0.6);transition:transform 0.2s;"
        >+</button>
      `
      )
      .join('');

    hotspotLayer.querySelectorAll('[data-hs-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeHotspot = intel.hotspots.find((h) => h.id === btn.getAttribute('data-hs-id')) || activeHotspot;
        activeTab = 'overview';
        syncTabs();
        renderHotspotsOnPhoto();
        renderBody();
      });
    });
  };

  const syncTabs = () => {
    explorer.querySelectorAll('[data-intel-tab]').forEach((b) => {
      const isAct = b.getAttribute('data-intel-tab') === activeTab;
      b.className = `af-btn ${isAct ? 'af-btn-emerald' : 'af-btn-ghost'} af-btn-sm`;
      b.style.padding = '6px 12px';
      b.style.fontSize = '0.78rem';
      b.setAttribute('aria-selected', String(isAct));
    });
  };

  const renderBody = () => {
    if (activeTab === 'overview') {
      bodyEl.innerHTML = `
        <div style="padding:14px 16px;border-radius:12px;background:rgba(46,196,134,0.08);border:1px solid var(--border-emerald);">
          <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--accent-emerald);margin-bottom:4px;">
            ${lang === 'ta' ? 'தேர்ந்தெடுக்கப்பட்ட உடற்கூறியல் புள்ளி' : 'ACTIVE ANATOMICAL HOTSPOT'}
          </div>
          <div style="font-weight:600;color:var(--text-ivory);margin-bottom:4px;">
            ${activeHotspot ? activeHotspot.label[lang] || activeHotspot.label.en : 'Morphology'}
          </div>
          <p style="font-size:0.86rem;color:var(--text-mist);line-height:1.55;">
            ${getHotspotExplanation(activeHotspot)}
          </p>
        </div>

        <div>
          <div style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent-gold);margin-bottom:8px;">
            ${lang === 'ta' ? 'தனித்துவமான உயிரியல் திறன்கள்' : 'UNIQUE SPECIES ABILITIES'}
          </div>
          <ul style="list-style:none;display:grid;gap:8px;">
            ${intel.uniqueAbilities
              .map(
                (ab) => `
              <li style="padding:10px 12px;border-radius:10px;background:rgba(255,255,255,0.03);border:1px solid var(--border-subtle);font-size:0.86rem;color:var(--text-ivory);">
                ✦ ${ab}
              </li>
            `
              )
              .join('')}
          </ul>
        </div>
      `;
    } else if (activeTab === 'measurements') {
      const sizeM = intel.measurements[0];
      const humanCm = 170;
      const maxScale = Math.max(sizeM.typical, humanCm, 1);
      const animalPct = Math.max(6, Math.round((sizeM.typical / maxScale) * 100));
      const humanPct = Math.max(6, Math.round((humanCm / maxScale) * 100));

      bodyEl.innerHTML = `
        <div style="padding:14px 16px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid var(--border-subtle);">
          <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--accent-gold);margin-bottom:10px;">
            ${lang === 'ta' ? 'மனிதன் vs விலங்கு அளவு ஒப்பீடு' : 'PROPORTIONAL SCALE VS HUMAN (170 CM / 5′7″)'}
          </div>
          <div style="display:grid;gap:8px;font-size:0.8rem;">
            <div>
              <div style="display:flex;justify-content:space-between;margin-bottom:3px;">
                <span>${animal.commonName[lang] || animal.commonName.en}</span>
                <span style="font-family:var(--font-mono);color:var(--accent-gold);">${fmtVal(sizeM, sizeM.typical)}</span>
              </div>
              <div style="height:8px;border-radius:99px;background:rgba(255,255,255,0.08);overflow:hidden;">
                <div style="width:${animalPct}%;height:100%;background:var(--accent-gold);"></div>
              </div>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;margin-bottom:3px;">
                <span>Human Reference</span>
                <span style="font-family:var(--font-mono);color:var(--accent-emerald);">${fmtVal(sizeM, humanCm)}</span>
              </div>
              <div style="height:8px;border-radius:99px;background:rgba(255,255,255,0.08);overflow:hidden;">
                <div style="width:${humanPct}%;height:100%;background:var(--accent-emerald);"></div>
              </div>
            </div>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          ${intel.measurements
            .map(
              (m) => `
            <div style="padding:12px;border-radius:10px;background:rgba(255,255,255,0.03);border:1px solid var(--border-subtle);">
              <div style="font-size:0.74rem;color:var(--text-muted);">${m.label[lang] || m.label.en}</div>
              <div style="font-family:var(--font-mono);font-size:0.98rem;font-weight:600;color:var(--text-ivory);margin:4px 0;">
                ${fmtVal(m, m.min)} – ${fmtVal(m, m.max)}
              </div>
              <div style="font-size:0.7rem;color:var(--accent-emerald);">${m.sexAge} • Verified ${m.lastVerified.split(' ')[0]}</div>
            </div>
          `
            )
            .join('')}
        </div>
      `;
    } else if (activeTab === 'sensory') {
      const entries = Object.entries(intel.sensory);
      bodyEl.innerHTML = `
        <div style="display:grid;gap:10px;">
          ${entries
            .map(
              ([k, v]) => `
            <div style="padding:12px 14px;border-radius:10px;background:rgba(255,255,255,0.03);border:1px solid var(--border-subtle);">
              <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--accent-gold);text-transform:uppercase;margin-bottom:4px;">${k}</div>
              <div style="font-size:0.86rem;color:var(--text-mist);">${v}</div>
            </div>
          `
            )
            .join('')}
          <div style="padding:12px 14px;border-radius:10px;background:rgba(46,196,134,0.07);border:1px solid var(--border-emerald);">
            <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--accent-emerald);margin-bottom:4px;">BEHAVIOUR & SOCIAL INTELLIGENCE</div>
            <div style="font-size:0.86rem;color:var(--text-ivory);">${intel.intelligence.social} ${intel.intelligence.behaviour}</div>
          </div>
        </div>
      `;
    } else if (activeTab === 'anatomy') {
      bodyEl.innerHTML = `
        <div style="display:grid;gap:12px;">
          ${intel.classModules
            .map(
              (mod) => `
            <div style="padding:14px 16px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid var(--border-subtle);">
              <div style="font-family:var(--font-mono);font-size:0.75rem;color:var(--accent-gold);margin-bottom:6px;">
                ${mod.title[lang] || mod.title.en}
              </div>
              <p style="font-size:0.88rem;color:var(--text-ivory);margin-bottom:6px;">${mod.body}</p>
              <p style="font-size:0.82rem;color:var(--text-muted);">${mod.note}</p>
            </div>
          `
            )
            .join('')}
        </div>
      `;
    } else if (activeTab === 'conservation') {
      const c = intel.conservation;
      bodyEl.innerHTML = `
        <div style="display:grid;gap:10px;">
          <div style="padding:14px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid var(--border-gold);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="af-badge af-badge-${c.status}">IUCN ${c.status}</span>
              <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--text-muted);">${c.assessmentDate}</span>
            </div>
            <div style="font-size:0.88rem;color:var(--text-ivory);margin-bottom:4px;"><strong>Population / Distribution:</strong> ${c.populationEstimate}</div>
            <div style="font-size:0.84rem;color:var(--accent-emerald);"><strong>Trend:</strong> ${c.trend}</div>
          </div>
          <div style="padding:12px 14px;border-radius:10px;background:rgba(255,255,255,0.03);border:1px solid var(--border-subtle);font-size:0.85rem;">
            <strong style="color:var(--accent-terracotta);">Threats:</strong> ${c.threats}
          </div>
          <div style="padding:12px 14px;border-radius:10px;background:rgba(255,255,255,0.03);border:1px solid var(--border-subtle);font-size:0.82rem;color:var(--text-muted);">
            <strong>References:</strong> ${intel.verification.sourceRef}
          </div>
        </div>
      `;
    }
  };

  explorer.querySelectorAll('[data-intel-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.getAttribute('data-intel-tab');
      syncTabs();
      renderBody();
    });
  });

  explorer.querySelectorAll('[data-unit-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      unitMode = btn.getAttribute('data-unit-mode');
      explorer.querySelectorAll('[data-unit-mode]').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderBody();
    });
  });

  renderHotspotsOnPhoto();
  renderBody();
  return () => {};
}
