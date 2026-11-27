// ============================================================
// Smart Campus Connect — Student Profile Page Logic
// Reuses existing LocalStorage keys & data exports:
//   - scc_student_profile
//   - scc_registered_events + ALL_EVENTS
//   - scc_joined_clubs + CLUBS_DATA + getJoinedClubs()
//   - scc_bookmarked_notices + NOTICES
//   - scc_lost_found_items
// All data is FICTIONAL / DEMO — NIET 2026–27 academic year
// ============================================================

import { getIcon } from '../utils/icons.js';
import { Storage } from '../utils/storage.js';
import { Toast } from '../components/toast.js';
import { renderStudentInfo } from '../components/navbar.js';
import { STUDENT } from '../data/sample-data.js';
import { ALL_EVENTS } from './events.js';
import { NOTICES } from './notices.js';
import { CLUBS_DATA, getJoinedClubs } from './clubs.js';

// ── Helpers ────────────────────────────────────────────────
const $ = (sel, ctx = document) => ctx.querySelector(sel);

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function computeInitials(fullName) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ST';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// ── Read Existing Activity Data from LocalStorage ──────────
function getActivityData() {
  const registeredIds = Storage.getUniqueIds('registered_events');
  const registeredEvents = ALL_EVENTS.filter(ev => registeredIds.includes(ev.id));

  const joinedIds = getJoinedClubs();
  const joinedClubs = CLUBS_DATA.filter(c => joinedIds.includes(c.id));

  const bookmarkedIds = Storage.getUniqueIds('bookmarked_notices');
  const savedNotices = NOTICES.filter(n => bookmarkedIds.includes(n.id));

  const allLfItems = Storage.getArray('lost_found_items');
  const reportedItems = allLfItems.filter(item => item.reportedByUser || item.id > 1000);

  return {
    registeredEvents,
    joinedClubs,
    savedNotices,
    reportedItems,
  };
}

// ── Render Profile Header ──────────────────────────────────
function renderProfileHeader() {
  const container = $('#profile-header');
  if (!container) return;

  container.innerHTML = `
    <div class="profile-header__identity">
      <div class="profile-header__avatar" aria-hidden="true">${escapeHtml(STUDENT.initials)}</div>
      <div class="profile-header__info">
        <div class="profile-header__badges">
          <span class="profile-header__college-badge">
            ${getIcon('home', 13)} ${escapeHtml(STUDENT.college)}
          </span>
        </div>
        <h1 class="profile-header__name" id="profile-name-heading">${escapeHtml(STUDENT.name)}</h1>
        <div class="profile-header__meta">
          <span class="profile-header__meta-item">
            ${getIcon('credit-card', 15)} ID: ${escapeHtml(STUDENT.rollNo)}
          </span>
          <span class="profile-header__meta-item">
            ${getIcon('book-open', 15)} ${escapeHtml(STUDENT.branch)}
          </span>
          <span class="profile-header__meta-item">
            ${getIcon('calendar', 15)} ${escapeHtml(STUDENT.year)}
          </span>
        </div>
      </div>
    </div>
    <div class="profile-header__actions">
      <button type="button" class="btn profile-header__edit-btn" id="btn-edit-profile">
        ${getIcon('settings', 16)} Edit Profile
      </button>
    </div>
  `;
}

// ── Render Overview Stats ──────────────────────────────────
function renderOverviewStats(activity) {
  const container = $('#profile-stats-grid');
  if (!container) return;

  const cards = [
    {
      label: 'Registered Events',
      value: activity.registeredEvents.length,
      sub: 'Upcoming & active',
      icon: 'calendar',
      colorClass: 'stat-card__icon--red',
    },
    {
      label: 'Joined Clubs',
      value: activity.joinedClubs.length,
      sub: 'Active memberships',
      icon: 'users',
      colorClass: 'stat-card__icon--blue',
    },
    {
      label: 'Saved Notices',
      value: activity.savedNotices.length,
      sub: 'Bookmarked updates',
      icon: 'bell',
      colorClass: 'stat-card__icon--yellow',
    },
    {
      label: 'Reported Items',
      value: activity.reportedItems.length,
      sub: 'Lost & Found reports',
      icon: 'search',
      colorClass: 'stat-card__icon--green',
    },
  ];

  container.innerHTML = cards.map(c => `
    <article class="stat-card" role="listitem" aria-label="${c.label}: ${c.value}">
      <div class="stat-card__header">
        <div class="stat-card__icon ${c.colorClass}">
          ${getIcon(c.icon, 20)}
        </div>
      </div>
      <div class="stat-card__value">${c.value}</div>
      <div class="stat-card__label">${c.label}</div>
      <div class="stat-card__sub">${c.sub}</div>
    </article>
  `).join('');
}

