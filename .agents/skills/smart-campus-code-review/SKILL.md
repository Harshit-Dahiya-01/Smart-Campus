---
name: smart-campus-code-review
description: >-
  Code review and quality assurance skill for Smart Campus Connect. Use this skill
  when reviewing, auditing, or debugging HTML, CSS, or JavaScript files. Checks for
  bugs, anti-patterns, accessibility violations, performance issues, naming
  inconsistencies, and deviations from project standards. Produces structured
  review reports with severity ratings.
---

# Smart Campus Connect – Code Review Skill

## Review Scope
When reviewing code for Smart Campus Connect, check across 6 dimensions:

1. **Correctness** – Does the code actually work? Any logic bugs?
2. **Standards Compliance** – Does it follow project conventions?
3. **Performance** – Any avoidable slowdowns or expensive operations?
4. **Accessibility** – Is it usable by all students (keyboard, screen reader)?
5. **Security** – Any XSS risks, exposed data, or bad practices?
6. **Maintainability** – Is it readable, well-commented, and organized?

## Severity Levels
| Level | Label | Meaning |
|---|---|---|
| 🔴 | **CRITICAL** | Breaks functionality or causes data loss |
| 🟠 | **HIGH** | Significant bug, security risk, or accessibility blocker |
| 🟡 | **MEDIUM** | Performance issue, bad practice, or maintainability concern |
| 🟢 | **LOW** | Style, naming, or minor improvement |
| 💡 | **SUGGESTION** | Optional improvement or enhancement |

## HTML Review Checklist

### Structure
- [ ] `<!DOCTYPE html>` present
- [ ] `<html lang="en">` present
- [ ] `<meta charset="UTF-8">` in `<head>`
- [ ] `<meta name="viewport" ...>` present
- [ ] `<title>` is descriptive and unique
- [ ] One `<main>` element per page
- [ ] Semantic elements used (`<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`)
- [ ] No `<div>` where a semantic element is appropriate
- [ ] All `<img>` tags have `alt` attributes (non-empty for meaningful images)
- [ ] All `<img>` tags have `width` and `height` attributes
- [ ] No inline `style` attributes on elements
- [ ] No `onclick="..."` attributes (use addEventListener in JS)
- [ ] All `<script>` tags have `defer` or `type="module"`
- [ ] `<a>` tags used for navigation, `<button>` for actions
- [ ] No empty `href="#"` on anchors (use `<button>` instead)
- [ ] Forms have associated `<label>` for every input
- [ ] `<input type="submit">` or `<button type="submit">` inside forms

### Common HTML Bugs
```html
<!-- 🔴 CRITICAL: Missing alt causes screen reader issues -->
<img src="photo.jpg"> ❌
<img src="photo.jpg" alt="Student studying"> ✅

<!-- 🟠 HIGH: onclick in HTML is bad practice -->
<button onclick="doThing()"> ❌
<button id="myBtn"> ✅  <!-- wire in JS with addEventListener -->

<!-- 🟠 HIGH: anchor without href text is not accessible -->
<a href="#"><img src="icon.svg"></a> ❌
<a href="/notices.html"><img src="icon.svg" alt="Notices"></a> ✅

<!-- 🟡 MEDIUM: Missing CLS prevention -->
<img src="photo.jpg"> ❌
<img src="photo.jpg" width="800" height="450"> ✅
```

## CSS Review Checklist

### Architecture
- [ ] No inline styles on HTML elements
- [ ] No `!important` (unless override is necessary and commented)
- [ ] CSS custom properties used for colors, spacing, radii
- [ ] Consistent use of the design token system
- [ ] No hardcoded pixel colors (`#D32F2F` should be `var(--color-primary)`)
- [ ] Media queries use `min-width` (mobile-first)
- [ ] No `@import` in CSS files (use `<link>` in HTML)

### Common CSS Bugs
```css
/* 🔴 CRITICAL: Position without z-index context breaks stacking */
.modal { position: fixed; } /* needs z-index + parent context */ ❌

/* 🟠 HIGH: outline:none without replacement breaks keyboard nav */
:focus { outline: none; } ❌
:focus-visible { outline: 3px solid var(--color-primary); } ✅

/* 🟡 MEDIUM: Magic numbers — use tokens */
.card { padding: 24px; } ❌
.card { padding: var(--space-6); } ✅

/* 🟡 MEDIUM: overflow hidden can clip focus rings */
.container { overflow: hidden; } /* use overflow: clip; instead */ 

/* 🟢 LOW: Too-specific selector */
div.card > p.card-text { } ❌
.card-text { } ✅
```

### Performance Anti-patterns
```css
/* 🟡 MEDIUM: Expensive properties — minimize */
* { box-shadow: 0 0 20px black; }   ❌
* { filter: blur(5px); }            ❌
.item { will-change: all; }         ❌  /* only use on specific animating property */
```

## JavaScript Review Checklist

### Correctness
- [ ] No `var` declarations (use `const`/`let`)
- [ ] No loose equality (`==`) — use strict equality (`===`)
- [ ] Array methods used correctly (`.map()`, `.filter()`, `.find()`)
- [ ] All `fetch()` calls have `.catch()` or `try/catch`
- [ ] `null`/`undefined` checks before property access
- [ ] No `document.write()` calls
- [ ] No `eval()` or `new Function()` (security risk)
- [ ] `innerHTML` with user data sanitized (XSS prevention)

### Common JS Bugs
```js
// 🔴 CRITICAL: XSS via unsanitized innerHTML
el.innerHTML = userInput; ❌
el.textContent = userInput; ✅ // for text
el.innerHTML = DOMPurify.sanitize(userInput); ✅ // for HTML (needs library)

// 🔴 CRITICAL: Accessing property on null
const user = Storage.get('user');
user.name; // crashes if user is null ❌
user?.name; // safe optional chaining ✅

// 🟠 HIGH: Missing error handling
const data = await fetch(url).then(r => r.json()); ❌
try {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed');
  const data = await res.json();
} catch (e) { /* handle */ } ✅

// 🟡 MEDIUM: Event listeners added in loops (memory leak risk)
items.forEach(item => item.addEventListener('click', handler)); ❌
parentEl.addEventListener('click', e => { // delegation ✅
  if (e.target.closest('.item')) handler(e);
});

// 🟢 LOW: var instead of const/let
var count = 0; ❌
let count = 0; ✅
```

## Review Report Template
When reviewing code, produce a structured report:

```markdown
## Code Review – [filename]

### Summary
Brief overview of what was reviewed and overall quality.

### Issues Found

#### 🔴 CRITICAL
1. **[Issue title]** (Line X)
   - **Problem**: Description of the bug/issue
   - **Fix**: Corrected code or approach

#### 🟠 HIGH
...

#### 🟡 MEDIUM
...

#### 🟢 LOW / 💡 SUGGESTIONS
...

### Positive Notes
Things done well that should be kept.

### Overall Rating
⭐⭐⭐☆☆ (3/5) – Brief verdict
```

## Security Review Focus Areas
1. **XSS**: Any `innerHTML` with dynamic data must be sanitized
2. **Data exposure**: No sensitive data stored in `localStorage` unencrypted
3. **CORS**: Fetch requests only to trusted domains
4. **Input validation**: Client-side validation is UX, not security — document this
5. **No secrets in JS**: API keys, passwords never hardcoded in JS files
