// ============================================================
// Smart Campus Connect — Lost & Found Page Logic
// Handles: Lost/Found tabs, search, category filters,
//          report lost/found modal form + validation,
//          item details modal, mark as resolved, LocalStorage
// All data is FICTIONAL / DEMO — NIET 2026–27 academic year
// ============================================================

import { getIcon } from '../utils/icons.js';
import { Storage } from '../utils/storage.js';
import { Toast } from '../components/toast.js';

// ── Helpers ────────────────────────────────────────────────
const $ = (sel, ctx = document) => ctx.querySelector(sel);

const STORAGE_KEY = 'lost_found_items';

// Category → Visual Styling
const CATEGORY_STYLES = {
  'Electronics':   { emoji: '🎧', bg: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)', badge: 'badge-blue' },
  'Books & Notes': { emoji: '📘', bg: 'linear-gradient(135deg, #FEF9C3 0%, #FEF08A 100%)', badge: 'badge-yellow' },
  'Accessories':   { emoji: '🎒', bg: 'linear-gradient(135deg, #FEF2F2 0%, #FEE2E2 100%)', badge: 'badge-red' },
  'ID Cards':      { emoji: '🪪', bg: 'linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%)', badge: 'badge-green' },
  'Other':         { emoji: '📦', bg: 'linear-gradient(135deg, #F1F5F9 0%, #E2E8F0 100%)', badge: 'badge-neutral' },
};

const CATEGORIES = [
  { label: 'All Items',     value: 'All' },
  { label: 'Electronics',   value: 'Electronics' },
  { label: 'Books & Notes', value: 'Books & Notes' },
  { label: 'Accessories',   value: 'Accessories' },
  { label: 'ID Cards',      value: 'ID Cards' },
  { label: 'Other',         value: 'Other' },
];

