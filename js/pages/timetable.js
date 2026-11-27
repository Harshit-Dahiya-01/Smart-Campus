// ============================================================
// Smart Campus Connect — Timetable Page Logic
// Handles: weekly class & lab schedule, day/type filters,
//          today highlight, class detail modal + personal notes
// All data is FICTIONAL / DEMO — NIET 2026–27 academic year
// ============================================================

import { getIcon } from '../utils/icons.js';
import { Storage } from '../utils/storage.js';
import { Toast } from '../components/toast.js';
import { STUDENT } from '../data/sample-data.js';

const $ = (sel, ctx = document) => ctx.querySelector(sel);

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const TYPES = ['All', 'Lecture', 'Lab', 'Tutorial'];
const NOTES_KEY = 'timetable_notes';

// Fictional NIET 5th-Semester CSE Weekly Timetable
const TIMETABLE_SLOTS = [
  // Monday
  { id: 'mon-1', day: 'Monday', time: '09:10 AM – 10:00 AM', code: 'BCS501', subject: 'Database Management Systems', type: 'Lecture', room: 'Block A, Room 204', faculty: 'Dr. Ankur Sharma', credits: 4 },
  { id: 'mon-2', day: 'Monday', time: '10:05 AM – 10:55 AM', code: 'BCS502', subject: 'Web Technology & UI Engineering', type: 'Lecture', room: 'Block A, Room 204', faculty: 'Prof. Neha Saxena', credits: 4 },
  { id: 'mon-3', day: 'Monday', time: '11:10 AM – 01:00 PM', code: 'BCS551', subject: 'DBMS Practical Lab', type: 'Lab', room: 'Lab Complex 1, Block C', faculty: 'Dr. Ankur Sharma', credits: 2 },
  { id: 'mon-4', day: 'Monday', time: '02:00 PM – 02:50 PM', code: 'BCS503', subject: 'Design & Analysis of Algorithms', type: 'Lecture', room: 'Block B, Room 108', faculty: 'Prof. Rakesh Tiwari', credits: 4 },

  // Tuesday
  { id: 'tue-1', day: 'Tuesday', time: '09:10 AM – 10:00 AM', code: 'BCS503', subject: 'Design & Analysis of Algorithms', type: 'Lecture', room: 'Block B, Room 108', faculty: 'Prof. Rakesh Tiwari', credits: 4 },
  { id: 'tue-2', day: 'Tuesday', time: '10:05 AM – 10:55 AM', code: 'KCS055', subject: 'Machine Learning Foundations', type: 'Lecture', room: 'Block A, Room 302', faculty: 'Dr. Kavita Nair', credits: 3 },
  { id: 'tue-3', day: 'Tuesday', time: '11:10 AM – 12:00 PM', code: 'BCS501', subject: 'Database Management Systems', type: 'Tutorial', room: 'Block A, Room 204', faculty: 'Dr. Ankur Sharma', credits: 4 },
  { id: 'tue-4', day: 'Tuesday', time: '01:30 PM – 03:20 PM', code: 'BCS552', subject: 'Web Technology Lab', type: 'Lab', room: 'Lab Complex 2, Block C', faculty: 'Prof. Neha Saxena', credits: 2 },

  // Wednesday
  { id: 'wed-1', day: 'Wednesday', time: '09:10 AM – 10:00 AM', code: 'BCS502', subject: 'Web Technology & UI Engineering', type: 'Lecture', room: 'Block A, Room 204', faculty: 'Prof. Neha Saxena', credits: 4 },
  { id: 'wed-2', day: 'Wednesday', time: '10:05 AM – 10:55 AM', code: 'BCS504', subject: 'Computer Networks', type: 'Lecture', room: 'Block B, Room 210', faculty: 'Prof. Vivek Bansal', credits: 3 },
  { id: 'wed-3', day: 'Wednesday', time: '11:10 AM – 01:00 PM', code: 'BCS553', subject: 'DAA Coding Lab', type: 'Lab', room: 'Lab Complex 1, Block C', faculty: 'Prof. Rakesh Tiwari', credits: 2 },
  { id: 'wed-4', day: 'Wednesday', time: '02:00 PM – 02:50 PM', code: 'KNC501', subject: 'Constitution of India & Ethics', type: 'Lecture', room: 'Seminar Hall B, Block A', faculty: 'Dr. Meenakshi Rao', credits: 2 },

  // Thursday
  { id: 'thu-1', day: 'Thursday', time: '09:10 AM – 10:00 AM', code: 'KCS055', subject: 'Machine Learning Foundations', type: 'Lecture', room: 'Block A, Room 302', faculty: 'Dr. Kavita Nair', credits: 3 },
  { id: 'thu-2', day: 'Thursday', time: '10:05 AM – 10:55 AM', code: 'BCS501', subject: 'Database Management Systems', type: 'Lecture', room: 'Block A, Room 204', faculty: 'Dr. Ankur Sharma', credits: 4 },
  { id: 'thu-3', day: 'Thursday', time: '11:10 AM – 12:00 PM', code: 'BCS504', subject: 'Computer Networks', type: 'Tutorial', room: 'Block B, Room 210', faculty: 'Prof. Vivek Bansal', credits: 3 },
  { id: 'thu-4', day: 'Thursday', time: '02:00 PM – 03:40 PM', code: 'BMINI5', subject: 'Mini Project / PBL Review', type: 'Lab', room: 'Innovation Lab, Block E', faculty: 'Prof. Neha Saxena', credits: 2 },

  // Friday
  { id: 'fri-1', day: 'Friday', time: '09:10 AM – 10:00 AM', code: 'BCS504', subject: 'Computer Networks', type: 'Lecture', room: 'Block B, Room 210', faculty: 'Prof. Vivek Bansal', credits: 3 },
  { id: 'fri-2', day: 'Friday', time: '10:05 AM – 10:55 AM', code: 'BCS503', subject: 'Design & Analysis of Algorithms', type: 'Tutorial', room: 'Block B, Room 108', faculty: 'Prof. Rakesh Tiwari', credits: 4 },
  { id: 'fri-3', day: 'Friday', time: '11:10 AM – 12:00 PM', code: 'BCS502', subject: 'Web Technology & UI Engineering', type: 'Lecture', room: 'Block A, Room 204', faculty: 'Prof. Neha Saxena', credits: 4 },
  { id: 'fri-4', day: 'Friday', time: '01:30 PM – 02:20 PM', code: 'TNP501', subject: 'Aptitude & Placement Prep', type: 'Tutorial', room: 'Auditorium Annex, Block A', faculty: 'T&P Cell Mentors', credits: 1 },

  // Saturday
  { id: 'sat-1', day: 'Saturday', time: '09:30 AM – 11:10 AM', code: 'BMINI5', subject: 'Smart Campus PBL Sprint', type: 'Lab', room: 'Innovation Lab, Block E', faculty: 'Prof. Neha Saxena', credits: 2 },
  { id: 'sat-2', day: 'Saturday', time: '11:20 AM – 12:20 PM', code: 'KCS055', subject: 'ML Doubt & Seminar Session', type: 'Tutorial', room: 'Block A, Room 302', faculty: 'Dr. Kavita Nair', credits: 3 },
];

