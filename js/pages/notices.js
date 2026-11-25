// ============================================================
// Smart Campus Connect — Notices / Announcements Page Logic
// Handles: search, category filter, priority filter, bookmark,
//          modal detail view, LocalStorage persistence
// All data is FICTIONAL / DEMO — NIET 2026-27 academic year
// ============================================================

import { getIcon } from '../utils/icons.js';
import { Storage } from '../utils/storage.js';
import { Toast } from '../components/toast.js';
import { STUDENT } from '../data/sample-data.js';

// ── Helpers ────────────────────────────────────────────────
const $ = (sel, ctx = document) => ctx.querySelector(sel);

// ── Notices data (10 realistic NIET notices, 2026-27) ──────
const NOTICES = [
  {
    id: 1,
    title: 'End-Semester Examination Schedule — December 2026',
    preview: 'ESE timetable is now live. Exams begin Dec 15. Hall tickets available from Dec 10.',
    fullText: `The End-Semester Examination (ESE) schedule for the odd semester (July–December 2026) has been officially released by the NIET Examination Cell.\n\nKey dates:\n• Hall ticket download: December 10–14, 2026\n• Examinations begin: December 15, 2026\n• Examinations end: December 28, 2026\n• Result declaration: January 20, 2027 (tentative)\n\nStudents must carry a valid hall ticket and NIET ID card to the examination hall. Use of any electronic device other than a simple calculator (where permitted) is strictly prohibited.\n\nFor discrepancies in hall tickets, contact the Examination Cell (Block A, Room 108) before December 13.`,
    category: 'Examination',
    priority: 'Urgent',
    issuedBy: 'NIET Examination Cell',
    department: 'Academic Affairs',
    date: 'Nov 23, 2026',
    unread: true,
    icon: '📋',
  },
  {
    id: 2,
    title: 'Roobaroo Cultural Fest 2027 — Registrations Now Open',
    preview: 'Register your team for Roobaroo (Jan 17, 2027). Battle of Bands, Nukkad Natak, Solo Dance and more.',
    fullText: `Roobaroo — NIET's annual cultural extravaganza — returns bigger than ever on January 17, 2027!\n\nOpen categories:\n• Battle of Bands (bands of up to 5)\n• Solo & Group Dance Competition\n• Nukkad Natak (street play)\n• Fashion Show\n• Stand-Up Comedy\n• Photography Contest (submissions open from Jan 5)\n\nRegistration deadline: January 10, 2027\nRegistration fee: ₹100 per participant (collected at the venue)\n\nAll NIET students are welcome. Registrations are open via Smart Campus Connect (Events page) or directly at the Student Affairs Cell, Block E.\n\nFor queries, contact: roobaroo@niet.ac.in`,
    category: 'Events',
    priority: 'Normal',
    issuedBy: 'Student Affairs Cell, NIET',
    department: 'Student Welfare',
    date: 'Nov 22, 2026',
    unread: true,
    icon: '🎭',
  },
  {
    id: 3,
    title: 'NIET Placement Drive — Infosys & Wipro (Dec 2026)',
    preview: 'Campus recruitment for B.Tech final-year students. Infosys on Dec 5 and Wipro on Dec 8. Register before Nov 30.',
    fullText: `The Training & Placement Cell is pleased to announce two back-to-back on-campus recruitment drives for final-year B.Tech students:\n\nInfosys (Dec 5, 2026)\n• Roles: Systems Engineer, Digital Specialist Engineer\n• Package: ₹4.5 LPA – ₹6.75 LPA\n• Branches eligible: CSE, IT, ECE, EEE\n• Test: Online aptitude + coding (1.5 hrs)\n\nWipro (Dec 8, 2026)\n• Roles: Project Engineer\n• Package: ₹3.5 LPA – ₹5.5 LPA\n• Branches eligible: CSE, IT, ECE, ME, CE\n• Test: NLTH Online (1 hr)\n\nEligibility: 60%+ in 10th, 12th and B.Tech (no active backlogs).\n\nRegistration deadline: November 30, 2026\nRegister at: placements.niet.ac.in\n\nFor queries, contact the T&P Cell (Block B, Room 002).`,
    category: 'Placement',
    priority: 'Important',
    issuedBy: 'Training & Placement Cell',
    department: 'T&P Division',
    date: 'Nov 21, 2026',
    unread: true,
    icon: '💼',
  },
  {
    id: 4,
    title: 'Anti-Ragging Pledge — Mandatory Submission by Nov 30',
    preview: 'All students must submit the online anti-ragging pledge via the AICTE portal before Nov 30. Non-compliance will result in academic action.',
    fullText: `As per AICTE and UGC directives, submission of the annual Anti-Ragging Pledge is mandatory for all students enrolled at NIET.\n\nSteps to submit:\n1. Visit: antiragging.in\n2. Log in using your NIET roll number\n3. Complete the pledge form\n4. Download and save the confirmation PDF\n\nDeadline: November 30, 2026 (11:59 PM)\n\nStudents who fail to submit will be unable to access their December exam hall tickets until the pledge is submitted and verified.\n\nFor technical issues, contact: IT Help Desk, Block C, Room 005 or email ithelpdesk@niet.ac.in`,
    category: 'Academic',
    priority: 'Urgent',
    issuedBy: 'Dean of Students, NIET',
    department: 'Administration',
    date: 'Nov 20, 2026',
    unread: true,
    icon: '⚠️',
  },
  {
    id: 5,
    title: 'NIET Library Extended Hours — Dec 1 to 10, 2026',
    preview: 'Central Library will remain open until 10 PM on weekdays and 8 PM on weekends during the pre-exam period.',
    fullText: `To support students during the pre-examination revision period, NIET Central Library will operate on extended hours from December 1 to December 10, 2026:\n\nExtended schedule:\n• Monday – Friday: 8:00 AM – 10:00 PM\n• Saturday – Sunday: 9:00 AM – 8:00 PM\n\nAdditional facilities available during extended hours:\n• Reading rooms on floors 1 and 2 (capacity: 240 seats)\n• Photocopying service (₹1/page)\n• E-resource terminals (20 seats)\n\nStudents must carry their NIET ID card for entry after 6 PM.\n\nFor reference material requests, contact the Library Desk.`,
    category: 'General',
    priority: 'Normal',
    issuedBy: 'Central Library, NIET',
    department: 'Library Services',
    date: 'Nov 20, 2026',
    unread: false,
    icon: '📚',
  },
  {
    id: 6,
    title: 'NIETHack 2026 — Hackathon Registration Open',
    preview: 'NIET\'s flagship 24-hour hackathon on Jan 10, 2027. Register your team (2–4 members) by Dec 20. Prizes worth ₹1,50,000.',
    fullText: `NIETHack 2026 — NIET's National Level 24-Hour Hackathon — will be held on January 10–11, 2027 at the Main Auditorium, Block A.\n\nTheme tracks:\n• Smart Cities & Urban Mobility\n• Healthcare & AI\n• Education Technology\n• FinTech & Blockchain\n• Open Innovation\n\nEligibility: Teams of 2–4 students (cross-branch allowed)\nRegistration: Via Smart Campus Connect Events page\nRegistration deadline: December 20, 2026\nEntry fee: ₹200 per team\n\nPrize pool:\n🥇 First Place: ₹75,000\n🥈 Second Place: ₹40,000\n🥉 Third Place: ₹20,000\n+ 5 special category prizes of ₹3,000 each\n\nFood, beverages and accommodation for outstation teams will be provided.\n\nContact: niethack@niet.ac.in`,
    category: 'Events',
    priority: 'Important',
    issuedBy: 'CSE Dept & CodeCraft Club',
    department: 'Technical Affairs',
    date: 'Nov 19, 2026',
    unread: true,
    icon: '⚡',
  },
  {
    id: 7,
    title: 'AICTE Pragati Scholarship — Applications Open',
    preview: 'Girl students from technically-qualifying families can apply for the AICTE Pragati Scholarship (₹50,000/year). Last date: Dec 15.',
    fullText: `The AICTE Pragati Scholarship for Girls is now open for applications for the academic year 2026-27.\n\nEligibility:\n• Female students enrolled in 1st or 2nd year of B.Tech\n• Family income ≤ ₹8 lakhs per annum\n• No other government scholarship being availed\n• Minimum 60% marks in previous qualifying exam\n\nBenefits:\n• ₹50,000 per annum (academic expenses)\n• ₹2,000/month (hostel allowance, if applicable)\n\nRequired documents:\n• Income certificate (family)\n• Marksheets (10th, 12th)\n• Bank account details (applicant)\n• Aadhaar card copy\n• College enrollment certificate\n\nApplication portal: scholarships.gov.in\nLast date: December 15, 2026\n\nFor assistance, visit the Scholarship Cell, Block A, Room 115.`,
    category: 'Academic',
    priority: 'Important',
    issuedBy: 'Scholarship Cell, NIET',
    department: 'Student Welfare',
    date: 'Nov 18, 2026',
    unread: false,
    icon: '🎓',
  },
  {
    id: 8,
    title: 'Campus Wi-Fi Maintenance — Nov 28, 1 AM to 5 AM',
    preview: 'Campus network will be down for planned maintenance on November 28 (Friday night). Use mobile data as backup during this window.',
    fullText: `The IT Infrastructure team will carry out scheduled maintenance on the NIET campus Wi-Fi network:\n\nMaintenance window:\n• Date: Friday, November 28, 2026\n• Time: 1:00 AM – 5:00 AM (IST)\n\nAffected services:\n• Campus Wi-Fi (all blocks)\n• ERP portal (academic.niet.ac.in)\n• Student email (student.niet.ac.in)\n• Library e-resources\n\nServices NOT affected:\n• Physical library access\n• Campus CCTV system\n• Emergency phone lines\n\nStudents are advised to:\n1. Download necessary study materials before 12:30 AM\n2. Submit any pending online assignments before the downtime\n3. Use personal mobile data for urgent connectivity needs\n\nFor emergency IT support: +91-120-NIET-IT1`,
    category: 'General',
    priority: 'Normal',
    issuedBy: 'IT Infrastructure Team',
    department: 'Information Technology',
    date: 'Nov 17, 2026',
    unread: false,
    icon: '🌐',
  },
  {
    id: 9,
    title: 'Internal Assessment Marks Display — Nov 25 to 28',
    preview: 'IA-2 marks will be displayed on notice boards and the NIET ERP from Nov 25. Objections must be raised within 3 working days.',
    fullText: `Internal Assessment-2 (IA-2) marks for the current odd semester (July–December 2026) will be displayed as follows:\n\nDisplay schedule:\n• Physical notice boards (outside exam cells, all blocks): November 25, 2026\n• NIET ERP portal (erp.niet.ac.in): November 26, 2026\n\nObjection window:\n• Last date: November 28, 2026 (by 4:00 PM)\n• Objection form: Available at the department office (₹50 processing fee)\n\nStudents are advised to:\n1. Cross-verify marks with the IA-2 answer sheets\n2. Raise objections with supporting documents if marks are incorrect\n3. Ensure they have the minimum required marks (40%) to appear in ESE\n\nSubjects with attendance shortage (<75%) must be cleared with the HoD before Dec 10 to be eligible for ESE.`,
    category: 'Examination',
    priority: 'Important',
    issuedBy: 'Controller of Examinations',
    department: 'Examination Cell',
    date: 'Nov 15, 2026',
    unread: false,
    icon: '📊',
  },
  {
    id: 10,
    title: 'NIET Sports Complex — Weekend Timings Extended',
    preview: 'The renovated sports complex (Pool, Gym & Courts) is now open on Saturdays and Sundays from 7 AM to 7 PM for all NIET students.',
    fullText: `The NIET Sports Complex — recently renovated with new equipment in the gymnasium and an expanded swimming pool — is now open on weekends to all currently enrolled students.\n\nFacilities available:\n• Olympic-standard swimming pool (requires Rs 50 token per session)\n• Fully equipped gymnasium (free for students)\n• Badminton courts (4 courts — booking required)\n• Table tennis room\n• Outdoor basketball court\n• Jogging track\n\nWeekend timings:\n• Saturday & Sunday: 7:00 AM – 7:00 PM\n\nEntry requirements:\n• Valid NIET student ID card\n• Sports form available at the Sports Complex reception\n• Swimming pool: Proper swimwear compulsory\n\nMonday–Friday timings remain unchanged (5:30 PM – 8:00 PM).\n\nFor court bookings, contact: sports@niet.ac.in`,
    category: 'General',
    priority: 'Normal',
    issuedBy: 'Sports Department, NIET',
    department: 'Physical Education',
    date: 'Nov 14, 2026',
    unread: false,
    icon: '🏅',
  },
];

