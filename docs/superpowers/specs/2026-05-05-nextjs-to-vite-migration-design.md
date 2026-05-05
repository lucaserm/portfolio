# Next.js → Vite Migration Design

**Date:** 2026-05-05
**Scope:** Migrate `portfolio-next` (Next.js) frontend into `portfolio-vite` (TanStack Start) — keeping all visual/layout/component work from the Next.js portfolio while adopting the Vite-based tech stack from the friend's portfolio.

---

## Goal

Replace every Next.js-specific construct (routing, image, link, API routes) with TanStack Start equivalents, while preserving the exact visual output: Inter font, shadcn/ui components, light/dark oklch color tokens, top-nav + footer layout, and all four existing pages.

---

## Architecture

The base repository is `portfolio-vite`. Nothing in the tech layer changes:

| Kept (friend's tech) | Replaced (with user's frontend) |
|---|---|
| Vite, TanStack Start, TanStack Router | UI components (tailwind-variants → shadcn/ui) |
| Nitro server, bun, biome | CSS tokens (dark-first green → light/dark shadcn vars) |
| Storybook, Vitest, Playwright | Font (Geist → Inter) |
| Discord analytics bot | Layout (side-card → top-nav + footer) |
| React Query, axios, zod | Pages content (about/links → home/repositories/websites) |

**New dependencies added to `portfolio-vite`:**
- `@radix-ui/react-slot`
- `@radix-ui/react-tooltip`
- `class-variance-authority`
- `clsx`
- `tailwind-merge`
- `tailwindcss-animate`
- `framer-motion`
- `@fontsource-variable/inter` (or equivalent Inter CSS import)

---

## Routing & Layout

File-based routing structure stays. The friend's `about/` and `links/` route files are removed. Routes remapped:

```
src/routes/
├── __root.tsx              # Update meta (Lucas Macedo title/description), keep all providers
├── _portfolio/
│   ├── route.tsx           # Layout: <Navigation> (top) + <Outlet> wrapped in <main> + <Footer>
│   ├── index.tsx           # Home page (from portfolio-next/src/app/page.tsx)
│   ├── projects/
│   │   └── index.tsx       # Projects page (from portfolio-next/src/app/projects/page.tsx)
│   ├── repositories/
│   │   └── index.tsx       # Repositories page (from portfolio-next/src/app/repositories/page.tsx)
│   ├── websites/
│   │   └── index.tsx       # Websites page (from portfolio-next/src/app/websites/page.tsx)
│   ├── contact/
│   │   └── index.tsx       # Kept as stub — friend's form structure, restyled with user's theme
│   └── time-line/
│       └── index.tsx       # Kept as stub — friend's timeline structure, restyled with user's theme
```

**Import replacements in migrated files:**
- `next/link` → `<Link>` from `@tanstack/react-router`
- `next/image` → plain `<img>` tag
- `@/` path alias — already configured in `portfolio-vite` tsconfig, no change needed

**Navigation:** `<Navigation>` component fixed at top; `<main className="mt-16">` provides offset for page content. `<Footer>` renders below all page content.

---

## Components & Styling

### Components brought over from `portfolio-next`

Copied to `portfolio-vite/src/` with only import path fixes:

| Source | Destination |
|---|---|
| `components/navigation.tsx` | `src/components/navigation.tsx` |
| `components/footer.tsx` | `src/components/footer.tsx` |
| `components/live-website.tsx` | `src/components/live-website.tsx` |
| `components/card.tsx` | `src/components/card.tsx` |
| `components/ui/badge.tsx` | `src/components/ui/badge.tsx` |
| `components/ui/button.tsx` | `src/components/ui/button.tsx` |
| `components/ui/card.tsx` | `src/components/ui/card.tsx` |
| `components/ui/input.tsx` | `src/components/ui/input.tsx` |
| `components/ui/tooltip.tsx` | `src/components/ui/tooltip.tsx` |
| `constants/names.ts` | `src/constants/names.ts` |
| `constants/projects.ts` | `src/constants/projects.ts` |
| `constants/socials.tsx` | `src/constants/socials.tsx` |
| `lib/utils.ts` | `src/lib/utils.ts` |
| `lib/metrics.ts` | `src/lib/metrics.ts` |
| `types/IGithub.ts` | `src/types/IGithub.ts` |
| `types/IProject.ts` | `src/types/IProject.ts` |
| `types/ISocials.ts` | `src/types/ISocials.ts` |
| `util/mouse.ts` | `src/util/mouse.ts` |

### Friend's components kept as-is

- `src/modules/notification/` — toast system
- `src/modules/theme/` — theme toggle
- `src/modules/form/` — TanStack Form wrappers
- `src/modules/portifolio/pages/contact/` — contact form (stub, restyled)
- `src/modules/portifolio/pages/time-line/` — timeline (stub, restyled)

### Styling

`src/styles/global.css`:
- Replace friend's `:root` color vars with user's full oklch shadcn token set
- Replace the `.dark { ... }` block from user's CSS with `[data-theme="dark"] { ... }` to match the friend's ThemeProvider (which sets `data-theme="dark"` on the html element, not `.dark` class)
- Keep `@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *))` unchanged — this means all shadcn `dark:` Tailwind utilities continue to work with the friend's theme toggle
- Replace `@fontsource-variable/geist` import with `@fontsource-variable/inter`
- Keep `@plugin "tailwindcss-motion"` (friend's contact/timeline components may depend on it); add `@plugin "tailwindcss-animate"` for shadcn components
- Remove `@custom-variant light` (user's CSS doesn't use it)

`src/styles/base.css`:
- Replace `font-family: "Geist Variable"` with `"Inter Variable"`

`src/styles/animations.css` (new file, imported in global.css):
- User's custom keyframes: `fade-in`, `fade-left`, `fade-right`, `title`, `fadeInUp`
- Utility classes: `.animate-fade-in`, `.animate-title`, `.animate-fade-left`, `.animate-fade-right`, `.animate-fadeInUp`

---

## GitHub API

The Next.js API route becomes a TanStack Start server function.

**New files:**
```
src/lib/github/
├── server.ts    # createServerFn — fetch + Zod validation + ProcessedRepo mapping
└── types.ts     # ProcessedRepo, GitHubRepo (from portfolio-next/src/types/IGithub.ts + lib/github.ts)
```

`server.ts` logic:
- Copies fetch + Zod schema + `processedRepos` mapping verbatim from `portfolio-next/src/lib/github.ts`
- Replaces `next: { revalidate: 3600 }` with standard `Cache-Control: public, max-age=3600` header on the fetch request
- Uses `createServerFn` from `@tanstack/react-start/server`

`src/lib/github/query.ts`:
- Exports `githubReposQueryOptions` using React Query's `queryOptions()` — calls the server function
- Repositories page uses `useQuery(githubReposQueryOptions())` — same pattern as the rest of the codebase

---

## What Is Not Changed

- `vite.config.ts` — no changes
- `vitest.config.ts` — no changes
- `.storybook/` — no changes (Storybook stories for friend's components remain; user can add stories for their components later)
- `server/` — Discord bot plugin untouched
- `src/lib/discord/` — untouched
- `src/lib/tanstack-query/` — untouched
- `biome.jsonc`, `tsconfig.json`, `tsr.config.json` — untouched
- All existing test files — untouched
