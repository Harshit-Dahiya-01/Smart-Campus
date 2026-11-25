// ============================================================
// Smart Campus Connect — Main Entry Point
// Bootstraps all page components and utilities
// ============================================================

import { initNavbar } from './components/navbar.js';

document.addEventListener('DOMContentLoaded', () => {
  // Always initialize the navbar (shared across pages)
  initNavbar();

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
