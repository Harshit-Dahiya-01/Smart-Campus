// ============================================================
// Smart Campus Connect — Clubs & Communities Page Logic
// Handles: search, category filter, featured club, directory,
//          club details modal, join/leave, LocalStorage, My Clubs
// All data is FICTIONAL / DEMO — NIET 2026–27 academic year
// ============================================================

import { getIcon } from '../utils/icons.js';
import { Storage } from '../utils/storage.js';
import { Toast } from '../components/toast.js';

// ── Helpers ────────────────────────────────────────────────
const $ = (sel, ctx = document) => ctx.querySelector(sel);

// Category → Badge CSS class
const BADGE_MAP = {
  Technical:        'badge-blue',
  Cultural:         'badge-yellow',
  Sports:           'badge-green',
  Creative:         'badge-red',
  Entrepreneurship: 'badge-neutral',
};

// Category → Cover gradient
const CATEGORY_GRADIENTS = {
  Technical:        'linear-gradient(135deg, #1E293B 0%, #1D4ED8 100%)',
  Cultural:         'linear-gradient(135deg, #92400E 0%, #D97706 100%)',
  Sports:           'linear-gradient(135deg, #14532D 0%, #15803D 100%)',
  Creative:         'linear-gradient(135deg, #991B1B 0%, #DC2626 100%)',
  Entrepreneurship: 'linear-gradient(135deg, #1E293B 0%, #B91C1C 100%)',
};

