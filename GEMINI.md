# Smart Campus Connect – Project Rules

## Project Identity
- **Name**: Smart Campus Connect
- **Type**: College PBL project — student campus platform
- **Stack**: HTML5 + CSS3 + Vanilla JavaScript ONLY
- **Color Theme**: Red (#D32F2F) and White (#FFFFFF)
- **Style**: Modern SaaS dashboard aesthetic
- **Audience**: College students

## Absolute Technology Restrictions
You MUST NEVER suggest, generate, or reference:
- React, Vue, Angular, Next.js, Svelte, or any JS framework
- Tailwind CSS, Bootstrap, Bulma, Foundation, or any CSS framework
- jQuery, Lodash, Axios, or any external JS library
- Node.js, PHP, Python, Ruby, or any server-side language
- Databases (MySQL, MongoDB, Firebase) or backend APIs
- npm, yarn, pnpm, webpack, vite, parcel, or build tools

If a solution requires a library, prefer writing a small vanilla JS equivalent instead.

## Always Apply These Skills
When working on this project, automatically apply:
- `smart-campus-frontend` for all HTML/CSS/JS code
- `smart-campus-design` for all visual/component decisions
- `smart-campus-responsive` for all layout and breakpoint work
- `smart-campus-javascript` for all JavaScript code
- `smart-campus-performance` when optimizing or auditing pages
- `smart-campus-code-review` when reviewing or auditing code
- `smart-campus-uiux` for layout, navigation, and UX patterns
- `modern-web-guidance` for any modern web API or CSS feature
- `a11y-debugging` when testing or auditing accessibility
- `debug-optimize-lcp` when measuring or improving performance

## Code Quality Standards
- Indent: 2 spaces
- No inline styles
- No !important unless unavoidable (must be commented)
- All images need alt text + width + height
- All scripts use defer or type="module"
- All CSS uses design tokens (custom properties), not raw values
- Mobile-first CSS always
- Semantic HTML always

## File Organization
```
Smart Campus Connect/
├── index.html
├── css/
│   ├── variables.css
│   ├── styles.css
│   └── [page].css
├── js/
│   ├── main.js
│   ├── utils/
│   └── components/
├── pages/
│   └── [page-name].html
├── images/
│   └── [kebab-case].webp
└── fonts/
    └── [font-files].woff2
```

## Design Tokens (Always Use These)
Primary: `var(--color-primary)` = #D32F2F
White:   `var(--color-white)` = #FFFFFF
Text:    `var(--color-text-primary)` = #212121

## Communication Style
- When generating code, always explain what each section does
- Flag any deviation from project restrictions immediately
- For design decisions, explain the reasoning
- Always test for mobile-first compatibility in your solutions