let activeDay  = 'All';
let activeType = 'All';
let openSlotId = null;

function getTodayName() {
  const map = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return map[new Date().getDay()];
}

function loadNotes() {
  const saved = Storage.get(NOTES_KEY, {});
  return saved && typeof saved === 'object' ? saved : {};
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderHeaderInfo() {
  const sub = $('#tt-subtitle');
  if (sub) {
    sub.textContent = `${STUDENT.branch} · ${STUDENT.year} · ${STUDENT.semester || '5th Semester'} — Weekly Class & Lab Schedule`;
  }

  const badge = $('#tt-today-badge');
  if (badge) {
    const today = getTodayName();
    const todayCount = TIMETABLE_SLOTS.filter(s => s.day === today).length;
    badge.innerHTML = `
      <span class="tt-today-pill">
        ${getIcon('calendar', 14)} Today: ${today} (${todayCount} ${todayCount === 1 ? 'session' : 'sessions'})
      </span>
    `;
  }
}

function renderSummary() {
  const wrap = $('#tt-summary');
  if (!wrap) return;

  const total = TIMETABLE_SLOTS.length;
  const lectures = TIMETABLE_SLOTS.filter(s => s.type === 'Lecture').length;
  const labs = TIMETABLE_SLOTS.filter(s => s.type === 'Lab').length;
  const notesCount = Object.keys(loadNotes()).length;

  const cards = [
    { value: total, label: 'Weekly Sessions' },
    { value: lectures, label: 'Lectures' },
    { value: labs, label: 'Practical Labs' },
    { value: notesCount, label: 'Saved Class Notes' },
  ];

  wrap.innerHTML = cards.map(c => `
    <div class="tt-stat">
      <div class="tt-stat__value">${c.value}</div>
      <div class="tt-stat__label">${c.label}</div>
    </div>
  `).join('');
}

function renderControls() {
  const dayWrap  = $('#tt-day-tabs');
  const typeWrap = $('#tt-type-filters');
  const today    = getTodayName();

  if (dayWrap) {
    const dayOptions = ['All', ...DAYS];
    dayWrap.innerHTML = dayOptions.map(day => {
      const isActive = activeDay === day;
      const isToday = day === today;
      return `
        <button
          type="button"
          class="tt-tab-btn ${isActive ? 'is-active' : ''}"
          data-day="${day}"
          role="tab"
          aria-selected="${isActive}"
        >
          ${isToday ? '<span class="tt-tab-btn__today-dot" aria-hidden="true"></span>' : ''}
          ${day === 'All' ? 'All Days' : day.slice(0, 3)}
        </button>
      `;
    }).join('');
  }

  if (typeWrap) {
    typeWrap.innerHTML = TYPES.map(type => {
      const isActive = activeType === type;
      return `
        <button
          type="button"
          class="tt-type-btn ${isActive ? 'is-active' : ''}"
          data-type="${type}"
          aria-pressed="${isActive}"
        >
          ${type === 'All' ? 'All Types' : type}
        </button>
      `;
    }).join('');
  }
}

function getBadgeClass(type) {
  if (type === 'Lab') return 'badge-blue';
  if (type === 'Tutorial') return 'badge-yellow';
  return 'badge-red';
}

function renderSchedule() {
  const container = $('#tt-schedule-container');
  if (!container) return;

  const today = getTodayName();
  const notes = loadNotes();
  const daysToShow = activeDay === 'All' ? DAYS : [activeDay];

  const blocksHtml = daysToShow.map(day => {
    const slots = TIMETABLE_SLOTS.filter(s =>
      s.day === day && (activeType === 'All' || s.type === activeType)
    );
    if (slots.length === 0) return '';

    const isToday = day === today;
    return `
      <section class="tt-day-block ${isToday ? 'tt-day-block--today' : ''}" aria-label="${day} classes">
        <div class="tt-day-block__header">
          <h2 class="tt-day-block__title">
            ${day}
            ${isToday ? '<span class="badge badge-red">Today</span>' : ''}
          </h2>
          <span class="tt-day-block__count">${slots.length} ${slots.length === 1 ? 'class' : 'classes'}</span>
        </div>
        <div class="tt-slots-grid">
          ${slots.map(s => {
            const typeModifier = s.type === 'Lab' ? 'tt-slot-card--lab' : s.type === 'Tutorial' ? 'tt-slot-card--tutorial' : '';
            const hasNote = Boolean(notes[s.id]);
            return `
              <button type="button" class="tt-slot-card ${typeModifier}" data-slot-id="${s.id}">
                <div class="tt-slot-card__top">
                  <span class="tt-slot-card__time">${getIcon('clock', 13)} ${escapeHtml(s.time)}</span>
                  <span class="badge ${getBadgeClass(s.type)}">${escapeHtml(s.type)}</span>
                </div>
                <div class="tt-slot-card__subject">${escapeHtml(s.code)} — ${escapeHtml(s.subject)}</div>
                <div class="tt-slot-card__meta">
                  <span class="tt-slot-card__meta-item">${getIcon('map-pin', 12)} ${escapeHtml(s.room)}</span>
                  <span class="tt-slot-card__meta-item">${getIcon('user', 12)} ${escapeHtml(s.faculty)}</span>
                </div>
                ${hasNote ? `<div class="tt-slot-card__note-indicator">${getIcon('check-circle', 12)} Note saved</div>` : ''}
              </button>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }).join('');

  if (!blocksHtml) {
    container.innerHTML = `
      <div class="tt-empty">
        <p>No ${activeType.toLowerCase()} sessions scheduled for ${activeDay}.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = `<div class="tt-days-stack">${blocksHtml}</div>`;
}

function openSlotModal(slotId) {
  const slot = TIMETABLE_SLOTS.find(s => s.id === slotId);
  if (!slot) return;
  openSlotId = slotId;

  const backdrop = $('#tt-modal-backdrop');
  const notes = loadNotes();

  const header = $('#tt-modal-header');
  if (header) {
    header.innerHTML = `
      <div class="tt-modal__code">${escapeHtml(slot.code)} · ${escapeHtml(slot.day)}</div>
    `;
  }

  const tags = $('#tt-modal-tags');
  if (tags) {
    tags.innerHTML = `
      <span class="badge ${getBadgeClass(slot.type)}">${escapeHtml(slot.type)}</span>
      <span class="badge badge-neutral">${slot.credits} Credits</span>
    `;
  }

  const title = $('#tt-modal-title');
  if (title) title.textContent = slot.subject;

  const details = $('#tt-modal-details');
  if (details) {
    details.innerHTML = `
      <div>
        <span class="tt-modal__detail-label">Time</span>
        <span class="tt-modal__detail-value">${getIcon('clock', 14)} ${escapeHtml(slot.time)}</span>
      </div>
      <div>
        <span class="tt-modal__detail-label">Location</span>
        <span class="tt-modal__detail-value">${getIcon('map-pin', 14)} ${escapeHtml(slot.room)}</span>
      </div>
      <div>
        <span class="tt-modal__detail-label">Faculty</span>
        <span class="tt-modal__detail-value">${getIcon('user', 14)} ${escapeHtml(slot.faculty)}</span>
      </div>
      <div>
        <span class="tt-modal__detail-label">Day</span>
        <span class="tt-modal__detail-value">${getIcon('calendar', 14)} ${escapeHtml(slot.day)}</span>
      </div>
    `;
  }

  const noteInput = $('#tt-note-input');
  if (noteInput) noteInput.value = notes[slotId] || '';

  backdrop.setAttribute('aria-hidden', 'false');
  backdrop.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => $('#tt-modal-close')?.focus(), 50);
}

function closeSlotModal() {
  const backdrop = $('#tt-modal-backdrop');
  if (!backdrop) return;
  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  openSlotId = null;
}

function attachHandlers() {
  $('#tt-day-tabs')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-day]');
    if (!btn) return;
    activeDay = btn.dataset.day;
    renderControls();
    renderSchedule();
  });

  $('#tt-type-filters')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-type]');
    if (!btn) return;
    activeType = btn.dataset.type;
    renderControls();
    renderSchedule();
  });

  $('#tt-schedule-container')?.addEventListener('click', e => {
    const card = e.target.closest('[data-slot-id]');
    if (!card) return;
    openSlotModal(card.dataset.slotId);
  });

  $('#tt-note-form')?.addEventListener('submit', e => {
    e.preventDefault();
    if (!openSlotId) return;
    const text = $('#tt-note-input')?.value.trim() || '';
    const notes = loadNotes();
    if (text) {
      notes[openSlotId] = text;
      Toast.success('Class note saved!');
    } else {
      delete notes[openSlotId];
      Toast.info('Class note cleared.');
    }
    Storage.set(NOTES_KEY, notes);
    renderSummary();
    renderSchedule();
    closeSlotModal();
  });

  $('#tt-note-clear')?.addEventListener('click', () => {
    if (!openSlotId) return;
    const notes = loadNotes();
    delete notes[openSlotId];
    Storage.set(NOTES_KEY, notes);
    if ($('#tt-note-input')) $('#tt-note-input').value = '';
    renderSummary();
    renderSchedule();
    Toast.info('Class note removed.');
  });

  $('#tt-modal-close')?.addEventListener('click', closeSlotModal);
  $('#tt-modal-backdrop')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeSlotModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && openSlotId) closeSlotModal();
  });
}

export function initTimetable() {
  try {
    renderHeaderInfo();
    renderSummary();
    renderControls();
    renderSchedule();
    attachHandlers();
  } catch (err) {
    console.error('[Timetable] Initialization error:', err);
  }
}