// ── Clubs Directory Data (10 realistic fictional NIET clubs) ─
export const CLUBS_DATA = [
  {
    id: 1,
    name: 'CodeCraft — Coding Club',
    category: 'Technical',
    emoji: '💻',
    logoBg: '#EFF6FF',
    members: 148,
    featured: true,
    shortDesc: 'Competitive programming, open-source projects, DSA bootcamps and hackathon prep for NIET coders.',
    fullDesc: 'CodeCraft is NIET\'s premier coding and software development community. Whether you are taking your first steps in C++ and Python or preparing for ICPC, Google Summer of Code, and product-company interviews, CodeCraft provides peer mentorship, weekly coding contests, and collaborative full-stack project sprints.',
    schedule: 'Every Wednesday, 4:30 PM – 6:30 PM',
    venue: 'Lab Complex 1, Block C',
    lead: 'Rohan Verma (CSE, 4th Year)',
    membershipInfo: 'Open to all branches & years · Free membership',
    activities: [
      'Weekly DSA & Competitive Programming contests on Codeforces/LeetCode',
      'Open-source contribution sprints and Git/GitHub workshops',
      'Peer mock technical interviews and resume reviews',
      'Organising team for NIETHack 2026–27',
    ],
    upcomingEvents: [
      { title: 'Web Dev Bootcamp — 3-Day Workshop', date: 'Dec 05, 2026' },
      { title: 'NIETHack 2026 — 24hr Hackathon', date: 'Jan 10, 2027' },
    ],
  },
  {
    id: 5,
    name: 'RoboNation — Robotics Club',
    category: 'Technical',
    emoji: '🤖',
    logoBg: '#F0F9FF',
    members: 115,
    featured: false,
    shortDesc: 'Robotics, Arduino, IoT, drone engineering and embedded systems projects for hardware enthusiasts.',
    fullDesc: 'RoboNation brings together builders, tinkerers, and hardware innovators across CSE, ECE, and Mechanical Engineering. Members design autonomous line-followers, combat bots, IoT smart-campus prototypes, and compete at national tech fests.',
    schedule: 'Every Friday, 4:00 PM – 6:30 PM',
    venue: 'Robotics & IoT Lab, Block B',
    lead: 'Ananya Gupta (ECE, 4th Year)',
    membershipInfo: 'Open to all branches · Lab kit access included',
    activities: [
      'Hands-on Arduino, ESP32, and Raspberry Pi prototyping sessions',
      'RoboWar and Line-Follower bot fabrication',
      'IoT automation mini-projects for campus use',
    ],
    upcomingEvents: [
      { title: 'TechSymposium NIET 2026 — RoboExpo', date: 'Dec 12, 2026' },
      { title: 'Drone Dynamics Intro Session', date: 'Jan 19, 2027' },
    ],
  },
  {
    id: 9,
    name: 'AI & ML Society NIET',
    category: 'Technical',
    emoji: '🧠',
    logoBg: '#EEF2FF',
    members: 164,
    featured: false,
    shortDesc: 'Deep learning, generative AI, data science reading groups and Kaggle competitions.',
    fullDesc: 'The AI & Machine Learning Society empowers NIET students to explore artificial intelligence, machine learning, computer vision, and natural language processing through research paper discussions, Kaggle team sprints, and real-world datasets.',
    schedule: 'Every Thursday, 4:30 PM – 6:00 PM',
    venue: 'AI Innovation Center, Block A',
    lead: 'Siddharth Nair (CSE-AI, 3rd Year)',
    membershipInfo: 'Open to 1st–4th Year students · Basic Python helpful',
    activities: [
      'Bi-weekly ML model-building jams and Kaggle competitions',
      'Research paper reading group on LLMs & Computer Vision',
      'Alumni mentorship talks on AI engineering careers',
    ],
    upcomingEvents: [
      { title: 'AI & Machine Learning Summit', date: 'Jan 15, 2027' },
      { title: 'Prompt Engineering Lab', date: 'Dec 18, 2026' },
    ],
  },
  {
    id: 10,
    name: 'GDSC NIET — Google Developer Student Club',
    category: 'Technical',
    emoji: '🌐',
    logoBg: '#FEF2F2',
    members: 210,
    featured: false,
    shortDesc: 'Peer-to-peer learning community exploring Android, Cloud, Flutter, Web and Google technologies.',
    fullDesc: 'Google Developer Student Club (GDSC) NIET is a university-based community group for students interested in Google developer technologies. Students grow their knowledge in a peer-to-peer learning environment and build solutions for local communities.',
    schedule: 'Alternate Saturdays, 11:00 AM – 1:30 PM',
    venue: 'Seminar Hall B, Block A',
    lead: 'Kabir Malhotra (IT, 4th Year)',
    membershipInfo: 'Open to all NIET students · Certificate tracks available',
    activities: [
      'Google Cloud Study Jams & Android Compose cohorts',
      'Annual Solution Challenge team mentoring',
      'Web performance, accessibility & Firebase/PWA clinics',
    ],
    upcomingEvents: [
      { title: 'Cloud Study Jam Kickoff', date: 'Dec 06, 2026' },
      { title: 'Solution Challenge Ideation', date: 'Jan 24, 2027' },
    ],
  },
  {
    id: 6,
    name: 'Harmonix — Cultural & Music Club',
    category: 'Cultural',
    emoji: '🎵',
    logoBg: '#FDF4FF',
    members: 84,
    featured: false,
    shortDesc: 'Band rehearsals, vocal ensembles, western & Indian classical music, and stage performances.',
    fullDesc: 'Harmonix is the heartbeat of NIET\'s cultural music scene. From acoustic jam sessions in the amphitheatre to high-energy band performances at Roobaroo, Harmonix welcomes vocalists, instrumentalists, and sound enthusiasts.',
    schedule: 'Tuesday & Friday, 5:00 PM – 7:00 PM',
    venue: 'Music Room, Block D',
    lead: 'Meera Krishnan (CSE, 3rd Year)',
    membershipInfo: 'Open auditions each semester · Instruments provided',
    activities: [
      'Weekly acoustic jam sessions & band practice',
      'Vocal training in classical, indie, and western styles',
      'Live music production for Roobaroo Cultural Fest',
    ],
    upcomingEvents: [
      { title: 'Roobaroo Battle of Bands — Auditions', date: 'Nov 28, 2026' },
      { title: 'Roobaroo — Annual Cultural Fest', date: 'Jan 17, 2027' },
    ],
  },
  {
    id: 4,
    name: 'Debate & Cultural Society',
    category: 'Cultural',
    emoji: '🎭',
    logoBg: '#FEF9C3',
    members: 76,
    featured: false,
    shortDesc: 'Parliamentary debates, Model UNs, theatre, nukkad natak and public speaking.',
    fullDesc: 'The Debate & Cultural Society nurtures articulate speakers, dramatists, and critical thinkers at NIET. Members represent the institute at inter-college MUNs, parliamentary debates, and street-play competitions across Delhi-NCR.',
    schedule: 'Every Monday, 4:30 PM – 6:00 PM',
    venue: 'Seminar Hall 2, Block B',
    lead: 'Aarav Joshi (CSE, 3rd Year)',
    membershipInfo: 'Open to all students · No prior experience required',
    activities: [
      'British Parliamentary & Asian Parliamentary debate practice',
      'Nukkad Natak (street play) scriptwriting & rehearsals',
      'Model United Nations (MUN) delegate training',
    ],
    upcomingEvents: [
      { title: 'NIET Winter Parliamentary Debate', date: 'Dec 14, 2026' },
      { title: 'Roobaroo Nukkad Natak Showcase', date: 'Jan 17, 2027' },
    ],
  },
  {
    id: 2,
    name: 'Pixel Arts — Photography Club',
    category: 'Creative',
    emoji: '📸',
    logoBg: '#FFF7ED',
    members: 92,
    featured: false,
    shortDesc: 'Photography, cinematography, photo-walks, and visual storytelling across campus life.',
    fullDesc: 'Pixel Arts is NIET\'s official photography and visual media community. From covering flagship fests and sports championships to hosting weekend photo-walks and Lightroom/Premiere Pro editing workshops, we capture campus memories frame by frame.',
    schedule: 'Every Saturday, 3:30 PM – 5:30 PM',
    venue: 'Media Studio, Block D',
    lead: 'Ishita Sen (IT, 3rd Year)',
    membershipInfo: 'Open to DSLR, mirrorless & mobile photographers',
    activities: [
      'Official event photography & aftermovie production',
      'Weekend campus & Delhi-NCR heritage photo-walks',
      'Editing workshops in Lightroom, Photoshop & DaVinci Resolve',
    ],
    upcomingEvents: [
      { title: 'Winter Campus Photo-Walk', date: 'Dec 07, 2026' },
      { title: 'Roobaroo Photography Contest', date: 'Jan 17, 2027' },
    ],
  },
  {
    id: 3,
    name: 'GreenCell NIET — Design & Eco Club',
    category: 'Creative',
    emoji: '🌱',
    logoBg: '#F0FDF4',
    members: 73,
    featured: false,
    shortDesc: 'Sustainable campus design, eco-art installations, posters and environmental drives.',
    fullDesc: 'GreenCell NIET blends creative campaigning with environmental action. Members design awareness campaigns, build upcycled campus art installations for cultural fests, and lead plantation and e-waste collection drives.',
    schedule: 'Alternate Thursdays, 4:00 PM – 5:30 PM',
    venue: 'Student Activity Center, Block E',
    lead: 'Neha Kulkarni (Biotech, 3rd Year)',
    membershipInfo: 'Open to all students · Volunteer credits eligible',
    activities: [
      'Upcycled art & eco-friendly fest decor creation',
      'Campus e-waste & plastic-free awareness drives',
      'Poster design & sustainability storytelling',
    ],
    upcomingEvents: [
      { title: 'Campus E-Waste Collection Drive', date: 'Dec 11, 2026' },
      { title: 'Eco-Art Installation Workshop', date: 'Jan 08, 2027' },
    ],
  },
  {
    id: 7,
    name: 'E-Cell NIET — Entrepreneurship Cell',
    category: 'Entrepreneurship',
    emoji: '🚀',
    logoBg: '#FFF1F2',
    members: 136,
    featured: false,
    shortDesc: 'Startup ecosystem, ideathons, founder fireside chats and B-plan pitch competitions.',
    fullDesc: 'Entrepreneurship Cell (E-Cell) NIET fosters the spirit of innovation and startup building among students. We connect aspiring student founders with alumni entrepreneurs, incubation mentors, and seed-funding pitch panels.',
    schedule: 'Every Wednesday, 5:00 PM – 6:30 PM',
    venue: 'Innovation Lab, Block E',
    lead: 'Vikramaditya Rao (CSE, 4th Year)',
    membershipInfo: 'Open to aspiring founders, designers & marketers',
    activities: [
      'Startup Ideathon & B-Plan pitch deck clinics',
      'Founder fireside chats & alumni investor connects',
      'Product management & market validation bootcamps',
    ],
    upcomingEvents: [
      { title: 'Founder Fireside Chat', date: 'Dec 09, 2026' },
      { title: 'Entrepreneurship Ideathon 2027', date: 'Jan 22, 2027' },
    ],
  },
  {
    id: 8,
    name: 'Athletica — Sports Club',
    category: 'Sports',
    emoji: '⚽',
    logoBg: '#ECFDF5',
    members: 201,
    featured: false,
    shortDesc: 'Multi-sport club managing cricket, football, badminton, basketball and athletics at NIET.',
    fullDesc: 'Athletica coordinates all student sports leagues, morning fitness drills, and inter-college athletic delegations at NIET. Whether you play competitively or want an evening badminton partner, Athletica keeps campus fitness alive.',
    schedule: 'Mon–Fri, 5:30 PM – 7:30 PM',
    venue: 'NIET Sports Ground & Indoor Hall',
    lead: 'Arjun Pratap (ME, 4th Year)',
    membershipInfo: 'Open to all NIET students · Valid ID card required',
    activities: [
      'Inter-branch leagues for Cricket, Football & Basketball',
      'Evening badminton & table tennis ladder matches',
      'Annual NIET Athletics & Sports Meet',
    ],
    upcomingEvents: [
      { title: 'Inter-College Badminton Tournament', date: 'Dec 08, 2026' },
      { title: 'Inter-Branch Cricket Championship', date: 'Dec 20, 2026' },
    ],
  },
];

