import { getAnimalById } from '../data/animals.js';
import { getAnimalMedia } from '../data/animalMedia.js';
import { getLang, t } from '../i18n/translations.js';
import { mountAnimalSpecimenViewer } from '../three/AnimalSpecimenViewer.js';
import { renderIntelligenceExplorer, mountIntelligenceExplorer } from '../components/AnimalIntelligenceExplorer.js';

export function renderAnimalProfilePage({ animalId, favourites }) {
  const lang = getLang();
  const animal = getAnimalById(animalId);

  if (!animal) {
    return {
      html: `
        <section class="af-section">
          <div class="af-container" style="text-align:center;">
            <h1 class="af-h2">Species Not Found</h1>
            <a href="#/explore" class="af-btn af-btn-primary" style="margin-top:18px;">${t('nav.explore', lang)}</a>
          </div>
        </section>
      `
    };
  }

  const p = animal.profile;
  const media = getAnimalMedia(animal.id);
  const val = (field) => (typeof field === 'string' ? field : field[lang] || field.en);
  const isFav = favourites.includes(animal.id);

  const sections = [
    [t('profileSections.commonName', lang), val(animal.commonName)],
    [t('profileSections.scientificName', lang), animal.scientificName],
    [t('profileSections.tamilName', lang), animal.tamilName],
    [t('profileSections.classification', lang), val(p.classification)],
    [t('profileSections.evolutionaryHistory', lang), val(p.evolutionaryHistory)],
    [t('profileSections.physicalCharacteristics', lang), val(p.physicalCharacteristics)],
    [t('profileSections.heightWeight', lang), val(p.heightWeight)],
    [t('profileSections.averageLifespan', lang), val(p.averageLifespan)],
    [t('profileSections.maxLifespan', lang), val(p.maxLifespan)],
    [t('profileSections.strengths', lang), val(p.strengths)],
    [t('profileSections.limitations', lang), val(p.limitations)],
    [t('profileSections.diet', lang), val(p.diet)],
    [t('profileSections.huntingTechniques', lang), val(p.huntingTechniques)],
    [t('profileSections.habitat', lang), val(p.habitat)],
    [t('profileSections.distribution', lang), val(p.distribution)],
    [t('profileSections.behaviour', lang), val(p.behaviour)],
    [t('profileSections.communication', lang), val(p.communication)],
    [t('profileSections.socialStructure', lang), val(p.socialStructure)],
    [t('profileSections.reproduction', lang), val(p.reproduction)],
    [t('profileSections.birthDevelopment', lang), val(p.birthDevelopment)],
    [t('profileSections.lifeCycle', lang), val(p.lifeCycle)],
    [t('profileSections.predators', lang), val(p.predators)],
    [t('profileSections.diseases', lang), val(p.diseases)],
    [t('profileSections.injuries', lang), val(p.injuries)],
    [t('profileSections.veterinaryTreatment', lang), val(p.veterinaryTreatment)],
    [t('profileSections.wildlifeRescue', lang), val(p.wildlifeRescue)],
    [t('profileSections.rehabilitation', lang), val(p.rehabilitation)],
    [t('profileSections.conservationStatus', lang), `${val(p.conservationStatus)} (${animal.iucnAssessmentDate})`],
    [t('profileSections.threats', lang), val(p.threats)],
    [t('profileSections.ecologicalImportance', lang), val(p.ecologicalImportance)],
    [t('profileSections.historicalBackground', lang), val(p.historicalBackground)],
    [t('profileSections.scientificFacts', lang), val(p.scientificFacts)],
    [t('profileSections.references', lang), val(p.references)]
  ];

  return {
    html: `
      <section class="af-section-sm">
        <div class="af-container">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:20px;">
            <a href="#/explore" class="af-btn af-btn-ghost af-btn-sm">← ${t('nav.explore', lang)}</a>
            <div style="display:flex;gap:10px;align-items:center;">
              <span class="af-badge af-badge-${animal.iucnStatus}">${animal.iucnStatus} — ${t(`iucn.${animal.iucnStatus}`, lang)}</span>
              <button type="button" data-fav-toggle="${animal.id}" class="af-btn af-btn-ghost af-btn-sm">
                ${isFav ? '★ ' + t('common.removeFavourite', lang) : '☆ ' + t('common.addFavourite', lang)}
              </button>
            </div>
          </div>

          <!-- Top Verified Wildlife Photograph (with Anatomical Hotspots) + Intelligent 3D / Explorer Grid -->
          <div class="af-grid-2" style="align-items:stretch;margin-bottom:28px;">
            <div class="af-card" style="overflow:hidden;display:flex;flex-direction:column;">
              <div style="position:relative;height:360px;background:#08120e;overflow:hidden;">
                ${
                  media?.full
                    ? `<img
                        src="${media.full}"
                        alt="${animal.commonName.en} (${animal.scientificName}) wildlife photograph"
                        loading="eager"
                        referrerpolicy="no-referrer"
                        style="width:100%;height:100%;object-fit:cover;"
                        onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
                      />
                      <div style="display:none;position:absolute;inset:0;place-items:center;color:var(--text-muted);">Photograph Unavailable</div>`
                    : `<div style="position:absolute;inset:0;display:grid;place-items:center;color:var(--text-muted);">Photograph Unavailable</div>`
                }
                <div id="af-photo-hotspots" style="position:absolute;inset:0;z-index:3;"></div>
                <span style="position:absolute;top:12px;left:12px;z-index:4;background:rgba(7,14,11,0.78);border:1px solid var(--border-gold);color:var(--accent-gold);padding:4px 10px;border-radius:999px;font-family:var(--font-mono);font-size:0.7rem;">
                  ${lang === 'ta' ? 'உடற்கூறியல் புள்ளிகளைத் தொடவும்' : 'INTERACTIVE ANATOMICAL SPECIMEN'}
                </span>
              </div>
              <div style="padding:18px 22px;display:flex;flex-direction:column;justify-content:space-between;flex:1;">
                <div>
                  <div style="font-family:var(--font-mono);font-size:0.84rem;color:var(--accent-gold);font-style:italic;">
                    ${animal.scientificName}
                  </div>
                  <h1 class="af-h1" style="font-size:clamp(1.8rem,3.2vw,2.6rem);margin:4px 0;" data-anim="blur-in">
                    ${val(animal.commonName)}
                  </h1>
                  <div style="font-size:1.05rem;color:var(--accent-emerald);margin-bottom:10px;">${animal.tamilName}</div>
                </div>
                <div style="font-size:0.78rem;color:var(--text-muted);border-top:1px solid var(--border-subtle);padding-top:10px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;">
                  <span>${media?.photographer || 'Wikimedia Commons'} • ${media?.license || 'CC BY-SA'}</span>
                  ${media?.source ? `<a href="${media.source}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-gold);text-decoration:underline;">Source ↗</a>` : ''}
                </div>
              </div>
            </div>

            <div id="af-profile-3d" style="display:flex;flex-direction:column;min-height:460px;">
              ${media?.glbUrl ? '' : renderIntelligenceExplorer(animal)}
            </div>
          </div>

          <!-- Veterinary Safety Banner -->
          <div style="padding:16px 20px;border-radius:14px;background:rgba(224,109,83,0.12);border:1px solid rgba(224,109,83,0.4);color:#ffd5cb;margin-bottom:28px;font-size:0.9rem;">
            ⚠ ${t('common.vetDisclaimer', lang)}
          </div>

          <!-- All 33 Scientific Sections -->
          <h2 class="af-h2" style="margin-bottom:20px;">
            ${lang === 'ta' ? 'முழுமையான 33 அறிவியல் விவரங்கள்' : 'Complete 33-Point Scientific Dossier'}
          </h2>
          <div class="af-grid-2" data-anim="stagger-grid">
            ${sections.map(([title, content]) => `
              <div class="af-card" style="padding:20px;">
                <h3 style="font-size:0.86rem;font-family:var(--font-mono);color:var(--accent-gold);margin-bottom:8px;">${title}</h3>
                <p style="font-size:0.93rem;color:var(--text-ivory);line-height:1.65;">${content}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `,
    onMount: () => {
      if (media?.glbUrl) {
        const stage = document.getElementById('af-profile-3d');
        return mountAnimalSpecimenViewer(stage, animal);
      }
      return mountIntelligenceExplorer(animal);
    }
  };
}
