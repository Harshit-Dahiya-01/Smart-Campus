// ============================================================
// Smart Campus Connect — Theme (Dark / Light Mode) Component
// Persists preference in LocalStorage (scc_theme) and syncs
// navbar toggle button with Settings page toggle.
// ============================================================

import { Storage } from '../utils/storage.js';
import { getIcon } from '../utils/icons.js';

const THEME_KEY = 'theme';

export function getTheme() {
  const saved = Storage.get(THEME_KEY, null);
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function applyTheme(theme) {
  const resolved = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', resolved);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', resolved === 'dark' ? '#0F172A' : '#B91C1C');
  }

  updateToggleButton(resolved);
  window.dispatchEvent(new CustomEvent('scc:themechange', { detail: { theme: resolved } }));
  return resolved;
}

export function setTheme(theme) {
  const resolved = applyTheme(theme);
  Storage.set(THEME_KEY, resolved);
  return resolved;
}

export function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || getTheme();
  return setTheme(current === 'dark' ? 'light' : 'dark');
}

function updateToggleButton(theme) {
  const btn = document.getElementById('theme-toggle-btn');
  if (!btn) return;
  const isDark = theme === 'dark';
  btn.innerHTML = getIcon(isDark ? 'sun' : 'moon', 19);
  btn.setAttribute('aria-pressed', String(isDark));
  btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  btn.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}

export function initTheme() {
  const currentTheme = applyTheme(getTheme());
  const actionsWrap = document.querySelector('.navbar__actions');
  if (!actionsWrap) return;

  if (!document.getElementById('theme-toggle-btn')) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'theme-toggle-btn';
    btn.className = 'theme-toggle-btn';
    btn.addEventListener('click', toggleTheme);

    const notifBtn = actionsWrap.querySelector('.navbar__notif-btn');
    if (notifBtn) {
      actionsWrap.insertBefore(btn, notifBtn);
    } else {
      actionsWrap.prepend(btn);
    }
  }

  updateToggleButton(currentTheme);
}

// Apply saved theme immediately on module evaluation to minimize flicker
applyTheme(getTheme());
