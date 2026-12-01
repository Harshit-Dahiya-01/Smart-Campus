// ============================================================
// Smart Campus Connect — AI Agent Chat Component
// Client-side Vanilla JS campus assistant using live demo data
// Persists chat history in LocalStorage (scc_ai_chat_history)
// ============================================================

import { Storage } from '../utils/storage.js';
import { STUDENT } from '../data/sample-data.js';
import { ALL_EVENTS } from '../pages/events.js';
import { NOTICES } from '../pages/notices.js';
import { CLUBS_DATA, getJoinedClubs } from '../pages/clubs.js';
import { RESOURCES_DATA } from '../pages/resources.js';

const CHAT_KEY = 'ai_chat_history';

const QUICK_PROMPTS = [
  'Upcoming events',
  'Urgent notices',
  'My clubs',
  'Find DBMS notes',
  'Lost & Found',
  'My profile',
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getTimeLabel() {
  return new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

function buildWelcomeMessage() {
  return {
    role: 'agent',
    text: `Hi ${STUDENT.name}! I'm your **Campus AI Agent**. Ask me about NIET events, urgent notices, clubs, timetable, study resources, or Lost & Found items.`,
    link: null,
    time: getTimeLabel(),
  };
}

function generateAgentReply(rawQuery) {
  const q = rawQuery.trim().toLowerCase();

  // 1. Greetings
  if (/^(hi|hello|hey|namaste|good morning|good afternoon|good evening)\b/.test(q)) {
    return {
      text: `Hello ${STUDENT.name}! How can I help you on campus today? You can ask about upcoming events, exam notices, your joined clubs, or study notes.`,
      link: null,
    };
  }

  // 2. Resources / Notes / PYQs
  if (/(note|pyq|pdf|resource|syllabus|manual|dbms|daa|ml|network|study|cheat)/.test(q)) {
    const keywords = q.split(/\s+/).filter(w => w.length > 2 && !['find', 'show', 'give', 'notes', 'resources', 'for', 'the', 'and'].includes(w));
    const matched = RESOURCES_DATA.filter(r =>
      keywords.some(kw =>
        r.title.toLowerCase().includes(kw) ||
        r.subjectCode.toLowerCase().includes(kw) ||
        r.category.toLowerCase().includes(kw)
      )
    );
    const list = (matched.length > 0 ? matched : RESOURCES_DATA).slice(0, 3);
    const itemsText = list.map(r => `• ${r.subjectCode}: ${r.title} (${r.format})`).join('\n');
    return {
      text: `${matched.length > 0 ? 'Here are matching academic resources:' : 'Here are popular study resources:'}\n${itemsText}`,
      link: { label: 'Open Resources', href: 'resources.html' },
    };
  }

  // 3. Events / Hackathons
  if (/(event|hack|niethack|workshop|fest|roobaroo|cricket|badminton|register)/.test(q)) {
    const regIds = Storage.getUniqueIds('registered_events');
    const topEvents = ALL_EVENTS.slice(0, 3)
      .map(e => `• ${e.title} (${e.day} ${e.month}, ${e.venue})`)
      .join('\n');
    return {
      text: `You are registered for ${regIds.length} event(s). Top upcoming events:\n${topEvents}`,
      link: { label: 'Browse Events', href: 'events.html' },
    };
  }

  // 4. Notices / Exams / Placements
  if (/(notice|exam|urgent|announcement|placement|scholarship|ragging|library|wi-fi|wifi)/.test(q)) {
    const urgent = NOTICES.filter(n => n.priority === 'Urgent' || n.priority === 'Important').slice(0, 3);
    const bookmarks = Storage.getUniqueIds('bookmarked_notices');
    const lines = urgent.map(n => `• [${n.priority}] ${n.title}`).join('\n');
    return {
      text: `Priority campus notices (${bookmarks.length} bookmarked):\n${lines}`,
      link: { label: 'View All Notices', href: 'notices.html' },
    };
  }

  // 5. Clubs
  if (/(club|codecraft|robonation|gdsc|harmonix|pixel|ecell|e-cell|athletica|join)/.test(q)) {
    const joinedIds = getJoinedClubs();
    const joinedNames = CLUBS_DATA.filter(c => joinedIds.includes(c.id)).map(c => c.name);
    const summary = joinedNames.length > 0
      ? `You've joined ${joinedNames.length} club(s): ${joinedNames.join(', ')}.`
      : `You haven't joined any clubs yet.`;
    return {
      text: `${summary}\nWe have ${CLUBS_DATA.length} active NIET clubs across Technical, Cultural, Sports, Creative, and Entrepreneurship.`,
      link: { label: 'Explore Clubs', href: 'clubs.html' },
    };
  }

  // 6. Timetable / Schedule
  if (/(timetable|schedule|class|lecture|lab|today|subject|faculty)/.test(q)) {
    const today = new Date().toLocaleDateString('en-IN', { weekday: 'long' });
    return {
      text: `Today is ${today}. Check your ${STUDENT.branch} (${STUDENT.semester || '5th Semester'}) class & lab slots, room numbers, and saved personal class notes on the Timetable page.`,
      link: { label: 'Open Timetable', href: 'timetable.html' },
    };
  }

  // 7. Lost & Found
  if (/(lost|found|bag|watch|earbud|calculator|bottle|hoodie|id card)/.test(q)) {
    const items = Storage.getArray('lost_found_items', []);
    const activeCount = items.filter(i => i.status !== 'resolved').length;
    const sample = items.slice(0, 3).map(i => `• ${i.name} (${i.status.toUpperCase()} — ${i.location})`).join('\n');
    return {
      text: items.length > 0
        ? `There are ${activeCount} active Lost & Found listings:\n${sample}`
        : `You can report a lost or found item or browse campus listings on the Lost & Found page.`,
      link: { label: 'Go to Lost & Found', href: 'lost-found.html' },
    };
  }

  // 8. Profile / Settings / Theme
  if (/(profile|name|roll|id|dark|light|theme|setting)/.test(q)) {
    return {
      text: `Signed in as ${STUDENT.name} (ID: ${STUDENT.rollNo}, ${STUDENT.branch}, ${STUDENT.year}). You can edit your profile or switch Light/Dark theme anytime.`,
      link: { label: 'Open My Profile', href: 'profile.html' },
    };
  }

  // Fallback
  return {
    text: `I can help you with NIET Events, Announcements, Clubs, Timetable, Academic Resources, Lost & Found, and your Profile. Try clicking one of the quick prompts below!`,
    link: null,
  };
}

export function initAIChat() {
  if (document.getElementById('ai-chat-root')) return;

  const root = document.createElement('div');
  root.id = 'ai-chat-root';
  root.className = 'ai-chat-root';
  root.innerHTML = `
    <div class="ai-chat-panel" id="ai-chat-panel" role="dialog" aria-label="Campus AI Agent" hidden>
      <div class="ai-chat-panel__header">
        <div class="ai-chat-panel__identity">
          <div class="ai-chat-panel__avatar" aria-hidden="true">✨</div>
          <div>
            <h2 class="ai-chat-panel__title">Campus AI Agent</h2>
            <p class="ai-chat-panel__status">
              <span class="ai-chat-panel__dot" aria-hidden="true"></span>
              NIET Smart Assistant
            </p>
          </div>
        </div>
        <div class="ai-chat-panel__header-actions">
          <button type="button" class="ai-chat-panel__icon-btn" id="ai-chat-clear" title="Clear chat" aria-label="Clear chat history">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6"/><path d="M14 11v6"/>
            </svg>
          </button>
          <button type="button" class="ai-chat-panel__icon-btn" id="ai-chat-close" title="Close chat" aria-label="Close Campus AI Agent">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </div>

      <div class="ai-chat-panel__messages" id="ai-chat-messages" aria-live="polite"></div>

      <div class="ai-chat-panel__chips" id="ai-chat-chips" aria-label="Quick prompts">
        ${QUICK_PROMPTS.map(p => `<button type="button" class="ai-chat-chip" data-prompt="${escapeHtml(p)}">${escapeHtml(p)}</button>`).join('')}
      </div>

      <form class="ai-chat-panel__form" id="ai-chat-form">
        <input
          type="text"
          class="ai-chat-panel__input"
          id="ai-chat-input"
          placeholder="Ask Campus AI anything…"
          aria-label="Message Campus AI Agent"
          autocomplete="off"
        >
        <button type="submit" class="ai-chat-panel__send" aria-label="Send message">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        </button>
      </form>
    </div>

    <button
      type="button"
      class="ai-chat-fab"
      id="ai-chat-fab"
      aria-expanded="false"
      aria-controls="ai-chat-panel"
      aria-label="Open Campus AI Agent chat"
    >
      <span class="ai-chat-fab__icon" aria-hidden="true">✨</span>
      <span class="ai-chat-fab__label">AI Agent</span>
    </button>
  `;

  document.body.appendChild(root);

  const fab      = document.getElementById('ai-chat-fab');
  const panel    = document.getElementById('ai-chat-panel');
  const closeBtn = document.getElementById('ai-chat-close');
  const clearBtn = document.getElementById('ai-chat-clear');
  const msgWrap  = document.getElementById('ai-chat-messages');
  const chipsEl  = document.getElementById('ai-chat-chips');
  const form     = document.getElementById('ai-chat-form');
  const input    = document.getElementById('ai-chat-input');

  function loadHistory() {
    const saved = Storage.getArray(CHAT_KEY, []);
    if (saved.length === 0) {
      const initial = [buildWelcomeMessage()];
      Storage.set(CHAT_KEY, initial);
      return initial;
    }
    return saved;
  }

  function renderMessages(isTyping = false) {
    const history = loadHistory();
    let html = history.map(m => {
      const formattedText = escapeHtml(m.text)
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br>');
      const linkHtml = m.link
        ? `<a href="${escapeHtml(m.link.href)}" class="ai-chat-msg__link">${escapeHtml(m.link.label)} →</a>`
        : '';
      return `
        <div class="ai-chat-msg ai-chat-msg--${m.role === 'user' ? 'user' : 'agent'}">
          <div class="ai-chat-msg__bubble">
            <div class="ai-chat-msg__text">${formattedText}</div>
            ${linkHtml}
          </div>
          <span class="ai-chat-msg__time">${escapeHtml(m.time || '')}</span>
        </div>
      `;
    }).join('');

    if (isTyping) {
      html += `
        <div class="ai-chat-msg ai-chat-msg--agent">
          <div class="ai-chat-msg__bubble ai-chat-msg__bubble--typing">
            <span></span><span></span><span></span>
          </div>
        </div>
      `;
    }

    msgWrap.innerHTML = html;
    msgWrap.scrollTop = msgWrap.scrollHeight;
  }

  function sendMessage(text) {
    const trimmed = text.trim();
    if (!trimmed) return;

    const history = loadHistory();
    history.push({ role: 'user', text: trimmed, link: null, time: getTimeLabel() });
    Storage.set(CHAT_KEY, history.slice(-30));
    renderMessages(true);

    setTimeout(() => {
      const reply = generateAgentReply(trimmed);
      const updated = loadHistory();
      updated.push({ role: 'agent', text: reply.text, link: reply.link, time: getTimeLabel() });
      Storage.set(CHAT_KEY, updated.slice(-30));
      renderMessages(false);
    }, 320);
  }

  function openPanel() {
    renderMessages(false);
    panel.hidden = false;
    fab.setAttribute('aria-expanded', 'true');
    setTimeout(() => input?.focus(), 40);
  }

  function closePanel() {
    panel.hidden = true;
    fab.setAttribute('aria-expanded', 'false');
  }

  fab.addEventListener('click', () => {
    if (panel.hidden) openPanel();
    else closePanel();
  });

  closeBtn.addEventListener('click', closePanel);

  clearBtn.addEventListener('click', () => {
    Storage.set(CHAT_KEY, [buildWelcomeMessage()]);
    renderMessages(false);
  });

  chipsEl.addEventListener('click', e => {
    const chip = e.target.closest('[data-prompt]');
    if (!chip) return;
    sendMessage(chip.dataset.prompt);
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const val = input.value;
    input.value = '';
    sendMessage(val);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !panel.hidden) {
      closePanel();
      fab.focus();
    }
  });
}
