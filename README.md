# Seoul Skin Edit — The Korean Beauty Edit

An independent English-language editorial magazine about Korean skincare, routines & shopping. Static HTML, CSS and vanilla JS — no build step, no framework, no backend. Ready for GitHub Pages, Cloudflare Pages or any static host.

**Status: local preview only (pre-launch).** The site is deliberately **not indexed**: every HTML page carries `<meta name="robots" content="noindex, nofollow">` and `robots.txt` is `Disallow: /`. Nothing has been pushed to GitHub and no domain is attached. The site is a content reserve for a second English property, to get its own `.com` domain only after the first site (`seoullocaledit.com`) proves out AdSense approval and revenue.

---

## Structure

```
kbeauty-local-edit/
├── index.html                     Homepage — editorial hero, filter tabs, article cards, Editor's pick, the four steps, Topic Explorer
├── about.html                     About + editorial policy + disclaimers
├── contact.html                   Contact form (composes an email via mailto) + work-with-us
├── privacy.html                   Privacy policy incl. Google AdSense / cookies disclosure (#cookies)
├── terms.html                     Terms of use (informational only, not medical advice)
├── 404.html                       Not-found page
├── articles/
│   ├── simple-4-step-korean-skincare-routine.html          (Routines, ~2,700 words)
│   ├── reading-korean-skincare-ingredients-guide.html      (Ingredients, ~2,700 words)
│   ├── olive-young-korea-shopping-tax-refund-guide.html    (Shopping, ~2,700 words)
│   ├── winter-korean-skincare-barrier-guide.html           (Seasonal, ~3,900 words)
│   ├── korean-skincare-layering-toner-pads-travel-routine.html (Routines, ~4,700 words)
│   ├── korean-moisturizer-ingredients-ceramides-panthenol-guide.html (Ingredients, ~6,900 words)
│   ├── seoul-kbeauty-neighborhoods-myeongdong-seongsu-hongdae-guide.html (Shopping, ~5,200 words)
│   ├── winter-to-spring-korean-skincare-transition-guide.html (Seasonal, ~6,300 words)
│   ├── am-vs-pm-korean-skincare-routine-guide.html (Routines, ~5,500 words)
│   ├── korean-exfoliating-acids-aha-bha-pha-lha-guide.html (Ingredients, ~7,700 words)
│   ├── how-to-read-korean-skincare-labels-guide.html (Shopping, ~6,050 words)
│   └── korean-monsoon-jangma-humid-summer-skincare-guide.html (Seasonal, ~5,700 words)
├── assets/
│   ├── style.css                  Design system (porcelain / charcoal / terracotta / sage; Cormorant Garamond + Inter)
│   ├── main.js                    SITE_ARTICLES data → search, topic counts, latest list, auto related articles; filters, menu, TOC, share, contact form, Seoul clock
│   └── favicon.svg
├── images/                        100 photos (WebP, 1600 px wide; StockSnap CC0 + Wikimedia Commons + Pexels) + SOURCES.md (photographer + source page per file)
├── robots.txt                     Disallow: / (pre-launch)
├── ads.txt                        Placeholder — see "Before you publish"
├── sitemap.xml                    Dormant until launch
└── README.md
```

## Run locally

```bash
cd sites/kbeauty-local-edit
python3 -m http.server 8000
# open http://localhost:8000
```

No build step. Editing HTML/CSS/JS is enough.

---

## Pre-launch noindex setup (KEEP UNTIL DOMAIN IS ATTACHED)

The site must stay invisible to search engines while it is only a local/staging build:

1. **Every HTML page** (`index.html`, `about.html`, `contact.html`, `privacy.html`, `terms.html`, `404.html`, all files in `articles/`) has this tag right after the viewport meta:
   ```html
   <meta name="robots" content="noindex, nofollow">
   ```