// ── Category Filter Definitions ────────────────────────────
const CATEGORIES = [
  { label: 'All Clubs',        value: 'All' },
  { label: 'Technical',        value: 'Technical' },
  { label: 'Cultural',         value: 'Cultural' },
  { label: 'Sports',           value: 'Sports' },
  { label: 'Creative',         value: 'Creative' },
  { label: 'Entrepreneurship', value: 'Entrepreneurship' },
];

// ── State ──────────────────────────────────────────────────
let activeCategory = 'All';
let searchQuery    = '';
let openClubId     = null;

// ── Storage Helpers (prevent duplicate memberships) ─────────
export function getJoinedClubs() {
  const stored = Storage.get('joined_clubs', null);
  if (stored === null) {
    // Seed Pixel Arts (id: 2) on first visit to match Dashboard default
    const initial = [2];
    Storage.set('joined_clubs', initial);
    return initial;
  }
  return Array.isArray(stored) ? [...new Set(stored)] : [];
}

function saveJoinedClubs(ids) {
  const uniqueIds = [...new Set(ids)];
  Storage.set('joined_clubs', uniqueIds);
  return uniqueIds;
}

// ── Filter Logic ───────────────────────────────────────────
function getFilteredClubs() {
  const q = searchQuery.trim().toLowerCase();
  return CLUBS_DATA.filter(club => {
    const matchCategory = activeCategory === 'All' || club.category === activeCategory;
    const matchSearch = q === '' ||
      club.name.toLowerCase().includes(q) ||
      club.category.toLowerCase().includes(q) ||
      club.shortDesc.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });
}

