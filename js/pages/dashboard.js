// ============================================================
// Smart Campus Connect — Dashboard Page Logic
// Renders all dashboard sections from sample data
// ============================================================

import { getIcon } from '../utils/icons.js';
import {
  STUDENT,
  EVENTS,
  ANNOUNCEMENTS,
  CLUBS,
  QUICK_ACTIONS,
  LOST_FOUND_ITEMS,
  UPCOMING_SCHEDULE,
} from '../data/sample-data.js';
import { ALL_EVENTS } from './events.js';
import { NOTICES } from './notices.js';
import { CLUBS_DATA, getJoinedClubs } from './clubs.js';
import { Storage } from '../utils/storage.js';
import { Toast } from '../components/toast.js';

// ── Helpers ────────────────────────────────────────────────
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// Badge color → CSS class map
const BADGE_MAP = {
  red: 'badge-red', blue: 'badge-blue',
  green: 'badge-green', yellow: 'badge-yellow',
};

// ── Welcome Banner ─────────────────────────────────────────
function renderWelcomeBanner() {
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? '☀️ Good morning' : hour < 17 ? '👋 Good afternoon' : '🌙 Good evening';
  const dateDay = now.getDate().toString().padStart(2, '0');
  const dateFull = now.toLocaleDateString('en-IN', {
    weekday: 'long', month: 'long', year: 'numeric',
  });
  const monthShort = now.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });

  const container = $('#welcome-banner');
  if (!container) return;

  container.innerHTML = `
    <div class="welcome-banner__content">
      <p class="welcome-banner__greeting">${greeting}</p>
      <h1 class="welcome-banner__name">${STUDENT.name}</h1>
      <p class="welcome-banner__sub">
        ${STUDENT.branch} · ${STUDENT.year} · ${STUDENT.college}
      </p>
      <div class="welcome-banner__actions">
        <button class="welcome-banner__btn-primary" data-action="view-events">
          ${getIcon('calendar', 16)} Browse Events
        </button>
        <button class="welcome-banner__btn-secondary" data-action="view-notices">
          ${getIcon('bell', 16)} View Notices
        </button>
      </div>
    </div>
    <div class="welcome-banner__visual">
      <div class="welcome-banner__date-card">
        <div class="welcome-banner__date-day">${dateDay}</div>
        <div class="welcome-banner__date-label">${monthShort}</div>
      </div>
      <div class="welcome-banner__streak">
        ${getIcon('star', 14)} NIET &nbsp;·&nbsp; ${STUDENT.year} &nbsp;·&nbsp; ${STUDENT.semester}
      </div>
    </div>
  `;
}

// ── Stats Grid (Live from LocalStorage & Data) ──────────────
function renderStats() {
  const container = $('#stats-grid');
  if (!container) return;

  const registeredCount = Storage.getUniqueIds('registered_events').length;
  const unreadNoticesCount = NOTICES.filter(n => n.unread).length;
  const bookmarkedCount = Storage.getUniqueIds('bookmarked_notices').length;
  const joinedClubsCount = getJoinedClubs().length;

  const liveStats = [
    {
      id: 'events',
      label: 'Upcoming Events',
      value: String(ALL_EVENTS.length),
      sub: `${registeredCount} registered by you`,
      trend: `${registeredCount} joined`,
      trendDir: 'up',
      icon: 'calendar',
      iconColor: 'red',
    },
    {
      id: 'notices',
      label: 'Unread Notices',
      value: String(unreadNoticesCount),
      sub: `${bookmarkedCount} bookmarked`,
      trend: `${NOTICES.length} total`,
      trendDir: 'up',
      icon: 'bell',
      iconColor: 'yellow',
    },
    {
      id: 'clubs',
      label: 'Active Clubs',
      value: String(CLUBS_DATA.length),
      sub: `${joinedClubsCount} joined by you`,
      trend: `${joinedClubsCount} active`,
      trendDir: 'neutral',
      icon: 'users',
      iconColor: 'blue',
    },
    {
      id: 'students',
      label: 'Campus Students',
      value: '8,200+',
      sub: 'Across all branches',
      trend: 'Active',
      trendDir: 'neutral',
      icon: 'users',
      iconColor: 'green',
    },
  ];

  const iconColorClass = {
    red: 'stat-card__icon--red',
    green: 'stat-card__icon--green',
    blue: 'stat-card__icon--blue',
    yellow: 'stat-card__icon--yellow',
  };
  const trendIcon = {
    up: `${getIcon('trending-up', 14)} `,
    down: `${getIcon('trending-down', 14)} `,
    neutral: '',
  };

  container.innerHTML = liveStats.map(s => `
    <article class="stat-card" aria-label="${s.label}: ${s.value}">
      <div class="stat-card__header">
        <div class="stat-card__icon ${iconColorClass[s.iconColor] || ''}">
          ${getIcon(s.icon, 20)}
        </div>
        <span class="stat-card__trend stat-card__trend--${s.trendDir}">
          ${trendIcon[s.trendDir] || ''}${s.trend}
        </span>
      </div>
      <div class="stat-card__value">${s.value}</div>
      <div class="stat-card__label">${s.label}</div>
      <div class="stat-card__sub">${s.sub}</div>
    </article>
  `).join('');
}

