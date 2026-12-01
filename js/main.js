// ============================================================
// Smart Campus Connect — Main Entry Point
// Bootstraps all page components and utilities
// ============================================================

import { initTheme } from './components/theme.js';
import { initNavbar } from './components/navbar.js';
import { initGlobalSearch } from './components/global-search.js';
import { initNotifications } from './components/notifications.js';
import { initAIChat } from './components/ai-chat.js';

document.addEventListener('DOMContentLoaded', () => {
  // Always initialize theme, navbar, global search, notifications, and AI chat (shared across pages)
  initTheme();
  initNavbar();
  initGlobalSearch();
  initNotifications();
  initAIChat();

  // Page-specific initialization based on body data attribute
  const page = document.body.dataset.page;

  if (page === 'dashboard') {
    import('./pages/dashboard.js').then(({ initDashboard }) => initDashboard());
  }

  if (page === 'events') {
    import('./pages/events.js').then(({ initEvents }) => initEvents());
  }

  if (page === 'notices') {
    import('./pages/notices.js').then(({ initNotices }) => initNotices());
  }

  if (page === 'clubs') {
    import('./pages/clubs.js').then(({ initClubs }) => initClubs());
  }

  if (page === 'lost-found') {
    import('./pages/lost-found.js').then(({ initLostFound }) => initLostFound());
  }

  if (page === 'profile') {
    import('./pages/profile.js').then(({ initProfile }) => initProfile());
  }

  if (page === 'settings') {
    import('./pages/settings.js').then(({ initSettings }) => initSettings());
  }

  if (page === 'timetable') {
    import('./pages/timetable.js').then(({ initTimetable }) => initTimetable());
  }

  if (page === 'resources') {
    import('./pages/resources.js').then(({ initResources }) => initResources());
  }

  // Show a welcome toast on first visit
  import('./components/toast.js').then(({ Toast }) => {
    import('./utils/storage.js').then(({ Storage }) => {
      const hasVisited = Storage.get('has_visited', false);
      if (!hasVisited) {
        setTimeout(() => {
          Toast.success('Welcome to Smart Campus Connect! 🎓');
          Storage.set('has_visited', true);
        }, 800);
      }
    });
  });
});
