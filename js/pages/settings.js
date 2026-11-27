// ============================================================
// Smart Campus Connect — Settings Page Logic
// Handles: user preferences (LocalStorage), reset data, clock
// ============================================================

import { Storage } from '../utils/storage.js';
import { Toast } from '../components/toast.js';
import { getTheme, setTheme } from '../components/theme.js';

const $ = (sel, ctx = document) => ctx.querySelector(sel);

const DEFAULT_SETTINGS = {
  eventReminders: true,
  noticeAlerts: true,
  clubUpdates: true,
  compactView: false,
};

function loadSettings() {
  const saved = Storage.get('settings', {});
  return { ...DEFAULT_SETTINGS, ...(saved || {}) };
}

function initPreferences() {
  const settings = loadSettings();
  const toggles = document.querySelectorAll('[data-setting]');

  // Dark mode toggle (synced with navbar button)
  const darkToggle = $('#toggle-dark-mode');
  if (darkToggle) {
    darkToggle.checked = getTheme() === 'dark';
    darkToggle.addEventListener('change', () => {
      const next = darkToggle.checked ? 'dark' : 'light';
      setTheme(next);
      Toast.success(`${next === 'dark' ? 'Dark' : 'Light'} mode enabled.`);
    });
    window.addEventListener('scc:themechange', e => {
      darkToggle.checked = e.detail?.theme === 'dark';
    });
  }

  toggles.forEach(input => {
    const key = input.dataset.setting;
    input.checked = Boolean(settings[key]);

    input.addEventListener('change', () => {
      const updated = loadSettings();
      updated[key] = input.checked;
      Storage.set('settings', updated);
      Toast.success('Preference saved.');
    });
  });

  $('#btn-clear-data')?.addEventListener('click', () => {
    const confirmed = window.confirm(
      'Reset all Smart Campus Connect demo data (registered events, joined clubs, bookmarks, reports, and profile edits)?'
    );
    if (!confirmed) return;

    Storage.clear();
    Toast.success('All demo data cleared. Reloading…');
    setTimeout(() => {
      window.location.reload();
    }, 900);
  });
}

export function initSettings() {
  try {
    initPreferences();
  } catch (err) {
    console.error('[Settings] Initialization error:', err);
  }
}