// ── Priority config ─────────────────────────────────────────
const PRIORITY_CONFIG = {
  Urgent:    { borderColor: '#B91C1C', badgeClass: 'priority-badge--urgent',    dot: '🔴', headerBg: 'linear-gradient(135deg, #B91C1C 0%, #7f1d1d 100%)' },
  Important: { borderColor: '#B45309', badgeClass: 'priority-badge--important', dot: '🟡', headerBg: 'linear-gradient(135deg, #B45309 0%, #92400E 100%)' },
  Normal:    { borderColor: '#1D4ED8', badgeClass: 'priority-badge--normal',    dot: '🔵', headerBg: 'linear-gradient(135deg, #1D4ED8 0%, #1e3a5f 100%)' },
};

// ── Category config ─────────────────────────────────────────
const CATEGORIES = [
  { label: 'All Notices',  value: 'All' },
  { label: 'Academic',     value: 'Academic' },
  { label: 'Examination',  value: 'Examination' },
  { label: 'Events',       value: 'Events' },
  { label: 'General',      value: 'General' },
  { label: 'Placement',    value: 'Placement' },
];

const PRIORITIES = ['Urgent', 'Important', 'Normal'];

// ── State ──────────────────────────────────────────────────
let activeCategory  = 'All';
let activePriority  = 'All';
let searchQuery     = '';
let showBookmarks   = false;
let openNoticeId    = null;