// ── Render Category Filters ────────────────────────────────
function renderFilters() {
  const wrap = $('#clubs-category-filters');
  if (!wrap) return;

  wrap.innerHTML = CATEGORIES.map(cat => {
    const count = cat.value === 'All'
      ? CLUBS_DATA.length
      : CLUBS_DATA.filter(c => c.category === cat.value).length;
    const isActive = activeCategory === cat.value;
    return `
      <button
        type="button"
        class="club-filter-btn ${isActive ? 'is-active' : ''}"
        data-category="${cat.value}"
        aria-pressed="${isActive}"
      >
        ${cat.label}
        <span class="club-filter-btn__count">${count}</span>
      </button>
    `;
  }).join('');
}

// ── Render Featured Club ───────────────────────────────────
function renderFeaturedClub() {
  const container = $('#featured-club-card');
  const section   = $('#featured-club-section');
  if (!container || !section) return;

  const featured = CLUBS_DATA.find(c => c.featured);
  const hideFeatured = searchQuery.trim() !== '' || activeCategory !== 'All';

  if (!featured || hideFeatured) {
    section.hidden = true;
    return;
  }
  section.hidden = false;

  const joinedClubs = getJoinedClubs();
  const isJoined = joinedClubs.includes(featured.id);
  const memberCount = featured.members + (isJoined ? 1 : 0);
  const gradient = CATEGORY_GRADIENTS[featured.category] || CATEGORY_GRADIENTS.Technical;

  container.innerHTML = `
    <article class="featured-club" data-club-id="${featured.id}" tabindex="0" role="button"
             aria-label="Featured club: ${featured.name}">
      <div class="featured-club__bg" style="background:${gradient}">
        <div class="featured-club__bg-icon" aria-hidden="true">${featured.emoji}</div>
      </div>
      <div class="featured-club__overlay"></div>

      <div class="featured-club__badge">
        ${getIcon('star', 12, 2)} Featured Club
      </div>

      <div class="featured-club__content">
        <div class="featured-club__info">
          <div class="featured-club__tags">
            <span class="featured-club__category-badge">${featured.category}</span>
            ${isJoined ? '<span class="featured-club__category-badge">✓ Member</span>' : ''}
          </div>
          <h2 class="featured-club__title">
            <span aria-hidden="true">${featured.emoji}</span>
            ${featured.name}
          </h2>
          <p class="featured-club__description">${featured.shortDesc}</p>
          <div class="featured-club__meta">
            <span class="featured-club__meta-item">
              ${getIcon('users', 15)} ${memberCount} members
            </span>
            <span class="featured-club__meta-item">
              ${getIcon('clock', 15)} ${featured.schedule}
            </span>
            <span class="featured-club__meta-item">
              ${getIcon('map-pin', 15)} ${featured.venue}
            </span>
          </div>
        </div>
        <div class="featured-club__cta">
          <button
            type="button"
            class="featured-club__explore-btn"
            data-action="explore-club"
            data-id="${featured.id}"
          >
            ${getIcon('arrow-right', 16)} Explore Club
          </button>
        </div>
      </div>
    </article>
  `;
}

