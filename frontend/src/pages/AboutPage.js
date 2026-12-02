import { getLang, t } from '../i18n/translations.js';

export function renderAboutPage() {
  const lang = getLang();

  return {
    html: `
      <section class="af-section-sm">
        <div class="af-container">
          <div class="af-eyebrow">${lang === 'ta' ? 'எங்கள் நோக்கம்' : 'Mission & Scientific Standards'}</div>
          <h1 class="af-h1" style="font-size:clamp(2rem,4vw,3.2rem);" data-anim="blur-in">${t('nav.about', lang)}</h1>
          <p class="af-lead" style="margin-top:10px;margin-bottom:32px;">
            ${lang === 'ta'
              ? 'ANIMOFOLIO என்பது இந்தியாவின் வனஉயிர் பல்லுயிர் வளத்தை 3D காட்சிப்படுத்தல் மற்றும் தமிழ்-ஆங்கில அறிவியல் தரவுகளுடன் உலகிற்கு வழங்கும் தளமாகும்.'
              : 'ANIMOFOLIO unites Three.js/WebGL 3D museum visualization, GSAP cinematic motion, and verifiable zoological research into a bilingual English & Tamil platform dedicated to India’s biodiversity.'}
          </p>

          <div class="af-grid-3" data-anim="stagger-grid">
            <div class="af-card" style="padding:24px;">
              <h2 class="af-h3" style="color:var(--accent-gold);margin-bottom:10px;">
                ${lang === 'ta' ? 'அறிவியல் துல்லியம்' : 'Scientific Integrity'}
              </h2>
              <p style="font-size:0.92rem;color:var(--text-mist);">
                ${lang === 'ta'
                  ? 'IUCN, ZSI, WII மற்றும் NBA ஆகிய நம்பகமான ஆதாரங்களின் அடிப்படையில் மட்டுமே தகவல்கள் வெளியிடப்படுகின்றன.'
                  : 'Every measurement distinguishes averages, ranges, and documented records, with explicit IUCN assessment dates and source citations.'}
              </p>
            </div>
            <div class="af-card" style="padding:24px;">
              <h2 class="af-h3" style="color:var(--accent-emerald);margin-bottom:10px;">
                ${lang === 'ta' ? 'இருமொழிப் பயன்பாடு' : 'Full Bilingual Support'}
              </h2>
              <p style="font-size:0.92rem;color:var(--text-mist);">
                ${lang === 'ta'
                  ? 'தமிழ் மற்றும் ஆங்கிலத்தில் முழுமையான விலங்கியல் கலைச்சொற்கள் மற்றும் தேடல் வசதி.'
                  : 'Complete English and Tamil navigation, biological terminology, and language-aware search across every page.'}
              </p>
            </div>
            <div class="af-card" style="padding:24px;">
              <h2 class="af-h3" style="color:var(--accent-terracotta);margin-bottom:10px;">
                ${lang === 'ta' ? 'விரிவாக்கக் கட்டமைப்பு' : 'Scalable Cloud Architecture'}
              </h2>
              <p style="font-size:0.92rem;color:var(--text-mist);">
                ${lang === 'ta'
                  ? 'ஆயிரக்கணக்கான இந்திய உயிரினங்களைச் சேர்க்கக்கூடிய Firebase மற்றும் FastAPI கட்டமைப்பு.'
                  : 'Engineered with Cloud Firestore collections and Python FastAPI services to scale seamlessly to thousands of Indian species.'}
              </p>
            </div>
          </div>
        </div>
      </section>
    `
  };
}
