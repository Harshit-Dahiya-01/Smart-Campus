// ============================================================
// Smart Campus Connect — Academic Resources Page Logic
// Handles: search, category filter, saved/bookmarked toggle,
//          resource preview modal, LocalStorage persistence
// All data is FICTIONAL / DEMO — NIET 2026–27 academic year
// ============================================================

import { getIcon } from '../utils/icons.js';
import { Storage } from '../utils/storage.js';
import { Toast } from '../components/toast.js';

const $ = (sel, ctx = document) => ctx.querySelector(sel);

const SAVED_KEY = 'saved_resources';

export const RESOURCES_DATA = [
  {
    id: 1,
    title: 'Database Management Systems — Complete Unit 1–5 Notes',
    subjectCode: 'BCS501',
    category: 'Lecture Notes',
    format: 'PDF',
    size: '3.2 MB',
    semester: '5th Sem',
    updated: 'Nov 2026',
    emoji: '📘',
    description: 'Comprehensive handwritten & typed lecture notes covering ER modeling, Relational Algebra, SQL, Normalization (1NF–BCNF), and Transaction Concurrency.',
    topics: ['ER & EER Diagrams', 'SQL Joins & Subqueries', 'Functional Dependencies & BCNF', 'ACID Properties & Two-Phase Locking'],
    uploadedBy: 'Dr. Ankur Sharma (CSE Dept)',
  },
  {
    id: 2,
    title: 'Design & Analysis of Algorithms — PYQs (2022–2025)',
    subjectCode: 'BCS503',
    category: 'PYQs',
    format: 'PDF',
    size: '1.8 MB',
    semester: '5th Sem',
    updated: 'Nov 2026',
    emoji: '📝',
    description: 'Solved AKTU & NIET End-Semester question papers with step-by-step recurrence proofs, dynamic programming tables, and graph algorithms.',
    topics: ['Asymptotic Complexity & Master Theorem', 'Greedy & Dynamic Programming', 'Backtracking & Branch-and-Bound', 'NP-Completeness'],
    uploadedBy: 'Prof. Rakesh Tiwari (CSE Dept)',
  },
  {
    id: 3,
    title: 'Web Technology & UI Engineering — HTML5/CSS3/JS Lab Manual',
    subjectCode: 'BCS552',
    category: 'Lab Manuals',
    format: 'PDF',
    size: '2.6 MB',
    semester: '5th Sem',
    updated: 'Oct 2026',
    emoji: '💻',
    description: 'Official 12-experiment lab manual for Web Technology covering semantic HTML5, responsive CSS Grid/Flexbox, DOM manipulation, and LocalStorage.',
    topics: ['Semantic HTML5 Forms & Accessibility', 'CSS Grid & Mobile-First Media Queries', 'ES6+ Vanilla JavaScript DOM Events', 'Client-Side State with LocalStorage'],
    uploadedBy: 'Prof. Neha Saxena (CSE Dept)',
  },
  {
    id: 4,
    title: 'Computer Networks — Quick Revision Cheat Sheet',
    subjectCode: 'BCS504',
    category: 'Cheat Sheets',
    format: 'PDF',
    size: '840 KB',
    semester: '5th Sem',
    updated: 'Nov 2026',
    emoji: '🌐',
    description: 'Two-page high-yield summary of OSI vs TCP/IP layers, IPv4 subnetting formulas, routing protocols (RIP, OSPF, BGP), and TCP congestion control.',
    topics: ['OSI 7-Layer Protocol Stack', 'CIDR & Subnetting Shortcuts', 'Stop-and-Wait, Go-Back-N, Selective Repeat', 'DNS, HTTP/HTTPS & TLS Handshake'],
    uploadedBy: 'CodeCraft Academic Cell',
  },
  {
    id: 5,
    title: 'DBMS Practical Lab — SQL Queries & PL/SQL Programs',
    subjectCode: 'BCS551',
    category: 'Lab Manuals',
    format: 'ZIP',
    size: '1.4 MB',
    semester: '5th Sem',
    updated: 'Oct 2026',
    emoji: '🗄️',
    description: 'Ready-to-run SQL scripts, triggers, stored procedures, and sample university schema datasets for all DBMS lab experiments.',
    topics: ['DDL & DML Queries', 'Joins, Views & Indexes', 'PL/SQL Cursors & Triggers', 'Exception Handling'],
    uploadedBy: 'Dr. Ankur Sharma (CSE Dept)',
  },
  {
    id: 6,
    title: 'Machine Learning Foundations — Unit 1–4 Slides',
    subjectCode: 'KCS055',
    category: 'Lecture Notes',
    format: 'PDF',
    size: '4.5 MB',
    semester: '5th Sem',
    updated: 'Nov 2026',
    emoji: '🧠',
    description: 'Lecture slide deck covering Linear & Logistic Regression, Decision Trees, SVM, K-Means Clustering, and Bias-Variance Tradeoff.',
    topics: ['Supervised vs Unsupervised Learning', 'Gradient Descent & Cost Functions', 'Random Forests & Boosting', 'ROC-AUC & Cross-Validation'],
    uploadedBy: 'Dr. Kavita Nair (CSE-AI Dept)',
  },
  {
    id: 7,
    title: 'B.Tech CSE 5th Semester — Official Syllabus & Credit Structure',
    subjectCode: 'NIET-SYL',
    category: 'Syllabus',
    format: 'PDF',
    size: '620 KB',
    semester: '5th Sem',
    updated: 'Aug 2026',
    emoji: '📋',
    description: 'Autonomous NIET B.Tech CSE 3rd Year (5th Semester) curriculum, unit-wise syllabus, CO-PO mapping, and evaluation scheme.',
    topics: ['Theory & Lab Credit Distribution', 'Internal Assessment (IA-1 & IA-2) Pattern', 'End-Semester Exam Blueprint', 'Recommended Textbooks'],
    uploadedBy: 'Academic Affairs, NIET',
  },
  {
    id: 8,
    title: 'Database Management Systems — PYQs (2021–2025)',
    subjectCode: 'BCS501',
    category: 'PYQs',
    format: 'PDF',
    size: '2.1 MB',
    semester: '5th Sem',
    updated: 'Nov 2026',
    emoji: '📄',
    description: 'Five-year collection of DBMS end-semester papers with highlighted frequently-asked SQL and normalization problems.',
    topics: ['2025 Odd Sem Paper + Solutions', '2024 Odd Sem Paper + Solutions', 'Important 10-Mark Derivations', 'SQL Query Practice Bank'],
    uploadedBy: 'NIET Central Library',
  },
  {
    id: 9,
    title: 'DSA & Placement Coding — 100 Must-Do Interview Problems',
    subjectCode: 'TNP501',
    category: 'Cheat Sheets',
    format: 'PDF',
    size: '1.1 MB',
    semester: 'All Semesters',
    updated: 'Nov 2026',
    emoji: '🚀',
    description: 'Curated sheet of Arrays, Linked Lists, Trees, Graphs, and DP questions tailored for campus placements (Infosys, Wipro, TCS, Product Roles).',
    topics: ['Sliding Window & Two Pointers', 'Trees & BST Traversals', 'BFS/DFS & Shortest Path', 'Top 20 Dynamic Programming Patterns'],
    uploadedBy: 'Training & Placement Cell, NIET',
  },
];

