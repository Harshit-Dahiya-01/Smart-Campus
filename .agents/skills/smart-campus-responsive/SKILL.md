---
name: smart-campus-responsive
description: >-
  Responsive web design skill for Smart Campus Connect. Use this skill whenever
  writing CSS for layouts, handling mobile/tablet/desktop breakpoints, implementing
  responsive images, fluid typography, flexible grids, or mobile navigation patterns.
  Ensures the platform works perfectly on phones (360px+), tablets (768px+), and
  desktops (1024px+) using only native CSS.
---

# Smart Campus Connect – Responsive Web Design Skill

## Breakpoint System

### Breakpoints (Mobile-First)
```css
/* Mobile base styles — no media query needed */
/* Small tablets */
@media (min-width: 480px) { ... }
/* Tablets */
@media (min-width: 768px) { ... }
/* Small desktops */
@media (min-width: 1024px) { ... }
/* Large desktops */
@media (min-width: 1280px) { ... }
/* XL screens */
@media (min-width: 1536px) { ... }
```

### Naming Convention in Code
```css
/* Always mobile-first: base = mobile, then scale up */
.container {
  padding: 0 var(--space-4);          /* mobile: 16px */
}
@media (min-width: 768px) {
  .container {
    padding: 0 var(--space-8);        /* tablet: 32px */
    max-width: 768px;
    margin: 0 auto;
  }
}
@media (min-width: 1024px) {
  .container {
    padding: 0 var(--space-12);       /* desktop: 48px */
    max-width: 1200px;
  }
}
```

## Responsive Grid Patterns

### Responsive Card Grid
```css
.card-grid {
  display: grid;
  grid-template-columns: 1fr;           /* 1 col mobile */
  gap: var(--space-4);
}
@media (min-width: 480px) {
  .card-grid { grid-template-columns: repeat(2, 1fr); } /* 2 col */
}
@media (min-width: 1024px) {
  .card-grid { grid-template-columns: repeat(3, 1fr); } /* 3 col */
}
@media (min-width: 1280px) {
  .card-grid { grid-template-columns: repeat(4, 1fr); } /* 4 col */
}
```

### Auto-fit/Auto-fill (self-adapting)
```css
/* Cards that auto-wrap without media queries */
.auto-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-6);
}
```

### Dashboard Sidebar Layout
```css
.app-layout {
  display: flex;
  flex-direction: column;              /* mobile: stacked */
}
@media (min-width: 1024px) {
  .app-layout {
    flex-direction: row;               /* desktop: sidebar + content */
    min-height: 100vh;
  }
  .sidebar {
    width: 240px;
    flex-shrink: 0;
    position: sticky;
    top: 64px;                         /* below navbar */
    height: calc(100vh - 64px);
    overflow-y: auto;
  }
  .main-content {
    flex: 1;
    min-width: 0;                      /* prevent overflow */
  }
}
```

## Responsive Typography

### Fluid Type with clamp()
```css
:root {
  --font-size-h1: clamp(1.75rem, 4vw, 2.5rem);
  --font-size-h2: clamp(1.5rem, 3vw, 2rem);
  --font-size-h3: clamp(1.25rem, 2.5vw, 1.75rem);
  --font-size-body: clamp(0.9375rem, 1.5vw, 1rem);
}
```

### Line Length Control
```css
/* Optimal reading width: 60–75 characters */
.prose {
  max-width: 65ch;
  line-height: 1.6;
}
```

## Mobile Navigation

### Hamburger Menu Pattern
```html
<nav class="navbar">
  <a href="/" class="navbar__logo">Smart Campus</a>
  <button class="hamburger" aria-expanded="false" aria-controls="mobile-menu"
          aria-label="Open navigation menu">
    <span class="hamburger__line"></span>
    <span class="hamburger__line"></span>
    <span class="hamburger__line"></span>
  </button>
  <ul id="mobile-menu" class="nav-links" role="list">
    <li><a href="/dashboard.html">Dashboard</a></li>
    <li><a href="/notices.html">Notices</a></li>
    <li><a href="/events.html">Events</a></li>
  </ul>
</nav>
```

```css
/* Mobile: hidden sidebar */
.nav-links {
  display: none;
  position: fixed;
  inset: 64px 0 0 0;
  background: var(--color-white);
  padding: var(--space-4);
  flex-direction: column;
  gap: var(--space-2);
  z-index: var(--z-overlay);
  box-shadow: var(--shadow-lg);
}
.nav-links.is-open {
  display: flex;
}
/* Desktop: horizontal nav */
@media (min-width: 1024px) {
  .nav-links {
    display: flex;
    position: static;
    flex-direction: row;
    padding: 0;
    box-shadow: none;
    gap: var(--space-2);
  }
  .hamburger { display: none; }
}
```

```js
// Hamburger toggle script
const hamburger = document.querySelector('.hamburger');
const navLinks = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  hamburger.setAttribute('aria-expanded', isOpen);
  hamburger.setAttribute('aria-label',
    isOpen ? 'Close navigation menu' : 'Open navigation menu');
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close on resize to desktop
window.addEventListener('resize', () => {
  if (window.innerWidth >= 1024) {
    navLinks.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});
```

## Responsive Images
```html
<!-- Responsive image with srcset -->
<img
  src="hero-campus-800.webp"
  srcset="hero-campus-480.webp 480w,
          hero-campus-800.webp 800w,
          hero-campus-1200.webp 1200w"
  sizes="(max-width: 480px) 480px,
         (max-width: 800px) 800px,
         1200px"
  alt="Smart Campus Connect hero image"
  loading="lazy"
  decoding="async"
  width="1200"
  height="600"
>
```

```css
/* Always constrain images */
img {
  max-width: 100%;
  height: auto;
  display: block;
}
```

## Touch & Mobile Optimization
```css
/* Minimum touch target size */
.btn, .nav-link, .icon-btn {
  min-height: 44px;
  min-width: 44px;
}

/* Remove 300ms tap delay */
* { touch-action: manipulation; }

/* Prevent text size adjustment on rotation */
html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }

/* Smooth scrolling */
html { scroll-behavior: smooth; }

/* Momentum scrolling on iOS for overflow containers */
.scroll-container {
  -webkit-overflow-scrolling: touch;
  overflow-y: auto;
}
```

## Testing Checklist
- [ ] 360px (small Android phones)
- [ ] 390px (iPhone 14)
- [ ] 768px (iPad portrait)
- [ ] 1024px (iPad landscape / small laptop)
- [ ] 1280px (standard laptop)
- [ ] 1920px (full desktop)
- [ ] Test landscape orientation on mobile
- [ ] Test with browser zoom at 150% and 200%
- [ ] Test with keyboard-only navigation
- [ ] Ensure no horizontal scroll at any breakpoint
