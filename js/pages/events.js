// ============================================================
// Smart Campus Connect — Events Page Logic
// Handles: filtering, search, featured card, modal, registration
// ============================================================

import { getIcon } from '../utils/icons.js';
import { Storage } from '../utils/storage.js';
import { Toast } from '../components/toast.js';
import { STUDENT, EVENTS } from '../data/sample-data.js';

// ── Helpers ────────────────────────────────────────────────
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// Badge colour → CSS class
const BADGE_MAP = {
  red: 'badge-red', blue: 'badge-blue',
  green: 'badge-green', yellow: 'badge-yellow',
  purple: 'badge-neutral',
};

// ── Extended events data (8 events across categories) ──────
const ALL_EVENTS = [
  ...EVENTS,
  {
    id: 6,
    title: 'Roobaroo Battle of Bands — Auditions',
    category: 'Cultural',
    categoryColor: 'yellow',
    day: '28',
    month: 'Nov',
    time: '2:00 PM – 7:00 PM',
    venue: 'Music Room, Block D',
    registrations: 34,
    featured: false,
    organiser: 'Harmonix Music Club',
    organiserEmoji: '🎵',
    description: 'Open auditions for the Battle of Bands competition at Roobaroo 2027. Solo artists and bands of up to 5 members are welcome. Genres: rock, fusion, Bollywood and indie.',
  },
  {
    id: 7,
    title: 'AI & Machine Learning Summit',
    category: 'Technical',
    categoryColor: 'blue',
    day: '15',
    month: 'Jan',
    time: '10:00 AM – 4:00 PM',
    venue: 'Seminar Hall B, Block A',
    registrations: 212,
    featured: false,
    organiser: 'CSE Department, NIET',
    organiserEmoji: '🤖',
    description: 'A one-day summit exploring the latest in AI, deep learning and generative models. Talks by alumni working at top tech firms, hands-on ML demos and project showcases.',
  },
  {
    id: 8,
    title: 'Entrepreneurship Ideathon 2027',
    category: 'Technical',
    categoryColor: 'red',
    day: '22',
    month: 'Jan',
    time: '9:00 AM – 6:00 PM',
    venue: 'Innovation Lab, Block E',
    registrations: 97,
    featured: false,
    organiser: 'E-Cell NIET',
    organiserEmoji: '🚀',
    description: 'Pitch your startup idea to a panel of investors and industry mentors. Teams of 2–4 students. Best ideas receive incubation support and seed funding up to ₹50,000.',
  },
  {
    id: 9,
    title: 'Inter-College Badminton Tournament',
    category: 'Sports',
    categoryColor: 'green',
    day: '08',
    month: 'Dec',
    time: '7:30 AM onwards',
    venue: 'Indoor Sports Hall, NIET',
    registrations: 68,
    featured: false,
    organiser: 'Athletica Sports Club',
    organiserEmoji: '⚽',
    description: 'Singles and doubles badminton tournament open to all NIET students. Prizes for top 3 in each category. Register as individual or pair.',
  },
];

// ── Gradient themes per category ───────────────────────────
const CATEGORY_GRADIENTS = {
  Hackathon: 'linear-gradient(135deg, #1e3a5f 0%, #1D4ED8 100%)',
  Workshop:  'linear-gradient(135deg, #B91C1C 0%, #7f1d1d 100%)',
  Cultural:  'linear-gradient(135deg, #92400E 0%, #B45309 100%)',
  Sports:    'linear-gradient(135deg, #14532D 0%, #15803D 100%)',
  Technical: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
};

// Category icons for the visual area
const CATEGORY_ICONS = {
  Hackathon: '⚡', Workshop: '🛠️', Cultural: '🎭',
  Sports: '🏆', Technical: '💻',
};

// ── State ──────────────────────────────────────────────────
let activeCategory = 'All';
let searchQuery    = '';
let openEventId    = null;