const CATEGORIES = [
  { label: 'All Resources', value: 'All' },
  { label: 'Lecture Notes', value: 'Lecture Notes' },
  { label: 'PYQs',          value: 'PYQs' },
  { label: 'Lab Manuals',   value: 'Lab Manuals' },
  { label: 'Cheat Sheets',  value: 'Cheat Sheets' },
  { label: 'Syllabus',      value: 'Syllabus' },
];

let activeCategory = 'All';
let searchQuery    = '';
let showSavedOnly  = false;
let openResourceId = null;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getFiltered() {
  const savedIds = Storage.getUniqueIds(SAVED_KEY);
  const q = searchQuery.trim().toLowerCase();

  return RESOURCES_DATA.filter(r => {
    if (showSavedOnly && !savedIds.includes(r.id)) return false;
    if (activeCategory !== 'All' && r.category !== activeCategory) return false;
    if (q !== '') {
      return r.title.toLowerCase().includes(q) ||
        r.subjectCode.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q);
    }
    return true;
  });
}

function renderFilters() {
  const wrap = $('#res-category-filters');
  if (!wrap) return;

  wrap.innerHTML = CATEGORIES.map(cat => {
    const count = cat.value === 'All'
      ? RESOURCES_DATA.length
      : RESOURCES_DATA.filter(r => r.category === cat.value).length;
    const isActive = activeCategory === cat.value;
    return `
      <button
        type="button"
        class="res-filter-btn ${isActive ? 'is-active' : ''}"
        data-category="${cat.value}"
        aria-pressed="${isActive}"
      >
        ${cat.label}
        <span class="res-filter-btn__count">${count}</span>
      </button>
    `;
  }).join('');
}

