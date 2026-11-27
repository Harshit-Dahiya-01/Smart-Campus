// ============================================================
// Smart Campus Connect — Notifications Dropdown Component
// Manages navbar notification bell, badge, and dropdown panel
// with categorised demo notifications and emoji indicators
// ============================================================

import { Storage } from '../utils/storage.js';
import { getIcon } from '../utils/icons.js';

const DEMO_NOTIFICATIONS = [
  {
    id: 1,
    title: 'NIETHack 2026 registrations are now open — register your team before Dec 20',
    time: '10 min ago',
    href: 'events.html',
    category: 'Event Reminder',
    icon: 'calendar',
  },
  {
    id: 2,
    title: 'End-Semester Examination Schedule for December 2026 has been released',
    time: '2 hours ago',
    href: 'notices.html',
    category: 'Campus Notice',
    icon: 'bell',
  },
  {
    id: 3,
    title: 'CodeCraft Club weekly meeting tomorrow at 4:30 PM — Lab Complex 1, Block C',
    time: '5 hours ago',
    href: 'clubs.html',
    category: 'Club Activity',
    icon: 'users',
  },
  {
    id: 4,
    title: 'NIET Placement Drive — Infosys & Wipro campus recruitment dates announced',
    time: '1 day ago',
    href: 'notices.html',
    category: 'Important Notice',
    icon: 'briefcase',
  },
  {
    id: 5,
    title: 'Your Lost & Found listing for "Black Laptop Bag" has a potential match',
    time: '2 days ago',
    href: 'lost-found.html',
    category: 'Lost & Found',
    icon: 'search',
  },
];

// Default unread IDs: 1, 2, 3
const DEFAULT_READ_IDS = [4, 5];

export function initNotifications() {
  const bellBtn = document.querySelector('.navbar__notif-btn');
  const actionsWrap = bellBtn?.closest('.navbar__actions');
  if (!bellBtn || !actionsWrap) return;

  bellBtn.setAttribute('aria-expanded', 'false');
  bellBtn.setAttribute('aria-haspopup', 'true');

  // Create dropdown element
  const dropdown = document.createElement('div');
  dropdown.className = 'notif-dropdown';
  dropdown.id = 'notif-dropdown';
  dropdown.setAttribute('role', 'region');
  dropdown.setAttribute('aria-label', 'Notifications');
  dropdown.hidden = true;
  actionsWrap.appendChild(dropdown);

  function getReadIds() {
    const saved = Storage.get('notifications_read', null);
    if (saved === null) {
      Storage.set('notifications_read', DEFAULT_READ_IDS);
      return [...DEFAULT_READ_IDS];
    }
    return Array.isArray(saved) ? saved : [...DEFAULT_READ_IDS];
  }

  function updateBadge(unreadCount) {
    const badge = bellBtn.querySelector('.navbar__notif-badge');
    if (badge) {
      badge.hidden = unreadCount === 0;
    }
    bellBtn.setAttribute(
      'aria-label',
      unreadCount > 0 ? `Notifications — ${unreadCount} unread` : 'Notifications — no unread'
    );
  }

  function renderDropdown() {
    const readIds = getReadIds();
    const unreadCount = DEMO_NOTIFICATIONS.filter(n => !readIds.includes(n.id)).length;
    updateBadge(unreadCount);

    dropdown.innerHTML = `
      <div class="notif-dropdown__header">
        <h3 class="notif-dropdown__title">Notifications (${unreadCount})</h3>
        <button class="notif-dropdown__mark-read" type="button" id="notif-mark-all-read"
          ${unreadCount === 0 ? 'disabled' : ''}>
          Mark all read
        </button>
      </div>
      <div class="notif-dropdown__list">
        ${DEMO_NOTIFICATIONS.map(n => {
          const isUnread = !readIds.includes(n.id);
          return `
            <a href="${n.href}"
               class="notif-dropdown__item ${isUnread ? 'notif-dropdown__item--unread' : ''}"
               data-notif-id="${n.id}">
              <span class="notif-dropdown__icon" aria-hidden="true">${getIcon(n.icon || 'bell', 16)}</span>
              <div class="notif-dropdown__content">
                <div class="notif-dropdown__category">${n.category || 'Campus Update'}</div>
                <div class="notif-dropdown__text">${n.title}</div>
                <div class="notif-dropdown__time">${n.time}</div>
              </div>
              <span class="notif-dropdown__dot" aria-hidden="true"></span>
            </a>
          `;
        }).join('')}
      </div>
    `;

    dropdown.querySelector('#notif-mark-all-read')?.addEventListener('click', e => {
      e.stopPropagation();
      Storage.set('notifications_read', DEMO_NOTIFICATIONS.map(n => n.id));
      renderDropdown();
    });

    dropdown.querySelectorAll('.notif-dropdown__item').forEach(item => {
      item.addEventListener('click', () => {
        const id = parseInt(item.dataset.notifId, 10);
        const current = getReadIds();
        if (!current.includes(id)) {
          current.push(id);
          Storage.set('notifications_read', current);
        }
      });
    });
  }

  function openDropdown() {
    renderDropdown();
    dropdown.hidden = false;
    bellBtn.setAttribute('aria-expanded', 'true');
  }

  function closeDropdown() {
    dropdown.hidden = true;
    bellBtn.setAttribute('aria-expanded', 'false');
  }

  bellBtn.addEventListener('click', e => {
    e.stopPropagation();
    if (dropdown.hidden) {
      openDropdown();
    } else {
      closeDropdown();
    }
  });

  document.addEventListener('click', e => {
    if (!dropdown.hidden && !dropdown.contains(e.target) && !bellBtn.contains(e.target)) {
      closeDropdown();
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !dropdown.hidden) {
      closeDropdown();
      bellBtn.focus();
    }
  });

  // Initial badge sync
  const initialUnread = DEMO_NOTIFICATIONS.filter(n => !getReadIds().includes(n.id)).length;
  updateBadge(initialUnread);
}
