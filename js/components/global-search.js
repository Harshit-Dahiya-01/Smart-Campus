// ============================================================
// Smart Campus Connect — Global Search Component
// Searches across Events, Notices, and Clubs from the navbar
// with keyboard navigation and highlighted matching text
// ============================================================

import { ALL_EVENTS } from '../pages/events.js';
import { NOTICES } from '../pages/notices.js';
import { CLUBS_DATA } from '../pages/clubs.js';
import { getIcon } from '../utils/icons.js';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function highlightMatch(text, query) {
  if (!query) return escapeHtml(text);
  const escaped = escapeHtml(text);
  const q = escapeHtml(query).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return escaped.replace(new RegExp(`(${q})`, 'gi'), '<mark class="gsd__highlight">$1</mark>');
}

export function initGlobalSearch() {
  const input = document.getElementById('global-search');
  const wrapper = input?.closest('.navbar__search');
  if (!input || !wrapper) return;

  // Create dropdown container
  const dropdown = document.createElement('div');
  dropdown.className = 'global-search-dropdown';
  dropdown.id = 'global-search-dropdown';
  dropdown.setAttribute('role', 'listbox');
  dropdown.setAttribute('aria-label', 'Search results');
  dropdown.hidden = true;
  wrapper.appendChild(dropdown);

  let debounceTimer = null;
  let activeIndex = -1;

  function getItems() {
    return [...dropdown.querySelectorAll('.gsd__item')];
  }

  function setActiveItem(index) {
    const items = getItems();
    items.forEach((item, i) => {
      const isActive = i === index;
      item.classList.toggle('gsd__item--active', isActive);
      item.setAttribute('aria-selected', String(isActive));
    });
    activeIndex = index;
    if (index >= 0 && items[index]) {
      items[index].scrollIntoView({ block: 'nearest' });
      input.setAttribute('aria-activedescendant', `gsd-item-${index}`);
    } else {
      input.removeAttribute('aria-activedescendant');
    }
  }

  function closeDropdown() {
    dropdown.hidden = true;
    dropdown.innerHTML = '';
    activeIndex = -1;
    input.removeAttribute('aria-activedescendant');
  }

  function renderResults(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      closeDropdown();
      return;
    }

    const matchedEvents = ALL_EVENTS.filter(ev =>
      ev.title.toLowerCase().includes(q) ||
      ev.category.toLowerCase().includes(q) ||
      ev.venue.toLowerCase().includes(q) ||
      (ev.description || '').toLowerCase().includes(q)
    ).slice(0, 3);

    const matchedNotices = NOTICES.filter(n =>
      n.title.toLowerCase().includes(q) ||
      n.category.toLowerCase().includes(q) ||
      n.issuedBy.toLowerCase().includes(q) ||
      n.preview.toLowerCase().includes(q)
    ).slice(0, 3);

    const matchedClubs = CLUBS_DATA.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.shortDesc.toLowerCase().includes(q)
    ).slice(0, 3);

    const total = matchedEvents.length + matchedNotices.length + matchedClubs.length;

    if (total === 0) {
      dropdown.innerHTML = `
        <div class="gsd__empty">
          <div class="gsd__empty-icon" aria-hidden="true">${getIcon('search', 32)}</div>
          <p>No results found for "<strong>${escapeHtml(query.trim())}</strong>"</p>
          <p class="gsd__empty-hint">Try searching for event names, club names, or notice topics.</p>
        </div>
      `;
      dropdown.hidden = false;
      activeIndex = -1;
      return;
    }

    let html = '';
    let idx = 0;

    if (matchedEvents.length > 0) {
      html += `
        <div class="gsd__group">
          <div class="gsd__group-label">${getIcon('calendar', 12)} Events</div>
          ${matchedEvents.map(ev => `
            <a href="events.html" class="gsd__item" role="option" id="gsd-item-${idx++}"
               aria-selected="false">
              <span class="gsd__item-icon" aria-hidden="true">${getIcon('calendar', 15)}</span>
              <div class="gsd__item-body">
                <span class="gsd__item-text">${highlightMatch(ev.title, query.trim())}</span>
                <span class="gsd__item-sub">${escapeHtml(ev.venue)}</span>
              </div>
              <span class="badge badge-blue">${escapeHtml(ev.category)}</span>
            </a>
          `).join('')}
        </div>
      `;
    }

    if (matchedNotices.length > 0) {
      html += `
        <div class="gsd__group">
          <div class="gsd__group-label">${getIcon('bell', 12)} Notices</div>
          ${matchedNotices.map(n => `
            <a href="notices.html" class="gsd__item" role="option" id="gsd-item-${idx++}"
               aria-selected="false">
              <span class="gsd__item-icon" aria-hidden="true">${getIcon('bell', 15)}</span>
              <div class="gsd__item-body">
                <span class="gsd__item-text">${highlightMatch(n.title, query.trim())}</span>
                <span class="gsd__item-sub">${escapeHtml(n.issuedBy)}</span>
              </div>
              <span class="badge badge-yellow">${escapeHtml(n.category)}</span>
            </a>
          `).join('')}
        </div>
      `;
    }

    if (matchedClubs.length > 0) {
      html += `
        <div class="gsd__group">
          <div class="gsd__group-label">${getIcon('users', 12)} Clubs</div>
          ${matchedClubs.map(c => `
            <a href="clubs.html" class="gsd__item" role="option" id="gsd-item-${idx++}"
               aria-selected="false">
              <span class="gsd__item-icon gsd__item-emoji" aria-hidden="true">${c.emoji}</span>
              <div class="gsd__item-body">
                <span class="gsd__item-text">${highlightMatch(c.name, query.trim())}</span>
                <span class="gsd__item-sub">${c.members} members</span>
              </div>
              <span class="badge badge-green">${escapeHtml(c.category)}</span>
            </a>
          `).join('')}
        </div>
      `;
    }

    // Footer hint
    html += `<div class="gsd__footer">${total} result${total !== 1 ? 's' : ''} found</div>`;

    dropdown.innerHTML = html;
    dropdown.hidden = false;
    activeIndex = -1;
  }

  input.addEventListener('input', e => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      renderResults(e.target.value);
    }, 200);
  });

  input.addEventListener('focus', () => {
    if (input.value.trim()) {
      renderResults(input.value);
    }
  });

  // Keyboard navigation
  input.addEventListener('keydown', e => {
    if (dropdown.hidden) return;
    const items = getItems();
    if (items.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveItem(activeIndex < items.length - 1 ? activeIndex + 1 : 0);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveItem(activeIndex > 0 ? activeIndex - 1 : items.length - 1);
    } else if (e.key === 'Enter' && activeIndex >= 0 && items[activeIndex]) {
      e.preventDefault();
      items[activeIndex].click();
    }
  });

  document.addEventListener('click', e => {
    if (!wrapper.contains(e.target)) {
      closeDropdown();
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !dropdown.hidden) {
      closeDropdown();
      input.blur();
    }
  });
}