// ── Render Club Directory Grid ─────────────────────────────
function renderClubsGrid() {
  const grid      = $('#clubs-directory-grid');
  const empty     = $('#clubs-empty');
  const countEl   = $('#clubs-count');
  const headingEl = $('#clubs-grid-heading');
  if (!grid) return;

  const filtered    = getFilteredClubs();
  const joinedClubs = getJoinedClubs();

  if (headingEl) {
    headingEl.textContent = activeCategory === 'All' ? 'All Clubs' : `${activeCategory} Clubs`;
  }
  if (countEl) {
    countEl.textContent = filtered.length === CLUBS_DATA.length
      ? `Showing all ${CLUBS_DATA.length} clubs`
      : `${filtered.length} of ${CLUBS_DATA.length} clubs`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;

  grid.innerHTML = filtered.map(club => {
    const isJoined    = joinedClubs.includes(club.id);
    const memberCount = club.members + (isJoined && club.id !== 2 ? 1 : 0);
    const gradient    = CATEGORY_GRADIENTS[club.category] || CATEGORY_GRADIENTS.Technical;

    return `
      <article class="dir-club-card" role="listitem" data-club-id="${club.id}">
        <div class="dir-club-card__cover" style="background:${gradient}">
          <div class="dir-club-card__cover-pattern" aria-hidden="true">${club.emoji}</div>
          <div class="dir-club-card__logo" style="background:${club.logoBg}" aria-hidden="true">
            ${club.emoji}
          </div>
        </div>

        <div class="dir-club-card__body">
          <div class="dir-club-card__top-meta">
            <span class="badge ${BADGE_MAP[club.category] || 'badge-neutral'}">${club.category}</span>
            <span class="dir-club-card__members">
              ${getIcon('users', 13)} ${memberCount} members
            </span>
          </div>
          <h3 class="dir-club-card__name">${club.name}</h3>
          <p class="dir-club-card__description">${club.shortDesc}</p>
        </div>

        <div class="dir-club-card__footer">
          <button
            type="button"
            class="btn btn-ghost btn-sm"
            data-action="explore-club"
            data-id="${club.id}"
          >
            Explore Details
          </button>
          <button
            type="button"
            class="btn btn-sm ${isJoined ? 'btn-primary' : 'btn-secondary'}"
            data-action="toggle-join"
            data-id="${club.id}"
            aria-pressed="${isJoined}"
          >
            ${isJoined ? `${getIcon('check-circle', 13)} Joined` : 'Join Club'}
          </button>
        </div>
      </article>
    `;
  }).join('');
}

// ── Render My Clubs Section ────────────────────────────────
function renderMyClubs() {
  const list    = $('#my-clubs-list');
  const countEl = $('#my-clubs-count');
  if (!list) return;

  const joinedIds = getJoinedClubs();
  const myClubs   = CLUBS_DATA.filter(c => joinedIds.includes(c.id));

  if (countEl) {
    countEl.textContent = `${myClubs.length} ${myClubs.length === 1 ? 'club' : 'clubs'} joined`;
  }

  if (myClubs.length === 0) {
    list.innerHTML = `
      <div class="my-clubs__empty">
        You haven't joined any clubs yet. Explore the directory above and click <strong>Join Club</strong> to build your campus community!
      </div>
    `;
    return;
  }

  list.innerHTML = myClubs.map(club => `
    <div class="my-club-item" role="listitem">
      <div class="my-club-item__logo" style="background:${club.logoBg}" aria-hidden="true">
        ${club.emoji}
      </div>
      <div class="my-club-item__info">
        <div class="my-club-item__name">${club.name}</div>
        <div class="my-club-item__meta">
          <span class="badge ${BADGE_MAP[club.category] || 'badge-neutral'}">${club.category}</span>
          <span>${getIcon('clock', 12)} ${club.schedule}</span>
        </div>
      </div>
      <div class="my-club-item__actions">
        <button
          type="button"
          class="btn btn-ghost btn-sm"
          data-action="explore-club"
          data-id="${club.id}"
        >
          Details
        </button>
        <button
          type="button"
          class="btn btn-secondary btn-sm"
          data-action="leave-club"
          data-id="${club.id}"
          aria-label="Leave ${club.name}"
        >
          Leave
        </button>
      </div>
    </div>
  `).join('');
}

// ── Club Details Modal ─────────────────────────────────────
function openClubModal(clubId) {
  const club = CLUBS_DATA.find(c => c.id === clubId);
  if (!club) return;
  openClubId = clubId;

  const backdrop    = $('#club-modal-backdrop');
  const joinedClubs = getJoinedClubs();
  const isJoined    = joinedClubs.includes(club.id);
  const memberCount = club.members + (isJoined && club.id !== 2 ? 1 : 0);
  const gradient    = CATEGORY_GRADIENTS[club.category] || CATEGORY_GRADIENTS.Technical;

  // Cover
  const cover = $('#club-modal-cover');
  if (cover) {
    cover.style.background = gradient;
    cover.innerHTML = `<div class="club-modal__cover-icon" aria-hidden="true">${club.emoji}</div>`;
  }

  // Logo
  const logo = $('#club-modal-logo');
  if (logo) {
    logo.style.background = club.logoBg;
    logo.textContent = club.emoji;
  }

  // Tags
  const tags = $('#club-modal-tags');
  if (tags) {
    tags.innerHTML = `
      <span class="badge ${BADGE_MAP[club.category] || 'badge-neutral'}">${club.category}</span>
      ${isJoined ? `<span class="badge badge-green">${getIcon('check-circle', 12)} Joined</span>` : ''}
    `;
  }

  // Title & Description
  const titleEl = $('#modal-club-title');
  if (titleEl) titleEl.textContent = club.name;

  const descEl = $('#club-modal-description');
  if (descEl) descEl.textContent = club.fullDesc;

  // Membership Info Grid
  const infoEl = $('#club-modal-info');
  if (infoEl) {
    infoEl.innerHTML = `
      <div class="club-modal__info-item">
        <span class="club-modal__info-label">Members</span>
        <span class="club-modal__info-value">${getIcon('users', 15)} ${memberCount} active members</span>
      </div>
      <div class="club-modal__info-item">
        <span class="club-modal__info-label">Weekly Meet</span>
        <span class="club-modal__info-value">${getIcon('clock', 15)} ${club.schedule}</span>
      </div>
      <div class="club-modal__info-item">
        <span class="club-modal__info-label">Location</span>
        <span class="club-modal__info-value">${getIcon('map-pin', 15)} ${club.venue}</span>
      </div>
      <div class="club-modal__info-item">
        <span class="club-modal__info-label">Club Lead &amp; Eligibility</span>
        <span class="club-modal__info-value">${getIcon('user', 15)} ${club.lead}</span>
      </div>
    `;
  }

  // Activities
  const actEl = $('#club-modal-activities');
  if (actEl) {
    actEl.innerHTML = club.activities.map(act => `
      <li class="club-modal__activity">
        <span class="club-modal__activity-dot" aria-hidden="true"></span>
        <span>${act}</span>
      </li>
    `).join('');
  }

  // Upcoming Events
  const eventsEl = $('#club-modal-events');
  if (eventsEl) {
    eventsEl.innerHTML = club.upcomingEvents.map(ev => `
      <div class="club-modal__event-row">
        <span class="club-modal__event-name">${ev.title}</span>
        <span class="club-modal__event-date">${ev.date}</span>
      </div>
    `).join('');
  }

  // Modal Actions
  const actionsEl = $('#club-modal-actions');
  if (actionsEl) {
    actionsEl.innerHTML = `
      <button
        type="button"
        class="btn ${isJoined ? 'btn-ghost' : 'btn-primary'}"
        data-action="toggle-join"
        data-id="${club.id}"
        aria-pressed="${isJoined}"
      >
        ${isJoined
          ? `${getIcon('check-circle', 16)} Leave Club`
          : `${getIcon('users', 16)} Join Club`
        }
      </button>
    `;
  }

  backdrop.setAttribute('aria-hidden', 'false');
  backdrop.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => $('#club-modal-close')?.focus(), 50);
}