// ── Filtered list ───────────────────────────────────────────
function getFiltered() {
  const bookmarks = Storage.get('bookmarked_notices', []);
  return NOTICES.filter(n => {
    if (showBookmarks && !bookmarks.includes(n.id)) return false;
    if (activeCategory !== 'All' && n.category !== activeCategory) return false;
    if (activePriority !== 'All' && n.priority !== activePriority) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return n.title.toLowerCase().includes(q) ||
             n.preview.toLowerCase().includes(q) ||
             n.category.toLowerCase().includes(q) ||
             n.issuedBy.toLowerCase().includes(q);
    }
    return true;
  });
}

// ── Render category filters ─────────────────────────────────
function renderCategoryFilters() {
  const wrap = $('#notices-category-filters');
  if (!wrap) return;
  wrap.innerHTML = CATEGORIES.map(cat => {
    const count = cat.value === 'All'
      ? NOTICES.length
      : NOTICES.filter(n => n.category === cat.value).length;
    return `
      <button class="notices-filter-btn ${activeCategory === cat.value ? 'is-active' : ''}"
              data-cat="${cat.value}" aria-pressed="${activeCategory === cat.value}" type="button">
        ${cat.label}
        <span class="notices-filter-btn__count">${count}</span>
      </button>
    `;
  }).join('');
}