// ── 8 Realistic Fictional Sample Listings (NIET 2026–27) ───
const DEFAULT_ITEMS = [
  {
    id: 1,
    name: 'Black Laptop Bag',
    category: 'Accessories',
    type: 'lost',
    status: 'lost',
    date: '2026-11-22',
    location: 'Block C, 2nd Floor (Lab Corridor)',
    shortDesc: 'Black HP 15.6-inch laptop backpack with a red keychain attached to the front zipper.',
    fullDesc: 'Lost a black HP 15.6-inch laptop backpack near Lab Complex 2 on the 2nd floor of Block C. It has a small red NIETHack keychain on the front pocket and contains a notebook and charger.',
    contact: 'NIET Student Help Desk · Block A, Room 102 (Demo: helpdesk@niet-demo.edu)',
    imageUrl: '',
  },
  {
    id: 2,
    name: 'Scientific Calculator (Casio fx-991EX)',
    category: 'Electronics',
    type: 'found',
    status: 'found',
    date: '2026-11-23',
    location: 'Seminar Hall A, Block B',
    shortDesc: 'Black Casio ClassWiz scientific calculator left on the third-row desk after morning lecture.',
    fullDesc: 'Found a Casio fx-991EX ClassWiz scientific calculator on the third-row bench in Seminar Hall A after the 11 AM Data Structures lecture. Submitted to the Block B reception desk.',
    contact: 'Block B Reception Desk · Ground Floor (Demo: blockb-desk@niet-demo.edu)',
    imageUrl: '',
  },
  {
    id: 3,
    name: 'Student ID Card (Demo Roll 2200980100089)',
    category: 'ID Cards',
    type: 'found',
    status: 'found',
    date: '2026-11-20',
    location: 'Central Library, Reading Room 1',
    shortDesc: 'NIET student ID card with red lanyard found near the reference book shelves.',
    fullDesc: 'A fictional demo NIET student ID card (Roll No. 2200980100089) with a red NIET lanyard was found near the reference section in Central Library. Owner can claim it at the Library Circulation Desk.',
    contact: 'Central Library Circulation Desk (Demo: library@niet-demo.edu)',
    imageUrl: '',
  },
  {
    id: 4,
    name: 'Insulated Steel Water Bottle',
    category: 'Other',
    type: 'lost',
    status: 'lost',
    date: '2026-11-21',
    location: 'NIET Sports Ground',
    shortDesc: 'Matte navy blue 1-litre Milton insulated water bottle left near the cricket pavilion.',
    fullDesc: 'Left my matte navy blue 1L Milton stainless steel water bottle on the bleachers near the NIET Sports Ground pavilion after evening practice.',
    contact: 'Sports Complex Reception (Demo: sports@niet-demo.edu)',
    imageUrl: '',
  },
  {
    id: 5,
    name: 'Bluetooth Earbuds (White Case)',
    category: 'Electronics',
    type: 'found',
    status: 'found',
    date: '2026-11-21',
    location: 'NIET Main Canteen',
    shortDesc: 'True wireless earbuds in a white charging case found on a corner table near the juice counter.',
    fullDesc: 'Found a pair of white wireless Bluetooth earbuds inside their charging case at the NIET Main Canteen. Currently held safely at the Student Affairs Cell; owner should describe the brand/markings to claim.',
    contact: 'Student Affairs Cell, Block E (Demo: affairs@niet-demo.edu)',
    imageUrl: '',
  },
  {
    id: 6,
    name: 'Engineering Mathematics Notebook',
    category: 'Books & Notes',
    type: 'lost',
    status: 'lost',
    date: '2026-11-19',
    location: 'Block A, Room 204',
    shortDesc: 'Spiral-bound A4 Classmate notebook with Engineering Mathematics-III handwritten notes.',
    fullDesc: 'Misplaced a spiral-bound A4 Classmate notebook with a blue geometric cover containing complete Engineering Mathematics-III lecture notes and solved tutorial sheets.',
    contact: 'Block A Lost & Found Box (Demo: cse-office@niet-demo.edu)',
    imageUrl: '',
  },
  {
    id: 7,
    name: 'College Hoodie (Charcoal Grey)',
    category: 'Accessories',
    type: 'found',
    status: 'found',
    date: '2026-11-18',
    location: 'Open Air Theatre (OAT)',
    shortDesc: 'Charcoal grey zip-up hoodie (Size M) with NIET TechFest crest found after club rehearsal.',
    fullDesc: 'A charcoal grey zip-up hoodie (Size M) was left on the stone steps of the Open Air Theatre after evening cultural rehearsals. Available for pickup at the Student Activity Center.',
    contact: 'Student Activity Center, Block E (Demo: sac@niet-demo.edu)',
    imageUrl: '',
  },
  {
    id: 8,
    name: 'Analog Wrist Watch (Silver Strap)',
    category: 'Accessories',
    type: 'lost',
    status: 'lost',
    date: '2026-11-24',
    location: 'Block D, Washroom & Corridor',
    shortDesc: 'Classic silver stainless-steel analog wrist watch with a dark blue dial.',
    fullDesc: 'Lost a silver metal-strap analog wrist watch with a dark blue dial near the 1st-floor corridor of Block D around 2:30 PM.',
    contact: 'NIET Security & Help Desk, Main Gate (Demo: security@niet-demo.edu)',
    imageUrl: '',
  },
];

// ── State ──────────────────────────────────────────────────
let activeTab      = 'lost'; // 'lost' | 'found'
let activeCategory = 'All';
let searchQuery    = '';
let openDetailId   = null;

// ── Storage Helpers ────────────────────────────────────────
function loadItems() {
  const stored = Storage.get(STORAGE_KEY, null);
  if (stored === null) {
    Storage.set(STORAGE_KEY, DEFAULT_ITEMS);
    return [...DEFAULT_ITEMS];
  }
  return Array.isArray(stored) ? stored : [...DEFAULT_ITEMS];
}

function saveItems(items) {
  Storage.set(STORAGE_KEY, items);
}

