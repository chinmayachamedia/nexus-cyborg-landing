/* ==========================================================================
   NEXUS — script.js
   Vanilla JS: loader, custom cursor, particle field, scroll progress,
   nav behavior, counters, tilt cards, timeline fill, progress rings,
   testimonial slider, typing effect, modal, ripple, audio toggle.
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------ */
  /* 1. LOADING SCREEN                                                   */
  /* ------------------------------------------------------------------ */
  const loader = document.getElementById('loader');
  const loaderPercent = document.querySelector('.loader-percent');

  function runLoader() {
    let progress = 0;
    const duration = 1600; // ms
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      progress = Math.min(100, Math.round((elapsed / duration) * 100));
      loaderPercent.textContent = progress + '%';
      if (elapsed < duration) {
        requestAnimationFrame(tick);
      } else {
        loaderPercent.textContent = '100%';
        setTimeout(() => {
          loader.classList.add('is-hidden');
          document.body.style.overflow = '';
          initPageAnimations();
        }, 260);
      }
    }
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(tick);
  }
  window.addEventListener('load', runLoader);
  // Safety fallback in case 'load' is slow/blocked
  setTimeout(() => {
    if (!loader.classList.contains('is-hidden')) runLoader();
  }, 2500);

  /* ------------------------------------------------------------------ */
  /* 2. CUSTOM CURSOR                                                    */
  /* ------------------------------------------------------------------ */
  const cursor = document.getElementById('cursor');
  const cursorDot = cursor ? cursor.querySelector('.cursor-dot') : null;
  const cursorRing = cursor ? cursor.querySelector('.cursor-ring') : null;
  const isCoarsePointer = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  if (cursor && !isCoarsePointer) {
    let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
    let ringX = mouseX, ringY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;

      // mouse-following ambient glow
      const glow = document.getElementById('mouseGlow');
      if (glow) { glow.style.left = mouseX + 'px'; glow.style.top = mouseY + 'px'; }
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
      requestAnimationFrame(animateRing);
    }
    animateRing();

    const interactiveSelectors = 'a, button, [data-tilt], input, .gallery-item';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactiveSelectors)) cursor.classList.add('is-active');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactiveSelectors)) cursor.classList.remove('is-active');
    });
  }

  /* ------------------------------------------------------------------ */
  /* 3. SCROLL PROGRESS BAR                                              */
  /* ------------------------------------------------------------------ */
  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });

  /* ------------------------------------------------------------------ */
  /* 4. NAVBAR: scrolled state + active link highlighting                */
  /* ------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('[data-nav]');
  const sections = Array.from(document.querySelectorAll('main section[id], .hero[id]'));

  function updateNavbar() {
    navbar.classList.toggle('is-scrolled', window.scrollY > 40);

    let currentId = sections[0] ? sections[0].id : null;
    const scrollPos = window.scrollY + window.innerHeight * 0.35;
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) currentId = sec.id;
    });
    navLinks.forEach((link) => {
      const match = link.getAttribute('href') === '#' + currentId;
      link.classList.toggle('active', match && link.classList.contains('nav-link'));
    });
  }
  window.addEventListener('scroll', () => { updateScrollProgress(); updateNavbar(); }, { passive: true });
  updateNavbar();

  /* ------------------------------------------------------------------ */
  /* 5. MOBILE MENU                                                      */
  /* ------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    menuToggle.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  mobileMenu.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileMenu.classList.remove('is-open');
      menuToggle.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ------------------------------------------------------------------ */
  /* 6. SMOOTH SCROLL for in-page links + data-scroll buttons            */
  /* ------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"], [data-scroll]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const targetSel = el.getAttribute('href') || el.getAttribute('data-scroll');
      if (!targetSel || targetSel === '#') return;
      const target = document.querySelector(targetSel);
      if (target) {
        e.preventDefault();
        const y = target.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: y, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    });
  });

  /* ------------------------------------------------------------------ */
  /* 7. BUTTON RIPPLE EFFECT                                             */
  /* ------------------------------------------------------------------ */
  document.querySelectorAll('.ripple').forEach((btn) => {
    btn.addEventListener('click', function (e) {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.className = 'ripple-el';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* ------------------------------------------------------------------ */
  /* 8. TYPING EFFECT (hero headline)                                    */
  /* ------------------------------------------------------------------ */
  const typeTarget = document.getElementById('typeTarget');
  const typeWords = ['Human. Evolved.', 'Synthetic. Aware.', 'Augmented. Alive.', 'NEXUS. Integrated.'];
  let typeWordIdx = 0, typeCharIdx = 0, typeDeleting = false;

  function typeLoop() {
    if (!typeTarget) return;
    const current = typeWords[typeWordIdx];
    if (!typeDeleting) {
      typeCharIdx++;
      typeTarget.textContent = current.slice(0, typeCharIdx);
      if (typeCharIdx === current.length) {
        typeDeleting = true;
        setTimeout(typeLoop, 1600);
        return;
      }
    } else {
      typeCharIdx--;
      typeTarget.textContent = current.slice(0, typeCharIdx);
      if (typeCharIdx === 0) {
        typeDeleting = false;
        typeWordIdx = (typeWordIdx + 1) % typeWords.length;
      }
    }
    setTimeout(typeLoop, typeDeleting ? 40 : 70);
  }
  if (typeTarget) setTimeout(typeLoop, 600);

  /* ------------------------------------------------------------------ */
  /* 9. ANIMATED COUNTERS                                                */
  /* ------------------------------------------------------------------ */
  const counters = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      const isDecimal = target % 1 !== 0;
      const dur = 1800;
      const startTime = performance.now();

      function step(now) {
        const p = Math.min(1, (now - startTime) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent = (isDecimal ? val.toFixed(1) : Math.round(val)) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach((c) => counterObserver.observe(c));

  /* ------------------------------------------------------------------ */
  /* 10. CARD TILT (3D mouse-follow tilt for feature cards)              */
  /* ------------------------------------------------------------------ */
  if (!isCoarsePointer && !prefersReducedMotion) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(700px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(700px) rotateX(0) rotateY(0) translateY(0)';
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* 11. TIMELINE PROGRESS FILL                                          */
  /* ------------------------------------------------------------------ */
  const timelineFill = document.getElementById('timelineFill');
  const timelineSection = document.querySelector('.timeline');
  function updateTimelineFill() {
    if (!timelineFill || !timelineSection) return;
    const rect = timelineSection.getBoundingClientRect();
    const vh = window.innerHeight;
    const total = rect.height;
    let visible = vh * 0.75 - rect.top;
    visible = Math.max(0, Math.min(total, visible));
    const pct = total > 0 ? (visible / total) * 100 : 0;
    timelineFill.style.height = pct + '%';
  }
  window.addEventListener('scroll', updateTimelineFill, { passive: true });
  window.addEventListener('resize', updateTimelineFill);

  /* ------------------------------------------------------------------ */
  /* 12. CIRCULAR PROGRESS RINGS                                         */
  /* ------------------------------------------------------------------ */
  const CIRC = 2 * Math.PI * 70; // r=70
  document.querySelectorAll('.progress-ring-bar').forEach((bar) => {
    bar.style.strokeDasharray = CIRC;
    bar.style.strokeDashoffset = CIRC;
  });
  const ringObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const item = entry.target;
      const percent = parseFloat(item.getAttribute('data-percent')) || 0;
      const bar = item.querySelector('.progress-ring-bar');
      const numEl = item.querySelector('.progress-num');
      const offset = CIRC - (percent / 100) * CIRC;
      requestAnimationFrame(() => { bar.style.strokeDashoffset = offset; });

      const dur = 1500, startTime = performance.now();
      function step(now) {
        const p = Math.min(1, (now - startTime) / dur);
        numEl.textContent = Math.round(percent * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      ringObserver.unobserve(item);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.progress-item').forEach((item) => ringObserver.observe(item));

  /* ------------------------------------------------------------------ */
  /* 13. TESTIMONIAL AUTO-SLIDER                                         */
  /* ------------------------------------------------------------------ */
  const track = document.getElementById('testimonialTrack');
  const dotsWrap = document.getElementById('testimonialDots');
  if (track) {
    const slides = Array.from(track.children);
    let activeIdx = 0;
    let autoTimer;

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
      if (i === 0) dot.classList.add('is-active');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
    const dots = Array.from(dotsWrap.children);

    function goTo(i) {
      activeIdx = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${activeIdx * 100}%)`;
      dots.forEach((d, di) => d.classList.toggle('is-active', di === activeIdx));
      resetAutoplay();
    }
    function resetAutoplay() {
      clearInterval(autoTimer);
      autoTimer = setInterval(() => goTo(activeIdx + 1), 5000);
    }
    resetAutoplay();
  }

  /* ------------------------------------------------------------------ */
  /* 14. WATCH DEMO MODAL                                                */
  /* ------------------------------------------------------------------ */
  const demoModal = document.getElementById('demoModal');
  const watchDemoBtn = document.getElementById('watchDemoBtn');
  function openModal() { demoModal.classList.add('is-open'); demoModal.setAttribute('aria-hidden', 'false'); }
  function closeModal() { demoModal.classList.remove('is-open'); demoModal.setAttribute('aria-hidden', 'true'); }
  if (watchDemoBtn) watchDemoBtn.addEventListener('click', openModal);
  demoModal.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  /* ------------------------------------------------------------------ */
  /* 15. AMBIENT AUDIO TOGGLE (muted by default)                         */
  /* ------------------------------------------------------------------ */
  const audioToggle = document.getElementById('audioToggle');
  const ambientAudio = document.getElementById('ambientAudio');
  audioToggle.addEventListener('click', () => {
    const isOn = audioToggle.getAttribute('aria-pressed') === 'true';
    if (isOn) {
      ambientAudio.pause();
      audioToggle.setAttribute('aria-pressed', 'false');
    } else {
      ambientAudio.volume = 0.35;
      ambientAudio.play().catch(() => { /* asset missing or blocked — silently ignore */ });
      audioToggle.setAttribute('aria-pressed', 'true');
    }
  });

  /* ------------------------------------------------------------------ */
  /* 16. CTA FORM (front-end only demo submission)                       */
  /* ------------------------------------------------------------------ */
  const ctaForm = document.getElementById('ctaForm');
  const ctaNote = document.getElementById('ctaNote');
  if (ctaForm) {
    ctaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      ctaNote.textContent = 'Signal received. Welcome to the protocol.';
      ctaNote.style.color = 'var(--c-cyan)';
      ctaForm.reset();
      setTimeout(() => {
        ctaNote.textContent = 'No spam. Only signal.';
        ctaNote.style.color = '';
      }, 4000);
    });
  }

  /* ------------------------------------------------------------------ */
  /* 17. PARTICLE CANVAS BACKGROUND                                      */
  /* ------------------------------------------------------------------ */
  const canvas = document.getElementById('particleCanvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let w, h, dpr;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.width = window.innerWidth * dpr;
      h = canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
    }
    function createParticles() {
      const count = Math.min(90, Math.floor((window.innerWidth * window.innerHeight) / 16000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: (Math.random() * 1.6 + 0.4) * dpr,
        vx: (Math.random() - 0.5) * 0.15 * dpr,
        vy: (Math.random() - 0.5) * 0.15 * dpr,
        hue: Math.random() > 0.5 ? '0,245,255' : '91,91,255',
        alpha: Math.random() * 0.5 + 0.15
      }));
    }
    function step() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue},${p.alpha})`;
        ctx.fill();
      });
      // connective lines for nearby particles (subtle circuit feel)
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 130 * dpr) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0,245,255,${0.08 * (1 - dist / (130 * dpr))})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(step);
    }
    resize();
    createParticles();
    requestAnimationFrame(step);
    window.addEventListener('resize', () => { resize(); createParticles(); });
  }

  /* ------------------------------------------------------------------ */
  /* 18. ORBIT TICK MARKS (decorative HUD ticks around hero core)        */
  /* ------------------------------------------------------------------ */
  function buildTicks(groupSelector, radius, count) {
    const g = document.querySelector(groupSelector);
    if (!g) return;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const x1 = 300 + Math.cos(angle) * radius;
      const y1 = 300 + Math.sin(angle) * radius;
      const x2 = 300 + Math.cos(angle) * (radius - 8);
      const y2 = 300 + Math.sin(angle) * (radius - 8);
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', x1); line.setAttribute('y1', y1);
      line.setAttribute('x2', x2); line.setAttribute('y2', y2);
      line.setAttribute('stroke', 'rgba(0,245,255,0.35)');
      line.setAttribute('stroke-width', '1.5');
      g.appendChild(line);
    }
  }
  buildTicks('.orbit-ticks-1', 270, 48);
  buildTicks('.orbit-ticks-2', 190, 32);

  /* ------------------------------------------------------------------ */
  /* 19. AOS INIT (scroll reveal) — guarded in case CDN fails            */
  /* ------------------------------------------------------------------ */
  function initPageAnimations() {
    if (window.AOS) {
      AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 60,
        disable: prefersReducedMotion
      });
    }
    if (window.gsap) {
      gsap.registerPlugin(window.ScrollTrigger || {});
      // Subtle hero entrance orchestration handled mostly via CSS/AOS already.
    }
  }

  // Kick off timeline fill + navbar state on first paint
  updateTimelineFill();
  updateScrollProgress();

})();
