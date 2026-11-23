---
name: smart-campus-uiux
description: >-
  UI/UX design principles skill for Smart Campus Connect. Use this skill when
  planning page layouts, information architecture, user flows, navigation structures,
  interaction patterns, or any decision about how users experience the platform.
  Covers layout composition, visual hierarchy, spacing, interaction feedback, and
  UX patterns appropriate for a college student audience.
---

# Smart Campus Connect – UI/UX Design Skill

## Target Audience Profile
- **Who**: College students aged 17–25
- **Device usage**: 60% mobile, 30% laptop, 10% desktop
- **Context**: Quick access between classes, browsing campus info, managing tasks
- **Expectations**: Fast, intuitive — they compare it to apps like Notion, LinkedIn, Google

## Information Architecture

### Recommended Site Structure
```
Smart Campus Connect
├── Home / Landing Page        ← Hero, features, CTA
├── Dashboard                  ← Overview metrics, quick links
├── Notices & Announcements    ← College notices feed
├── Timetable                  ← Weekly schedule view
├── Resources                  ← Study materials, downloads
├── Events                     ← Campus events calendar
├── Profile                    ← Student profile page
└── Contact / Help             ← Support/contact form
```

### Navigation Principles
1. Primary nav: Maximum 6–7 items (cognitive load limit)
2. Active page always visually indicated (border, color, weight)
3. Mobile: Hamburger menu → slide-in sidebar or bottom tab bar
4. Logo always links back to home/dashboard
5. Provide breadcrumbs on deep pages (3+ levels)

## Page Layout Patterns

### Dashboard Layout (Sidebar + Content)
```
┌─────────────────────────────────────────────────┐
│  NAVBAR (sticky, 64px)                           │
├──────────┬──────────────────────────────────────┤
│  SIDEBAR │  MAIN CONTENT AREA                   │
│  240px   │  flex: 1                             │
│          │  ┌──────┐ ┌──────┐ ┌──────┐          │
│  Nav     │  │ Stat │ │ Stat │ │ Stat │          │
│  Links   │  └──────┘ └──────┘ └──────┘          │
│          │  ┌───────────────┐ ┌──────┐          │
│          │  │  Main Widget  │ │Side  │          │
│          │  │               │ │Panel │          │
│          │  └───────────────┘ └──────┘          │
└──────────┴──────────────────────────────────────┘
```

### Landing Page Layout
```
1. HERO SECTION        ← Full-width, headline, CTA, visual
2. FEATURES SECTION    ← 3-column grid of feature cards
3. STATS SECTION       ← Animated counters (students, events, etc.)
4. HOW IT WORKS        ← 3-step process with icons
5. TESTIMONIALS        ← Student quotes (optional)
6. CTA SECTION         ← Sign-up prompt with background
7. FOOTER              ← Links, contact, copyright
```

## Interaction Design Patterns

### Feedback States (REQUIRED for all interactive elements)
- **Default** → Rest state
- **Hover** → Slight lift (`translateY(-2px)`), shadow increase, color shift
- **Active/Pressed** → Slight depress (`translateY(0)` or `scale(0.98)`)
- **Focus** → Visible ring for keyboard users (never remove outline)
- **Disabled** → `opacity: 0.5`, `cursor: not-allowed`
- **Loading** → Spinner or skeleton, disable button

### Loading States
```css
/* Skeleton loader pattern */
.skeleton {
  background: linear-gradient(
    90deg,
    #f0f0f0 25%,
    #e0e0e0 50%,
    #f0f0f0 75%
  );
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.5s infinite;
  border-radius: var(--radius-md);
}
@keyframes skeleton-shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

### Toast Notifications
- Position: Bottom-right (desktop), Bottom-center (mobile)
- Auto-dismiss: 4 seconds
- Types: Success (green), Error (red), Warning (amber), Info (blue)
- Never block primary content

### Modal Dialogs
- Always use `<dialog>` element (native HTML5)
- Overlay: `rgba(0, 0, 0, 0.5)` backdrop
- Close on: ESC key, backdrop click, close button
- Trap focus inside modal while open
- Animate: fade + slight scale (`scale(0.95)` → `scale(1)`)

## Form UX Rules
1. Labels above fields (never placeholder-only labels)
2. Real-time validation feedback (not just on submit)
3. Error messages below the field in red with an icon
4. Success state: Green border + checkmark
5. Required fields marked with `*` and explained at top of form
6. Submit button disabled until required fields valid
7. Never reset form on failed submission

## Micro-interactions Checklist
- [ ] Button hover/active states
- [ ] Link underline on hover
- [ ] Card lift on hover
- [ ] Input focus ring
- [ ] Checkbox/radio custom styling
- [ ] Smooth scroll for anchor links
- [ ] Page transition (simple fade)
- [ ] Scroll-triggered animations (IntersectionObserver)
- [ ] Counter animations for stats
- [ ] Hamburger menu animation (3 lines → X)

## Accessibility UX (also see a11y-debugging skill)
- Skip to main content link (first focusable element)
- Logical tab order (matches visual reading order)
- Error messages linked via `aria-describedby`
- Status messages use `role="status"` or `role="alert"`
- Never use color alone to convey information
- All icons that convey meaning need `aria-label`

## Common UX Anti-patterns to AVOID
- ❌ Auto-playing audio or video
- ❌ Pop-ups that appear immediately on page load
- ❌ Infinite scroll without a "load more" option
- ❌ Forms with more than 7 fields on one screen
- ❌ Hover-only interactions (breaks mobile)
- ❌ Text smaller than 14px for body content
- ❌ Low-contrast text (grey on white must pass WCAG AA)
- ❌ Removing focus outlines without a custom replacement
- ❌ Using only color to indicate errors
