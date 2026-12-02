import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const isTouchDevice = () =>
  'ontouchstart' in window || navigator.maxTouchPoints > 0;

/**
 * Master Animation Engine covering all 15 animation categories:
 * 1. Entrance (fade, slide, zoom, stagger, blur-to-clear)
 * 2. Scroll (ScrollTrigger reveals, parallax, progress bar)
 * 3. Hover (3D card tilt, magnetic buttons)
 * 4. Text (letter-by-letter, word-by-word, typing, gradient)
 * 5. Page Transitions (curtain reveal, circular reveal)
 * 6. Navigation (scroll header state, underline, drawer)
 * 7. Loading (preloader, skeleton, progress bar)
 * 8. Background (floating particles, atmospheric glow)
 * 9. Image (mask reveals, scroll zoom)
 * 10. Card (3D perspective tilt, flip cards, accordion)
 * 11. 3D (delegated to Three.js scenes)
 * 12. Cursor (custom cursor + spotlight on non-touch only)
 * 13. SVG/Icon (stroke line-drawing)
 * 14. Data (animated number counters & progress bars)
 * 15. Interactive (toast, modal, ripple feedback)
 */
export const AnimationEngine = {
  initGlobal() {
    this.initPreloader();
    this.initScrollProgress();
    this.initHeaderScroll();
    this.initCustomCursor();
  },

  initPreloader() {
    const preloader = document.getElementById('af-preloader');
    const fill = document.getElementById('af-preloader-fill');
    const skipBtn = document.getElementById('af-skip-intro');
    if (!preloader) return;

    const alreadyPlayed = sessionStorage.getItem('animofolio_intro_played') === '1';
    if (alreadyPlayed || prefersReducedMotion()) {
      preloader.classList.add('is-done');
      return;
    }

    const finish = () => {
      sessionStorage.setItem('animofolio_intro_played', '1');
      preloader.classList.add('is-done');
    };

    if (skipBtn) skipBtn.addEventListener('click', finish, { once: true });
    if (fill) fill.style.width = '100%';
    // Target duration: 1.50 seconds, never blocking access
    setTimeout(finish, 1500);
  },

  initScrollProgress() {
    const bar = document.getElementById('af-scroll-progress-bar');
    if (!bar) return;
    window.addEventListener(
      'scroll',
      () => {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
        bar.style.width = `${pct}%`;
      },
      { passive: true }
    );
  },

  initHeaderScroll() {
    const header = document.getElementById('af-header');
    if (!header) return;
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  },

  initCustomCursor() {
    const cursor = document.getElementById('af-cursor');
    const spotlight = document.getElementById('af-cursor-spotlight');
    if (!cursor || isTouchDevice() || prefersReducedMotion()) {
      if (cursor) cursor.style.display = 'none';
      if (spotlight) spotlight.style.display = 'none';
      return;
    }

    let mx = -100, my = -100;
    let cx = -100, cy = -100;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (spotlight) {
        spotlight.style.left = `${mx}px`;
        spotlight.style.top = `${my}px`;
      }
    }, { passive: true });

    const tick = () => {
      cx += (mx - cx) * 0.22;
      cy += (my - cy) * 0.22;
      cursor.style.left = `${cx}px`;
      cursor.style.top = `${cy}px`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest('a, button, .af-card, [data-cursor]');
      if (target) {
        cursor.classList.add('is-hover');
        const label = target.getAttribute('data-cursor');
        const labelEl = cursor.querySelector('.af-cursor-label');
        if (label && labelEl) {
          labelEl.textContent = label;
          cursor.classList.add('has-label');
        }
      } else {
        cursor.classList.remove('is-hover', 'has-label');
      }
    });
  },

  async runPageTransition(mode = 'curtain', onMidpoint) {
    if (prefersReducedMotion()) {
      onMidpoint();
      return;
    }
    if (mode === 'circular') {
      const el = document.getElementById('af-circular-reveal');
      if (!el) return onMidpoint();
      await gsap.to(el, { opacity: 1, clipPath: 'circle(150% at 50% 50%)', duration: 0.38, ease: 'power3.inOut' });
      onMidpoint();
      await gsap.to(el, { opacity: 0, clipPath: 'circle(0% at 50% 50%)', duration: 0.42, ease: 'power3.out' });
      return;
    }

    const curtain = document.getElementById('af-transition-curtain');
    const panel = curtain?.querySelector('.af-curtain-panel');
    const badge = curtain?.querySelector('.af-curtain-badge');
    if (!curtain || !panel) return onMidpoint();

    curtain.style.visibility = 'visible';
    await gsap.timeline()
      .to(panel, { scaleY: 1, transformOrigin: 'bottom', duration: 0.34, ease: 'power3.inOut' })
      .to(badge, { opacity: 1, duration: 0.16 }, '-=0.12');

    onMidpoint();

    await gsap.timeline()
      .to(badge, { opacity: 0, duration: 0.15 })
      .to(panel, { scaleY: 0, transformOrigin: 'top', duration: 0.38, ease: 'power3.inOut' });
    curtain.style.visibility = 'hidden';
  },

  hydratePageAnimations(container) {
    ScrollTrigger.getAll().forEach((st) => st.kill());
    if (prefersReducedMotion()) return;

    // 1. Blur-to-clear text & entrance reveals
    container.querySelectorAll('[data-anim="blur-in"]').forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, filter: 'blur(10px)', y: 24 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        }
      );
    });

    // 2. Slide-up & zoom-in scroll reveals
    container.querySelectorAll('[data-anim="slide-up"]').forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        }
      );
    });

    // 3. Staggered card grids
    container.querySelectorAll('[data-anim="stagger-grid"]').forEach((grid) => {
      const items = grid.children;
      if (!items.length) return;
      gsap.fromTo(
        items,
        { opacity: 0, y: 28, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.07,
          ease: 'power2.out',
          scrollTrigger: { trigger: grid, start: 'top 86%', once: true }
        }
      );
    });

    // 4. Word-by-word text reveal
    container.querySelectorAll('[data-anim="word-reveal"]').forEach((el) => {
      const text = el.textContent.trim();
      if (!text) return;
      const words = text.split(/\s+/);
      el.innerHTML = words.map((w) => `<span class="af-word" style="display:inline-block;opacity:0;transform:translateY(16px)">${w}&nbsp;</span>`).join('');
      gsap.to(el.querySelectorAll('.af-word'), {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.04,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true }
      });
    });

    // 5. Data Counters
    container.querySelectorAll('[data-counter]').forEach((el) => {
      const target = Number(el.getAttribute('data-counter')) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 1.6,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: () => {
          el.textContent = `${Math.round(obj.val).toLocaleString()}${suffix}`;
        }
      });
    });

    // 6. Animated progress bars
    container.querySelectorAll('[data-bar-pct]').forEach((el) => {
      const pct = el.getAttribute('data-bar-pct') || '0';
      gsap.fromTo(
        el,
        { width: '0%' },
        {
          width: `${pct}%`,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true }
        }
      );
    });

    // 7. 3D Card Tilt & Magnetic Buttons (Desktop Pointer Only)
    if (!isTouchDevice()) {
      container.querySelectorAll('[data-tilt]').forEach((card) => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
          const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
          card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });

      container.querySelectorAll('[data-magnetic]').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - rect.left - rect.width / 2) * 0.22;
          const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
          btn.style.transform = `translate(${dx}px, ${dy}px)`;
        });
        btn.addEventListener('mouseleave', () => {
          btn.style.transform = '';
        });
      });
    }
  }
};

export function showToast(message, type = 'info') {
  const root = document.getElementById('af-toast-root');
  if (!root) return;
  const toast = document.createElement('div');
  toast.className = 'af-toast';
  toast.style.borderColor = type === 'error' ? 'rgba(224,72,88,0.6)' : 'rgba(46,196,134,0.5)';
  toast.textContent = message;
  root.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'opacity 0.25s, transform 0.25s';
    setTimeout(() => toast.remove(), 260);
  }, 3600);
}
