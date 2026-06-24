# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Lumina Steam is a single-page marketing/landing site. Users scroll through sections to read product information — no auth, no backend calls. All content is hardcoded. The page has mock interactions (accordion FAQ, contact form, mobile menu) with no real API submissions.

## Tech Stack

| Concern | Choice |
|---|---|
| Framework | React + TypeScript (Vite) |
| Styling | Tailwind CSS v4 with custom tokens from `design.md` |
| State | Zustand (`uiStore` — UI-only state) |
| i18n | `react-i18next` (EN + TH) |
| Testing | Vitest + React Testing Library |
| Fonts | Plus Jakarta Sans (headings) + Inter (body) |

## Commands

```bash
npm run dev          # start dev server
npm run build        # production build
npm run preview      # preview production build
npm run lint         # ESLint
npm run typecheck    # tsc --noEmit
npm run test         # run all tests (Vitest)
npm run test:watch   # watch mode
npm run test:ui      # Vitest UI
npm run coverage     # coverage report
```

Run a single test file:
```bash
npx vitest run src/utils/cn.test.ts
```

## Architecture

```
src/
├── components/
│   ├── ui/          # Primitives: Button, Card, Badge, Input, Accordion
│   ├── layout/      # Navbar, Footer
│   └── sections/    # Hero, Features, Pricing, Testimonials, FAQ, Contact
├── data/            # Hardcoded content: features.ts, pricing.ts, faq.ts, testimonials.ts
├── hooks/           # Shared hooks: useMediaQuery, useScrollPosition, useUIStore
├── locales/         # en.json, th.json — keyed by section (hero.headline, faq.items.0.question)
├── stores/          # uiStore.ts (Zustand)
├── types/           # index.ts — all shared TypeScript interfaces
└── utils/           # cn.ts (classname merge), validators.ts
```

**Data flow:** `data/` files export typed arrays → Section components consume them directly → no prop drilling through App. i18n keys in `data/` match keys in `locales/`.

**State:** `uiStore` holds only `isMenuOpen`, `activeFAQIndex`, `activeTab`. Components call `useUIStore()` hook, never import the store directly.

## Coding Constraints

**All functions must be arrow functions** — no `function` keyword anywhere:
```ts
// correct
const MyComponent = () => { ... }
const formatPrice = (n: number): string => ...

// forbidden
function MyComponent() { ... }
function formatPrice(n) { ... }
```

**Component files:** one component per file, named same as the file. Export as named export, not default.

**Hooks extract shared logic:** if two components share the same stateful logic, it belongs in `hooks/` not duplicated inline.

**Utils are pure functions:** nothing in `utils/` should import from `stores/`, `hooks/`, or `components/`.

## Design System Tokens

All design tokens from `design.md` must be mapped into `tailwind.config.ts` as custom tokens. Never use arbitrary Tailwind values like `text-[#4f46e5]` for design-system colors.

Key token mappings:
- `primary` → `#4F46E5` (Indigo) — trust / professional
- `secondary` → `#F43F5E` (Coral) — CTA / action color  
- `tertiary` → `#06B6D4` (Cyan) — data / success states
- Surface scale, typography scale, and spacing scale all mapped from `design.md`

## Sections (Single Page, top → bottom)

`Navbar` → `Hero` → `Features` → `Pricing` → `Testimonials` → `FAQ` → `Contact` → `Footer`

Each section lives in `src/components/sections/<SectionName>/index.tsx`.

## Testing Strategy

- **utils/** and **hooks/**: unit tests, no DOM needed (Vitest only)
- **ui/ components**: RTL component tests — render, assert, interact
- **sections/**: smoke test (renders without crashing) + key content visible
- No tests for hardcoded `data/` files

## i18n

Default language is `th`. Language toggle stored in `uiStore`. Locale files are flat JSON namespaced by section — `hero.headline`, `pricing.plans.pro.name`, etc.
