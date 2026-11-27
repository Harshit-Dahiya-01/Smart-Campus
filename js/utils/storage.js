// ============================================================
// Smart Campus Connect — LocalStorage Utility
// ============================================================

const PREFIX = 'scc_';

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

  getArray(key, fallback = []) {
    const val = this.get(key, null);
    return Array.isArray(val) ? val : fallback;
  },

  getUniqueIds(key, fallback = []) {
    const arr = this.getArray(key, fallback);
    return [...new Set(arr)];
  },

  remove(key) {
    localStorage.removeItem(PREFIX + key);
  },

  clear() {
    Object.keys(localStorage)
      .filter(k => k.startsWith(PREFIX))
      .forEach(k => localStorage.removeItem(k));
  },
};