2. **robots.txt** contains `User-agent: *` / `Disallow: /`.
3. **ads.txt** is a commented placeholder (no live ad serving).
4. **sitemap.xml** exists but is dormant; do not submit it to Search Console yet.
5. **Canonical / Open Graph / JSON-LD URLs** all point at the placeholder host `https://seoulskinedit.com` (marked with `SITE_URL` comments in each file's head). They are harmless while noindexed and make the launch switch a one-line find-and-replace.

### Launch checklist — when the `.com` domain is connected

- [ ] Buy/attach the domain and configure HTTPS (GitHub Pages / Cloudflare Pages custom domain).
- [ ] **Remove `noindex`**: delete the line `<meta name="robots" content="noindex, nofollow">` from every HTML file (18 files: root × 6 + articles × 12). Quick check: `grep -rl 'noindex' --include='*.html' .` must return nothing.
- [ ] **Open robots.txt**: replace the `User-agent: * / Disallow: /` block with `User-agent: *` / `Allow: /` (keep the comment).
- [ ] **Set SITE_URL**: replace every `https://seoulskinedit.com` with the live domain in `canonical`, `og:url`, `og:image`, `twitter:image`, `<meta property="article:...">` and all JSON-LD blocks (`index.html`, both articles, `about.html`, `contact.html`, `privacy.html`, `terms.html`, `sitemap.xml`). `grep -rl 'seoulskinedit.com' .` lists every file.
- [ ] **AdSense**: paste the AdSense loader into `<head>` of each page; add `<meta name="google-adsense-account" content="ca-pub-…">`. Replace each `.ad-slot` placeholder span (home band + article rail) with the real `<ins class="adsbygoogle">` unit — or delete the placeholder if you prefer no ads at launch. Add the publisher line from AdSense to `ads.txt` in the form `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`.
- [ ] **Consent banner** (EEA/UK readers): add a CMP (e.g. Google-certified consent tool) before enabling personalised ads — `privacy.html#cookies` already promises this.
- [ ] **Search Console**: verify the domain, submit `sitemap.xml`, request indexing for the homepage and both guides.
- [ ] **Analytics (optional)**: add GA4 `gtag.js` to `<head>` if wanted; update the "Analytics" section of `privacy.html`.
- [ ] **Contact email**: `hello@seoulskinedit.com` currently appears in `contact.html`, `about.html`, `main.js` (mailto compose) and JSON-LD. Create the mailbox or change the address everywhere (`grep -rn 'hello@seoulskinedit.com' .`).
- [ ] **OG image**: OG tags currently use the hero/cover WebP; for best link previews add a 1200×630 JPG and point `og:image` at it.
- [ ] **Test after launch**: Settings → "Test live URL" or fetch as Google; confirm `noindex` is gone from the served HTML.

---

## Publishing a new guide (how the automatic linking works)

1. Add `articles/<slug>.html` (copy the head/header/footer from an existing article; keep `data-root="../"`, the noindex tag and the `SITE_URL` placeholder comment).
2. Add one entry to **`SITE_ARTICLES`** at the top of `assets/main.js`:
   ```js
   {
     slug: 'new-guide.html',
     category: 'shopping',            // routines | ingredients | shopping | seasonal
     categoryLabel: 'Shopping',
     kicker: 'Short kicker',
     title: 'Full article title',
     shortTitle: 'Short title for lists',
     excerpt: 'One or two sentences for search and cards.',
     image: 'images/your-image.webp',
     imageAlt: 'Describe the photo',
     date: '2026-12-30T09:00:00+09:00',
     displayDate: '30 December 2026',
     readTime: '10 min read'
   }
   ```
3. Add a card to the homepage `#notesGrid` in `index.html` (with `data-category="shopping"` etc.) and, if you want it in the hero/feature blocks, update those manually.

What updates **automatically** without touching older articles:
- The **"Keep reading" related grid** at the foot of every article (`data-related-auto`) — same-category first, then newest, excluding the current page, up to 3.
- **Search** results and topic counts (`data-topic-count`) and the Latest guides lists (`data-latest-list`) and guide count words (`data-guide-count`).
- The homepage filter tabs work off `data-category` on `#notesGrid` cards; header/mobile menu links use `index.html?cat=<category>#notes`. Available categories: `routines`, `ingredients`, `shopping`, `seasonal`. An empty category shows a friendly "on the way" message.

There is **no newsletter form** (front-end-only subscribe forms that trick readers are deliberately omitted) and **no comment section** (spam / ad-click dilution risk).

---

## Design notes

- **Palette:** porcelain `#FAF8F5`, paper `#FFFFFF`, sand `#F2ECE3`, ink `#1F1D1B`, terracotta `#9B6B5A`, sage `#6F7D6E` — a warm, light magazine tone (deliberately different from the dark travel site).
- **Type:** Cormorant Garamond (display serif + italics) with Inter (UI/body), Google Fonts with `display=swap` and system fallbacks.
- **Layout:** two-column editorial hero with an "In this issue" card, premise strip, filterable 2-up article grid, Editor's pick feature, four-step ritual band, ad band (reserved), Topic Explorer; sticky article rail with TOC highlight, reserved ad slot and reading cards; mobile 390 px layout with slide-in menu and in-page TOC.
- **Performance:** WebP images 18–344 KB, lazy loading below the fold, no JS libraries, inline SVG icons, CSS-only animations.
- **Accessibility:** skip link, focus-visible outlines, aria labels, `prefers-reduced-motion`, semantic landmarks, alt text on every image.
- **SEO / AdSense readiness:** unique titles/descriptions, canonical, Open Graph/Twitter cards, Article + BreadcrumbList + FAQPage + WebSite/Organization JSON-LD, clean ad-slot whitespace, privacy/cookies, terms, about, contact, 404, ads.txt, sitemap, robots.
- **Content guardrails:** every guide says it is general skincare information, not medical advice (YMYL); no sponsored claims; footers state the site is independent and not affiliated with Olive Young or any cosmetics brand.

## Photos

All 100 images are free photos: 22 CC0 photos from StockSnap.io; 7 travel/location photos added for the Olive Young shopping guide (4 from Wikimedia Commons under CC0, public domain or CC BY 2.0; 3 CC0 from StockSnap.io); 7 winter photos added for the winter skincare guide (4 CC0 from StockSnap.io; 3 from Wikimedia Commons under CC BY 2.0, CC BY 3.0 and CC BY 4.0); 8 layering/travel photos added for the layering guide (5 from Wikimedia Commons — 1 CC0 and 4 CC BY 2.0 — plus 3 CC0 from StockSnap.io); 8 moisturiser-ingredient photos added for the moisture guide (all from Wikimedia Commons — 2 CC0, 1 public domain, 3 CC BY 2.0 and 2 CC BY 4.0); 8 K-beauty neighbourhood photos added for the neighbourhood shopping guide (all from Wikimedia Commons — 4 CC0, 1 KOGL Type 1, 1 CC BY 2.0 and 2 CC BY 4.0); and 8 spring-transition photos added for the winter-to-spring guide (all from Wikimedia Commons — 3 CC0, 3 CC BY 2.0 and 2 CC BY 3.0). 8 AM/PM routine photos added for the AM vs. PM guide (7 from Wikimedia Commons — 1 CC0 and 6 CC BY 2.0 — plus 1 CC0 from StockSnap.io); and 8 exfoliating-acids photos added for the AHA/BHA/PHA/LHA guide (all from Wikimedia Commons — 4 CC BY 2.0, 1 CC BY 3.0, 1 CC BY 4.0 and 2 public domain); and 8 label-reading photos added for the Korean skincare labels guide (6 from Wikimedia Commons — 2 CC BY 2.0, 1 CC BY 4.0 and 3 public domain, including the public-domain PAO symbol rendered as an icon — plus 2 CC0 from StockSnap.io); and 8 monsoon/humid-summer photos added for the jangma guide (7 from Wikimedia Commons — 6 CC BY 2.0 and 1 CC0 — plus 1 from Pexels under the Pexels License). Each was downloaded at full resolution and converted to WebP (long edge 1600 px; portraits 1200 px). No logos, brand close-ups or close-up faces. Photographer credits and licences are in the captions and in [`images/SOURCES.md`](images/SOURCES.md).

## Tested

Local render (Playwright/Chromium) at 1280×900 and 390×844: all internal links, category tabs and `?cat=` deep links, search, related-articles auto-fill, latest list, topic counts, mobile menu, contact form validation, no console errors, no horizontal overflow, all images `naturalWidth > 0`, `noindex` present on every page. Preview captures: `downloads/kbeauty-site-home-preview.png` and `downloads/kbeauty-site-article-preview.png`.
