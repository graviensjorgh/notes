/* ============================================================
   BLOG RENDER — reads BLOG_DATA (blog-data.js) and paints
   whichever blog page is currently loaded. Kept separate from
   main.js (portfolio chrome) and blog-data.js (content) so any
   one of the three can be swapped independently later.
   ============================================================ */

  const reduceMotionBlog = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- category glyphs (inline, stroke=currentColor to match site icon style) ---------- */
  const CATEGORY_GLYPHS = {
    'software-engineering': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12"/></svg>',
    'web-development': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="15" rx="2.2"/><path d="M3 8.5h18M6.6 6.5h.01M9.4 6.5h.01"/></svg>',
    'saas': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="5.2" rx="1.6"/><rect x="4" y="14.8" width="16" height="5.2" rx="1.6"/><path d="M8 6.6h.01M8 17.4h.01"/></svg>',
    'ai': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M21 12h-3M6 12H3M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1M18.4 18.4l-2.1-2.1M7.7 7.7 5.6 5.6"/></svg>',
    'backend': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5.5" rx="8" ry="2.8"/><path d="M4 5.5V12c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8V5.5M4 12v6.5c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8V12"/></svg>',
    'frontend': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="12" rx="1.8"/><path d="M8.5 21h7M12 17v4"/></svg>',
    'system-design': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.2"/><circle cx="5.5" cy="18" r="2.2"/><circle cx="18.5" cy="18" r="2.2"/><path d="M12 7.2v4M9.9 13.5l-2.7 2.9M14.1 13.5l2.7 2.9"/></svg>',
    'technology-consulting': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 10.5a4 4 0 1 1 5.6 3.66c-.9.4-1.6 1.2-1.6 2.34v.5"/><path d="M12 20.5h.01"/></svg>',
  };
  const DEFAULT_GLYPH = CATEGORY_GLYPHS['software-engineering'];

  function fmtDate(iso){
    const d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function categoryName(slug){
    const c = BLOG_DATA.CATEGORIES.find((c) => c.slug === slug);
    return c ? c.name : slug;
  }

  /* ---------- card templates ---------- */
  function articleCardHTML(a){
    const glyph = CATEGORY_GLYPHS[a.category] || DEFAULT_GLYPH;
    return `
      <a class="article-card" href="article.html?slug=${a.slug}" data-reveal="fade-up">
        <div class="article-card-visual"><span class="glyph">${glyph}</span></div>
        <div class="article-card-body">
          <span class="article-category-tag">${a.categoryName}</span>
          <h3>${a.title}</h3>
          <p>${a.excerpt}</p>
          <div class="article-card-meta">
            <span>${fmtDate(a.date)}</span>
            <span class="dot-sep">${a.readingTime} min read</span>
          </div>
        </div>
      </a>`;
  }

  function featuredCardHTML(a){
    const glyph = CATEGORY_GLYPHS[a.category] || DEFAULT_GLYPH;
    return `
      <a class="featured-card" href="article.html?slug=${a.slug}" data-reveal="fade">
        <div class="featured-visual"><span class="glyph">${glyph}</span></div>
        <div class="featured-body">
          <span class="featured-tag">Latest article</span>
          <h2>${a.title}</h2>
          <p>${a.excerpt}</p>
          <div class="featured-meta">
            <span>${a.categoryName}</span>
            <span class="dot-sep">${fmtDate(a.date)}</span>
            <span class="dot-sep">${a.readingTime} min read</span>
          </div>
          <span class="featured-readmore">Read the article
            <svg aria-hidden="true" viewBox="0 0 15 15" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11L11 4M11 4H5M11 4V10"/></svg>
          </span>
        </div>
      </a>`;
  }

  /* ============================================================
     HOME BLOG PAGE  (elements guarded — safe to include everywhere)
     ============================================================ */
  (function initHomeBlog(){
    const grid = document.getElementById('articlesGrid');
    const featuredSlot = document.getElementById('featuredSlot');
    if (!grid) return;

    const all = BLOG_DATA.ARTICLES;
    const featured = all[0];
    const rest = all.slice(1);

    if (featuredSlot) featuredSlot.innerHTML = featuredCardHTML(featured);

    const searchInput = document.getElementById('blogSearch');
    const searchClear = document.getElementById('blogSearchClear');
    const filterBar = document.getElementById('blogFilters');
    const resultsMeta = document.getElementById('blogResultsMeta');
    const noResults = document.getElementById('blogNoResults');

    let activeCategory = 'all';
    let query = '';

    function render(){
      const q = query.trim().toLowerCase();
      const filtered = rest.filter((a) => {
        const catOk = activeCategory === 'all' || a.category === activeCategory;
        if (!catOk) return false;
        if (!q) return true;
        return (
          a.title.toLowerCase().includes(q) ||
          a.excerpt.toLowerCase().includes(q) ||
          a.categoryName.toLowerCase().includes(q)
        );
      });

      grid.innerHTML = filtered.map(articleCardHTML).join('');
      noResults.classList.toggle('visible', filtered.length === 0);
      grid.style.display = filtered.length === 0 ? 'none' : '';

      resultsMeta.innerHTML = q
        ? `<b>${filtered.length}</b> result${filtered.length === 1 ? '' : 's'} for \u201c${query}\u201d`
        : `Showing <b>${filtered.length}</b> article${filtered.length === 1 ? '' : 's'}${activeCategory !== 'all' ? ' in <b>' + categoryName(activeCategory) + '</b>' : ''}`;

      if (!reduceMotionBlog && window.gsap){
        gsap.from(grid.children, { opacity: 0, y: 16, duration: 0.5, ease: 'power3.out', stagger: 0.05 });
      }
    }

    if (filterBar){
      const btns = Array.from(filterBar.querySelectorAll('.filter-btn'));
      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          btns.forEach((b) => { b.classList.remove('is-active'); b.setAttribute('aria-pressed','false'); });
          btn.classList.add('is-active');
          btn.setAttribute('aria-pressed','true');
          activeCategory = btn.dataset.filter;
          render();
        });
      });
    }

    if (searchInput){
      searchInput.addEventListener('input', () => {
        query = searchInput.value;
        searchClear.classList.toggle('visible', query.length > 0);
        render();
      });
      searchClear.addEventListener('click', () => {
        searchInput.value = '';
        query = '';
        searchClear.classList.remove('visible');
        searchInput.focus();
        render();
      });
    }

    render();
  })();

  /* ============================================================
     CATEGORIES PAGE
     ============================================================ */
  (function initCategoriesPage(){
    const grid = document.getElementById('categoriesGrid');
    if (!grid) return;

    grid.innerHTML = BLOG_DATA.CATEGORIES.map((c) => {
      const count = BLOG_DATA.ARTICLES.filter((a) => a.category === c.slug).length;
      const glyph = CATEGORY_GLYPHS[c.slug] || DEFAULT_GLYPH;
      return `
        <a class="category-card" href="index.html?category=${c.slug}" data-reveal="fade-up">
          <div class="icon-tile">${glyph}</div>
          <h3>${c.name}</h3>
          <p>${c.desc}</p>
          <span class="category-count">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="width:13px;height:13px;"><path d="M4 6h16M4 12h16M4 18h10"/></svg>
            ${count} article${count === 1 ? '' : 's'}
          </span>
        </a>`;
    }).join('');
  })();

  /* ============================================================
     ARTICLE DETAIL PAGE
     ============================================================ */
  (function initArticlePage(){
    const root = document.getElementById('articleRoot');
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug');
    const article = BLOG_DATA.ARTICLES.find((a) => a.slug === slug) || BLOG_DATA.ARTICLES[0];

    document.title = article.title + ' \u2014 ' + BLOG_DATA.AUTHOR.name;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', article.excerpt);

    document.getElementById('breadcrumbCategory').textContent = article.categoryName;
    document.getElementById('breadcrumbCategory').href = 'index.html?category=' + article.category;
    document.getElementById('articleTitle').textContent = article.title;
    document.getElementById('articleExcerpt').textContent = article.excerpt;
    document.getElementById('articleAuthorName').textContent = BLOG_DATA.AUTHOR.name;
    document.getElementById('articleDate').textContent = fmtDate(article.date);
    document.getElementById('articleReadingTime').textContent = article.readingTime + ' min read';
    document.getElementById('articleAuthorInitials').textContent = BLOG_DATA.AUTHOR.initials;
    document.getElementById('articleBody').innerHTML = article.content;

    /* related: same category first, fill remainder with newest others */
    const sameCategory = BLOG_DATA.ARTICLES.filter((a) => a.slug !== article.slug && a.category === article.category);
    const others = BLOG_DATA.ARTICLES.filter((a) => a.slug !== article.slug && a.category !== article.category);
    const related = sameCategory.concat(others).slice(0, 3);
    document.getElementById('relatedGrid').innerHTML = related.map(articleCardHTML).join('');

    if (related.length === 0) {
      const relatedSection = document.getElementById('relatedSection');
      if (relatedSection) relatedSection.style.display = 'none';
    }
  })();

  /* ============================================================
     ABOUT AUTHOR PAGE — latest writing strip
     ============================================================ */
  (function initAuthorLatest(){
    const grid = document.getElementById('authorArticlesGrid');
    if (!grid) return;
    grid.innerHTML = BLOG_DATA.ARTICLES.slice(0, 3).map(articleCardHTML).join('');
  })();

  /* ============================================================
     NEWSLETTER (local-only, no backend — confirms + resets)
     ============================================================ */
  (function initNewsletter(){
    const form = document.getElementById('newsletterForm');
    if (!form) return;
    const success = document.getElementById('newsletterSuccess');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.style.display = 'none';
      const note = document.getElementById('newsletterNote');
      if (note) note.style.display = 'none';
      success.classList.add('visible');
    });
  })();

  /* ============================================================
     SMOOTH PAGE TRANSITION between blog pages (and back to portfolio)
     ============================================================ */
  (function initPageTransition(){
    const overlay = document.getElementById('pageTransition');
    if (!overlay || reduceMotionBlog) return;

    document.querySelectorAll('a[href]').forEach((link) => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || link.target === '_blank') return;
      link.addEventListener('click', (e) => {
        e.preventDefault();
        overlay.classList.add('active');
        setTimeout(() => { window.location.href = href; }, 320);
      });
    });
  })();

  /* ---------- highlight active nav link by current page ---------- */
  (function markActiveNav(){
    const current = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a, .mobile-menu-links a').forEach((a) => {
      const href = a.getAttribute('href');
      if (href === current) a.classList.add('is-current-page');
    });
  })();
