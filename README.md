# Lumina Steam

A single-page marketing/landing site built with React, TypeScript, and Tailwind CSS. Users scroll through product sections — no backend, no auth, all content hardcoded.

## Tech Stack

| Concern | Choice |
|---|---|
| Framework | React 18 + TypeScript (Vite) |
| Styling | Tailwind CSS v3 with custom design tokens |
| State | Zustand (`uiStore` — UI-only) |
| i18n | `react-i18next` (EN + TH, default: TH) |
| Testing | Vitest + React Testing Library |
| Icons | lucide-react |
| Fonts | Plus Jakarta Sans (headings) · Inter (body) |

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Commands

```bash
npm run dev          # Start dev server
npm run build        # Production build (tsc + vite)
npm run preview      # Preview production build
npm run lint         # ESLint
npm run typecheck    # Type-check without emitting
npm run test         # Run all tests (Vitest)
npm run test:watch   # Watch mode
npm run test:ui      # Vitest UI
npm run coverage     # Coverage report
```

Run a single test file:

```bash
npx vitest run src/utils/cn.test.ts
```

## Project Structure

```
src/
├── components/
│   ├── ui/          # Primitives: Button, Card, Badge, Input, Accordion
│   ├── layout/      # Navbar, Footer
│   └── sections/    # Hero, Features, Pricing, Testimonials, FAQ, Contact
├── data/            # Hardcoded content: features.ts, pricing.ts, faq.ts, testimonials.ts
├── hooks/           # useMediaQuery, useScrollPosition, useUIStore
├── locales/         # en.json, th.json
├── stores/          # uiStore.ts (Zustand)
├── types/           # Shared TypeScript interfaces
└── utils/           # cn.ts (classname merge), validators.ts
```

### Page Sections (top → bottom)

`Navbar` → `Hero` → `Features` → `Pricing` → `Testimonials` → `FAQ` → `Contact` → `Footer`

## Design System

Tokens are defined in `design.md` and mapped into `tailwind.config.ts`. Never use arbitrary Tailwind values for design-system colors.

| Token | Hex | Usage |
|---|---|---|
| `primary` | `#4F46E5` | Brand / trust |
| `secondary` | `#F43F5E` | CTA / action |
| `tertiary` | `#06B6D4` | Data / success states |

## i18n

Default language is **Thai (th)**. Language toggle is stored in `uiStore`. Locale keys follow section namespacing: `hero.headline`, `pricing.plans.pro.name`, etc.

## Coding Conventions

- **Arrow functions only** — no `function` keyword anywhere.
- **One component per file**, named export matching the filename.
- **Hooks** for shared stateful logic between components.
- **Utils** are pure functions with no store/hook/component imports.