// ── Render Personal Information ────────────────────────────
function renderPersonalInfo() {
  const container = $('#personal-info-grid');
  if (!container) return;

  const fields = [
    { label: 'Full Name',      value: STUDENT.name,    icon: 'user' },
    { label: 'Student ID',     value: STUDENT.rollNo,  icon: 'credit-card' },
    { label: 'Department',     value: STUDENT.branch,  icon: 'book-open' },
    { label: 'Academic Year',  value: STUDENT.year,    icon: 'calendar' },
    { label: 'Email (Demo)',   value: STUDENT.email,   icon: 'bell' },
    { label: 'Institution',    value: 'NIET, Greater Noida', icon: 'home' },
  ];

  container.innerHTML = fields.map(f => `
    <div class="profile-info-item">
      <span class="profile-info-item__label">${f.label}</span>
      <span class="profile-info-item__value">
        ${getIcon(f.icon, 15)} ${escapeHtml(f.value)}
      </span>
    </div>
  `).join('');
}

// ── Render My Campus Activities ────────────────────────────
function renderRegistrations(events) {
  const list = $('#profile-registrations-list');
  if (!list) return;

  if (events.length === 0) {
    list.innerHTML = `
      <div class="profile-activity-empty">
        <p class="profile-activity-empty__text">You haven't registered for any events yet.</p>
        <a href="events.html" class="btn btn-secondary btn-sm">Browse Events</a>
      </div>
    `;
    return;
  }

  list.innerHTML = events.map(ev => `
    <div class="profile-activity-item" role="listitem">
      <div class="profile-activity-item__icon" aria-hidden="true">
        <span class="profile-activity-item__day">${escapeHtml(ev.day)}</span>
        <span class="profile-activity-item__mon">${escapeHtml(ev.month)}</span>
      </div>
      <div class="profile-activity-item__info">
        <div class="profile-activity-item__title">${escapeHtml(ev.title)}</div>
        <div class="profile-activity-item__meta">${escapeHtml(ev.time)} · ${escapeHtml(ev.venue)}</div>
      </div>
      <span class="badge badge-green profile-activity-item__badge">Registered</span>
    </div>
  `).join('');
}

function renderJoinedClubs(clubs) {
  const list = $('#profile-clubs-list');
  if (!list) return;

  if (clubs.length === 0) {
    list.innerHTML = `
      <div class="profile-activity-empty">
        <p class="profile-activity-empty__text">You haven't joined any campus clubs yet.</p>
        <a href="clubs.html" class="btn btn-secondary btn-sm">Explore Clubs</a>
      </div>
    `;
    return;
  }

  list.innerHTML = clubs.map(club => `
    <div class="profile-activity-item" role="listitem">
      <div class="profile-activity-item__icon" aria-hidden="true">${club.emoji}</div>
      <div class="profile-activity-item__info">
        <div class="profile-activity-item__title">${escapeHtml(club.name)}</div>
        <div class="profile-activity-item__meta">${escapeHtml(club.category)} · ${escapeHtml(club.schedule)}</div>
      </div>
      <span class="badge badge-blue profile-activity-item__badge">Member</span>
    </div>
  `).join('');
}

function renderSavedNotices(notices) {
  const list = $('#profile-notices-list');
  if (!list) return;

  if (notices.length === 0) {
    list.innerHTML = `
      <div class="profile-activity-empty">
        <p class="profile-activity-empty__text">No bookmarked announcements yet.</p>
        <a href="notices.html" class="btn btn-secondary btn-sm">View Notices</a>
      </div>
    `;
    return;
  }

  const priorityBadge = {
    Urgent:    'badge-red',
    Important: 'badge-yellow',
    Normal:    'badge-blue',
  };

  list.innerHTML = notices.map(n => `
    <div class="profile-activity-item" role="listitem">
      <div class="profile-activity-item__icon" aria-hidden="true">${n.icon || '📌'}</div>
      <div class="profile-activity-item__info">
        <div class="profile-activity-item__title">${escapeHtml(n.title)}</div>
        <div class="profile-activity-item__meta">${escapeHtml(n.category)} · ${escapeHtml(n.date)}</div>
      </div>
      <span class="badge ${priorityBadge[n.priority] || 'badge-neutral'} profile-activity-item__badge">
        ${escapeHtml(n.priority)}
      </span>
    </div>
  `).join('');
}

