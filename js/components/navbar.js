// ============================================================
// Smart Campus Connect — Navbar Component
// Handles: hamburger toggle, sidebar overlay, search
// ============================================================

import { getIcon } from '../utils/icons.js';

export function initNavbar() {
  const hamburger = document.getElementById('hamburger-btn');
  const sidebar   = document.getElementById('sidebar');
  const overlay   = document.getElementById('sidebar-overlay');

  if (!hamburger || !sidebar) return;

  // Toggle sidebar on mobile
  hamburger.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('is-open');
    overlay?.classList.toggle('is-visible', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on overlay click
  overlay?.addEventListener('click', closeSidebar);

  // Close on ESC
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && sidebar.classList.contains('is-open')) {
      closeSidebar();
      hamburger.focus();
    }
  });

  // Close on resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) closeSidebar();
  });

  function closeSidebar() {
    sidebar.classList.remove('is-open');
    overlay?.classList.remove('is-visible');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open navigation menu');
    document.body.style.overflow = '';
  }

  // Mark active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
  document.querySelectorAll('.sidebar__link').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href.includes(currentPage) || (currentPage === 'dashboard.html' && href === '#dashboard')) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });
}