// ── Date Formatter ─────────────────────────────────────────
function formatDate(isoDate) {
  if (!isoDate) return '—';
  const d = new Date(isoDate + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

// ── Filter Logic ───────────────────────────────────────────
function getFilteredItems(items) {
  const q = searchQuery.trim().toLowerCase();
  return items.filter(item => {
    const matchTab = item.type === activeTab;
    const matchCat = activeCategory === 'All' || item.category === activeCategory;
    const matchQuery = q === '' ||
      item.name.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.shortDesc.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchTab && matchCat && matchQuery;
  });
}

// ── Render Tabs Counts ─────────────────────────────────────
function renderTabCounts(items) {
  const lostCount  = items.filter(i => i.type === 'lost').length;
  const foundCount = items.filter(i => i.type === 'found').length;

  const lostEl  = $('#tab-lost-count');
  const foundEl = $('#tab-found-count');
  if (lostEl)  lostEl.textContent  = lostCount;
  if (foundEl) foundEl.textContent = foundCount;
}

// ── Render Category Filters ────────────────────────────────
function renderCategoryFilters(items) {
  const wrap = $('#lf-category-filters');
  if (!wrap) return;

  const tabItems = items.filter(i => i.type === activeTab);

  wrap.innerHTML = CATEGORIES.map(cat => {
    const count = cat.value === 'All'
      ? tabItems.length
      : tabItems.filter(i => i.category === cat.value).length;
    const isActive = activeCategory === cat.value;
    return `
      <button
        type="button"
        class="lf-filter-btn ${isActive ? 'is-active' : ''}"
        data-category="${cat.value}"
        aria-pressed="${isActive}"
      >
        ${cat.label}
        <span class="lf-filter-btn__count">${count}</span>
      </button>
    `;
  }).join('');
}

// ── Status Badge Helper ────────────────────────────────────
function getStatusBadgeHtml(status) {
  if (status === 'resolved') {
    return `<span class="badge badge-green">${getIcon('check-circle', 12)} Resolved</span>`;
  }
  if (status === 'found') {
    return `<span class="badge badge-blue">Found</span>`;
  }
  return `<span class="badge badge-red">Lost</span>`;
}

// ── Render Item Cards Grid ─────────────────────────────────
function renderGrid() {
  const items    = loadItems();
  const grid     = $('#lf-grid');
  const empty    = $('#lf-empty');
  const countEl  = $('#lf-results-count');
  if (!grid) return;

  renderTabCounts(items);
  renderCategoryFilters(items);

  const filtered = getFilteredItems(items);
  const tabTotal = items.filter(i => i.type === activeTab).length;

  if (countEl) {
    countEl.textContent = filtered.length === tabTotal
      ? `Showing ${filtered.length} ${activeTab} ${filtered.length === 1 ? 'item' : 'items'}`
      : `${filtered.length} of ${tabTotal} ${activeTab} items`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;

  grid.innerHTML = filtered.map(item => {
    const catStyle = CATEGORY_STYLES[item.category] || CATEGORY_STYLES['Other'];
    const isResolved = item.status === 'resolved';
    const mediaHtml = item.imageUrl
      ? `<img class="lf-card__img" src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.name)}" width="320" height="148" loading="lazy">`
      : `<div class="lf-card__placeholder" style="background:${catStyle.bg}" aria-hidden="true">${catStyle.emoji}</div>`;

    return `
      <article class="lf-card ${isResolved ? 'lf-card--resolved' : ''}" role="listitem" data-item-id="${item.id}">
        <div class="lf-card__media">
          ${mediaHtml}
          <div class="lf-card__status-badge">
            ${getStatusBadgeHtml(item.status)}
          </div>
        </div>

        <div class="lf-card__body">
          <div class="lf-card__tags">
            <span class="badge ${catStyle.badge}">${escapeHtml(item.category)}</span>
          </div>
          <h3 class="lf-card__title">${escapeHtml(item.name)}</h3>
          <p class="lf-card__desc">${escapeHtml(item.shortDesc)}</p>
          <div class="lf-card__meta">
            <div class="lf-card__meta-row">
              ${getIcon('calendar', 13)} ${formatDate(item.date)}
            </div>
            <div class="lf-card__meta-row">
              ${getIcon('map-pin', 13)} ${escapeHtml(item.location)}
            </div>
          </div>
        </div>

        <div class="lf-card__footer">
          <button
            type="button"
            class="btn btn-secondary btn-sm"
            data-action="view-item"
            data-id="${item.id}"
          >
            View Details
          </button>
        </div>
      </article>
    `;
  }).join('');

  // Attach image fallback if an optional URL fails to load
  grid.querySelectorAll('.lf-card__img').forEach(img => {
    img.addEventListener('error', () => {
      const cardId = parseInt(img.closest('.lf-card')?.dataset.itemId, 10);
      const item = items.find(i => i.id === cardId);
      const catStyle = CATEGORY_STYLES[item?.category] || CATEGORY_STYLES['Other'];
      const placeholder = document.createElement('div');
      placeholder.className = 'lf-card__placeholder';
      placeholder.style.background = catStyle.bg;
      placeholder.setAttribute('aria-hidden', 'true');
      placeholder.textContent = catStyle.emoji;
      img.replaceWith(placeholder);
    });
  });
}

// ── Escape HTML to prevent XSS from user-submitted strings ─
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ── Item Details Modal ─────────────────────────────────────
function openDetailModal(itemId) {
  const items = loadItems();
  const item  = items.find(i => i.id === itemId);
  if (!item) return;
  openDetailId = itemId;

  const backdrop = $('#lf-detail-backdrop');
  const catStyle = CATEGORY_STYLES[item.category] || CATEGORY_STYLES['Other'];
  const isResolved = item.status === 'resolved';

  const cover = $('#lf-detail-cover');
  if (cover) {
    if (item.imageUrl) {
      cover.innerHTML = `<img class="lf-detail-modal__img" src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.name)}" width="600" height="200">`;
      const img = cover.querySelector('img');
      img?.addEventListener('error', () => {
        cover.style.background = catStyle.bg;
        cover.innerHTML = `<div class="lf-detail-modal__cover-icon" aria-hidden="true">${catStyle.emoji}</div>`;
      });
    } else {
      cover.style.background = catStyle.bg;
      cover.innerHTML = `<div class="lf-detail-modal__cover-icon" aria-hidden="true">${catStyle.emoji}</div>`;
    }
  }

  const tags = $('#lf-detail-tags');
  if (tags) {
    tags.innerHTML = `
      <span class="badge ${catStyle.badge}">${escapeHtml(item.category)}</span>
      ${getStatusBadgeHtml(item.status)}
    `;
  }

  const titleEl = $('#lf-detail-title');
  if (titleEl) titleEl.textContent = item.name;

  const descEl = $('#lf-detail-desc');
  if (descEl) descEl.textContent = item.fullDesc;

  const gridEl = $('#lf-detail-grid');
  if (gridEl) {
    gridEl.innerHTML = `
      <div class="lf-detail-modal__item">
        <span class="lf-detail-modal__label">${item.type === 'lost' ? 'Date Lost' : 'Date Found'}</span>
        <span class="lf-detail-modal__value">${getIcon('calendar', 15)} ${formatDate(item.date)}</span>
      </div>
      <div class="lf-detail-modal__item">
        <span class="lf-detail-modal__label">Campus Location</span>
        <span class="lf-detail-modal__value">${getIcon('map-pin', 15)} ${escapeHtml(item.location)}</span>
      </div>
      <div class="lf-detail-modal__item">
        <span class="lf-detail-modal__label">Category</span>
        <span class="lf-detail-modal__value">${getIcon('tag', 15)} ${escapeHtml(item.category)}</span>
      </div>
      <div class="lf-detail-modal__item">
        <span class="lf-detail-modal__label">Current Status</span>
        <span class="lf-detail-modal__value">${getStatusBadgeHtml(item.status)}</span>
      </div>
    `;
  }

  const contactEl = $('#lf-detail-contact');
  if (contactEl) {
    const heading = item.type === 'found' ? 'Claim Instructions (Demo)' : 'Contact Instructions (Demo)';
    contactEl.innerHTML = `
      <div class="lf-detail-modal__contact-title">
        ${getIcon('help-circle', 16)} ${heading}
      </div>
      <div>${escapeHtml(item.contact)}</div>
    `;
  }

  const actionsEl = $('#lf-detail-actions');
  if (actionsEl) {
    actionsEl.innerHTML = `
      <button
        type="button"
        class="btn ${isResolved ? 'btn-ghost' : 'btn-primary'}"
        data-action="mark-resolved"
        data-id="${item.id}"
        ${isResolved ? 'disabled aria-disabled="true"' : ''}
      >
        ${getIcon('check-circle', 16)} ${isResolved ? 'Marked as Resolved' : 'Mark as Resolved'}
      </button>
    `;
  }

  backdrop.setAttribute('aria-hidden', 'false');
  backdrop.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => $('#lf-detail-close')?.focus(), 50);
}

function closeDetailModal() {
  const backdrop = $('#lf-detail-backdrop');
  if (!backdrop) return;
  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  openDetailId = null;
}

// ── Mark as Resolved ───────────────────────────────────────
function markItemResolved(itemId) {
  const items = loadItems();
  const idx   = items.findIndex(i => i.id === itemId);
  if (idx === -1) return;

  if (items[idx].status === 'resolved') return;

  items[idx].status = 'resolved';
  saveItems(items);
  Toast.success(`"${items[idx].name}" marked as Resolved!`);

  renderGrid();
  if (openDetailId === itemId) openDetailModal(itemId);
}

// ── Report Modal Form ──────────────────────────────────────
function openReportModal(type) {
  const backdrop  = $('#lf-report-backdrop');
  const form      = $('#lf-report-form');
  const typeInput = $('#lf-form-type');
  const badge     = $('#lf-report-type-badge');
  const title     = $('#lf-report-title');
  const dateInput = $('#lf-item-date');

  if (!backdrop || !form) return;

  form.reset();
  clearFormErrors();

  typeInput.value = type;
  if (type === 'lost') {
    badge.className = 'badge badge-red';
    badge.textContent = 'Lost Item';
    title.textContent = 'Report Lost Item';
  } else {
    badge.className = 'badge badge-blue';
    badge.textContent = 'Found Item';
    title.textContent = 'Report Found Item';
  }

  // Default date to today
  if (dateInput) {
    dateInput.value = new Date().toISOString().split('T')[0];
  }

  backdrop.setAttribute('aria-hidden', 'false');
  backdrop.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => $('#lf-item-name')?.focus(), 50);
}

function closeReportModal() {
  const backdrop = $('#lf-report-backdrop');
  if (!backdrop) return;
  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function clearFormErrors() {
  document.querySelectorAll('.lf-form__error').forEach(el => { el.textContent = ''; });
  document.querySelectorAll('.lf-form__input.is-invalid').forEach(el => { el.classList.remove('is-invalid'); });
}

function setFieldError(inputId, errId, message) {
  const input = $(`#${inputId}`);
  const err   = $(`#${errId}`);
  if (input) input.classList.add('is-invalid');
  if (err)   err.textContent = message;
  return input;
}

function validateAndSubmitForm(e) {
  e.preventDefault();
  clearFormErrors();

  const type     = $('#lf-form-type')?.value === 'found' ? 'found' : 'lost';
  const name     = $('#lf-item-name')?.value.trim() || '';
  const category = $('#lf-item-category')?.value || '';
  const desc     = $('#lf-item-desc')?.value.trim() || '';
  const date     = $('#lf-item-date')?.value || '';
  const location = $('#lf-item-location')?.value.trim() || '';
  const contact  = $('#lf-item-contact')?.value.trim() || '';
  const imageUrl = $('#lf-item-image')?.value.trim() || '';

  let firstInvalid = null;

  if (name.length < 3) {
    firstInvalid = firstInvalid || setFieldError('lf-item-name', 'err-item-name', 'Please enter at least 3 characters.');
  }
  if (!category) {
    firstInvalid = firstInvalid || setFieldError('lf-item-category', 'err-item-category', 'Please select a category.');
  }
  if (desc.length < 10) {
    firstInvalid = firstInvalid || setFieldError('lf-item-desc', 'err-item-desc', 'Please provide at least 10 characters.');
  }
  if (!date) {
    firstInvalid = firstInvalid || setFieldError('lf-item-date', 'err-item-date', 'Please select a date.');
  }
  if (location.length < 3) {
    firstInvalid = firstInvalid || setFieldError('lf-item-location', 'err-item-location', 'Please enter the campus location.');
  }
  if (contact.length < 4) {
    firstInvalid = firstInvalid || setFieldError('lf-item-contact', 'err-item-contact', 'Please enter demo contact instructions.');
  }
  if (imageUrl !== '') {
    try {
      const parsed = new URL(imageUrl);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        throw new Error('Invalid protocol');
      }
    } catch {
      firstInvalid = firstInvalid || setFieldError('lf-item-image', 'err-item-image', 'Please enter a valid http/https image URL.');
    }
  }

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  const items = loadItems();
  const newItem = {
    id: Date.now(),
    name,
    category,
    type,
    status: type,
    date,
    location,
    shortDesc: desc.length > 100 ? desc.slice(0, 97) + '…' : desc,
    fullDesc: desc,
    contact,
    imageUrl,
    reportedByUser: true,
  };

  items.unshift(newItem);
  saveItems(items);

  // Switch to the submitted item's tab & reset filters so user sees it immediately
  activeTab = type;
  activeCategory = 'All';
  searchQuery = '';
  const searchInput = $('#lf-search');
  const clearBtn    = $('#lf-search-clear');
  if (searchInput) searchInput.value = '';
  if (clearBtn) clearBtn.hidden = true;
  updateTabButtons();

  closeReportModal();
  renderGrid();
  Toast.success(type === 'lost' ? 'Lost item reported!' : 'Found item reported!');
}

function updateTabButtons() {
  const lostTab  = $('#tab-lost');
  const foundTab = $('#tab-found');
  if (lostTab) {
    const isLost = activeTab === 'lost';
    lostTab.classList.toggle('is-active', isLost);
    lostTab.setAttribute('aria-selected', String(isLost));
  }
  if (foundTab) {
    const isFound = activeTab === 'found';
    foundTab.classList.toggle('is-active', isFound);
    foundTab.setAttribute('aria-selected', String(isFound));
  }
}

// ── Event Handlers ─────────────────────────────────────────
function attachHandlers() {
  // Report buttons
  $('#btn-report-lost')?.addEventListener('click', () => openReportModal('lost'));
  $('#btn-report-found')?.addEventListener('click', () => openReportModal('found'));

  // Tabs
  document.querySelector('.lf-tabs')?.addEventListener('click', e => {
    const tab = e.target.closest('[data-tab]');
    if (!tab) return;
    activeTab = tab.dataset.tab;
    activeCategory = 'All';
    updateTabButtons();
    renderGrid();
  });

  // Category filters
  $('#lf-category-filters')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    activeCategory = btn.dataset.category;
    renderGrid();
  });

  // Search
  const searchInput = $('#lf-search');
  const clearBtn    = $('#lf-search-clear');

  searchInput?.addEventListener('input', e => {
    searchQuery = e.target.value;
    if (clearBtn) clearBtn.hidden = searchQuery === '';
    renderGrid();
  });

  clearBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    searchQuery = '';
    clearBtn.hidden = true;
    searchInput?.focus();
    renderGrid();
  });

  // Empty state clear filters
  $('#lf-clear-filters')?.addEventListener('click', () => {
    activeCategory = 'All';
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    if (clearBtn) clearBtn.hidden = true;
    renderGrid();
  });

  // Delegated card & modal actions
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const id     = parseInt(btn.dataset.id, 10);

    if (action === 'view-item')     { openDetailModal(id); return; }
    if (action === 'mark-resolved') { markItemResolved(id); return; }
  });

  // Detail modal close
  $('#lf-detail-close')?.addEventListener('click', closeDetailModal);
  $('#lf-detail-backdrop')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeDetailModal();
  });

  // Report modal close & form submit
  $('#lf-report-close')?.addEventListener('click', closeReportModal);
  $('#lf-form-cancel')?.addEventListener('click', closeReportModal);
  $('#lf-report-backdrop')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeReportModal();
  });
  $('#lf-report-form')?.addEventListener('submit', validateAndSubmitForm);

  // Escape key closes open modals
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (openDetailId !== null) closeDetailModal();
    if ($('#lf-report-backdrop')?.classList.contains('is-open')) closeReportModal();
  });
}

// ── Public Initializer ─────────────────────────────────────
export function initLostFound() {
  try {
    updateTabButtons();
    renderGrid();
    attachHandlers();
  } catch (err) {
    console.error('[Lost & Found] Initialization error:', err);
  }
}