// ── Category filter definitions ────────────────────────────
const CATEGORIES = [
  { label: 'All Events', value: 'All' },
  { label: 'Technical',  value: 'Technical' },
  { label: 'Hackathon',  value: 'Hackathon' },
  { label: 'Workshop',   value: 'Workshop' },
  { label: 'Cultural',   value: 'Cultural' },
  { label: 'Sports',     value: 'Sports' },
];

// ── Filtered event list ────────────────────────────────────
function getFiltered() {
  return ALL_EVENTS.filter(ev => {
    const matchCat  = activeCategory === 'All' || ev.category === activeCategory;
    const matchSearch = searchQuery.trim() === '' ||
      ev.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.venue.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });
}

// ── Render filter buttons ───────────────────────────────────
function renderFilters() {
  const wrap = $('#category-filters');
  if (!wrap) return;

  wrap.innerHTML = CATEGORIES.map(cat => {
    const count = cat.value === 'All'
      ? ALL_EVENTS.length
      : ALL_EVENTS.filter(e => e.category === cat.value).length;
    return `
      <button
        class="filter-btn ${activeCategory === cat.value ? 'is-active' : ''}"
        data-category="${cat.value}"
        aria-pressed="${activeCategory === cat.value}"
      >
        ${cat.label}
        <span class="filter-btn__count">${count}</span>
      </button>
    `;
  }).join('');
}

// ── Render featured event ───────────────────────────────────
function renderFeatured() {
  const container = $('#featured-event-card');
  const section   = $('#featured-section');
  if (!container) return;

  // Hide featured section when filtering/searching
  const featured = ALL_EVENTS.find(e => e.featured);
  const hideSection = searchQuery.trim() !== '' || activeCategory !== 'All';

  if (!featured || hideSection) {
    section.hidden = true;
    return;
  }
  section.hidden = false;

  const registeredEvents = Storage.get('registered_events', []);
  const isRegistered = registeredEvents.includes(featured.id);
  const gradient = CATEGORY_GRADIENTS[featured.category] || CATEGORY_GRADIENTS.Technical;
  const icon = CATEGORY_ICONS[featured.category] || '🎓';

  container.innerHTML = `
    <article class="featured-event" data-event-id="${featured.id}" role="button" tabindex="0"
             aria-label="Featured event: ${featured.title}">
      <!-- Background -->
      <div class="featured-event__bg">
        <div class="featured-event__bg-pattern" style="background:${gradient}">
          <div class="featured-event__bg-icon" aria-hidden="true">${icon}</div>
        </div>
      </div>
      <div class="featured-event__overlay"></div>

      <!-- Featured badge -->
      <div class="featured-event__badge" aria-label="Featured event">
        ${getIcon('star', 12, 2)} Featured
      </div>

      <!-- Content -->
      <div class="featured-event__content">
        <div class="featured-event__info">
          <div class="featured-event__tags">
            <span class="featured-event__category-badge">${featured.category}</span>
          </div>
          <h2 class="featured-event__title">${featured.title}</h2>
          <p class="featured-event__description">${featured.description}</p>
          <div class="featured-event__meta">
            <span class="featured-event__meta-item">
              ${getIcon('calendar', 15)} ${featured.day} ${featured.month}
            </span>
            <span class="featured-event__meta-item">
              ${getIcon('clock', 15)} ${featured.time}
            </span>
            <span class="featured-event__meta-item">
              ${getIcon('map-pin', 15)} ${featured.venue}
            </span>
          </div>
        </div>
        <div class="featured-event__cta">
          <div class="featured-event__reg-count">
            ${getIcon('users', 15)} ${featured.registrations} registered
          </div>
          <button
            class="featured-event__register-btn ${isRegistered ? 'is-registered' : ''}"
            data-action="register-featured"
            data-id="${featured.id}"
            ${isRegistered ? 'disabled aria-disabled="true"' : ''}
          >
            ${isRegistered
              ? `${getIcon('check-circle', 16)} Registered`
              : `${getIcon('arrow-right', 16)} Register Now`
            }
          </button>
        </div>
      </div>
    </article>
  `;
}

