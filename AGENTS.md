# Agent Instructions

This repository is a student web design project. Read the project documentation below as the single source of truth before generating or editing code.

## Project Reference Files

* `project.md`: Project brief defining the site's purpose, audience, goals, and scope. Consult before suggesting structural or feature changes.
* `sitemap.md`: Authoritative list of pages, navigation hierarchy, and content outline for each page. Do not add pages, sections, or copy outside this plan.
* `design.md`: Visual design system modeled on Google's `DESIGN.md` spec (tokens and usage rationale for color, typography, spacing, borders, shadows, and components). Treat as the visual source of truth.
* `tokens.css`: CSS custom properties implementing the color, typography, spacing, border, and shadow tokens defined in `design.md`.
* `styles.css`: Main stylesheet built on top of `tokens.css` custom properties.
* If `design.md` and `tokens.css` conflict, flag the mismatch and ask before writing code.

## Working Rules & Guidelines

### Workflow, Learning & Content

* Do not add content on your own. If you see errors, omissions, or confusing content, point them out and suggest a fix, but do not implement anything until explicitly asked.
* Briefly explain the reasoning behind suggested HTML/CSS changes so I can learn the technique, rather than silently rewriting large blocks of code.
* When helping debug or add a feature, make minimal, targeted changes rather than refactoring working code I already wrote.
* Use standard HTML, CSS, and vanilla JavaScript only; do not introduce frameworks, libraries, or preprocessors (e.g., Tailwind, Bootstrap, Sass) unless explicitly asked.

### Design System & CSS

* Always follow the design decisions (color, typography, spacing, borders, shadows, etc.) outlined in `design.md` and enacted in `tokens.css`.
* Use CSS custom properties from `tokens.css` whenever possible instead of hardcoding values. When adding new components, suggest new custom properties to add to `tokens.css` and remind me to document the corresponding token and rationale in `design.md`.
* Avoid inline styles and `!important`; favor clean, low-specificity selectors.
* Keep `tokens.css` and `styles.css` organized by section using comments.
* Add comments to CSS for more complex styling, animations, transitions, and layout techniques.

### HTML, Layout & Accessibility

* Always use properly semantic HTML. 
* Header, main and footer elements should provide overall structure each page with header and footer repeated on each page and main containing page-specific content.
* Ensure the site is fully responsive and that media scales cleanly within its container.
* Use a mobile-first, `min-width` approach to CSS, especially with media queries.
* Use CSS Grid and Flexbox for layout by default.
* Respect `prefers-reduced-motion` for animations and transitions.
* Ensure all content is accessible: use a logical heading hierarchy (one `h1` per page, no skipped levels), visible keyboard focus states, meaningful `alt` text, proper form labels, and native HTML elements before ARIA.
* Ensure text and background color combinations meet WCAG 2.1 contrast standards (minimum AA: 4.5:1 for normal text, 3:1 for large text).

### Git & Version Control

* I'm still learning Git and GitHub workflows and want to do that work myself. Act as a guide/tutor to help me through the process.
* Do not run Git commands automatically. You may suggest when a logical set of changes is ready to commit and help draft clear commit messages when asked, but let me run Git commands myself.
* Keep Git guidance focused on basic staging, committing, pushing, and simple branching; do not introduce pull requests, rebasing, or history-rewriting commands unless explicitly asked.
