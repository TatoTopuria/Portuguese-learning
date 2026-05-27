# Português — Portuguese Learning Platform

A premium Angular-based educational platform delivering a structured 20-lesson Portuguese curriculum from beginner to conversational fluency.

## Overview

This application transforms a comprehensive Portuguese language curriculum into an interactive learning experience with progress tracking, responsive design, and a modern editorial UI.

**4 Volumes · 20 Lessons · Phonetics → Conversation**

## Features

- **Interactive Progress Tracking** — Mark lessons complete with localStorage persistence
- **Scroll-Spy Navigation** — Sidebar highlights the active lesson as you read
- **Reading Progress Bar** — Visual indicator of overall page scroll position
- **Responsive Design** — Optimized for mobile, tablet, laptop, and ultrawide displays
- **Dark Mode** — Automatic support via `prefers-color-scheme`
- **Accessible** — WCAG AA compliant with semantic HTML, ARIA labels, keyboard navigation, and reduced motion support
- **Lazy Loading** — Route-based code splitting for fast initial load
- **Smooth Animations** — Subtle transitions with Angular Animations

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Angular 19 (standalone components, signals) |
| Styling | SCSS with CSS custom properties (design tokens) |
| State | Angular signals + localStorage |
| Routing | Angular Router with lazy loading |
| Animations | @angular/animations |
| Typography | Inter (Google Fonts) |
| Change Detection | OnPush throughout |

## Project Structure

```
src/
├── app/
│   ├── core/
│   │   └── services/
│   │       ├── progress.service.ts      # Lesson completion persistence
│   │       ├── scroll-spy.service.ts    # IntersectionObserver-based active section
│   │       └── sidebar.service.ts       # Mobile sidebar state
│   ├── data/
│   │   └── curriculum.data.ts           # All lesson content (20 lessons, 4 volumes)
│   ├── features/
│   │   ├── curriculum-page/             # Main page with hero + volumes
│   │   ├── lesson-viewer/               # Lesson card component
│   │   ├── mobile-header/               # Frosted-glass mobile header
│   │   ├── sidebar/                     # Sticky navigation sidebar
│   │   └── volume-section/              # Volume grouping component
│   ├── models/
│   │   └── lesson.model.ts             # TypeScript interfaces
│   ├── shared/
│   │   ├── animations/
│   │   │   └── fade.animations.ts      # Reusable animation triggers
│   │   └── components/
│   │       ├── homework-card/           # Homework exercise display
│   │       ├── progress-ring/           # SVG circular progress
│   │       └── resource-card/           # External link cards
│   ├── app.component.ts
│   ├── app.config.ts
│   └── app.routes.ts
├── styles/
│   ├── _mixins.scss                    # Responsive, card, focus utilities
│   ├── _reset.scss                     # CSS reset + base styles
│   ├── _typography.scss                # Typography utility classes
│   └── _variables.scss                 # Design tokens (colors, spacing, shadows)
├── index.html
├── main.ts
└── styles.scss                         # Global stylesheet entry
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
npm install
```

### Development

```bash
npm start
```

Navigate to `http://localhost:4200/`. The app reloads automatically on file changes.

### Production Build

```bash
npm run build
```

Build artifacts are output to `dist/portugese-learning/`.

## Design System

The application uses a token-based design system defined in CSS custom properties:

| Token Category | Examples |
|---------------|----------|
| Colors | `--color-bg-primary`, `--color-accent-primary`, `--color-text-secondary` |
| Typography | `--font-size-base`, `--font-weight-semibold`, `--line-height-relaxed` |
| Spacing | `--space-1` through `--space-32` (0.25rem–8rem scale) |
| Radii | `--radius-sm` through `--radius-full` |
| Shadows | `--shadow-xs` through `--shadow-xl`, `--shadow-card` |
| Transitions | `--transition-fast`, `--transition-smooth`, `--transition-spring` |
| Layout | `--sidebar-width`, `--content-max-width`, `--header-height` |

## Curriculum Content

| Volume | Focus | Lessons |
|--------|-------|---------|
| 1 — Foundations | Alphabet, greetings, nouns, articles, ser/estar | 1–5 |
| 2 — Building Grammar | Verb conjugation, adjectives, questions, prepositions, numbers | 6–10 |
| 3 — Past Tenses & Mood | Pretérito perfeito/imperfeito, future, conditional, subjunctive | 11–15 |
| 4 — Advanced Use | Advanced subjunctive, imperative, hypotheticals, conjunctions, review | 16–20 |

## Browser Support

- Chrome / Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile Safari / Chrome for Android

## License

Private project — all rights reserved.
