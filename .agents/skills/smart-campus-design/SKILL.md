---
name: smart-campus-design
description: >-
  Frontend design skill for Smart Campus Connect. Use this skill when making
  design decisions about color, typography, visual hierarchy, component styling,
  layout composition, or when creating UI components (cards, buttons, navbars,
  modals, badges, forms). Provides premium SaaS dashboard design patterns using
  only CSS3 and HTML5 — no frameworks.
---

# Smart Campus Connect – Frontend Design Skill

## Design Philosophy
Smart Campus Connect targets **college students** and must feel:
- **Professional** – Like a real SaaS product, not a student project
- **Modern** – Clean lines, generous white space, subtle depth
- **Trustworthy** – Consistent, polished, and reliable-feeling
- **Energetic** – The red accent communicates urgency and campus spirit

## Color System

### Primary Palette
| Token | Hex | Usage |
|---|---|---|
| `--color-primary` | `#D32F2F` | CTAs, active states, brand accents |
| `--color-primary-dark` | `#B71C1C` | Hover states on primary |
| `--color-primary-light` | `#EF5350` | Secondary accents, highlights |
| `--color-primary-pale` | `#FFEBEE` | Subtle backgrounds, chips |

### Neutral Palette
| Token | Hex | Usage |
|---|---|---|
| `--color-white` | `#FFFFFF` | Card surfaces, modals |
| `--color-background` | `#F5F5F5` | Page background |
| `--color-surface` | `#FFFFFF` | Elevated surfaces |
| `--color-border` | `#E0E0E0` | Dividers, card borders |
| `--color-text-primary` | `#212121` | Body text, headings |
| `--color-text-secondary` | `#616161` | Labels, captions |
| `--color-text-muted` | `#9E9E9E` | Placeholders, disabled |

### Usage Rules
- Primary red = maximum 20% of visible area (use as accents, not backgrounds)
- White/light grey = majority of page surface
- Never pair red text on red background
- Minimum contrast ratio 4.5:1 for body text, 3:1 for large text (WCAG AA)

## Typography System

### Font Stack
```css
--font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
```

### Type Scale (Modular Scale ~1.25)
| Element | Size | Weight | Line Height |
|---|---|---|---|
| `h1` | 2.25rem (36px) | 700 | 1.2 |
| `h2` | 1.875rem (30px) | 600 | 1.25 |
| `h3` | 1.5rem (24px) | 600 | 1.3 |
| `h4` | 1.25rem (20px) | 500 | 1.4 |
| `h5` | 1.125rem (18px) | 500 | 1.4 |
| `h6` | 1rem (16px) | 500 | 1.5 |
| Body | 1rem (16px) | 400 | 1.6 |
| Small | 0.875rem (14px) | 400 | 1.5 |
| Caption | 0.75rem (12px) | 400 | 1.4 |

## Component Design Patterns

### Cards
```css
.card {
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  box-shadow: var(--shadow-sm);
  transition: box-shadow var(--transition-base),
              transform var(--transition-base);
}
.card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}
```

### Primary Button
```css
.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 0.625rem 1.25rem;
  background: var(--color-primary);
  color: var(--color-white);
  border: none;
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  font-weight: 500;
  cursor: pointer;
  transition: background var(--transition-fast),
              box-shadow var(--transition-fast),
              transform var(--transition-fast);
}
.btn-primary:hover {
  background: var(--color-primary-dark);
  box-shadow: 0 4px 12px rgba(211, 47, 47, 0.35);
  transform: translateY(-1px);
}
.btn-primary:active { transform: translateY(0); }
.btn-primary:focus-visible {
  outline: 3px solid var(--color-primary-pale);
  outline-offset: 2px;
}
```

### Navigation Bar
```css
.navbar {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--space-8);
  height: 64px;
  background: var(--color-white);
  border-bottom: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
}
```

### Input Fields
```css
.form-input {
  width: 100%;
  padding: 0.625rem var(--space-4);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  color: var(--color-text-primary);
  background: var(--color-white);
  transition: border-color var(--transition-fast),
              box-shadow var(--transition-fast);
}
.form-input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(211, 47, 47, 0.12);
}
```

### Stat/Metric Cards (Dashboard)
```css
.stat-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-6);
  background: var(--color-white);
  border-radius: var(--radius-lg);
  border-left: 4px solid var(--color-primary);
  box-shadow: var(--shadow-sm);
}
.stat-card__value {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--color-primary);
}
```

## Spacing & Layout Principles
1. **8px grid** – All spacing values should be multiples of 4px or 8px
2. **Content max-width**: `1200px` for desktop, centered with `margin: 0 auto`
3. **Page padding**: `clamp(1rem, 5vw, 2rem)` for fluid side padding
4. **Card gaps**: `1.5rem` (24px) standard, `2rem` (32px) for major sections
5. **Touch targets**: Minimum 44px × 44px for all interactive elements

## Visual Hierarchy Rules
1. Use size + weight to signal importance (not just color)
2. Section headings always have bottom margin equal to their size
3. Cards and components always have equal internal padding
4. Align elements to a consistent grid — no random margins
5. Use only 2–3 font weights on any single page

## Iconography
- Use SVG icons inline or as `<img>` tags
- Preferred free icon set: Feather Icons or Heroicons (copy SVG, no CDN)
- Icon size: 16px (small), 20px (default), 24px (large)
- Never use emoji as UI icons in a professional project