function renderGrid() {
  const grid    = $('#res-grid');
  const empty   = $('#res-empty');
  const countEl = $('#res-count');
  if (!grid) return;

  const filtered = getFiltered();
  const savedIds = Storage.getUniqueIds(SAVED_KEY);

  if (countEl) {
    countEl.textContent = filtered.length === RESOURCES_DATA.length
      ? `Showing all ${RESOURCES_DATA.length} resources`
      : `${filtered.length} of ${RESOURCES_DATA.length} resources`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;

  grid.innerHTML = filtered.map(r => {
    const isSaved = savedIds.includes(r.id);
    return `
      <article class="res-card" role="listitem" data-res-id="${r.id}">
        <div class="res-card__top">
          <div class="res-card__icon" aria-hidden="true">${r.emoji}</div>
          <button
            type="button"
            class="res-bookmark-btn ${isSaved ? 'is-bookmarked' : ''}"
            data-action="bookmark-res"
            data-id="${r.id}"
            aria-label="${isSaved ? 'Remove from saved' : 'Save resource'}"
            aria-pressed="${isSaved}"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
          </button>
        </div>

        <div class="res-card__badges">
          <span class="badge badge-red">${escapeHtml(r.subjectCode)}</span>
          <span class="badge badge-blue">${escapeHtml(r.category)}</span>
          <span class="badge badge-neutral">${escapeHtml(r.format)}</span>
        </div>

        <h3 class="res-card__title">${escapeHtml(r.title)}</h3>
        <p class="res-card__desc">${escapeHtml(r.description)}</p>

        <div class="res-card__meta">
          <span class="res-card__meta-item">${getIcon('book-open', 12)} ${escapeHtml(r.semester)}</span>
          <span class="res-card__meta-item">${getIcon('package', 12)} ${escapeHtml(r.size)}</span>
          <span class="res-card__meta-item">${getIcon('calendar', 12)} ${escapeHtml(r.updated)}</span>
        </div>

        <div class="res-card__footer">
          <button type="button" class="btn btn-ghost btn-sm" data-action="preview-res" data-id="${r.id}">
            Preview
          </button>
          <button type="button" class="btn btn-primary btn-sm" data-action="download-res" data-id="${r.id}">
            Download
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function toggleBookmark(resId) {
  const res = RESOURCES_DATA.find(r => r.id === resId);
  if (!res) return;

  const saved = Storage.getUniqueIds(SAVED_KEY);
  const idx = saved.indexOf(resId);
  if (idx === -1) {
    saved.push(resId);
    Storage.set(SAVED_KEY, saved);
    Toast.success(`Saved "${res.subjectCode}" resource!`);
  } else {
    saved.splice(idx, 1);
    Storage.set(SAVED_KEY, saved);
    Toast.info('Removed from saved resources.');
  }

  renderGrid();
  if (openResourceId === resId) openModal(resId);
}

function downloadDemo(resId) {
  const res = RESOURCES_DATA.find(r => r.id === resId);
  if (!res) return;
  Toast.success(`Downloading ${res.subjectCode} (${res.format}, ${res.size}) — Demo file ready!`);
}

function openModal(resId) {
  const res = RESOURCES_DATA.find(r => r.id === resId);
  if (!res) return;
  openResourceId = resId;

  const backdrop = $('#res-modal-backdrop');
  const saved = Storage.getUniqueIds(SAVED_KEY);
  const isSaved = saved.includes(res.id);

  const header = $('#res-modal-header');
  if (header) {
    header.innerHTML = `
      <span class="res-modal__header-icon" aria-hidden="true">${res.emoji}</span>
      <div>
        <div style="font-size:var(--font-size-xs);font-weight:700;opacity:0.9;">${escapeHtml(res.subjectCode)} · ${escapeHtml(res.category)}</div>
        <div style="font-size:var(--font-size-sm);font-weight:600;">${escapeHtml(res.format)} · ${escapeHtml(res.size)}</div>
      </div>
    `;
  }

  const tags = $('#res-modal-tags');
  if (tags) {
    tags.innerHTML = `
      <span class="badge badge-red">${escapeHtml(res.subjectCode)}</span>
      <span class="badge badge-blue">${escapeHtml(res.category)}</span>
      <span class="badge badge-neutral">${escapeHtml(res.semester)}</span>
    `;
  }

  const title = $('#res-modal-title');
  if (title) title.textContent = res.title;

  const desc = $('#res-modal-desc');
  if (desc) desc.textContent = res.description;

  const topics = $('#res-modal-topics');
  if (topics) {
    topics.innerHTML = `
      <div class="res-modal__topics-title">Topics Covered</div>
      <ul class="res-modal__topics-list">
        ${res.topics.map(t => `<li>• ${escapeHtml(t)}</li>`).join('')}
      </ul>
    `;
  }

  const meta = $('#res-modal-meta');
  if (meta) {
    meta.innerHTML = `
      <div>
        <span class="res-modal__meta-label">Uploaded By</span>
        <span class="res-modal__meta-value">${escapeHtml(res.uploadedBy)}</span>
      </div>
      <div>
        <span class="res-modal__meta-label">Last Updated</span>
        <span class="res-modal__meta-value">${escapeHtml(res.updated)}</span>
      </div>
    `;
  }

  const actions = $('#res-modal-actions');
  if (actions) {
    actions.innerHTML = `
      <button type="button" class="btn btn-secondary btn-sm" data-action="bookmark-res" data-id="${res.id}">
        ${isSaved ? 'Saved' : 'Save Resource'}
      </button>
      <button type="button" class="btn btn-primary btn-sm" data-action="download-res" data-id="${res.id}">
        Download ${escapeHtml(res.format)}
      </button>
    `;
  }

  backdrop.setAttribute('aria-hidden', 'false');
  backdrop.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => $('#res-modal-close')?.focus(), 50);
}

function closeModal() {
  const backdrop = $('#res-modal-backdrop');
  if (!backdrop) return;
  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  openResourceId = null;
}

function attachHandlers() {
  $('#res-category-filters')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    activeCategory = btn.dataset.category;
    renderFilters();
    renderGrid();
  });

  const searchInput = $('#res-search');
  const clearBtn    = $('#res-search-clear');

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

  $('#res-view-all')?.addEventListener('click', () => {
    showSavedOnly = false;
    $('#res-view-all')?.classList.add('is-active');
    $('#res-view-saved')?.classList.remove('is-active');
    renderGrid();
  });

  $('#res-view-saved')?.addEventListener('click', () => {
    showSavedOnly = true;
    $('#res-view-saved')?.classList.add('is-active');
    $('#res-view-all')?.classList.remove('is-active');
    renderGrid();
  });

  $('#res-clear-filters')?.addEventListener('click', () => {
    activeCategory = 'All';
    searchQuery = '';
    showSavedOnly = false;
    if (searchInput) searchInput.value = '';
    if (clearBtn) clearBtn.hidden = true;
    $('#res-view-all')?.classList.add('is-active');
    $('#res-view-saved')?.classList.remove('is-active');
    renderFilters();
    renderGrid();
  });

  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const id = parseInt(btn.dataset.id, 10);

    if (action === 'bookmark-res') { toggleBookmark(id); return; }
    if (action === 'preview-res')  { openModal(id); return; }
    if (action === 'download-res') { downloadDemo(id); return; }
  });

  $('#res-modal-close')?.addEventListener('click', closeModal);
  $('#res-modal-backdrop')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && openResourceId) closeModal();
  });
}

export function initResources() {
  try {
    renderFilters();
    renderGrid();
    attachHandlers();
  } catch (err) {
    console.error('[Resources] Initialization error:', err);
  }
}