function closeClubModal() {
  const backdrop = $('#club-modal-backdrop');
  if (!backdrop) return;
  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  openClubId = null;
}

// ── Join / Leave Actions ───────────────────────────────────
function joinClub(clubId) {
  const club = CLUBS_DATA.find(c => c.id === clubId);
  if (!club) return;

  const joinedClubs = getJoinedClubs();
  if (joinedClubs.includes(clubId)) {
    Toast.show(`You are already a member of ${club.name}.`, 'info');
    return;
  }

  joinedClubs.push(clubId);
  saveJoinedClubs(joinedClubs);
  Toast.success(`🎉 Joined ${club.name}!`);

  renderAllViews(clubId);
}

function leaveClub(clubId) {
  const club = CLUBS_DATA.find(c => c.id === clubId);
  if (!club) return;

  const joinedClubs = getJoinedClubs();
  if (!joinedClubs.includes(clubId)) return;

  const updated = joinedClubs.filter(id => id !== clubId);
  saveJoinedClubs(updated);
  Toast.show(`Left ${club.name}.`, 'info');

  renderAllViews(clubId);
}

function toggleClubMembership(clubId) {
  const joinedClubs = getJoinedClubs();
  if (joinedClubs.includes(clubId)) {
    leaveClub(clubId);
  } else {
    joinClub(clubId);
  }
}