// ── Events ─────────────────────────────────────────────────
function renderEvents() {
  const container = $('#events-list');
  if (!container) return;

  container.innerHTML = EVENTS.map(ev => `
    <article class="event-card" tabindex="0" data-event-id="${ev.id}"
             role="button" aria-label="Event: ${ev.title}">
      <div class="event-card__date">
        <span class="event-card__date-day">${ev.day}</span>
        <span class="event-card__date-mon">${ev.month}</span>
      </div>
      <div class="event-card__body">
        <div class="event-card__tags">
          <span class="badge ${BADGE_MAP[ev.categoryColor] || 'badge-neutral'}">${ev.category}</span>
        </div>
        <h3 class="event-card__title">${ev.title}</h3>
        <div class="event-card__meta">
          <span class="event-card__meta-item">
            ${getIcon('clock', 12)} ${ev.time}
          </span>
          <span class="event-card__meta-item">
            ${getIcon('map-pin', 12)} ${ev.venue}
          </span>
          <span class="event-card__meta-item">
            ${getIcon('users', 12)} ${ev.registrations} registered
          </span>
        </div>
      </div>
      <div class="event-card__action">
        <button class="btn btn-secondary btn-sm" data-action="register" data-id="${ev.id}">
          Register
        </button>
      </div>
    </article>
  `).join('');
}

// ── Announcements ───────────────────────────────────────────
function renderAnnouncements() {
  const container = $('#announcements-list');
  if (!container) return;

  container.innerHTML = ANNOUNCEMENTS.map(ann => `
    <article class="announcement-item" tabindex="0" data-ann-id="${ann.id}">
      <div class="announcement-item__dot announcement-item__dot--${ann.color}"></div>
      <div class="announcement-item__body">
        <div class="announcement-item__title">${ann.title}</div>
        <div class="announcement-item__preview">${ann.preview}</div>
      </div>
      <div class="announcement-item__time">${ann.time}</div>
      ${ann.unread ? '<div class="announcement-item__unread" aria-label="Unread"></div>' : ''}
    </article>
  `).join('');
}

// ── Clubs ───────────────────────────────────────────────────
function renderClubs() {
  const container = $('#clubs-grid');
  if (!container) return;

  // Load join state from LocalStorage (seeded consistently via getJoinedClubs)
  const joinedClubs = getJoinedClubs();

  container.innerHTML = CLUBS.map(club => {
    const isJoined = joinedClubs.includes(club.id);
    return `
      <article class="club-card" data-club-id="${club.id}">
        <div class="club-card__header">
          <div class="club-card__logo" style="background:${club.bg}" aria-hidden="true">
            ${club.emoji}
          </div>
          <div>
            <div class="club-card__name">${club.name}</div>
            <div class="club-card__category">${club.category}</div>
          </div>
        </div>
        <p class="club-card__description">${club.description}</p>
        <div class="club-card__footer">
          <span class="club-card__members">
            ${getIcon('users', 12)} ${club.members} members
          </span>
          <button
            class="club-card__join-btn ${isJoined ? 'is-joined' : ''}"
            data-action="join-club"
            data-id="${club.id}"
            aria-pressed="${isJoined}"
            aria-label="${isJoined ? 'Leave' : 'Join'} ${club.name}"
          >${isJoined ? '✓ Joined' : 'Join'}</button>
        </div>
      </article>
    `;
  }).join('');
}

// ── Quick Actions ───────────────────────────────────────────
function renderQuickActions() {
  const container = $('#quick-actions-grid');
  if (!container) return;

  container.innerHTML = QUICK_ACTIONS.map(action => `
    <a href="${action.href}" class="quick-action-card" data-action-id="${action.id}"
       aria-label="${action.label}">
      <div class="quick-action-card__icon">
        ${getIcon(action.icon, 24)}
      </div>
      <div class="quick-action-card__label">${action.label}</div>
      <div class="quick-action-card__sub">${action.sub}</div>
    </a>
  `).join('');
}

// ── Right Panel: Upcoming Schedule ─────────────────────────
function renderUpcomingSchedule() {
  const container = $('#upcoming-schedule');
  if (!container) return;

  container.innerHTML = UPCOMING_SCHEDULE.map(item => `
    <div class="mini-event">
      <div class="mini-event__date">
        <div class="mini-event__day">${item.day}</div>
        <div class="mini-event__mon">${item.month}</div>
      </div>
      <div>
        <div class="mini-event__title">${item.title}</div>
        <div class="mini-event__time">${item.time}</div>
      </div>
    </div>
  `).join('');
}

