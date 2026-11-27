# Smart Campus Connect — NIET Student Portal

A centralized, lightweight student campus dashboard built for **NIET (Noida Institute of Engineering & Technology)** as a College PBL (Project-Based Learning) project.

All student profiles, events, notices, clubs, timetable slots, and resources use **fictional demo data** persisted locally in the browser via `localStorage`.

---

## Features

- **Dashboard (`pages/dashboard.html`)**: Live campus overview stats, welcome banner, upcoming events, recent announcements, popular clubs, quick actions, and Lost & Found snapshot.
- **Campus Events (`pages/events.html`)**: Search, category filters, featured hackathon card, event details modal, and persistent registration with duplicate-registration prevention.
- **Announcements (`pages/notices.html`)**: Category and priority filters (`Urgent`, `Important`, `Normal`), full-text notice modal, and bookmarking synced with Profile.
- **Clubs & Communities (`pages/clubs.html`)**: Searchable club directory, featured club, club detail modal, join/leave membership, and My Clubs list.
- **My Timetable (`pages/timetable.html`)**: Weekly class, lab, and tutorial schedule with day/type filters, today indicator, and persistent per-class personal notes.
- **Academic Resources (`pages/resources.html`)**: Lecture notes, PYQs, lab manuals, cheat sheets, syllabus preview modal, and saved bookmarks.
- **Lost & Found (`pages/lost-found.html`)**: Lost/Found tabs, category filters, validated report modal form, item details modal, and Mark as Resolved action.
- **Student Profile (`pages/profile.html`)**: Live activity summary (registered events, joined clubs, saved notices, reported items) and editable student profile modal.
- **Settings (`pages/settings.html`)**: Dark/Light mode toggle, notification preferences, compact view, and demo data reset.
- **Shared Components**: Sticky sidebar navigation, responsive mobile drawer, live clock, global navbar search with keyboard navigation, and notification bell dropdown.

---

## Technology Stack

- **HTML5** (Semantic markup & ARIA accessibility)
- **CSS3** (Custom properties / design tokens, CSS Grid, Flexbox, mobile-first media queries, dark mode via `[data-theme="dark"]`)
- **Vanilla JavaScript (ES6+ Modules)** (Zero external frameworks, libraries, or build tools)
- **Browser `localStorage`** for client-side persistence

---

## Folder Structure

```text
Smart Campus Connect/
├── index.html                 # Redirects to pages/dashboard.html
├── README.md                  # Project documentation
├── css/
│   ├── variables.css          # Design tokens (light & dark themes)
│   ├── reset.css              # Base reset & accessibility focus styles
│   ├── styles.css             # Global utilities, buttons, badges, search & notif dropdowns
│   ├── dashboard.css          # Shared app shell, navbar, sticky sidebar & dashboard layout
│   ├── events.css             # Events page & modal styles
│   ├── notices.css            # Announcements page & modal styles
│   ├── clubs.css              # Clubs directory & modal styles
│   ├── timetable.css          # Timetable schedule & note modal styles
│   ├── resources.css          # Academic resources & preview modal styles
│   ├── lost-found.css         # Lost & Found cards & report modal styles
│   ├── profile.css            # Student profile & edit modal styles
│   └── settings.css           # Settings toggles & preferences styles
├── js/
│   ├── main.js                # Global entry point & page router
│   ├── components/
│   │   ├── navbar.js          # Sidebar drawer, active nav state, clock, student info
│   │   ├── global-search.js   # Navbar search across events, notices & clubs
│   │   ├── notifications.js   # Notification bell dropdown & read state
│   │   ├── theme.js           # Light/Dark mode switcher
│   │   └── toast.js           # Toast notifications
│   ├── data/
│   │   └── sample-data.js     # Shared fictional NIET demo data
│   ├── pages/
│   │   ├── dashboard.js
│   │   ├── events.js
│   │   ├── notices.js
│   │   ├── clubs.js
│   │   ├── timetable.js
│   │   ├── resources.js
│   │   ├── lost-found.js
│   │   ├── profile.js
│   │   └── settings.js
│   └── utils/
│       ├── icons.js           # Inline SVG icon helper
│       └── storage.js         # Safe localStorage wrapper
└── pages/
    ├── dashboard.html
    ├── events.html
    ├── notices.html
    ├── clubs.html
    ├── timetable.html
    ├── resources.html
    ├── lost-found.html
    ├── profile.html
    └── settings.html
```

---

## Instructions to Run the Project

Because the project uses native **ES6 Modules** (`<script type="module">`), browsers require serving files over HTTP rather than opening `file://` directly.

### Option 1: VS Code Live Server (Recommended)
1. Open the `Smart Campus Connect` folder in **VS Code**.
2. Install/use the **Live Server** extension.
3. Right-click `index.html` (or `pages/dashboard.html`) and select **Open with Live Server**.

### Option 2: Any Static Local Server
If you have Python installed:
```bash
cd "Smart Campus Connect"
python -m http.server 5500
```
Then open `http://localhost:5500/` in your browser.