// ── Render event cards grid ─────────────────────────────────
function renderGrid() {
  const grid     = $('#events-grid');
  const empty    = $('#events-empty');
  const countEl  = $('#events-count');
  const headingEl = $('#events-grid-heading');
  if (!grid) return;

  const filtered = getFiltered();
  const registeredEvents = Storage.get('registered_events', []);

  // Update heading and count
  if (headingEl) {
    headingEl.textContent = activeCategory === 'All' ? 'All Events' : `${activeCategory} Events`;
  }
  if (countEl) {
    countEl.textContent = filtered.length === ALL_EVENTS.length
      ? `Showing all ${ALL_EVENTS.length} events`
      : `${filtered.length} of ${ALL_EVENTS.length} events`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  const gradient = cat => CATEGORY_GRADIENTS[cat] || CATEGORY_GRADIENTS.Technical;
  const icon     = cat => CATEGORY_ICONS[cat] || '🎓';

  grid.innerHTML = filtered.map(ev => {
    const isRegistered = registeredEvents.includes(ev.id);
    return `
      <article class="ev-card" role="listitem" data-event-id="${ev.id}"
               tabindex="0" aria-label="Event: ${ev.title}">
        <!-- Image area -->
        <div class="ev-card__image">
          <div class="ev-card__image-bg" style="background:${gradient(ev.category)}">
            <div class="ev-card__bg-icon" aria-hidden="true">${icon(ev.category)}</div>
          </div>
          <div class="ev-card__image-overlay"></div>
          <div class="ev-card__date-pill">
            <span class="ev-card__date-day">${ev.day}</span>
            <span class="ev-card__date-mon">${ev.month}</span>
          </div>
        </div>

        <!-- Body -->
        <div class="ev-card__body">
          <div class="ev-card__tags">
            <span class="badge ${BADGE_MAP[ev.categoryColor] || 'badge-neutral'}">${ev.category}</span>
          </div>
          <h3 class="ev-card__title">${ev.title}</h3>
          <p class="ev-card__description">${ev.description}</p>
          <div class="ev-card__meta">
            <div class="ev-card__meta-row">
              ${getIcon('clock', 13)} ${ev.time}
            </div>
            <div class="ev-card__meta-row">
              ${getIcon('map-pin', 13)} ${ev.venue}
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="ev-card__footer">
          <span class="ev-card__reg-count">
            ${getIcon('users', 13)} ${ev.registrations}
          </span>
          <button
            class="btn btn-sm ${isRegistered ? 'btn-primary' : 'btn-secondary'}"
            data-action="view-details"
            data-id="${ev.id}"
          >
            ${isRegistered ? `${getIcon('check-circle', 13)} Registered` : 'View Details'}
          </button>
        </div>
      </article>
    `;
  }).join('');
}

// ── Render My Registrations section ────────────────────────
function renderMyRegistrations() {
  const list    = $('#my-registrations-list');
  const section = $('#my-registrations-section');
  if (!list) return;

  const registeredIds = Storage.get('registered_events', []);
  const myEvents = ALL_EVENTS.filter(e => registeredIds.includes(e.id));

  if (myEvents.length === 0) {
    section.hidden = true;
    return;
  }
  section.hidden = false;

  list.innerHTML = myEvents.map(ev => `
    <div class="my-reg-item" role="listitem">
      <div class="my-reg-item__date">
        <div class="my-reg-item__day">${ev.day}</div>
        <div class="my-reg-item__mon">${ev.month}</div>
      </div>
      <div class="my-reg-item__info">
        <div class="my-reg-item__title">${ev.title}</div>
        <div class="my-reg-item__meta">
          ${getIcon('clock', 11)} ${ev.time} &nbsp;·&nbsp;
          ${getIcon('map-pin', 11)} ${ev.venue}
        </div>
      </div>
      <div class="my-reg-item__status">
        <span class="badge badge-green">${getIcon('check-circle', 12)} Registered</span>
      </div>
    </div>
  `).join('');
}

// ── Open event details modal ────────────────────────────────
function openModal(eventId) {
  const ev = ALL_EVENTS.find(e => e.id === eventId);
  if (!ev) return;
  openEventId = eventId;

  const backdrop  = $('#event-modal-backdrop');
  const gradient  = CATEGORY_GRADIENTS[ev.category] || CATEGORY_GRADIENTS.Technical;
  const icon      = CATEGORY_ICONS[ev.category] || '🎓';
  const registeredEvents = Storage.get('registered_events', []);
  const isRegistered = registeredEvents.includes(ev.id);

  // Cover
  const cover = $('#modal-cover');
  if (cover) {
    cover.style.background = gradient;
    cover.innerHTML = `<div class="modal__cover-icon" aria-hidden="true">${icon}</div>`;
  }

  // Tags
  const tags = $('#modal-tags');
  if (tags) {
    tags.innerHTML = `
      <span class="badge ${BADGE_MAP[ev.categoryColor] || 'badge-neutral'}">${ev.category}</span>
      ${ev.featured ? '<span class="badge badge-red">' + getIcon('star', 12) + ' Featured</span>' : ''}
    `;
  }

  // Title
  const titleEl = $('#modal-event-title');
  if (titleEl) titleEl.textContent = ev.title;

  // Description
  const desc = $('#modal-description');
  if (desc) desc.textContent = ev.description;

  // Details grid
  const details = $('#modal-details');
  if (details) {
    details.innerHTML = `
      <div class="modal__detail-item">
        <span class="modal__detail-label">Date</span>
        <span class="modal__detail-value">${getIcon('calendar', 15)} ${ev.day} ${ev.month} 2026</span>
      </div>
      <div class="modal__detail-item">
        <span class="modal__detail-label">Time</span>
        <span class="modal__detail-value">${getIcon('clock', 15)} ${ev.time}</span>
      </div>
      <div class="modal__detail-item modal__detail-item--full">
        <span class="modal__detail-label">Venue</span>
        <span class="modal__detail-value">${getIcon('map-pin', 15)} ${ev.venue}</span>
      </div>
    `;
  }

  // Organiser
  const organiser = $('#modal-organiser');
  if (organiser) {
    const org = ev.organiser || 'NIET Student Affairs Cell';
    const emoji = ev.organiserEmoji || '🎓';
    organiser.innerHTML = `
      <div class="modal__organiser-logo" aria-hidden="true">${emoji}</div>
      <div>
        <div class="modal__organiser-name">${org}</div>
        <div class="modal__organiser-label">Organising Authority</div>
      </div>
    `;
  }

  // Registration info
  const regInfo = $('#modal-reg-info');
  if (regInfo) {
    regInfo.innerHTML = `
      <div class="modal__reg-stat">
        <span class="modal__reg-number">${ev.registrations}</span>
        <span class="modal__reg-label">Registered</span>
      </div>
      <div class="modal__reg-divider" aria-hidden="true"></div>
      <div class="modal__reg-stat">
        <span class="modal__reg-number">${isRegistered ? '✓' : 'Open'}</span>
        <span class="modal__reg-label">${isRegistered ? 'You\'re In!' : 'Registration'}</span>
      </div>
    `;
  }

  // Actions
  const actions = $('#modal-actions');
  if (actions) {
    actions.innerHTML = `
      <button
        class="btn modal__register-btn ${isRegistered ? 'btn-ghost' : 'btn-primary'}"
        data-action="register-modal"
        data-id="${ev.id}"
        ${isRegistered ? 'disabled aria-disabled="true"' : ''}
      >
        ${isRegistered
          ? `${getIcon('check-circle', 16)} Already Registered`
          : `${getIcon('arrow-right', 16)} Register Now`
        }
      </button>
    `;
  }

  // Show backdrop
  backdrop.setAttribute('aria-hidden', 'false');
  backdrop.classList.add('is-open');
  document.body.style.overflow = 'hidden';

  // Focus close button
  setTimeout(() => $('#modal-close-btn')?.focus(), 50);
}

// ── Close modal ─────────────────────────────────────────────
function closeModal() {
  const backdrop = $('#event-modal-backdrop');
  if (!backdrop) return;
  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  openEventId = null;
}

// ── Handle registration ─────────────────────────────────────
function registerEvent(eventId) {
  const ev = ALL_EVENTS.find(e => e.id === eventId);
  if (!ev) return;

  const registeredEvents = Storage.get('registered_events', []);
  if (registeredEvents.includes(eventId)) {
    Toast.show('You are already registered for this event.', 'info');
    return;
  }

  registeredEvents.push(eventId);
  Storage.set('registered_events', registeredEvents);

  Toast.success(`🎉 Registered for ${ev.title}!`);

  // Re-render everything
  renderFeatured();
  renderGrid();
  renderMyRegistrations();
  if (openEventId === eventId) openModal(eventId);
}

// ── Live clock ──────────────────────────────────────────────
function startLiveClock() {
  const clockEl = $('#live-clock');
  if (!clockEl) return;
  const update = () => {
    clockEl.textContent = new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit', minute: '2-digit', hour12: true,
    });
  };
  update();
  setInterval(update, 1000);
}