// ── Right Panel: Lost & Found ───────────────────────────────
const LF_CATEGORY_ICONS = {
  'Electronics':   'headphones',
  'Books & Notes': 'book-open',
  'Accessories':   'briefcase',
  'ID Cards':      'credit-card',
  'Other':         'search',
};

function formatShortDate(dateStr) {
  if (!dateStr) return '—';
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    const d = new Date(dateStr + 'T00:00:00');
    if (!Number.isNaN(d.getTime())) {
      return d.toLocaleDateString('en-IN', { month: 'short', day: '2-digit' });
    }
  }
  return dateStr;
}

function renderLostFound() {
  const container = $('#lost-found-list');
  if (!container) return;

  const storedItems = Storage.getArray('lost_found_items', []);
  const items = storedItems.length > 0
    ? storedItems.slice(0, 3).map(item => ({
        name: item.name,
        location: item.location,
        date: formatShortDate(item.date),
        status: item.status === 'resolved' ? 'found' : (item.status || item.type || 'lost'),
        icon: LF_CATEGORY_ICONS[item.category] || 'search',
      }))
    : LOST_FOUND_ITEMS;

  container.innerHTML = items.map(item => `
    <div class="lost-found-item">
      <div class="lost-found-item__icon">${getIcon(item.icon, 20)}</div>
      <div>
        <div class="lost-found-item__name">${item.name}</div>
        <div class="lost-found-item__meta">
          ${getIcon('map-pin', 10)} ${item.location} · ${item.date}
        </div>
      </div>
      <div class="lost-found-item__status">
        <span class="badge ${item.status === 'found' ? 'badge-green' : 'badge-red'}">
          ${item.status === 'found' ? 'Found' : 'Lost'}
        </span>
      </div>
    </div>
  `).join('');
}

// ── Event delegation for interactive elements ───────────────
function attachEventHandlers() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === 'join-club') {
      const clubId = parseInt(btn.dataset.id, 10);
      const joinedClubs = getJoinedClubs();
      const isJoined = btn.classList.toggle('is-joined');
      btn.setAttribute('aria-pressed', isJoined);

      if (isJoined) {
        if (!joinedClubs.includes(clubId)) joinedClubs.push(clubId);
        btn.textContent = '✓ Joined';
        const club = CLUBS.find(c => c.id === clubId);
        Toast.success(`You joined ${club?.name || 'the club'}!`);
      } else {
        const idx = joinedClubs.indexOf(clubId);
        if (idx > -1) joinedClubs.splice(idx, 1);
        btn.textContent = 'Join';
        const club = CLUBS.find(c => c.id === clubId);
        Toast.show(`Left ${club?.name || 'the club'}.`, 'info');
      }

      Storage.set('joined_clubs', [...new Set(joinedClubs)]);
      renderStats();
    }

    if (action === 'register') {
      const eventId = parseInt(btn.dataset.id, 10);
      const registeredEvents = Storage.getUniqueIds('registered_events');
      if (!registeredEvents.includes(eventId)) {
        registeredEvents.push(eventId);
        Storage.set('registered_events', registeredEvents);
        const ev = EVENTS.find(e => e.id === eventId);
        Toast.success(`Registered for ${ev?.title || 'the event'}!`);
        btn.textContent = '✓ Registered';
        btn.classList.add('btn-primary');
        btn.classList.remove('btn-secondary');
        btn.disabled = true;
        renderStats();
      }
    }

    if (action === 'view-events') {
      window.location.href = 'events.html';
    }

    if (action === 'view-notices') {
      window.location.href = 'notices.html';
    }
  });

  // Keyboard activation for card elements
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.event-card, .announcement-item');
      if (card) {
        e.preventDefault();
        card.click();
      }
    }
  });

  // Restore registered events from LocalStorage
  const registeredEvents = Storage.getUniqueIds('registered_events');
  EVENTS.forEach(ev => {
    if (registeredEvents.includes(ev.id)) {
      const btn = $(`[data-action="register"][data-id="${ev.id}"]`);
      if (btn) {
        btn.textContent = '✓ Registered';
        btn.classList.add('btn-primary');
        btn.classList.remove('btn-secondary');
        btn.disabled = true;
      }
    }
  });
}

// ── Dashboard initializer ───────────────────────────────────
export function initDashboard() {
  try {
    renderWelcomeBanner();
    renderStats();
    renderEvents();
    renderAnnouncements();
    renderClubs();
    renderQuickActions();
    renderUpcomingSchedule();
    renderLostFound();
    attachEventHandlers();
  } catch (err) {
    console.error('[Dashboard] Initialization error:', err);
  }
}