// ── Render priority filters ─────────────────────────────────
function renderPriorityFilters() {
  const wrap = $('#notices-priority-filters');
  if (!wrap) return;
  wrap.innerHTML = PRIORITIES.map(p => {
    const cfg = PRIORITY_CONFIG[p];
    const count = NOTICES.filter(n => n.priority === p).length;
    return `
      <button class="notices-filter-btn ${activePriority === p ? 'is-active' : ''}"
              data-priority="${p}" aria-pressed="${activePriority === p}" type="button">
        ${cfg.dot} ${p}
        <span class="notices-filter-btn__count">${count}</span>
      </button>
    `;
  }).join('');
}

// ── Render notices list ─────────────────────────────────────
function renderNotices() {
  const list    = $('#notices-list');
  const empty   = $('#notices-empty');
  const countEl = $('#notices-count');
  if (!list) return;

  const filtered  = getFiltered();
  const bookmarks = Storage.get('bookmarked_notices', []);

  if (countEl) {
    countEl.textContent = filtered.length === NOTICES.length
      ? `Showing all ${NOTICES.length} announcements`
      : `${filtered.length} of ${NOTICES.length} announcements`;
  }

  if (filtered.length === 0) {
    list.innerHTML = '';
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;

  list.innerHTML = filtered.map(n => {
    const cfg = PRIORITY_CONFIG[n.priority];
    const isBookmarked = bookmarks.includes(n.id);
    return `
      <article
        class="notice-card ${n.unread ? 'notice-card--unread' : ''}"
        style="border-left-color: ${cfg.borderColor};"
        data-notice-id="${n.id}"
        role="listitem"
      >
        <!-- Header: badges + bookmark -->
        <div class="notice-card__header">
          <div class="notice-card__badges">
            <span class="badge badge-neutral">${n.category}</span>
            <span class="priority-badge ${cfg.badgeClass}" aria-label="Priority: ${n.priority}">
              ${cfg.dot} ${n.priority}
            </span>
          </div>
          <div class="notice-card__actions">
            <button
              class="notice-bookmark-btn ${isBookmarked ? 'is-bookmarked' : ''}"
              data-action="bookmark"
              data-id="${n.id}"
              aria-label="${isBookmarked ? 'Remove bookmark' : 'Bookmark'} this announcement"
              aria-pressed="${isBookmarked}"
              type="button"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}"
                   stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                   aria-hidden="true">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Title & preview -->
        <h3 class="notice-card__title">${n.title}</h3>
        <p class="notice-card__preview">${n.preview}</p>

        <!-- Footer: meta + read more -->
        <div class="notice-card__footer">
          <div class="notice-card__meta">
            <span class="notice-card__meta-item">
              ${getIcon('calendar', 13)} ${n.date}
            </span>
            <span class="notice-card__meta-item">
              ${getIcon('user', 13)} ${n.issuedBy}
            </span>
          </div>
          <button class="btn btn-secondary btn-sm"
                  data-action="read-more" data-id="${n.id}" type="button">
            Read More
            ${getIcon('chevron-right', 13)}
          </button>
        </div>
      </article>
    `;
  }).join('');
}

// ── Open notice modal ───────────────────────────────────────
function openModal(noticeId) {
  const n = NOTICES.find(x => x.id === noticeId);
  if (!n) return;
  openNoticeId = noticeId;

  const backdrop = $('#notice-modal-backdrop');
  const cfg      = PRIORITY_CONFIG[n.priority];
  const bookmarks = Storage.get('bookmarked_notices', []);
  const isBookmarked = bookmarks.includes(n.id);

  // Header stripe
  const header = $('#notice-modal-header');
  if (header) {
    header.style.background = cfg.headerBg;
    header.innerHTML = `
      <div class="notice-modal__header-icon" aria-hidden="true">${n.icon}</div>
      <div class="notice-modal__header-text">
        <div class="notice-modal__header-category">${n.category}</div>
        <div class="notice-modal__header-priority">${cfg.dot} ${n.priority} Priority</div>
      </div>
    `;
  }

  // Meta row (badges)
  const meta = $('#modal-notice-meta');
  if (meta) {
    meta.innerHTML = `
      <span class="badge badge-neutral">${n.category}</span>
      <span class="priority-badge ${cfg.badgeClass}">${cfg.dot} ${n.priority}</span>
      ${n.unread ? '<span class="badge badge-red">New</span>' : ''}
    `;
  }

  // Title
  const title = $('#modal-notice-title');
  if (title) title.textContent = n.title;

  // Content
  const content = $('#modal-notice-content');
  if (content) content.textContent = n.fullText;

  // Details grid
  const details = $('#modal-notice-details');
  if (details) {
    details.innerHTML = `
      <div class="notice-modal__detail">
        <span class="notice-modal__detail-label">Published</span>
        <span class="notice-modal__detail-value">${getIcon('calendar', 14)} ${n.date}</span>
      </div>
      <div class="notice-modal__detail">
        <span class="notice-modal__detail-label">Issued By</span>
        <span class="notice-modal__detail-value">${getIcon('user', 14)} ${n.issuedBy}</span>
      </div>
      <div class="notice-modal__detail">
        <span class="notice-modal__detail-label">Department</span>
        <span class="notice-modal__detail-value">${getIcon('book-open', 14)} ${n.department}</span>
      </div>
      <div class="notice-modal__detail">
        <span class="notice-modal__detail-label">Priority</span>
        <span class="notice-modal__detail-value">${cfg.dot} ${n.priority}</span>
      </div>
    `;
  }

  // Footer
  const footer = $('#modal-notice-footer');
  if (footer) {
    footer.innerHTML = `
      <span class="notice-card__meta-item" style="font-size:var(--font-size-xs);color:var(--color-text-muted);">
        ${getIcon('calendar', 13)} Published ${n.date}
      </span>
      <button
        class="btn btn-sm ${isBookmarked ? 'btn-primary' : 'btn-secondary'}"
        data-action="bookmark-modal"
        data-id="${n.id}"
        type="button"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}"
             stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
             aria-hidden="true">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
        </svg>
        ${isBookmarked ? 'Bookmarked' : 'Bookmark'}
      </button>
    `;
  }

  // Show
  backdrop.setAttribute('aria-hidden', 'false');
  backdrop.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => $('#notice-modal-close')?.focus(), 50);
}