// ── Render student info in navbar/sidebar ───────────────────
function renderStudentInfo() {
  const sidebarName = $('#sidebar-user-name');
  const sidebarId   = $('#sidebar-user-id');
  if (sidebarName) sidebarName.textContent = STUDENT.name;
  if (sidebarId)   sidebarId.textContent   = STUDENT.rollNo;

  $$('.navbar__avatar-initials').forEach(el => { el.textContent = STUDENT.initials; });
  const navName = $('#navbar-student-name');
  const navRole = $('#navbar-student-role');
  if (navName) navName.textContent = STUDENT.name;
  if (navRole) navRole.textContent = `${STUDENT.branch}, ${STUDENT.year}`;
}

// ── Attach all event handlers ───────────────────────────────
function attachHandlers() {
  // Category filter clicks
  $('#category-filters')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    activeCategory = btn.dataset.category;
    renderFilters();
    renderFeatured();
    renderGrid();
  });

  // Page search
  const searchInput = $('#events-search');
  const clearBtn    = $('#events-search-clear');

  searchInput?.addEventListener('input', e => {
    searchQuery = e.target.value;
    if (clearBtn) clearBtn.hidden = searchQuery === '';
    renderFeatured();
    renderGrid();
  });

  clearBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    searchQuery = '';
    clearBtn.hidden = true;
    searchInput?.focus();
    renderFeatured();
    renderGrid();
  });

  // Clear filters button (empty state)
  $('#events-clear-filters')?.addEventListener('click', () => {
    activeCategory = 'All';
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    if (clearBtn) clearBtn.hidden = true;
    renderFilters();
    renderFeatured();
    renderGrid();
  });

  // Event card / featured card click → view details or register
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (btn) {
      const action = btn.dataset.action;
      const id     = parseInt(btn.dataset.id, 10);

      if (action === 'view-details') { openModal(id); return; }
      if (action === 'register-featured' || action === 'register-modal') {
        registerEvent(id); return;
      }
    }

    // Click on card body → open modal
    const card = e.target.closest('.ev-card, .featured-event');
    if (card && !e.target.closest('button')) {
      const id = parseInt(card.dataset.eventId, 10);
      if (id) openModal(id);
    }
  });

  // Keyboard for cards
  document.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.ev-card, .featured-event')) {
      e.preventDefault();
      const id = parseInt(e.target.closest('[data-event-id]')?.dataset.eventId, 10);
      if (id) openModal(id);
    }
  });

  // Modal close
  $('#modal-close-btn')?.addEventListener('click', closeModal);
  $('#event-modal-backdrop')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && openEventId) closeModal();
  });
}

// ── Public initializer ──────────────────────────────────────
export function initEvents() {
  try {
    renderStudentInfo();
    renderFilters();
    renderFeatured();
    renderGrid();
    renderMyRegistrations();
    attachHandlers();
    startLiveClock();
  } catch (err) {
    console.error('[Events] Initialization error:', err);
  }
}
