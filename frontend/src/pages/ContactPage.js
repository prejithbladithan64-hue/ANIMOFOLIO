import { getLang, t } from '../i18n/translations.js';
import { submitContactForm } from '../services/api.js';
import { showToast } from '../animations/engine.js';

export function renderContactPage() {
  const lang = getLang();

  return {
    html: `
      <section class="af-section-sm">
        <div class="af-container">
          <div class="af-eyebrow">${lang === 'ta' ? 'ஆய்வு மற்றும் தொடர்பு' : 'Research & Inquiries'}</div>
          <h1 class="af-h1" style="font-size:clamp(2rem,4vw,3.2rem);" data-anim="blur-in">${t('nav.contact', lang)}</h1>
          <p class="af-lead" style="margin-top:8px;margin-bottom:32px;">
            ${lang === 'ta'
              ? 'அறிவியல் திருத்தங்கள், தரவு பங்களிப்புகள் அல்லது கல்வி ஒத்துழைப்புகளுக்கு எங்களைத் தொடர்பு கொள்ளுங்கள்.'
              : 'Submit zoological corrections, academic citations, or educational collaboration inquiries.'}
          </p>

          <div class="af-grid-2" style="align-items:start;">
            <form id="af-contact-form" class="af-card" style="padding:28px;" novalidate>
              <div class="af-field">
                <input id="af-c-name" type="text" class="af-input" placeholder=" " required minlength="2" />
                <label for="af-c-name" class="af-float-label">${lang === 'ta' ? 'முழு பெயர் *' : 'Full Name *'}</label>
                <div class="af-error-msg" id="af-err-name"></div>
              </div>

              <div class="af-field">
                <input id="af-c-email" type="email" class="af-input" placeholder=" " required />
                <label for="af-c-email" class="af-float-label">${lang === 'ta' ? 'மின்னஞ்சல் முகவரி *' : 'Email Address *'}</label>
                <div class="af-error-msg" id="af-err-email"></div>
              </div>

              <div class="af-field">
                <select id="af-c-topic" class="af-select" aria-label="Inquiry topic">
                  <option value="scientific_correction">${lang === 'ta' ? 'அறிவியல் தரவு திருத்தம்' : 'Scientific Data Correction'}</option>
                  <option value="species_submission">${lang === 'ta' ? 'புதிய உயிரினப் பரிந்துரை' : 'New Species Addition'}</option>
                  <option value="education">${lang === 'ta' ? 'கல்வி ஒத்துழைப்பு' : 'Educational Partnership'}</option>
                </select>
              </div>

              <div class="af-field">
                <textarea id="af-c-msg" rows="4" class="af-textarea" placeholder=" " required minlength="12"></textarea>
                <label for="af-c-msg" class="af-float-label">${lang === 'ta' ? 'செய்தி / ஆய்வுக் குறிப்பு *' : 'Message / Citation Details *'}</label>
                <div class="af-error-msg" id="af-err-msg"></div>
              </div>

              <button type="submit" id="af-c-submit" class="af-btn af-btn-emerald" style="width:100%;" data-magnetic>
                ${lang === 'ta' ? 'சமர்ப்பிக்கவும்' : 'Submit Inquiry'} →
              </button>
              <div id="af-c-success" style="display:none;margin-top:16px;padding:14px;border-radius:12px;background:rgba(46,196,134,0.14);border:1px solid var(--border-emerald);color:var(--accent-emerald);"></div>
            </form>

            <div class="af-card" style="padding:28px;">
              <h2 class="af-h3" style="margin-bottom:12px;">${lang === 'ta' ? 'வனஉயிர் அவசர உதவி' : 'Wildlife Emergency Note'}</h2>
              <p style="color:var(--text-mist);margin-bottom:16px;">${t('common.vetDisclaimer', lang)}</p>
              <div style="padding:14px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid var(--border-subtle);font-size:0.88rem;">
                <div style="color:var(--accent-gold);font-family:var(--font-mono);margin-bottom:6px;">DATA ARCHITECTURE</div>
                <div>FastAPI Endpoint: <code>POST /api/contact</code></div>
                <div>Firestore Collection: <code>contact_submissions</code></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `,
    onMount: () => {
      const form = document.getElementById('af-contact-form');
      const nameEl = document.getElementById('af-c-name');
      const emailEl = document.getElementById('af-c-email');
      const topicEl = document.getElementById('af-c-topic');
      const msgEl = document.getElementById('af-c-msg');
      const errName = document.getElementById('af-err-name');
      const errEmail = document.getElementById('af-err-email');
      const errMsg = document.getElementById('af-err-msg');
      const successBox = document.getElementById('af-c-success');
      const btn = document.getElementById('af-c-submit');

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        errName.textContent = '';
        errEmail.textContent = '';
        errMsg.textContent = '';
        let ok = true;

        if (nameEl.value.trim().length < 2) {
          errName.textContent = lang === 'ta' ? 'குறைந்தது 2 எழுத்துகள் தேவை.' : 'Please enter at least 2 characters.';
          ok = false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
          errEmail.textContent = lang === 'ta' ? 'சரியான மின்னஞ்சலை உள்ளிடவும்.' : 'Please enter a valid email address.';
          ok = false;
        }
        if (msgEl.value.trim().length < 12) {
          errMsg.textContent = lang === 'ta' ? 'குறைந்தது 12 எழுத்துகள் தேவை.' : 'Please provide at least 12 characters.';
          ok = false;
        }
        if (!ok) return;

        btn.disabled = true;
        try {
          const res = await submitContactForm({
            name: nameEl.value.trim(),
            email: emailEl.value.trim(),
            topic: topicEl.value,
            message: msgEl.value.trim(),
            lang
          });
          successBox.style.display = 'block';
          successBox.textContent = `✓ ${res.message || 'Thank you! Your inquiry has been submitted.'}`;
          showToast(lang === 'ta' ? 'வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது!' : 'Inquiry submitted successfully!');
          form.reset();
        } catch (err) {
          showToast(err.message || 'Submission failed', 'error');
        } finally {
          btn.disabled = false;
        }
      });
      return () => {};
    }
  };
}
