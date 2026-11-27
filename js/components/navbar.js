// ============================================================
// Smart Campus Connect — Navbar Component
// Handles: hamburger toggle, sidebar overlay, active link,
//          student info sync, live clock
// ============================================================

import { STUDENT } from '../data/sample-data.js';

export function renderStudentInfo() {
  const sidebarName = document.getElementById('sidebar-user-name');
  const sidebarId   = document.getElementById('sidebar-user-id');
  const sidebarAva  = document.querySelector('.sidebar__user-avatar');
  if (sidebarName) sidebarName.textContent = STUDENT.name;
  if (sidebarId)   sidebarId.textContent   = STUDENT.rollNo;
  if (sidebarAva)  sidebarAva.textContent  = STUDENT.initials;

  document.querySelectorAll('.navbar__avatar-initials').forEach(el => {
    el.textContent = STUDENT.initials;
  });

  const navName = document.getElementById('navbar-student-name');
  const navRole = document.getElementById('navbar-student-role');
  if (navName) navName.textContent = STUDENT.name;
  if (navRole) navRole.textContent = `${STUDENT.branch}, ${STUDENT.year}`;
}

function startLiveClock() {
  const clockEl = document.getElementById('live-clock');
  if (!clockEl) return;

  const update = () => {
    clockEl.textContent = new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };
  update();
  setInterval(update, 1000);
}

export function initNavbar() {
  renderStudentInfo();
  startLiveClock();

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