function renderAllViews(updatedClubId = null) {
  renderFeaturedClub();
  renderClubsGrid();
  renderMyClubs();
  if (openClubId !== null && openClubId === updatedClubId) {
    openClubModal(openClubId);
  }
}

// ── Event Handlers ─────────────────────────────────────────
function attachHandlers() {
  // Category filter clicks
  $('#clubs-category-filters')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    activeCategory = btn.dataset.category;
    renderFilters();
    renderFeaturedClub();
    renderClubsGrid();
  });

  // Search bar
  const searchInput = $('#clubs-search');
  const clearBtn    = $('#clubs-search-clear');

  searchInput?.addEventListener('input', e => {
    searchQuery = e.target.value;
    if (clearBtn) clearBtn.hidden = searchQuery === '';
    renderFeaturedClub();
    renderClubsGrid();
  });

  clearBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    searchQuery = '';
    clearBtn.hidden = true;
    searchInput?.focus();
    renderFeaturedClub();
    renderClubsGrid();
  });

  // Clear filters button in empty state
  $('#clubs-clear-filters')?.addEventListener('click', () => {
    activeCategory = 'All';
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    if (clearBtn) clearBtn.hidden = true;
    renderFilters();
    renderFeaturedClub();
    renderClubsGrid();
  });

  // Delegated action buttons
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (btn) {
      const action = btn.dataset.action;
      const id     = parseInt(btn.dataset.id, 10);

      if (action === 'explore-club') { openClubModal(id); return; }
      if (action === 'toggle-join')  { toggleClubMembership(id); return; }
      if (action === 'leave-club')   { leaveClub(id); return; }
    }

    // Featured club card click
    const featured = e.target.closest('.featured-club');
    if (featured && !e.target.closest('button')) {
      const id = parseInt(featured.dataset.clubId, 10);
      if (id) openClubModal(id);
    }
  });

  // Keyboard activation for featured club card
  document.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.featured-club')) {
      e.preventDefault();
      const id = parseInt(e.target.closest('.featured-club').dataset.clubId, 10);
      if (id) openClubModal(id);
    }
  });

  // Modal close handlers
  $('#club-modal-close')?.addEventListener('click', closeClubModal);
  $('#club-modal-backdrop')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeClubModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && openClubId !== null) closeClubModal();
  });
}

// ── Public Initializer ─────────────────────────────────────
export function initClubs() {
  try {
    renderFilters();
    renderFeaturedClub();
    renderClubsGrid();
    renderMyClubs();
    attachHandlers();
  } catch (err) {
    console.error('[Clubs] Initialization error:', err);
  }
}
