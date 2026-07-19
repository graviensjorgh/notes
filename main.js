  /* ---------- Navbar glass-blur on scroll ---------- */
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 24) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive:true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  const setMenu = (open) => {
    navToggle.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  };

  navToggle.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
  mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) setMenu(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && mobileMenu.classList.contains('open')) setMenu(false);
  });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  const LOADER_DELAY = reduceMotion ? 0 : 2.35; /* seconds — matches loader CSS animation timing */

  let lenis = null;

  if (!reduceMotion && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    /* ---------- Smooth scroll (Lenis + GSAP ticker) ---------- */
    if (window.Lenis) {
      document.documentElement.style.scrollBehavior = 'auto';
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        smoothWheel: true,
        touchMultiplier: 1.05,
      });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    /* ---------- Hero entrance: staggered fade/slide (waits for loader to dissolve) ---------- */
    gsap.timeline({ defaults: { ease: 'power3.out' }, delay: LOADER_DELAY })
      .from('.eyebrow', { opacity: 0, y: 16, duration: 0.7 })
      .from('.hero-headline', { opacity: 0, y: 28, duration: 0.9 }, '-=0.45')
      .from('.hero-sub', { opacity: 0, y: 20, duration: 0.8 }, '-=0.55')
      .from('.hero-cta-row .btn', { opacity: 0, y: 16, duration: 0.7, stagger: 0.12 }, '-=0.45')
      .from('.hero-meta', { opacity: 0, y: 16, duration: 0.7 }, '-=0.35')
      .from('.hero-visual', { opacity: 0, scale: 0.94, duration: 1.2, ease: 'power2.out' }, '-=1.05');

    /* ---------- Hero cursor parallax (portfolio home only — guarded so
       pages without a .hero section, like the blog, don't throw and
       halt the rest of this script) ---------- */
    if (canHover) {
      const heroSection = document.querySelector('.hero');
      const objTarget = document.querySelector('.glass-object-parallax');
      const glowBlob = document.querySelector('.glow-blob');

      if (heroSection && objTarget && glowBlob) {
      const xObj = gsap.quickTo(objTarget, 'x', { duration: 0.9, ease: 'power3.out' });
      const yObj = gsap.quickTo(objTarget, 'y', { duration: 0.9, ease: 'power3.out' });
      const xGlow = gsap.quickTo(glowBlob, 'x', { duration: 1.3, ease: 'power3.out' });
      const yGlow = gsap.quickTo(glowBlob, 'y', { duration: 1.3, ease: 'power3.out' });

      heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        xObj(relX * 26);
        yObj(relY * 22);
        xGlow(relX * 16);
        yGlow(relY * 16);
      });
      heroSection.addEventListener('mouseleave', () => {
        xObj(0); yObj(0); xGlow(0); yGlow(0);
      });
      }
    }

    /* ---------- Scroll reveal (varied styles per section) ---------- */
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      const type = el.dataset.reveal;
      const from =
        type === 'fade'       ? { opacity: 0 } :
        type === 'blur'       ? { opacity: 0, filter: 'blur(14px)', y: 12 } :
        type === 'scale'      ? { opacity: 0, scale: 0.94 } :
        type === 'slide-left' ? { opacity: 0, x: -44 } :
        type === 'slide-right'? { opacity: 0, x: 44 } :
                                 { opacity: 0, y: 36 }; /* fade-up default */

      gsap.from(el, {
        ...from,
        duration: type === 'blur' ? 1.2 : 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    });

    /* ---------- Magnetic hover on buttons + icon controls ---------- */
    if (canHover) {
      document.querySelectorAll('.btn, .nav-cta, .social-btn, .footer-social-btn, .theme-toggle').forEach((btn) => {
        const strength = 0.3;
        const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3.out' });
        const yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3.out' });
        const scaleTo = gsap.quickTo(btn, 'scale', { duration: 0.4, ease: 'power3.out' });

        btn.addEventListener('mousemove', (e) => {
          const rect = btn.getBoundingClientRect();
          xTo((e.clientX - rect.left - rect.width / 2) * strength);
          yTo((e.clientY - rect.top - rect.height / 2) * strength);
          scaleTo(1.035);
        });
        btn.addEventListener('mouseleave', () => {
          xTo(0); yTo(0); scaleTo(1);
        });
      });
    }

    /* ---------- Card tilt (project, service, profile) ---------- */
    if (canHover) {
      document.querySelectorAll('.project-card, .service-card, .profile-frame').forEach((card) => {
        gsap.set(card, { transformPerspective: 800, transformStyle: 'preserve-3d' });
        const rotX = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3.out' });
        const rotY = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3.out' });
        const liftY = gsap.quickTo(card, 'y', { duration: 0.6, ease: 'power3.out' });

        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          rotY(px * 7);
          rotX(-py * 7);
          liftY(-6);
        });
        card.addEventListener('mouseleave', () => {
          rotX(0); rotY(0); liftY(0);
        });
      });
    }

    /* ---------- Icon line-draw animation ---------- */
    document.querySelectorAll('.icon-tile svg, .info-card svg').forEach((svg) => {
      const shapes = svg.querySelectorAll('path, circle, rect, ellipse, polygon, line');
      const validShapes = [];
      shapes.forEach((shape) => {
        try {
          const len = shape.getTotalLength();
          shape.style.strokeDasharray = len;
          shape.style.strokeDashoffset = len;
          validShapes.push(shape);
        } catch (err) { /* shape type unsupported — leave static */ }
      });
      if (!validShapes.length) return;
      ScrollTrigger.create({
        trigger: svg,
        start: 'top 88%',
        once: true,
        onEnter: () => {
          gsap.to(validShapes, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.out', stagger: 0.05 });
        },
      });
    });
  }

  /* ---------- Theme toggle (session-only, no persistence) ---------- */
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const html = document.documentElement;
      const isDark = html.getAttribute('data-theme') === 'dark';
      html.setAttribute('data-theme', isDark ? 'light' : 'dark');
      document.dispatchEvent(new CustomEvent('themechange'));
    });
  }

  /* ---------- About section: particle-constellation figure ----------
     A chest-up human silhouette rendered as connected glowing points on
     <canvas>. Point positions are generated once from a deterministic
     seeded RNG (so the layout is stable across reloads), sampled inside
     a hand-defined head/neck/shoulder silhouette with extra density near
     the edges for a cleaner, more recognizable contour. Connections are
     precomputed by nearest-neighbor distance. Only the per-frame position
     (a small sine drift) and opacity are animated. */
  (function initProfileConstellation() {
    const canvas = document.getElementById('profileCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const frame = canvas.closest('.profile-frame');
    if (!ctx || !frame) return;

    /* Deterministic PRNG so the figure looks the same on every load */
    function mulberry32(seed) {
      return function () {
        seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    const rand = mulberry32(2026);

    /* ---- Hand-placed contour anchors (normalized 0-1 coords) ----
       Two chains: a closed head/jaw oval, and an open neck+shoulder+chest
       outline (broad, squared shoulders for a masculine silhouette).
       Subdividing these into evenly-spaced points and connecting them in
       sequence is what makes the figure read as an actual person instead
       of a random dot cloud. */
    const HEAD_ANCHORS = [
      [0.500, 0.045], [0.615, 0.055], [0.695, 0.100], [0.735, 0.175],
      [0.720, 0.255], [0.665, 0.325], [0.575, 0.365], [0.500, 0.375],
      [0.425, 0.365], [0.335, 0.325], [0.280, 0.255], [0.265, 0.175],
      [0.305, 0.100], [0.385, 0.055],
    ];
    const BODY_ANCHORS = [
      [0.565, 0.375], [0.575, 0.440], [0.600, 0.460], [0.800, 0.530],
      [0.920, 0.620], [0.960, 0.750], [0.970, 0.900], [0.970, 1.000],
      [0.030, 1.000], [0.030, 0.900], [0.040, 0.750], [0.080, 0.620],
      [0.200, 0.530], [0.400, 0.460], [0.425, 0.440], [0.435, 0.375],
    ];

    function subdivideChain(anchors, closed, density) {
      const out = [];
      const segCount = closed ? anchors.length : anchors.length - 1;
      for (let i = 0; i < segCount; i++) {
        const [x0, y0] = anchors[i];
        const [x1, y1] = anchors[(i + 1) % anchors.length];
        const segLen = Math.hypot(x1 - x0, y1 - y0);
        const steps = Math.max(1, Math.round(segLen * density));
        for (let s = 0; s < steps; s++) {
          const t = s / steps;
          out.push({ hx: x0 + (x1 - x0) * t, hy: y0 + (y1 - y0) * t });
        }
      }
      if (!closed) out.push({ hx: anchors[anchors.length - 1][0], hy: anchors[anchors.length - 1][1] });
      return out;
    }

    const headChain = subdivideChain(HEAD_ANCHORS, true, 55);
    const bodyChain = subdivideChain(BODY_ANCHORS, false, 55);

    /* ---- Sparse interior "network" points for tech texture ---- */
    function inHeadCore(x, y) {
      const dx = (x - 0.5) / (0.165 - 0.03), dy = (y - 0.225) / (0.185 - 0.03);
      return dx * dx + dy * dy <= 1;
    }
    function inChestCore(x, y) {
      if (y < 0.50 || y > 0.96) return false;
      const stops = [{ y: 0.50, l: 0.18, r: 0.82 }, { y: 0.96, l: 0.09, r: 0.91 }];
      const t = (y - stops[0].y) / (stops[1].y - stops[0].y);
      const left = stops[0].l + (stops[1].l - stops[0].l) * t;
      const right = stops[0].r + (stops[1].r - stops[0].r) * t;
      return x >= left && x <= right;
    }
    const interior = [];
    let attempts = 0;
    while (interior.length < 26 && attempts < 2000) {
      attempts++;
      const x = rand(), y = rand();
      if (inHeadCore(x, y) || inChestCore(x, y)) interior.push({ hx: x, hy: y });
    }

    /* ---- Assemble points with animation properties ---- */
    const points = [];
    const headRange = [0, headChain.length];
    headChain.forEach((p) => points.push({ ...p, phase: rand() * Math.PI * 2, speed: 0.3 + rand() * 0.25, amp: 0.004 + rand() * 0.005, accent: rand() < 0.08, r: 1.3 + rand() * 0.5, chain: true }));
    const bodyRange = [points.length, points.length + bodyChain.length];
    bodyChain.forEach((p) => points.push({ ...p, phase: rand() * Math.PI * 2, speed: 0.3 + rand() * 0.25, amp: 0.004 + rand() * 0.005, accent: rand() < 0.08, r: 1.3 + rand() * 0.5, chain: true }));
    interior.forEach((p) => points.push({ ...p, phase: rand() * Math.PI * 2, speed: 0.35 + rand() * 0.3, amp: 0.007 + rand() * 0.009, accent: rand() < 0.3, r: 1.4 + rand() * 1.0, chain: false }));

    /* ---- Links: sequential contour chain (crisp outline) + a light
       cross-mesh between nearby points (tech/network texture) ---- */
    const links = [];
    for (let i = headRange[0]; i < headRange[1]; i++) {
      links.push({ a: i, b: headRange[0] + ((i - headRange[0] + 1) % (headRange[1] - headRange[0])), chain: true });
    }
    for (let i = bodyRange[0]; i < bodyRange[1] - 1; i++) {
      links.push({ a: i, b: i + 1, chain: true });
    }

    const MAX_DIST = 0.075;
    const seen = new Set();
    for (let i = 0; i < points.length; i++) {
      const dists = [];
      for (let j = 0; j < points.length; j++) {
        if (i === j) continue;
        const dx = points[i].hx - points[j].hx, dy = points[i].hy - points[j].hy;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < MAX_DIST) dists.push({ j, d });
      }
      dists.sort((a, b) => a.d - b.d);
      const k = points[i].chain ? 1 : 2; /* keep the outline readable; interior gets a bit more mesh */
      dists.slice(0, k).forEach((n) => {
        const key = i < n.j ? i + '-' + n.j : n.j + '-' + i;
        if (!seen.has(key)) { seen.add(key); links.push({ a: i, b: n.j, d: n.d, chain: false }); }
      });
    }

    /* ---- Palettes: dark strokes on the light card, light strokes in dark mode ---- */
    const PALETTES = {
      light: { dot: '34,34,34', accent: '122,167,255', line: '34,34,34' },
      dark: { dot: '255,255,255', accent: '122,167,255', line: '255,255,255' },
    };
    const currentPalette = () =>
      document.documentElement.getAttribute('data-theme') === 'dark' ? PALETTES.dark : PALETTES.light;

    /* ---- Canvas sizing (device-pixel-ratio aware) ---- */
    let w = 0, h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      const rect = frame.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(t) {
      const pal = currentPalette();
      ctx.clearRect(0, 0, w, h);

      const animated = points.map((p) => {
        if (t === null) return { x: p.hx * w, y: p.hy * h };
        const dx = Math.sin(t * p.speed + p.phase) * p.amp;
        const dy = Math.cos(t * p.speed * 0.8 + p.phase) * p.amp;
        return { x: (p.hx + dx) * w, y: (p.hy + dy) * h };
      });

      links.forEach((l) => {
        const a = animated[l.a], b = animated[l.b];
        let alpha;
        if (l.chain) {
          ctx.lineWidth = 1.1;
          alpha = 0.5;
        } else {
          ctx.lineWidth = 1;
          alpha = Math.max(0, 1 - l.d / MAX_DIST) * 0.28;
        }
        ctx.strokeStyle = `rgba(${pal.line},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      });

      points.forEach((p, i) => {
        const pos = animated[i];
        const color = p.accent ? pal.accent : pal.dot;
        const alpha = p.accent ? 0.85 : 0.55;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${color},${alpha})`;
        ctx.shadowColor = `rgba(${pal.accent},${p.accent ? 0.55 : 0.22})`;
        ctx.shadowBlur = p.accent ? 6 : 3;
        ctx.arc(pos.x, pos.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = null;
    function loop(ts) {
      draw(ts / 1000);
      rafId = requestAnimationFrame(loop);
    }
    function start() {
      resize();
      if (reduce) {
        draw(null);
      } else if (!rafId) {
        rafId = requestAnimationFrame(loop);
      }
    }
    function stop() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else if (!reduce) start();
    });
    document.addEventListener('themechange', () => draw(reduce ? null : performance.now() / 1000));
    window.addEventListener('resize', () => { resize(); if (reduce) draw(null); }, { passive: true });

    /* Only animate while the card is actually visible on screen */
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => { entry.isIntersecting ? start() : stop(); });
      }, { threshold: 0.05 });
      io.observe(frame);
    } else {
      start();
    }
  })();

  /* ---------- Custom cursor (desktop only) ---------- */
  if (canHover && !reduceMotion && window.gsap) {
    const cursorDot = document.getElementById('cursorDot');
    const cursorRing = document.getElementById('cursorRing');

    if (cursorDot && cursorRing) {
      let dotX = gsap.quickTo(cursorDot, 'x', { duration: 0.1, ease: 'power2.out' });
      let dotY = gsap.quickTo(cursorDot, 'y', { duration: 0.1, ease: 'power2.out' });
      let ringX = gsap.quickTo(cursorRing, 'x', { duration: 0.4, ease: 'power2.out' });
      let ringY = gsap.quickTo(cursorRing, 'y', { duration: 0.4, ease: 'power2.out' });

      window.addEventListener('mousemove', (e) => {
        dotX(e.clientX); dotY(e.clientY);
        ringX(e.clientX); ringY(e.clientY);
      });

      const hoverTargets = 'a, button, .btn, .nav-cta, .project-card, .service-card, .info-card, .bento-card, .achieve-item, .testimonial-dot, .testimonial-arrow';
      document.querySelectorAll(hoverTargets).forEach((el) => {
        el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
        el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
      });

      document.querySelectorAll('input, textarea').forEach((el) => {
        el.addEventListener('mouseenter', () => {
          cursorDot.classList.add('is-hidden');
          cursorRing.classList.add('is-hidden');
        });
        el.addEventListener('mouseleave', () => {
          cursorDot.classList.remove('is-hidden');
          cursorRing.classList.remove('is-hidden');
        });
      });

      document.addEventListener('mouseleave', () => {
        cursorDot.classList.add('is-hidden');
        cursorRing.classList.add('is-hidden');
      });
      document.addEventListener('mouseenter', () => {
        cursorDot.classList.remove('is-hidden');
        cursorRing.classList.remove('is-hidden');
      });
    }
  }

  /* ---------- Scroll progress bar + back-to-top (with circular progress ring) ---------- */
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const backToTop = document.getElementById('backToTop');
  const progressRingFill = document.querySelector('.progress-ring-fill');
  const RING_CIRCUMFERENCE = 119.4;

  /* Cache the scrollable height instead of reading scrollHeight inside the
     scroll handler — reading it on every scroll event forces a synchronous
     layout recalculation each frame, which is a common cause of choppy
     ("patah-patah") scrolling. Recompute only when the page size changes. */
  let cachedDocHeight = 0;
  const recalcDocHeight = () => {
    cachedDocHeight = document.documentElement.scrollHeight - window.innerHeight;
  };
  recalcDocHeight();
  window.addEventListener('load', recalcDocHeight);
  window.addEventListener('resize', recalcDocHeight, { passive: true });
  if ('ResizeObserver' in window) {
    new ResizeObserver(recalcDocHeight).observe(document.body);
  }

  let scrollUITicking = false;
  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const progress = cachedDocHeight > 0 ? Math.min(scrollTop / cachedDocHeight, 1) : 0;

    if (scrollProgressBar) scrollProgressBar.style.width = (progress * 100) + '%';
    if (progressRingFill) progressRingFill.style.strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);
    if (backToTop) backToTop.classList.toggle('visible', scrollTop > 480);
    scrollUITicking = false;
  };

  /* rAF-throttled: batches to at most one update per rendered frame instead
     of running once per scroll event (Lenis can fire scroll far more often
     than the screen repaints). */
  window.addEventListener('scroll', () => {
    if (!scrollUITicking) {
      scrollUITicking = true;
      requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      if (lenis) lenis.scrollTo(0, { duration: 1.2 });
      else window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -70, duration: 1.1 });
      else target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  /* ---------- Animated counters (achievements) ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const animateCounter = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (counters.length) {
    if ('IntersectionObserver' in window) {
      const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.6 });
      counters.forEach((el) => counterObserver.observe(el));
    } else {
      counters.forEach((el) => { el.textContent = el.dataset.count + (el.dataset.suffix || ''); });
    }
  }

  /* ---------- Testimonial carousel ---------- */
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  let activeSlide = 0;
  let testimonialTimer = null;

  const goToSlide = (index) => {
    slides[activeSlide].classList.remove('active');
    dots[activeSlide].classList.remove('active');
    activeSlide = (index + slides.length) % slides.length;
    slides[activeSlide].classList.add('active');
    dots[activeSlide].classList.add('active');
  };

  const startAutoplay = () => {
    if (reduceMotion) return;
    clearInterval(testimonialTimer);
    testimonialTimer = setInterval(() => goToSlide(activeSlide + 1), 6000);
  };

  if (slides.length) {
    prevBtn.addEventListener('click', () => { goToSlide(activeSlide - 1); startAutoplay(); });
    nextBtn.addEventListener('click', () => { goToSlide(activeSlide + 1); startAutoplay(); });
    dots.forEach((dot, i) => dot.addEventListener('click', () => { goToSlide(i); startAutoplay(); }));

    const testimonialWrap = document.querySelector('.testimonial-wrap');
    testimonialWrap.addEventListener('mouseenter', () => clearInterval(testimonialTimer));
    testimonialWrap.addEventListener('mouseleave', startAutoplay);

    startAutoplay();
  }

  /* ---------- Selected projects: category filtering ---------- */
  const projectFilters = document.querySelector('.project-filters');
  const projectsGrid = document.getElementById('projectsGrid');

  if (projectFilters && projectsGrid) {
    const filterBtns = Array.from(projectFilters.querySelectorAll('.filter-btn'));
    const projectCards = Array.from(projectsGrid.querySelectorAll('.project-card'));

    const showCards = (cards) => {
      cards.forEach((card) => { card.style.display = ''; });
      if (!reduceMotion && window.gsap) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.05 }
        );
      }
    };

    const applyFilter = (filter) => {
      const matches = projectCards.filter(
        (card) => filter === 'all' || card.dataset.category.split(' ').includes(filter)
      );
      const nonMatches = projectCards.filter((card) => !matches.includes(card));
      const visibleNonMatches = nonMatches.filter((card) => card.style.display !== 'none');

      if (!reduceMotion && window.gsap && visibleNonMatches.length) {
        gsap.to(visibleNonMatches, {
          opacity: 0,
          y: -10,
          duration: 0.25,
          ease: 'power2.in',
          stagger: 0.02,
          onComplete: () => {
            nonMatches.forEach((card) => { card.style.display = 'none'; });
            showCards(matches);
          },
        });
      } else {
        nonMatches.forEach((card) => { card.style.display = 'none'; });
        showCards(matches);
      }
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('is-active')) return;
        filterBtns.forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        applyFilter(btn.dataset.filter);
      });
    });
  }

  /* ---------- Contact form ----------
     Submits via FormSubmit's AJAX endpoint so messages are delivered by
     email without needing a custom backend. The form's `action` attribute
     is left in place as a no-JS fallback: if fetch is unavailable or this
     script fails to load, the browser does a normal POST to that URL and
     the message still arrives — the person just lands on FormSubmit's
     confirmation page instead of seeing the in-page success state.
     Note: FormSubmit requires the destination address to click a one-time
     confirmation link the first time it receives a submission. */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const submitBtn = contactForm.querySelector('.form-submit');
    const successBox = document.getElementById('formSuccess');
    const errorBox = document.getElementById('formError');

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      errorBox.classList.remove('visible');
      const originalLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';

      try {
        const endpoint = 'https://formsubmit.co/ajax/' + contactForm.action.split('/').pop();
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: new FormData(contactForm),
        });
        if (!res.ok) throw new Error('Request failed');

        contactForm.classList.add('submitted');
        successBox.classList.add('visible');
      } catch (err) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
        errorBox.classList.add('visible');
      }
    });
  }