// ── Close modal ─────────────────────────────────────────────
function closeModal() {
  const backdrop = $('#notice-modal-backdrop');
  if (!backdrop) return;
  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  openNoticeId = null;
}

// ── Toggle bookmark ─────────────────────────────────────────
function toggleBookmark(noticeId) {
  const n = NOTICES.find(x => x.id === noticeId);
  if (!n) return;

  const bookmarks = Storage.get('bookmarked_notices', []);
  const idx = bookmarks.indexOf(noticeId);
  if (idx === -1) {
    bookmarks.push(noticeId);
    Storage.set('bookmarked_notices', bookmarks);
    Toast.success(`Bookmarked: "${n.title.slice(0, 40)}…"`);
  } else {
    bookmarks.splice(idx, 1);
    Storage.set('bookmarked_notices', bookmarks);
    Toast.show('Bookmark removed.', 'info');
  }

  renderNotices();
  if (openNoticeId === noticeId) openModal(noticeId);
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

// ── Render student info ─────────────────────────────────────
function renderStudentInfo() {
  const sidebarName = $('#sidebar-user-name');
  const sidebarId   = $('#sidebar-user-id');
  if (sidebarName) sidebarName.textContent = STUDENT.name;
  if (sidebarId)   sidebarId.textContent   = STUDENT.rollNo;

  document.querySelectorAll('.navbar__avatar-initials').forEach(el => {
    el.textContent = STUDENT.initials;
  });
  const navName = $('#navbar-student-name');
  const navRole = $('#navbar-student-role');
  if (navName) navName.textContent = STUDENT.name;
  if (navRole) navRole.textContent = `${STUDENT.branch}, ${STUDENT.year}`;
}

// ── Attach all event handlers ───────────────────────────────
function attachHandlers() {
  // Category filter
  $('#notices-category-filters')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderCategoryFilters();
    renderNotices();
  });

  // Priority filter
  $('#notices-priority-filters')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-priority]');
    if (!btn) return;
    activePriority = activePriority === btn.dataset.priority ? 'All' : btn.dataset.priority;
    renderPriorityFilters();
    renderNotices();
  });

  // Search
  const searchInput = $('#notices-search');
  const clearBtn    = $('#notices-search-clear');

  searchInput?.addEventListener('input', e => {
    searchQuery = e.target.value;
    if (clearBtn) clearBtn.hidden = searchQuery === '';
    renderNotices();
  });

  clearBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    searchQuery = '';
    clearBtn.hidden = true;
    searchInput?.focus();
    renderNotices();
  });

  // View toggle (All / Bookmarked)
  document.getElementById('view-all-btn')?.addEventListener('click', () => {
    showBookmarks = false;
    document.getElementById('view-all-btn').classList.add('is-active');
    document.getElementById('view-bookmarks-btn').classList.remove('is-active');
    renderNotices();
  });

  document.getElementById('view-bookmarks-btn')?.addEventListener('click', () => {
    showBookmarks = true;
    document.getElementById('view-bookmarks-btn').classList.add('is-active');
    document.getElementById('view-all-btn').classList.remove('is-active');
    renderNotices();
  });

  // Clear filters
  $('#notices-clear-filters')?.addEventListener('click', () => {
    activeCategory = 'All';
    activePriority = 'All';
    searchQuery    = '';
    showBookmarks  = false;
    if (searchInput) searchInput.value = '';
    if (clearBtn) clearBtn.hidden = true;
    document.getElementById('view-all-btn')?.classList.add('is-active');
    document.getElementById('view-bookmarks-btn')?.classList.remove('is-active');
    renderCategoryFilters();
    renderPriorityFilters();
    renderNotices();
  });

  // Delegate clicks on notice list
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const id     = parseInt(btn.dataset.id, 10);

    if (action === 'read-more')      { openModal(id); return; }
    if (action === 'bookmark')       { toggleBookmark(id); return; }
    if (action === 'bookmark-modal') { toggleBookmark(id); return; }
  });

  // Modal close
  $('#notice-modal-close')?.addEventListener('click', closeModal);
  $('#notice-modal-backdrop')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && openNoticeId) closeModal();
  });
}

// ── Public initializer ──────────────────────────────────────
export function initNotices() {
  try {
    renderStudentInfo();
    renderCategoryFilters();
    renderPriorityFilters();
    renderNotices();
    attachHandlers();
    startLiveClock();
  } catch (err) {
    console.error('[Notices] Initialization error:', err);
  }
}
