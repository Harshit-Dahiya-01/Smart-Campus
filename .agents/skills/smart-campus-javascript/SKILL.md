---
name: smart-campus-javascript
description: >-
  Vanilla JavaScript development skill for Smart Campus Connect. Use this skill
  when writing or reviewing JavaScript for the project — DOM manipulation,
  event handling, LocalStorage, fetch API, component logic, animations,
  form validation, routing, and interactive features. Strictly vanilla JS (ES6+),
  no libraries or frameworks allowed.
---

# Smart Campus Connect – Vanilla JavaScript Skill

## Core Principles
- ES6+ syntax always (const/let, arrow functions, template literals, destructuring)
- No `var`, no jQuery, no frameworks
- Modular code — one concern per file/module
- Fail gracefully — always handle errors and null checks
- Performance-conscious — debounce, delegate, avoid layout thrash

## Project JS Architecture

### Recommended File Structure
```
js/
├── main.js              ← Init entry point, imports modules
├── utils/
│   ├── dom.js           ← DOM helpers ($, $$, createElement)
│   ├── storage.js       ← LocalStorage wrapper
│   ├── debounce.js      ← Debounce/throttle utilities
│   └── validators.js    ← Form validation functions
├── components/
│   ├── navbar.js        ← Hamburger, sticky nav
│   ├── toast.js         ← Toast notification system
│   ├── modal.js         ← Modal open/close/focus trap
│   ├── tabs.js          ← Tab component
│   └── accordion.js     ← Accordion component
├── pages/
│   ├── dashboard.js     ← Dashboard-specific logic
│   ├── notices.js       ← Notices page
│   ├── timetable.js     ← Timetable logic
│   └── events.js        ← Events page
└── data/
    └── sample-data.js   ← Mock data for the project
```

## Essential Utilities

### DOM Helpers
```js
// js/utils/dom.js
export const $ = (selector, context = document) =>
  context.querySelector(selector);

export const $$ = (selector, context = document) =>
  [...context.querySelectorAll(selector)];

export const createElement = (tag, attrs = {}, ...children) => {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'className') el.className = v;
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else el.setAttribute(k, v);
  });
  children.flat().forEach(child => {
    el.append(typeof child === 'string' ? document.createTextNode(child) : child);
  });
  return el;
};

export const show = el => el?.removeAttribute('hidden');
export const hide = el => el?.setAttribute('hidden', '');
export const toggle = el => el?.toggleAttribute('hidden');
```

### LocalStorage Wrapper
```js
// js/utils/storage.js
const PREFIX = 'scc_'; // Smart Campus Connect prefix

export const Storage = {
  set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn('Storage.set failed:', e);
      return false;
    }
  },
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },
  remove(key) {
    localStorage.removeItem(PREFIX + key);
  },
  clear() {
    Object.keys(localStorage)
      .filter(k => k.startsWith(PREFIX))
      .forEach(k => localStorage.removeItem(k));
  }
};
```

### Debounce & Throttle
```js
// js/utils/debounce.js
export const debounce = (fn, delay = 300) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

export const throttle = (fn, limit = 100) => {
  let lastRun = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastRun >= limit) {
      lastRun = now;
      fn(...args);
    }
  };
};
```

## Component Implementations

### Toast Notification System
```js
// js/components/toast.js
const DURATION = 4000;

export const Toast = {
  container: null,

  init() {
    if (this.container) return;
    this.container = document.createElement('div');
    this.container.className = 'toast-container';
    this.container.setAttribute('aria-live', 'polite');
    this.container.setAttribute('aria-atomic', 'false');
    document.body.appendChild(this.container);
  },

  show(message, type = 'info') {
    this.init();
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', 'status');
    toast.innerHTML = `
      <span class="toast__message">${message}</span>
      <button class="toast__close" aria-label="Dismiss notification">×</button>
    `;

    toast.querySelector('.toast__close').addEventListener('click', () =>
      this._dismiss(toast));

    this.container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('toast--visible'));

    setTimeout(() => this._dismiss(toast), DURATION);
    return toast;
  },

  success(msg) { return this.show(msg, 'success'); },
  error(msg)   { return this.show(msg, 'error'); },
  warning(msg) { return this.show(msg, 'warning'); },

  _dismiss(toast) {
    toast.classList.remove('toast--visible');
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
  }
};
```

### Modal Manager
```js
// js/components/modal.js
export const Modal = {
  _focusableSelectors: 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',

  open(modalEl) {
    if (!modalEl) return;
    document.body.style.overflow = 'hidden';
    modalEl.showModal?.() ?? modalEl.setAttribute('open', '');
    modalEl.classList.add('modal--open');

    const focusable = [...modalEl.querySelectorAll(this._focusableSelectors)];
    focusable[0]?.focus();

    this._trapFocus(modalEl, focusable);
  },

  close(modalEl) {
    if (!modalEl) return;
    document.body.style.overflow = '';
    modalEl.close?.() ?? modalEl.removeAttribute('open');
    modalEl.classList.remove('modal--open');
  },

  _trapFocus(modalEl, focusable) {
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    const handler = (e) => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last?.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };

    modalEl.addEventListener('keydown', handler);
    modalEl.addEventListener('close', () =>
      modalEl.removeEventListener('keydown', handler), { once: true });
  }
};
```

### Scroll-triggered Animations (IntersectionObserver)
```js
// js/utils/animate-on-scroll.js
export function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate--visible');
        observer.unobserve(entry.target); // animate once
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
}
```

## Form Validation
```js
// js/utils/validators.js
export const Validators = {
  required: (v) => v.trim() !== '' || 'This field is required',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email',
  phone: (v) => /^\+?[\d\s-]{10,}$/.test(v) || 'Enter a valid phone number',
  minLength: (min) => (v) => v.length >= min || `Minimum ${min} characters`,
  maxLength: (max) => (v) => v.length <= max || `Maximum ${max} characters`,
};

export function validateField(input, ...rules) {
  const value = input.value;
  for (const rule of rules) {
    const result = rule(value);
    if (result !== true) return result; // return error message
  }
  return true; // valid
}

export function showFieldError(input, message) {
  const wrapper = input.closest('.form-group');
  wrapper?.classList.add('has-error');
  const existing = wrapper?.querySelector('.form-error');
  if (existing) existing.textContent = message;
}

export function clearFieldError(input) {
  const wrapper = input.closest('.form-group');
  wrapper?.classList.remove('has-error');
}
```

## Performance Rules
1. **Batch DOM reads before writes** to avoid layout thrash
2. **Use `requestAnimationFrame`** for visual updates
3. **Event delegation** – attach one listener to parent, not many to children
4. **Debounce** search inputs, resize handlers, scroll handlers
5. **`IntersectionObserver`** for scroll animations, not scroll events
6. **`ResizeObserver`** for watching element size changes
7. Avoid `document.write()` — always use DOM APIs
8. Use `DocumentFragment` when building large lists
9. Lazy-load non-critical JS with dynamic `import()`

## Error Handling Pattern
```js
async function fetchData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('fetchData failed:', error);
    Toast.error('Failed to load data. Please try again.');
    return null;
  }
}
```