function renderReportedItems(items) {
  const list = $('#profile-reports-list');
  if (!list) return;

  if (items.length === 0) {
    list.innerHTML = `
      <div class="profile-activity-empty">
        <p class="profile-activity-empty__text">You haven't reported any Lost or Found items yet.</p>
        <a href="lost-found.html" class="btn btn-secondary btn-sm">Go to Lost &amp; Found</a>
      </div>
    `;
    return;
  }

  const statusMap = {
    resolved: { cls: 'badge-green', label: 'Resolved' },
    found:    { cls: 'badge-blue',  label: 'Found' },
    lost:     { cls: 'badge-red',   label: 'Lost' },
  };

  list.innerHTML = items.map(item => {
    const st = statusMap[item.status] || statusMap.lost;
    return `
      <div class="profile-activity-item" role="listitem">
        <div class="profile-activity-item__icon" aria-hidden="true">
          ${getIcon(item.type === 'found' ? 'check-circle' : 'alert-circle', 20)}
        </div>
        <div class="profile-activity-item__info">
          <div class="profile-activity-item__title">${escapeHtml(item.name)}</div>
          <div class="profile-activity-item__meta">${escapeHtml(item.location)} · ${escapeHtml(item.date)}</div>
        </div>
        <span class="badge ${st.cls} profile-activity-item__badge">${st.label}</span>
      </div>
    `;
  }).join('');
}

// ── Edit Profile Modal & Validation ────────────────────────
function openEditModal() {
  const backdrop = $('#profile-edit-backdrop');
  if (!backdrop) return;

  clearErrors();
  $('#edit-full-name').value  = STUDENT.name;
  $('#edit-student-id').value = STUDENT.rollNo;
  $('#edit-department').value = STUDENT.branch;
  $('#edit-year').value       = STUDENT.year;
  $('#edit-email').value      = STUDENT.email;

  backdrop.setAttribute('aria-hidden', 'false');
  backdrop.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => $('#edit-full-name')?.focus(), 50);
}

function closeEditModal() {
  const backdrop = $('#profile-edit-backdrop');
  if (!backdrop) return;
  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function clearErrors() {
  document.querySelectorAll('.profile-form__error').forEach(el => { el.textContent = ''; });
  document.querySelectorAll('.profile-form__input.is-invalid').forEach(el => { el.classList.remove('is-invalid'); });
}

function setFieldError(inputId, errId, msg) {
  const input = $(`#${inputId}`);
  const err   = $(`#${errId}`);
  if (input) input.classList.add('is-invalid');
  if (err)   err.textContent = msg;
  return input;
}

function handleProfileSave(e) {
  e.preventDefault();
  clearErrors();

  const name   = $('#edit-full-name')?.value.trim() || '';
  const rollNo = $('#edit-student-id')?.value.trim() || '';
  const branch = $('#edit-department')?.value || '';
  const year   = $('#edit-year')?.value || '';
  const email  = $('#edit-email')?.value.trim() || '';

  let firstInvalid = null;

  if (name.length < 2) {
    firstInvalid = firstInvalid || setFieldError('edit-full-name', 'err-edit-name', 'Please enter at least 2 characters.');
  }
  if (rollNo.length < 4) {
    firstInvalid = firstInvalid || setFieldError('edit-student-id', 'err-edit-id', 'Please enter a valid demo Student ID.');
  }
  if (!branch) {
    firstInvalid = firstInvalid || setFieldError('edit-department', 'err-edit-dept', 'Please select a department.');
  }
  if (!year) {
    firstInvalid = firstInvalid || setFieldError('edit-year', 'err-edit-year', 'Please select an academic year.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    firstInvalid = firstInvalid || setFieldError('edit-email', 'err-edit-email', 'Please enter a valid demo email.');
  }

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  const updatedProfile = {
    name,
    initials: computeInitials(name),
    rollNo,
    branch,
    year,
    email,
  };

  Object.assign(STUDENT, updatedProfile);
  Storage.set('student_profile', updatedProfile);

  closeEditModal();
  renderProfileHeader();
  renderPersonalInfo();
  renderStudentInfo();
  Toast.success('Student profile updated!');
}

// ── Attach Handlers ────────────────────────────────────────
function attachHandlers() {
  document.addEventListener('click', e => {
    if (e.target.closest('#btn-edit-profile') || e.target.closest('#btn-edit-profile-info')) {
      openEditModal();
    }
  });

  $('#profile-edit-close')?.addEventListener('click', closeEditModal);
  $('#profile-edit-cancel')?.addEventListener('click', closeEditModal);
  $('#profile-edit-backdrop')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeEditModal();
  });
  $('#profile-edit-form')?.addEventListener('submit', handleProfileSave);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && $('#profile-edit-backdrop')?.classList.contains('is-open')) {
      closeEditModal();
    }
  });
}

// ── Public Initializer ─────────────────────────────────────
export function initProfile() {
  try {
    const activity = getActivityData();
    renderProfileHeader();
    renderOverviewStats(activity);
    renderPersonalInfo();
    renderRegistrations(activity.registeredEvents);
    renderJoinedClubs(activity.joinedClubs);
    renderSavedNotices(activity.savedNotices);
    renderReportedItems(activity.reportedItems);
    attachHandlers();
  } catch (err) {
    console.error('[Profile] Initialization error:', err);
  }
}
