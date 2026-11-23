---
name: smart-campus-frontend
description: >-
  Core frontend development skill for the Smart Campus Connect project. Use this
  skill whenever writing, editing, or reviewing HTML5, CSS3, or Vanilla JavaScript
  files for Smart Campus Connect. Enforces project restrictions: no React, Vue,
  Angular, Next.js, Tailwind CSS, or Bootstrap. Guides clean semantic HTML structure,
  CSS custom properties, and vanilla JS best practices.
---

# Smart Campus Connect – Frontend Development Skill

## Project Identity
- **Project Name**: Smart Campus Connect
- **Type**: College PBL (Project-Based Learning) platform for students
- **Stack**: HTML5 + CSS3 + Vanilla JavaScript ONLY
- **Color Theme**: Red (`#D32F2F`, `#B71C1C`, `#EF5350`) and White (`#FFFFFF`, `#FAFAFA`)
- **Design Style**: Modern SaaS dashboard aesthetic

## Hard Restrictions (NEVER violate)
- ❌ No React, Vue, Angular, Next.js, Svelte, or any JS framework
- ❌ No Tailwind CSS, Bootstrap, Bulma, Foundation, or CSS frameworks
- ❌ No jQuery or external JS libraries unless explicitly approved
- ❌ No backend languages (PHP, Python, Node.js server code)
- ❌ No database drivers or ORM libraries
- ✅ Vanilla JavaScript ES6+ only
- ✅ Native CSS (custom properties, flexbox, grid)
- ✅ HTML5 semantic elements only

## HTML5 Standards

### Document Structure
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Smart Campus Connect – Your campus, connected.">
  <title>Page Title | Smart Campus Connect</title>
  <link rel="stylesheet" href="../css/styles.css">
  <link rel="stylesheet" href="page-specific.css">
</head>
<body>
  <header>...</header>
  <nav>...</nav>
  <main>...</main>
  <footer>...</footer>
  <script src="../js/main.js" defer></script>
</body>
</html>
```

### Semantic Element Usage
- Use `<header>` for page/section headers
- Use `<nav>` for navigation menus with `aria-label`
- Use `<main>` for primary content (one per page)
- Use `<section>` with `aria-labelledby` for content sections
- Use `<article>` for self-contained content (cards, posts)
- Use `<aside>` for sidebars and supplementary info
- Use `<footer>` for page footers
- Use `<figure>` + `<figcaption>` for images with captions
- Prefer `<button>` over `<div onclick>` for interactive elements
- Use `<a href>` for navigation, `<button>` for actions

## CSS3 Architecture

### File Structure
```
css/
├── variables.css    ← CSS custom properties (design tokens)
├── reset.css        ← Normalize/reset styles
├── typography.css   ← Fonts, headings, text utilities
├── layout.css       ← Grid, flexbox, page layouts
├── components.css   ← Reusable UI components
├── utilities.css    ← Helper classes
└── styles.css       ← Main import file (imports all above)
```

### CSS Custom Properties (Design Tokens)
```css
:root {
  /* Brand Colors */
  --color-primary: #D32F2F;
  --color-primary-dark: #B71C1C;
  --color-primary-light: #EF5350;
  --color-primary-pale: #FFEBEE;

  /* Neutrals */
  --color-white: #FFFFFF;
  --color-background: #FAFAFA;
  --color-surface: #FFFFFF;
  --color-border: #E0E0E0;
  --color-text-primary: #212121;
  --color-text-secondary: #757575;
  --color-text-muted: #BDBDBD;

  /* Semantic */
  --color-success: #2E7D32;
  --color-warning: #F57F17;
  --color-error: #C62828;
  --color-info: #1565C0;

  /* Spacing Scale */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;

  /* Typography */
  --font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
  --font-size-xs: 0.75rem;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-size-3xl: 1.875rem;
  --font-size-4xl: 2.25rem;

  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.08);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.1);
  --shadow-lg: 0 8px 24px rgba(0,0,0,0.12);
  --shadow-xl: 0 16px 48px rgba(0,0,0,0.15);

  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-base: 250ms ease;
  --transition-slow: 400ms ease;

  /* Z-index Scale */
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-overlay: 300;
  --z-modal: 400;
  --z-toast: 500;
}
```

## JavaScript Standards

### Module Pattern
```js
// Immediately Invoked or ES Module pattern
const FeatureName = (() => {
  // Private state
  let state = {};

  // Private helpers
  function _helper() {}

  // Public API
  return {
    init() {},
    destroy() {}
  };
})();
```

### DOM Query Best Practices
```js
// Cache DOM references
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// Event delegation (preferred over attaching to each child)
document.addEventListener('click', (e) => {
  if (e.target.matches('.btn-primary')) handlePrimaryClick(e);
});
```

### LocalStorage Utility
```js
const Storage = {
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  },
  get(key, fallback = null) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  },
  remove(key) { localStorage.removeItem(key); }
};
```

## File Naming Conventions
- HTML: `kebab-case.html` (e.g., `student-dashboard.html`)
- CSS: `kebab-case.css` (e.g., `components.css`)
- JS: `camelCase.js` or `kebab-case.js` (e.g., `main.js`, `auth-handler.js`)
- Images: `kebab-case-descriptor.webp` (e.g., `hero-campus.webp`)

## Code Quality Rules
1. Indent with 2 spaces consistently
2. No inline styles (use classes and CSS custom properties)
3. No `!important` unless overriding third-party
4. Comment every major section in HTML and CSS
5. Validate HTML (no unclosed tags, correct nesting)
6. Use `defer` or `type="module"` on all `<script>` tags
7. Always add `alt` text to images
8. Keep functions small and single-purpose
