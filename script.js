/* =====================================================================
   Katta Lakshmi Kameswara Rao — Standalone Portfolio (Vanilla ES6+)
   Zero frameworks, zero dependencies, opens directly from index.html
   ===================================================================== */

(() => {
  'use strict';

  const EMAIL = 'kameswararaokatta@gmail.com';
  const CERT_PDF = './public/certificates/nptel-privacy-security.pdf';
  const PAPER_PDF = './public/papers/lora-energy-intelligence-isjem-2026.pdf';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const PROJECT_DATA = {
    energy: {
      code: 'PRJ-01 · Academic Major Project · Grade A+',
      date: 'January 2026 – June 2026 · Patent App. No. 202641048568',
      title: 'Smart Energy Metering System Using IoT',
      role: 'Role: Lead Developer & Circuit Designer',
      image: './public/images/project-smart-energy-meter.jpg',
      alt: 'Smart Energy Metering System Using IoT hardware render',
      summary:
        'Designed and developed an IoT-enabled smart energy metering system for real-time electricity monitoring, automated billing, and intelligent household energy management.',
      highlights: [
        'Developed embedded firmware using C and Arduino IDE for ESP32/ESP8266.',
        'Integrated PZEM-004T energy measurement module through UART communication.',
        'Acquired voltage, current, power, and energy consumption data.',
        'Implemented GPIO-based relay control for automated load switching.',
        'Integrated Firebase Realtime Database and Firestore.',
        'Implemented automated monthly billing and consumption alerts.',
        'Designed multi-meter architecture with unique device identification.',
        'Developed a responsive web dashboard for live energy analytics and historical reports.',
      ],
      tags: ['ESP32', 'ESP8266', 'Embedded C', 'Arduino IDE', 'PZEM-004T', 'UART', 'GPIO', 'Relays', 'Firebase', 'HTML', 'CSS', 'JavaScript'],
    },
    tobacco: {
      code: 'PRJ-02 · College R&D Project',
      date: 'June 2024 – August 2024',
      title: 'IoT-Based Smart Tobacco Curing Chamber',
      role: 'Role: Lead Developer & Circuit Designer',
      image: './public/images/project-tobacco-chamber.jpg',
      alt: 'IoT-Based Smart Tobacco Curing Chamber hardware render',
      summary:
        'Engineered an intelligent tobacco curing chamber with environmental monitoring, automated temperature regulation, hardware integration, and cloud-based remote monitoring.',
      highlights: [
        'Developed embedded firmware for temperature and humidity monitoring.',
        'Integrated DHT22 sensors and thermocouple interfaces.',
        'Implemented sensor communication interfaces.',
        'Designed relay-based actuator control using GPIO.',
        'Implemented PID-style feedback control for temperature regulation.',
        'Developed a cloud-connected web dashboard for real-time monitoring and remote control.',
        'Integrated hardware circuits with Firebase cloud connectivity.',
        'Focused on improving energy efficiency and automation.',
      ],
      tags: ['ESP32', 'ESP8266', 'Embedded C', 'Arduino IDE', 'DHT22', 'Thermocouple', 'SPI/I²C', 'GPIO', 'Relays', 'Firebase', 'Web Dashboard'],
    },
    terrace: {
      code: 'PRJ-03 · Client Project · Live',
      date: 'ABTechVille LLP',
      title: 'Terrace Garden – Sensor Data to Webpage',
      role: 'Role: IoT & Embedded Systems Developer · ABTechVille LLP',
      image: './public/images/project-terrace-garden.jpg',
      alt: 'Terrace Garden – Sensor Data to Webpage live screenshot',
      liveUrl: 'https://terrace-garden-smoky.vercel.app/',
      liveLabel: 'Live Demo ↗',
      summary:
        'Developed a web-based monitoring solution that displays real-time terrace garden sensor data through an accessible webpage.',
      highlights: [
        'Worked on IoT sensor data integration.',
        'Connected hardware-generated sensor readings to the web interface.',
        'Implemented real-time sensor data visualization.',
        'Developed and deployed the monitoring webpage.',
      ],
      tags: ['IoT', 'ESP32/ESP8266', 'Sensors', 'JavaScript', 'Web Technologies', 'Vercel'],
    },
    abtv: {
      code: 'PRJ-04 · Company Website Development · Live',
      date: 'ABTechVille LLP',
      title: 'Official Website – ABTechVille LLP',
      role: 'Role: Website Developer · ABTechVille LLP',
      image: './public/images/project-abtv-website.png',
      alt: 'Official Website – ABTechVille LLP live screenshot',
      liveUrl: 'https://abtv.in/',
      liveLabel: 'Live Demo ↗',
      summary:
        'Developed the official ABTechVille LLP website to establish the company\'s digital presence and showcase its services, technical capabilities, projects, and professional identity.',
      highlights: [
        'Contributed to the development of the official company website.',
        'Implemented responsive website layouts.',
        'Developed and integrated website sections.',
        'Focused on professional presentation and user experience.',
        'Supported website deployment and production availability.',
      ],
      tags: ['HTML', 'CSS', 'JavaScript', 'Web Development'],
    },
  };

  /* ---------------------------------------------------------------
     1. Theme Toggle (White & Berry Light default <-> Berry Noir Dark)
  --------------------------------------------------------------- */
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      if (next === 'dark') {
        root.setAttribute('data-theme', 'dark');
      } else {
        root.removeAttribute('data-theme');
      }
      try {
        localStorage.setItem('kr-berry-theme', next);
      } catch {}
    });
  }

  /* ---------------------------------------------------------------
     2. Sticky Header & Mobile Hamburger Menu
  --------------------------------------------------------------- */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 18);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      mobileMenu.hidden = isOpen;
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.hidden = true;
      });
    });
  }

  /* ---------------------------------------------------------------
     3. Active Nav Highlight (IntersectionObserver)
  --------------------------------------------------------------- */
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const observedSections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (observedSections.length && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const id = `#${visible.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === id);
        });
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  /* ---------------------------------------------------------------
     4. Scroll Reveal Animations + Animated Skill & Score Bars
  --------------------------------------------------------------- */
  const reveals = document.querySelectorAll('.reveal');
  const bars = document.querySelectorAll('[data-fill]');

  if (reducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('visible'));
    bars.forEach((bar) => {
      bar.style.width = `${bar.getAttribute('data-fill')}%`;
    });
  } else {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => revealObs.observe(el));

    const barObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const pct = entry.target.getAttribute('data-fill') || '0';
            entry.target.style.width = `${pct}%`;
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    bars.forEach((bar) => barObs.observe(bar));
  }

  /* ---------------------------------------------------------------
     5. Subtle Animated PCB Circuit Canvas (Hero background)
  --------------------------------------------------------------- */
  const canvas = document.getElementById('pcb-canvas');
  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let traces = [];
    let rafId = 0;

    const readColor = (prop) =>
      getComputedStyle(document.documentElement).getPropertyValue(prop).trim();

    const buildTraces = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.offsetWidth;
      const ch = canvas.offsetHeight;
      width = canvas.width = cw * scale;
      height = canvas.height = ch * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);

      const heroAccent = document.querySelector('.hero-accent');
      let nameTrace = [
        [0, ch * 0.28],
        [cw * 0.08, ch * 0.28],
        [cw * 0.12, ch * 0.36],
        [cw * 0.36, ch * 0.36],
      ];

      if (heroAccent) {
        const cRect = canvas.getBoundingClientRect();
        const aRect = heroAccent.getBoundingClientRect();
        const left = aRect.left - cRect.left;
        const right = aRect.right - cRect.left;
        const top = aRect.top - cRect.top;
        const bottom = aRect.bottom - cRect.top;
        const underY = Math.round(bottom - 14);
        const startY = Math.round(top - 6);
        const drop = Math.max(16, underY - startY);
        const bendStartX = Math.max(12, Math.round(left - 2));
        const endX = Math.min(cw - 16, Math.round(right + 10));

        nameTrace = [
          [0, startY],
          [bendStartX, startY],
          [Math.min(endX - 18, bendStartX + Math.round(drop * 0.85)), underY],
          [endX, underY],
        ];
      }

      traces = [
        { pts: nameTrace, p: 0, s: 0.0022, ringEnd: true },
        { pts: [[cw, ch * 0.16], [cw * 0.84, ch * 0.16], [cw * 0.79, ch * 0.24], [cw * 0.64, ch * 0.24]], p: 0.35, s: 0.0018 },
        { pts: [[0, ch * 0.72], [cw * 0.12, ch * 0.72], [cw * 0.17, ch * 0.64], [cw * 0.31, ch * 0.64]], p: 0.6, s: 0.002 },
        { pts: [[cw, ch * 0.74], [cw * 0.86, ch * 0.74], [cw * 0.8, ch * 0.66], [cw * 0.69, ch * 0.66]], p: 0.15, s: 0.0017 },
      ];
    };

    const pointAlong = (pts, t) => {
      const segs = [];
      let total = 0;
      for (let i = 0; i < pts.length - 1; i++) {
        const dx = pts[i + 1][0] - pts[i][0];
        const dy = pts[i + 1][1] - pts[i][1];
        const len = Math.hypot(dx, dy);
        segs.push({ a: pts[i], b: pts[i + 1], len });
        total += len;
      }
      let dist = t * total;
      for (const s of segs) {
        if (dist <= s.len) {
          const k = s.len ? dist / s.len : 0;
          return [s.a[0] + (s.b[0] - s.a[0]) * k, s.a[1] + (s.b[1] - s.a[1]) * k];
        }
        dist -= s.len;
      }
      return pts[pts.length - 1];
    };

    const draw = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      ctx.clearRect(0, 0, width / scale, height / scale);
      const lineColor = readColor('--pcb-line') || 'rgba(128,25,54,0.08)';
      const pulseColor = readColor('--pcb-pulse') || 'rgba(128,25,54,0.34)';

      for (const tr of traces) {
        ctx.beginPath();
        ctx.moveTo(tr.pts[0][0], tr.pts[0][1]);
        for (let i = 1; i < tr.pts.length; i++) ctx.lineTo(tr.pts[i][0], tr.pts[i][1]);
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Via pads (crisp ring pad at end of the name trace)
        const endPt = tr.pts[tr.pts.length - 1];
        for (const pt of [tr.pts[0], endPt]) {
          ctx.beginPath();
          ctx.arc(pt[0], pt[1], 3, 0, Math.PI * 2);
          ctx.fillStyle = pulseColor;
          ctx.fill();
        }
        if (tr.ringEnd) {
          ctx.beginPath();
          ctx.arc(endPt[0], endPt[1], 6.5, 0, Math.PI * 2);
          ctx.strokeStyle = pulseColor;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }

        // Animated signal node
        const [px, py] = pointAlong(tr.pts, tr.p);
        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = pulseColor;
        ctx.fill();
        tr.p = (tr.p + tr.s) % 1;
      }

      rafId = requestAnimationFrame(draw);
    };

    buildTraces();
    draw();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        buildTraces();
      });
    }
    // Re-measure after hero .reveal translateY(20px -> 0) settles
    const heroCopy = document.querySelector('.hero-copy');
    if (heroCopy) {
      heroCopy.addEventListener('transitionend', () => buildTraces(), { once: true });
    }
    setTimeout(() => buildTraces(), 800);
    window.addEventListener('resize', () => {
      cancelAnimationFrame(rafId);
      buildTraces();
      draw();
    });
  }

  /* ---------------------------------------------------------------
     5b. Experience cards — hover expands via CSS; tap support on touch devices
  --------------------------------------------------------------- */
  if (window.matchMedia('(hover: none)').matches) {
    document.querySelectorAll('.exp-card').forEach((card) => {
      card.addEventListener('click', () => {
        card.classList.toggle('is-open');
      });
    });
  }

  /* ---------------------------------------------------------------
     6. Projects Loop Carousel (< > buttons + dots + swipe + filters)
  --------------------------------------------------------------- */
  const track = document.getElementById('projects-grid');
  const allSlides = Array.from(document.querySelectorAll('.carousel-slide'));
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const counterEl = document.getElementById('carousel-counter');
  const dotsWrap = document.getElementById('carousel-dots');
  const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');

  let currentFilter = 'all';
  let activeSlides = [...allSlides];
  let slideIndex = 0;

  const pad2 = (n) => String(n).padStart(2, '0');

  const renderDots = () => {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    activeSlides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `carousel-dot${idx === slideIndex ? ' active' : ''}`;
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Show project ${idx + 1}`);
      dot.setAttribute('aria-selected', String(idx === slideIndex));
      dot.addEventListener('click', () => {
        slideIndex = idx;
        updateCarousel();
      });
      dotsWrap.appendChild(dot);
    });
  };

  const updateCarousel = () => {
    if (!track || !activeSlides.length) return;
    track.style.transform = `translate3d(-${slideIndex * 100}%, 0, 0)`;
    if (counterEl) {
      counterEl.textContent = `${pad2(slideIndex + 1)} / ${pad2(activeSlides.length)}`;
    }
    if (dotsWrap) {
      Array.from(dotsWrap.children).forEach((dot, idx) => {
        const isCurrent = idx === slideIndex;
        dot.classList.toggle('active', isCurrent);
        dot.setAttribute('aria-selected', String(isCurrent));
      });
    }
    const single = activeSlides.length <= 1;
    if (prevBtn) prevBtn.disabled = single;
    if (nextBtn) nextBtn.disabled = single;
  };

  const stepSlide = (delta) => {
    if (activeSlides.length <= 1) return;
    slideIndex = (slideIndex + delta + activeSlides.length) % activeSlides.length;
    updateCarousel();
  };

  if (prevBtn) prevBtn.addEventListener('click', () => stepSlide(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepSlide(1));

  // Touch / pointer swipe support on carousel viewport
  const viewport = document.querySelector('.carousel-viewport');
  if (viewport) {
    let startX = null;
    viewport.addEventListener('pointerdown', (e) => {
      startX = e.clientX;
    });
    viewport.addEventListener('pointerup', (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 50) stepSlide(dx < 0 ? 1 : -1);
    });
    viewport.addEventListener('pointercancel', () => {
      startX = null;
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentFilter = btn.getAttribute('data-filter') || 'all';
      filterButtons.forEach((b) => b.classList.toggle('active', b === btn));

      activeSlides = [];
      allSlides.forEach((card) => {
        const cats = (card.getAttribute('data-categories') || '').split(' ');
        const match = currentFilter === 'all' || cats.includes(currentFilter);
        card.classList.toggle('is-hidden', !match);
        if (match) activeSlides.push(card);
      });

      slideIndex = 0;
      renderDots();
      updateCarousel();
    });
  });

  renderDots();
  updateCarousel();

  /* ---------------------------------------------------------------
     6b. Engineering Tools & Technologies Category Filter + Logo Fallback
  --------------------------------------------------------------- */
  const toolFilterBtns = document.querySelectorAll('[data-tool-filter]');
  const toolGroups = document.querySelectorAll('[data-tool-group]');

  toolFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tool-filter') || 'all';
      toolFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      toolGroups.forEach((group) => {
        const match = target === 'all' || group.getAttribute('data-tool-group') === target;
        group.classList.toggle('is-hidden', !match);
        // When filtering to a single group, auto-open it; on "All", collapse back to hover-reveal rows
        group.classList.toggle('is-open', target !== 'all' && match);
        if (match) group.classList.add('visible');
      });
    });
  });

  // Tap-to-toggle support on touch devices (desktop uses pure hover)
  if (window.matchMedia('(hover: none)').matches) {
    toolGroups.forEach((group) => {
      const head = group.querySelector('.tech-group-head');
      if (head) {
        head.addEventListener('click', () => {
          group.classList.toggle('is-open');
        });
      }
    });
  }

  // Keep Hero "Skills & Tools" counter synced with exact merged DOM count
  const skillsCountEl = document.getElementById('skills-count');
  if (skillsCountEl) {
    const exactCount = document.querySelectorAll('#tech-groups .tech-card, #tech-groups .protocol-tags span').length;
    if (exactCount > 0) skillsCountEl.textContent = String(exactCount);
  }

  // Graceful offline monogram fallback if any CDN logo fails to load
  document.querySelectorAll('.tech-logo img[data-mono]').forEach((img) => {
    img.addEventListener('error', () => {
      const fallback = document.createElement('span');
      fallback.className = 'tech-mono-fallback';
      fallback.textContent = img.getAttribute('data-mono') || '•';
      img.replaceWith(fallback);
    });
  });

  /* ---------------------------------------------------------------
     7. Accessible Modal Helpers (Projects, Certificate PDF, Paper PDF)
  --------------------------------------------------------------- */
  let activeModal = null;

  const openModal = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    activeModal = el;
  };

  const closeModal = (el) => {
    if (!el) return;
    el.hidden = true;
    el.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (el.id === 'cert-modal') {
      const iframe = document.getElementById('cert-iframe');
      if (iframe) iframe.src = '';
    }
    if (el.id === 'paper-modal') {
      const iframe = document.getElementById('paper-iframe');
      if (iframe) iframe.src = '';
    }
    activeModal = null;
  };

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.getAttribute('data-close-modal'));
      closeModal(target);
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeModal) closeModal(activeModal);
  });

  // Project Detail Modal
  const openProject = (key) => {
    const data = PROJECT_DATA[key];
    if (!data) return;
    const mediaBox = document.querySelector('#project-modal .modal-media');
    const imgEl = document.getElementById('pm-img');
    if (data.image) {
      mediaBox.style.display = '';
      imgEl.src = data.image;
      imgEl.alt = data.alt;
      imgEl.style.objectFit = 'contain';
      imgEl.style.objectPosition = 'center';
      imgEl.style.padding = '0';
      imgEl.style.background = '';
    } else {
      mediaBox.style.display = 'none';
      imgEl.src = '';
    }

    const ghBtn = document.getElementById('pm-github');
    if (ghBtn) {
      ghBtn.hidden = !data.githubUrl;
      if (data.githubUrl) ghBtn.href = data.githubUrl;
    }

    const liveBtn = document.getElementById('pm-live');
    if (liveBtn) {
      if (data.liveUrl) {
        liveBtn.hidden = false;
        liveBtn.href = data.liveUrl;
        liveBtn.textContent = data.liveLabel || 'Live Site ↗';
      } else {
        liveBtn.hidden = true;
      }
    }
    document.getElementById('pm-code').textContent = data.code;
    document.getElementById('pm-date').textContent = data.date;
    document.getElementById('pm-title').textContent = data.title;
    document.getElementById('pm-role').textContent = data.role;
    document.getElementById('pm-summary').textContent = data.summary;

    const list = document.getElementById('pm-highlights');
    list.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      list.appendChild(li);
    });

    const chips = document.getElementById('pm-chips');
    chips.innerHTML = '';
    data.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.textContent = tag;
      chips.appendChild(span);
    });

    openModal('project-modal');
  };

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => openProject(btn.getAttribute('data-open-project')));
  });

  // Certificate PDF Modal
  const certBtn = document.getElementById('open-cert-btn');
  if (certBtn) {
    certBtn.addEventListener('click', () => {
      const iframe = document.getElementById('cert-iframe');
      if (iframe) iframe.src = `${CERT_PDF}#toolbar=0&navpanes=0&view=FitH`;
      openModal('cert-modal');
    });
  }

  // Published Research Paper PDF Modal
  const paperBtn = document.getElementById('open-paper-btn');
  if (paperBtn) {
    paperBtn.addEventListener('click', () => {
      const iframe = document.getElementById('paper-iframe');
      if (iframe) iframe.src = `${PAPER_PDF}#toolbar=0&navpanes=0&view=FitH`;
      openModal('paper-modal');
    });
  }

  /* ---------------------------------------------------------------
     8. Copy Email & Contact Form (Secure backend /api/contact)
     Zero credentials in frontend. Sends:
     - Email 1: Owner notification HTML email
     - Email 2: Visitor Thank You auto-reply HTML email
  --------------------------------------------------------------- */
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 2000);
      } catch {
        copyBtn.textContent = 'Copy';
      }
    });
  }

  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  if (form && statusEl) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const defaultBtnLabel = submitBtn ? submitBtn.textContent : 'Send Message →';
    let formLoadedAt = Date.now();
    let isSubmitting = false;

    const setStatus = (text, kind = '') => {
      statusEl.textContent = text;
      statusEl.classList.remove('is-error', 'is-success');
      if (kind === 'error') statusEl.classList.add('is-error');
      if (kind === 'success') statusEl.classList.add('is-success');
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();
      const website = form.website ? form.website.value.trim() : '';

      if (name.length < 2) {
        setStatus('Please enter your name (at least 2 characters).', 'error');
        form.name.focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        setStatus('Please enter a valid email address.', 'error');
        form.email.focus();
        return;
      }
      if (subject.length < 3) {
        setStatus('Please enter a subject (at least 3 characters).', 'error');
        form.subject.focus();
        return;
      }
      if (message.length < 10) {
        setStatus('Please write a message (at least 10 characters).', 'error');
        form.message.focus();
        return;
      }

      if (location.protocol === 'file:') {
        setStatus(
          `Contact form requires the live web server to send emails. Please email ${EMAIL} directly.`,
          'error'
        );
        return;
      }

      isSubmitting = true;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }
      setStatus('Sending your message...');

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            subject,
            message,
            website,
            formLoadedAt,
          }),
        });

        let data = {};
        try {
          data = await res.json();
        } catch {
          data = {};
        }

        let succeeded = false;
        if (res.ok && data.ok) {
          succeeded = true;
          const baseMessage =
            data.message || 'Message sent! A confirmation thank-you email has been sent to your inbox.';
          form.reset();
          formLoadedAt = Date.now();

          let remaining = 5;
          setStatus(`${baseMessage} Refreshing in ${remaining}s...`, 'success');
          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = `Refreshing (${remaining}s)...`;
          }

          const countdownId = setInterval(() => {
            remaining -= 1;
            if (remaining <= 0) {
              clearInterval(countdownId);
              window.location.reload();
              return;
            }
            setStatus(`${baseMessage} Refreshing in ${remaining}s...`, 'success');
            if (submitBtn) {
              submitBtn.textContent = `Refreshing (${remaining}s)...`;
            }
          }, 1000);
        } else if (res.status === 404 || res.status === 405) {
          setStatus(
            `Email service is temporarily unavailable on this page. Please email ${EMAIL} directly.`,
            'error'
          );
        } else {
          setStatus(
            data.error || `Could not send message right now. Please email ${EMAIL} directly.`,
            'error'
          );
        }
        if (succeeded) return;
      } catch {
        setStatus(
          `Network error while sending. Please check your connection or email ${EMAIL} directly.`,
          'error'
        );
      } finally {
        if (!statusEl.textContent.includes('Refreshing in ')) {
          isSubmitting = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = defaultBtnLabel;
          }
        }
      }
    });
  }

  /* ---------------------------------------------------------------
     9. Footer year
  --------------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
