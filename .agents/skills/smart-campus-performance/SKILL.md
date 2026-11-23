---
name: smart-campus-performance
description: >-
  Web performance optimization skill for Smart Campus Connect. Use this skill
  when optimizing page load speed, reducing file sizes, improving Core Web Vitals
  (LCP, INP, CLS), implementing lazy loading, optimizing images, or analyzing
  performance bottlenecks. Focuses on lightweight, fast-loading pages for students
  on mobile networks.
---

# Smart Campus Connect – Web Performance Optimization Skill

## Performance Targets
| Metric | Target | Tool |
|---|---|---|
| Lighthouse Performance | ≥ 90 | Chrome DevTools |
| LCP (Largest Contentful Paint) | < 2.5s | web.dev/measure |
| INP (Interaction to Next Paint) | < 200ms | Chrome DevTools |
| CLS (Cumulative Layout Shift) | < 0.1 | Chrome DevTools |
| First Load JS | < 50 KB | Manual check |
| Total page size (HTML+CSS+JS) | < 300 KB | Network tab |
| Total with images | < 1 MB | Network tab |

## HTML Performance

### Critical Resource Hints
```html
<head>
  <!-- Preconnect for external fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

  <!-- Preload LCP hero image -->
  <link rel="preload" as="image" href="images/hero.webp" fetchpriority="high">

  <!-- Preload critical font -->
  <link rel="preload" as="font" href="fonts/inter-variable.woff2"
        type="font/woff2" crossorigin>

  <!-- Critical CSS inline (< 14KB) -->
  <style>/* only above-the-fold styles */</style>

  <!-- Non-critical CSS deferred -->
  <link rel="preload" href="css/non-critical.css" as="style"
        onload="this.onload=null;this.rel='stylesheet'">
  <noscript><link rel="stylesheet" href="css/non-critical.css"></noscript>
</head>

<!-- Scripts at end of body with defer -->
<script src="js/main.js" defer></script>
```

### Avoid Render-Blocking Resources
```html
<!-- ✅ GOOD: defer all scripts -->
<script src="js/app.js" defer></script>
<script type="module" src="js/module.js"></script>

<!-- ❌ BAD: blocks parsing -->
<script src="js/app.js"></script>
```

## CSS Performance

### Critical CSS Strategy
- Inline styles for above-the-fold content (< 14KB)
- Use `content-visibility: auto` for off-screen sections
- Avoid `@import` in CSS (causes sequential loading)

```css
/* Defer rendering of off-screen sections */
.below-fold {
  content-visibility: auto;
  contain-intrinsic-size: 0 500px; /* estimated height */
}

/* Avoid expensive CSS */
/* ❌ */ .item { box-shadow: 0 0 50px rgba(0,0,0,0.5); filter: blur(10px); }
/* ✅ */ .item { box-shadow: var(--shadow-sm); }

/* Use CSS animations over JS animations (runs on compositor) */
.animated {
  transform: translateY(0);
  transition: transform var(--transition-base);
  will-change: transform; /* only add when animation is imminent */
}
```

### Reduce CSS File Size
1. Remove unused CSS selectors
2. Use CSS custom properties instead of repeating values
3. Combine related selectors
4. No duplicate rules

## Image Optimization

### Format Priority (smallest → largest for same quality)
1. **AVIF** (best, modern browsers)
2. **WebP** (excellent, wide support) ← Use this by default
3. **PNG** (lossless, icons with transparency)
4. **JPEG** (photos, no transparency)

### Responsive Images Pattern
```html
<!-- Always specify width + height to prevent CLS -->
<img
  src="campus-800.webp"
  srcset="campus-480.webp 480w,
          campus-800.webp 800w,
          campus-1200.webp 1200w"
  sizes="(max-width: 600px) 100vw,
         (max-width: 1024px) 50vw,
         800px"
  alt="Campus main building"
  width="800"
  height="450"
  loading="lazy"
  decoding="async"
>

<!-- Hero/LCP image: NEVER lazy load, add fetchpriority -->
<img src="hero.webp" alt="Hero" width="1200" height="600"
     fetchpriority="high" decoding="async">
```

### Image Size Guidelines
| Use | Max Dimensions | Max File Size |
|---|---|---|
| Hero/banner | 1200×600px | 150 KB WebP |
| Card thumbnail | 400×250px | 30 KB WebP |
| Avatar/profile | 128×128px | 10 KB WebP |
| Icon | Use inline SVG | — |
| Background | 1920×1080px | 200 KB WebP |

## JavaScript Performance

### Avoid Layout Thrash
```js
// ❌ BAD: reads and writes interleaved (forces reflow each loop)
elements.forEach(el => {
  const h = el.offsetHeight; // READ (forces layout)
  el.style.height = h + 10 + 'px'; // WRITE
});

// ✅ GOOD: batch reads, then batch writes
const heights = elements.map(el => el.offsetHeight); // all READs
elements.forEach((el, i) => {
  el.style.height = heights[i] + 10 + 'px'; // all WRITEs
});
```

### Event Delegation
```js
// ❌ BAD: 100 items = 100 event listeners
items.forEach(item => item.addEventListener('click', handler));

// ✅ GOOD: 1 listener on parent
listEl.addEventListener('click', e => {
  const item = e.target.closest('.list-item');
  if (item) handler(item);
});
```

### Lazy Load Modules
```js
// Only load heavy code when needed
document.querySelector('.chart-btn')?.addEventListener('click', async () => {
  const { renderChart } = await import('./charts.js');
  renderChart(data);
});
```

## Font Performance
```css
/* Prevent Flash of Invisible Text (FOIT) */
@font-face {
  font-family: 'Inter';
  src: url('../fonts/inter-var.woff2') format('woff2');
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;  /* ← critical */
}
```

## LocalStorage as Cache
```js
// Cache API responses to avoid re-fetching
async function getNotices() {
  const cached = Storage.get('notices_cache');
  const cacheTime = Storage.get('notices_cache_time');
  const ONE_HOUR = 60 * 60 * 1000;

  if (cached && cacheTime && Date.now() - cacheTime < ONE_HOUR) {
    return cached; // return cached data
  }

  const data = await fetchData('/api/notices');
  if (data) {
    Storage.set('notices_cache', data);
    Storage.set('notices_cache_time', Date.now());
  }
  return data;
}
```

## Performance Audit Checklist
- [ ] No render-blocking scripts in `<head>`
- [ ] All images have `width` + `height` attributes (prevents CLS)
- [ ] Hero image has `fetchpriority="high"` (not lazy loaded)
- [ ] All non-hero images have `loading="lazy"`
- [ ] WebP format used for all images
- [ ] Fonts use `font-display: swap`
- [ ] CSS is minified for production
- [ ] JS files use `defer` or `type="module"`
- [ ] No unused CSS selectors
- [ ] `content-visibility: auto` on below-fold sections
- [ ] Event delegation used for lists/repeated elements
- [ ] Debounce on scroll, resize, and input handlers
