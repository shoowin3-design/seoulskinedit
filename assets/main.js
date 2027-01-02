/* Seoul Skin Edit — site behaviour
   Vanilla JS, no dependencies.

   SITE_ARTICLES is the single source for search, topic counts, the
   "Latest guides" list and the auto-filled "Related" grid at the foot of
   every article. To publish a new guide: add its HTML file under
   articles/ and add one entry here. Older articles pick it up
   automatically — no need to edit their related sections. */

(function () {
  'use strict';

  var SITE_ARTICLES = [
    {
      slug: 'korean-monsoon-jangma-humid-summer-skincare-guide.html',
      category: 'seasonal',
      categoryLabel: 'Seasonal',
      kicker: 'The monsoon edit',
      title: 'Korean Monsoon (Jangma) & Humid Summer Skincare Guide: Sweat, Sebum, Air-Conditioning & Sunscreen Reapplication',
      shortTitle: 'Korean monsoon & humid summer skincare: sweat, AC & sunscreen',
      excerpt: 'A guide to Seoul\u2019s jangma (monsoon) and humid summer skincare \u2014 KMA 1991\u20132020 June\u2013August temperature, rain and humidity normals, the jangma period by region, how heat and 70% humidity change cleansing and layering, lighter textures, air-conditioned indoor air, sunscreen sticks, cushions and sprays for reapplication, a humid-summer routine, two checklists and an FAQ.',
      image: 'images/monsoon-seoul-rain-night-yanghwa-ro.webp',
      imageAlt: 'A rain-soaked Yanghwa-ro street in Seoul at night, with neon signs, traffic lights and car lamps reflected in the wet asphalt',
      date: '2027-01-02T15:00:00+09:00',
      displayDate: '2 January 2027',
      readTime: '16 min read'
    },
    {
      slug: 'how-to-read-korean-skincare-labels-guide.html',
      category: 'shopping',
      categoryLabel: 'Shopping',
      kicker: 'The label-reading edit',
      title: 'How to Read Korean Skincare Labels: Hangul Claims, Expiration Dates (제조/사용기한), SPF/PA Ratings & Functional Seals',
      shortTitle: 'How to read Korean skincare labels: Hangul claims, dates, SPF/PA & functional seals',
      excerpt: 'A practical guide to reading a Korean skincare label from back to front — the ten items Korean law puts on every pack, the Hangul words for toner, skin, essence, serum, ampoule, lotion and cream, what 기능성화장품 functional seals mean, how to read 제조 (MFG), 사용기한 (EXP) and the open-jar PAO symbol, SPF and PA grades with 내수성 water resistance, refill and gift-set wording, the 전성분 order and fragrance allergens, sensitive-skin Hangul terms and two checklists.',
      image: 'images/korean-label-guide-cover-cosmetic-shelf.webp',
      imageAlt: 'A hand reaching for a dark blue cosmetic tube marked 50 on a round marble display of skincare bottles and jars on a wooden shelf',
      date: '2027-01-01T15:00:00+09:00',
      displayDate: '1 January 2027',
      readTime: '15 min read'
    },
    {
      slug: 'korean-exfoliating-acids-aha-bha-pha-lha-guide.html',
      category: 'ingredients',
      categoryLabel: 'Ingredients',
      kicker: 'The acid edit',
      title: 'AHA, BHA, PHA & LHA in Korean Skincare: Exfoliating Acids, pH, Formats & Safe Pairing',
      shortTitle: 'AHA, BHA, PHA & LHA in Korean skincare: exfoliating acids, pH & safe pairing',
      excerpt: 'Four exfoliating-acid families compared — molecule size, water or oil solubility, representative ingredients and typical Korean ranges — plus the pH and free-acid question, how Korean and Western concentration rules differ, formats from toner pads to wash-off masks and cleansers, a skin-type frequency grid, safe pairings, over-exfoliation signs, a 14-day first-acid plan and two checklists.',
      image: 'images/exfoliating-acids-cover-face-scrub.webp',
      imageAlt: 'Two open tubs of a beige exfoliating face scrub, one with a small white spatula resting in it, on a dark slate surface',
      date: '2026-12-31T15:00:00+09:00',
      displayDate: '31 December 2026',
      readTime: '22 min read'
    },
    {
      slug: 'am-vs-pm-korean-skincare-routine-guide.html',
      category: 'routines',
      categoryLabel: 'Routines',
      kicker: 'The AM/PM edit',
      title: 'AM vs. PM Korean Skincare Routine: Morning Protection, Evening Repair & Active Timing',
      shortTitle: 'AM vs. PM Korean skincare routine: protection, repair & active timing',
      excerpt: 'The two halves of a Korean routine — what morning protection and evening repair each need, when to skip the morning cleanser, when double cleansing is worth it, an active-ingredient timetable for vitamin C, niacinamide, BHA, AHA, retinoids and peptides, skin-type adjustments, a 3-minute morning, a minimal night and two checklists.',
      image: 'images/am-pm-routine-cover-morning-curtains.webp',
      imageAlt: 'Afternoon sun glowing through a half-drawn linen curtain above a warm-toned wall',
      date: '2026-12-30T15:00:00+09:00',
      displayDate: '30 December 2026',
      readTime: '15 min read'
    },
    {
      slug: 'winter-to-spring-korean-skincare-transition-guide.html',
      category: 'seasonal',
      categoryLabel: 'Seasonal',
      kicker: 'The spring edit',
      title: 'Winter-to-Spring Korean Skincare Transition Guide: Adjusting Layers, Humidity Shifts & Fine-Dust Prep',
      shortTitle: 'Winter-to-spring Korean skincare: layers, humidity & fine dust',
      excerpt: 'How to move a Korean routine from winter occlusives to lighter spring layers in Seoul — February-to-April temperature and humidity norms, a layer-swap timeline, a temperature–humidity texture matrix, cleansing balance, the March–May yellow-dust season, a spring sunscreen plan, two checklists and a 14-day traveller plan.',
      image: 'images/seoul-forest-cherry-blossom-cover.webp',
      imageAlt: 'Cherry blossom branches in full bloom against a pale spring sky in Seoul Forest, Seoul',
      date: '2026-12-29T15:00:00+09:00',
      displayDate: '29 December 2026',
      readTime: '18 min read'
    },
    {
      slug: 'seoul-kbeauty-neighborhoods-myeongdong-seongsu-hongdae-guide.html',
      category: 'shopping',
      categoryLabel: 'Shopping',
      kicker: 'The neighbourhood edit',
      title: 'Where to Shop K-Beauty in Seoul Beyond Olive Young: Myeongdong, Seongsu, Hongdae & Garosugil',
      shortTitle: 'Seoul K-beauty shopping neighbourhoods beyond Olive Young',
      excerpt: 'A district-by-district guide to K-beauty shopping in Seoul beyond Olive Young — Myeongdong flagships and instant refunds, Seongsu pop-ups and concept stores, Hongdae and Yeonnam make-up hunting, Garosu-gil fragrance flagships, pharmacies, hanbang herbs and department-store beauty halls, with 2026 tax-refund rules, three routes and two checklists.',
      image: 'images/kbeauty-neighborhoods-cover-myeongdong-night.webp',
      imageAlt: 'A lit Myeongdong street at night in Seoul, with a decorated department-store facade and the Lotte Young Plaza sign glowing beside the road',
      date: '2026-12-28T15:00:00+09:00',
      displayDate: '28 December 2026',
      readTime: '16 min read'
    },
    {
      slug: 'korean-moisturizer-ingredients-ceramides-panthenol-guide.html',
      category: 'ingredients',
      categoryLabel: 'Ingredients',
      kicker: 'The moisture edit',
      title: 'Korean Moisturizer Ingredients Explained: Humectants, Emollients, Occlusives & Soothing Actives',
      shortTitle: 'Korean moisturiser ingredients: the three layers explained',
      excerpt: 'How a Korean moisturiser works in three layers — humectants, emollients and occlusives — plus panthenol, beta-glucan, ceramides NP/EOP/AP and madecassoside, layering rules for acids and retinol, and vitamin C derivatives compared.',
      image: 'images/moisturizer-cover-pink-jar-powder.webp',
      imageAlt: 'An open jar of pink moisturiser beside a white spoon holding pink powder and a second jar with a mirror-bright lid on a pale pink surface',
      date: '2026-12-27T15:00:00+09:00',
      displayDate: '27 December 2026',
      readTime: '20 min read'
    },
    {
      slug: 'korean-skincare-layering-toner-pads-travel-routine.html',
      category: 'routines',
      categoryLabel: 'Routines',
      kicker: 'The layering edit',
      title: 'Korean Skincare Layering Guide: Thin-to-Thick Order, 7-Skin Method & Flight-Ready Travel Routines',
      shortTitle: 'Korean skincare layering: order, 7-skin & travel routine',
      excerpt: 'The layering order behind Korean skincare — water before oil, pH and viscosity, how to use toner pads, a realistic 7-skin method, AM vs PM stacks, and a 100 ml flight-ready travel routine.',
      image: 'images/korean-skincare-products-flatlay.webp',
      imageAlt: 'A flat lay of Korean skincare products on a white background: cream tubes, a bottle of skin barrier calming lotion, a dropper bottle and cream jars',
      date: '2026-12-26T15:00:00+09:00',
      displayDate: '26 December 2026',
      readTime: '14 min read'
    },
    {
      slug: 'winter-korean-skincare-barrier-guide.html',
      category: 'seasonal',
      categoryLabel: 'Seasonal',
      kicker: 'The winter edit',
      title: 'Winter Korean Skincare Guide: Cold Wind, Heated Rooms & Barrier-First Layering',
      shortTitle: 'Winter Korean skincare: cold wind & heated rooms',
      excerpt: 'How to adjust a Korean routine for winter: a gentler cleanse and lukewarm water, thin hydrating layers, an occlusive seal, slower actives, winter sunscreen, and humidity rules for heated Korean rooms.',
      image: 'images/seoul-snow-street-apgujeong.webp',
      imageAlt: 'Snow falling on a residential street in Apgujeong, Seoul, as a person in a winter coat sweeps the sidewalk beside snow-covered trees',
      date: '2026-12-25T15:00:00+09:00',
      displayDate: '25 December 2026',
      readTime: '13 min read'
    },
    {
      slug: 'olive-young-korea-shopping-tax-refund-guide.html',
      category: 'shopping',
      categoryLabel: 'Shopping',
      kicker: 'The Olive Young edit',
      title: 'Olive Young Korea Shopping Guide: Instant Tax Refunds, Best Flagships & What to Check',
      shortTitle: 'Olive Young shopping & tax refund guide',
      excerpt: 'How instant tax refunds work at Olive Young — the ₩15,000 minimum, the physical-passport rule, the best Seoul flagships, what to check on 1+1 sets and expiry dates, and how to pack liquids for the flight home.',
      image: 'images/myeongdong-shopping-street.webp',
      imageAlt: 'A busy lane in Myeongdong, Seoul, lined with stacked signs for Korean skincare and cosmetics shops',
      date: '2026-12-24T15:00:00+09:00',
      displayDate: '24 December 2026',
      readTime: '12 min read'
    },
    {
      slug: 'reading-korean-skincare-ingredients-guide.html',
      category: 'ingredients',
      categoryLabel: 'Ingredients',
      kicker: 'Ingredient decoder',
      title: 'How to Read Korean Skincare Ingredients: A Practical Guide to Niacinamide, Centella, Snail Mucin & Retinol',
      shortTitle: 'How to read Korean skincare ingredients',
      excerpt: 'What the first five lines of a Korean ingredient list really tell you, how niacinamide, centella, snail mucin and retinol differ, which layers to pair and which to keep apart, and how to patch test without guessing.',
      image: 'images/ingredients-cover-green-oil.webp',
      imageAlt: 'A small glass bottle of golden oil beside a sliced kiwi and a curling vine on a pale linen cloth',
      date: '2026-12-23T15:00:00+09:00',
      displayDate: '23 December 2026',
      readTime: '12 min read'
    },
    {
      slug: 'simple-4-step-korean-skincare-routine.html',
      category: 'routines',
      categoryLabel: 'Routines',
      kicker: 'The 4-step routine',
      title: 'The 4-Step Korean Skincare Routine: What You Actually Need (and What to Skip)',
      shortTitle: 'The 4-step Korean skincare routine',
      excerpt: 'Cleanse, hydrate, treat, protect — the four steps that carry a Korean routine, how to build them for oily, dry, combination and sensitive skin, and the ten-step habits worth leaving out.',
      image: 'images/routine-cover-soap-towel.webp',
      imageAlt: 'A natural bar of soap and a wooden brush resting on soft white linen beside a bath sponge',
      date: '2026-12-23T09:00:00+09:00',
      displayDate: '23 December 2026',
      readTime: '12 min read'
    }
  ];

  var PAGES = [
    { title: 'About Seoul Skin Edit and our editorial policy', categoryLabel: 'About', url: 'about.html', excerpt: 'Who writes this, how we choose topics, what we will not do.' },
    { title: 'Contact the editors', categoryLabel: 'Contact', url: 'contact.html', excerpt: 'Corrections, questions, press and partnerships.' },
    { title: 'Privacy policy, cookies and advertising', categoryLabel: 'Legal', url: 'privacy.html', excerpt: 'How we handle data and advertising cookies.' }
  ];

  var root = document.body.getAttribute('data-root') || '';

  /* ---------- Seoul clock ---------- */
  var clocks = document.querySelectorAll('[data-clock]');
  function tickClock() {
    if (!clocks.length) return;
    var now = new Date();
    var time;
    try {
      time = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Seoul',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(now);
    } catch (e) {
      time = now.toTimeString().slice(0, 5);
    }
    clocks.forEach(function (el) {
      var isFooter = el.classList.contains('foot__clock');
      el.textContent = (isFooter ? 'Seoul ' : '') + time + ' KST';
    });
  }
  tickClock();
  setInterval(tickClock, 30000);

  /* ---------- Sticky header ---------- */
  var head = document.getElementById('siteHead');
  if (head) {
    var onScroll = function () {
      head.classList.toggle('is-stuck', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Helpers ---------- */
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function articleUrl(item) {
    return root + 'articles/' + item.slug;
  }

  function byNewest(a, b) {
    return new Date(b.date) - new Date(a.date);
  }

  /* ---------- Topic counts & guide counts ---------- */
  document.querySelectorAll('[data-topic-count]').forEach(function (el) {
    var cat = el.getAttribute('data-topic-count');
    var n = SITE_ARTICLES.filter(function (a) { return a.category === cat; }).length;
    el.textContent = n < 10 ? '0' + n : String(n);
  });
  document.querySelectorAll('[data-guide-count]').forEach(function (el) {
    var n = SITE_ARTICLES.length;
    var words = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty'];
    el.textContent = n < words.length ? words[n] : String(n);
  });

  /* ---------- "Latest guides" lists (data-latest-list) ---------- */
  document.querySelectorAll('[data-latest-list]').forEach(function (list) {
    var limit = parseInt(list.getAttribute('data-limit') || '3', 10);
    var current = (window.location.pathname.split('/').pop() || '').toLowerCase();
    var items = SITE_ARTICLES.slice().sort(byNewest).filter(function (a) {
      return a.slug.toLowerCase() !== current;
    });
    if (!items.length) items = SITE_ARTICLES.slice().sort(byNewest);
    items = items.slice(0, limit);
    list.innerHTML = items.map(function (item, i) {
      var num = (i + 1) < 10 ? '0' + (i + 1) : String(i + 1);
      return '<li><span>' + num + '</span><a href="' + articleUrl(item) + '">' +
        escapeHtml(item.shortTitle || item.title) + '</a></li>';
    }).join('');
  });

  /* ---------- Auto-filled related grid (data-related-auto) ----------
     Same-category guides come first, then the newest remaining guides,
     never the article being read, up to data-limit (default 3). */
  document.querySelectorAll('[data-related-auto]').forEach(function (grid) {
    var limit = parseInt(grid.getAttribute('data-limit') || '3', 10);
    var current = (grid.getAttribute('data-current') || window.location.pathname.split('/').pop() || '').toLowerCase();
    var cat = (grid.getAttribute('data-category') || '').toLowerCase();

    var pool = SITE_ARTICLES.slice().filter(function (a) {
      return a.slug.toLowerCase() !== current;
    });
    var same = pool.filter(function (a) { return a.category === cat; }).sort(byNewest);
    var rest = pool.filter(function (a) { return a.category !== cat; }).sort(byNewest);
    var picked = same.concat(rest).slice(0, limit);

    if (!picked.length) {
      grid.innerHTML = '<p class="related__empty">New guides are on the way — browse every topic from the <a href="' + root + 'index.html#notes">index</a>.</p>';
      return;
    }
    grid.innerHTML = picked.map(function (item) {
      return '<article class="note-card">' +
        '<a href="' + articleUrl(item) + '">' +
          '<div class="note-card__media">' +
            '<img src="' + root + escapeHtml(item.image) + '" alt="' + escapeHtml(item.imageAlt) + '" width="1600" height="1067" loading="lazy">' +
            '<span class="note-card__tag">' + escapeHtml(item.categoryLabel) + '</span>' +
          '</div>' +
          '<div class="note-card__body">' +
            '<span class="meta">' + escapeHtml(item.displayDate) + ' · ' + escapeHtml(item.readTime) + '</span>' +
            '<h3>' + escapeHtml(item.title) + '</h3>' +
          '</div>' +
        '</a>' +
      '</article>';
    }).join('');
  });

  /* ---------- Overlay, search and menu ---------- */
  var overlay = document.querySelector('[data-overlay]');
  var searchPanel = document.getElementById('searchPanel');
  var menuPanel = document.getElementById('menuPanel');
  var searchInput = document.getElementById('searchInput');
  var searchResults = document.getElementById('searchResults');

  var searchIndex = SITE_ARTICLES.map(function (a) {
    return {
      title: a.title,
      category: a.categoryLabel,
      url: articleUrl(a),
      excerpt: a.excerpt
    };
  }).concat(PAGES.map(function (p) {
    return { title: p.title, category: p.categoryLabel, url: root + p.url, excerpt: p.excerpt };
  }));

  function lockBody(locked) {
    document.body.classList.toggle('is-locked', locked);
  }

  function closeAll() {
    if (searchPanel) {
      searchPanel.classList.remove('is-open');
      searchPanel.setAttribute('aria-hidden', 'true');
    }
    if (menuPanel) {
      menuPanel.classList.remove('is-open');
      menuPanel.setAttribute('aria-hidden', 'true');
    }
    if (overlay) overlay.classList.remove('is-open');
    var menuBtn = document.querySelector('[data-menu-open]');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    lockBody(false);
  }

  function openSearch() {
    if (!searchPanel) return;
    closeAll();
    searchPanel.classList.add('is-open');
    searchPanel.setAttribute('aria-hidden', 'false');
    if (overlay) overlay.classList.add('is-open');
    lockBody(true);
    renderResults('');
    window.setTimeout(function () { if (searchInput) searchInput.focus(); }, 260);
  }

  function openMenu() {
    if (!menuPanel) return;
    closeAll();
    menuPanel.classList.add('is-open');
    menuPanel.setAttribute('aria-hidden', 'false');
    if (overlay) overlay.classList.add('is-open');
    lockBody(true);
    var menuBtn = document.querySelector('[data-menu-open]');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
  }

  function renderResults(query) {
    if (!searchResults) return;
    var q = (query || '').trim().toLowerCase();
    var matches = searchIndex.filter(function (item) {
      if (!q) return true;
      return (item.title + ' ' + item.category + ' ' + item.excerpt).toLowerCase().indexOf(q) !== -1;
    });
    if (!matches.length) {
      searchResults.innerHTML = '<p class="search-empty">Nothing for “' + escapeHtml(query) + '” yet. Try “routine”, “niacinamide”, “retinol” or “sunscreen”.</p>';
      return;
    }
    searchResults.innerHTML = matches.map(function (item) {
      return '<div class="search-result"><a href="' + item.url + '">' +
        '<h4>' + escapeHtml(item.title) + '</h4>' +
        '<p>' + escapeHtml(item.excerpt) + '</p>' +
        '<span>' + escapeHtml(item.category) + '</span>' +
        '</a></div>';
    }).join('');
  }

  document.querySelectorAll('[data-search-open]').forEach(function (btn) {
    btn.addEventListener('click', openSearch);
  });
  document.querySelectorAll('[data-search-close]').forEach(function (btn) {
    btn.addEventListener('click', closeAll);
  });
  document.querySelectorAll('[data-menu-open]').forEach(function (btn) {
    btn.addEventListener('click', openMenu);
  });
  document.querySelectorAll('[data-menu-close]').forEach(function (btn) {
    btn.addEventListener('click', closeAll);
  });
  if (overlay) overlay.addEventListener('click', closeAll);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll();
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) {
      e.preventDefault();
      openSearch();
    }
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () { renderResults(this.value); });
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var first = searchResults && searchResults.querySelector('a');
        if (first) window.location.href = first.getAttribute('href');
      }
    });
    renderResults('');
  }

  /* ---------- Category filter: tabs, ?cat= links and the header menu ---------- */
  var FILTERS = ['all', 'routines', 'ingredients', 'shopping', 'seasonal'];
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab[data-filter]'));
  var notesGrid = document.getElementById('notesGrid');
  var noteCards = Array.prototype.slice.call(document.querySelectorAll('#notesGrid [data-category]'));
  var notesSection = document.getElementById('notes');

  function samePage(pathname) {
    var norm = function (p) {
      p = String(p || '').replace(/\/index\.html$/, '/');
      return p === '' ? '/' : p;
    };
    return norm(pathname) === norm(window.location.pathname);
  }

  function setFilter(filter, updateUrl) {
    if (FILTERS.indexOf(filter) === -1) filter = 'all';
    if (!tabs.length) return;
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-filter') === filter;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var shown = 0;
    noteCards.forEach(function (card) {
      var match = filter === 'all' || card.getAttribute('data-category') === filter;
      card.hidden = !match;
      if (match) shown++;
    });
    if (notesGrid) {
      var empty = notesGrid.querySelector('.empty-state');
      if (!shown) {
        if (!empty) {
          empty = document.createElement('p');
          empty.className = 'empty-state';
          empty.textContent = 'New guides in this section are on the way — the editors are working on them now.';
          notesGrid.appendChild(empty);
        }
      } else if (empty && empty.parentNode) {
        empty.parentNode.removeChild(empty);
      }
    }
    if (updateUrl && window.history && history.replaceState) {
      var url = window.location.pathname +
        (filter === 'all' ? '' : '?cat=' + filter) + (window.location.hash || '');
      try { history.replaceState(null, '', url); } catch (e) {}
    }
  }

  function scrollToNotes() {
    if (!notesSection) return;
    var offset = notesSection.getBoundingClientRect().top + window.pageYOffset -
      (head ? head.offsetHeight : 0) - 10;
    window.scrollTo({ top: Math.max(0, offset), behavior: 'smooth' });
  }

  if (tabs.length) {
    var initialCat = '';
    try {
      initialCat = (new URLSearchParams(window.location.search).get('cat') || '').toLowerCase();
    } catch (e) {
      initialCat = '';
    }
    if (initialCat) setFilter(initialCat, false);

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        setFilter(tab.getAttribute('data-filter'), true);
      });
    });

    /* Header and mobile-menu topic links point at index.html?cat=…#notes.
       On the homepage, switch the filter in place instead of reloading. */
    document.addEventListener('click', function (e) {
      var node = e.target;
      while (node && node !== document && node.tagName !== 'A') node = node.parentNode;
      if (!node || node.tagName !== 'A') return;
      var href = node.getAttribute('href') || '';
      if (href.indexOf('cat=') === -1) return;
      var url;
      try {
        url = new URL(href, window.location.href);
      } catch (err) {
        return;
      }
      if (!samePage(url.pathname)) return;
      var cat = (url.searchParams.get('cat') || '').toLowerCase();
      if (!cat) return;
      e.preventDefault();
      closeAll();
      setFilter(cat, false);
      if (url.hash === '#notes' || !url.hash) scrollToNotes();
      if (window.history && history.replaceState) {
        try {
          history.replaceState(null, '', window.location.pathname + '?cat=' + cat + '#notes');
        } catch (err2) {}
      }
    });
  }

  /* ---------- Reading progress ---------- */
  var progress = document.querySelector('.progress');
  if (progress) {
    var updateProgress = function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
  }

  /* ---------- Table of contents highlight ---------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  if (tocLinks.length) {
    var targets = tocLinks.map(function (link) {
      return document.getElementById(link.getAttribute('href').slice(1));
    }).filter(Boolean);

    if (targets.length && 'IntersectionObserver' in window) {
      var tocObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          tocLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
          });
        });
      }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });
      targets.forEach(function (t) { tocObserver.observe(t); });
    }
  }

  /* ---------- Share buttons ---------- */
  document.querySelectorAll('[data-share]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var type = btn.getAttribute('data-share');
      var url = window.location.href;
      var title = document.title;
      if (type === 'copy') {
        var done = function () {
          var original = btn.getAttribute('aria-label');
          btn.setAttribute('aria-label', 'Link copied');
          btn.classList.add('is-copied');
          window.setTimeout(function () {
            btn.setAttribute('aria-label', original);
            btn.classList.remove('is-copied');
          }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done, done);
        } else {
          var tmp = document.createElement('textarea');
          tmp.value = url;
          document.body.appendChild(tmp);
          tmp.select();
          try { document.execCommand('copy'); } catch (e) {}
          document.body.removeChild(tmp);
          done();
        }
      } else if (type === 'x') {
        window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(title) + '&url=' + encodeURIComponent(url), '_blank', 'noopener');
      } else if (type === 'facebook') {
        window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url), '_blank', 'noopener');
      } else if (type === 'email') {
        window.location.href = 'mailto:?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(url);
      }
    });
  });

  /* ---------- Contact form (composes an email) ---------- */
  var contactForm = document.querySelector('[data-contact]');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = contactForm.querySelector('.form-status');
      var name = (contactForm.querySelector('[name="name"]') || {}).value || '';
      var email = (contactForm.querySelector('[name="email"]') || {}).value || '';
      var topic = (contactForm.querySelector('[name="topic"]') || {}).value || 'General';
      var message = (contactForm.querySelector('[name="message"]') || {}).value || '';
      if (!name.trim() || !message.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
        if (status) {
          status.textContent = 'Please add your name, a valid email and a message.';
          status.classList.add('is-error');
        }
        return;
      }
      var body = 'Name: ' + name + '\nEmail: ' + email + '\nTopic: ' + topic + '\n\n' + message;
      window.location.href = 'mailto:hello@seoulskinedit.com?subject=' +
        encodeURIComponent('[Seoul Skin Edit] ' + topic) + '&body=' + encodeURIComponent(body);
      if (status) {
        status.classList.remove('is-error');
        status.textContent = 'Your email app should open with the message ready — press send and it reaches us.';
      }
    });
  }
})();
