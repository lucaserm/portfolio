# Next.js → Vite Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate the Next.js portfolio (`portfolio-next`) into the Vite-based TanStack Start project (`portfolio-vite`), keeping all layouts, colors, and frontend code while adopting the Vite tech stack.

**Architecture:** The `portfolio-vite` repo is the target. All tech-layer files (vite.config.ts, Nitro, Storybook, Vitest, biome, Discord bot) remain untouched. The user's visual layer (Inter font, shadcn oklch color tokens, top-nav + footer layout, four pages) replaces the friend's visual layer. Friend's contact/timeline/toast/theme modules are kept and will automatically inherit the updated CSS vars.

**Tech Stack:** TanStack Start, TanStack Router (file-based), Nitro, React Query, Vite, Tailwind CSS v4, framer-motion, shadcn/ui (Badge + Tooltip only — Button/Card/Input keep friend's implementations to avoid breaking kept modules), bun.

---

## Component Conflict Resolution

Two friend components are used widely across kept modules and MUST NOT be replaced:
- `src/components/ui/button/index.tsx` — used by form submit, toast, theme toggle, header, dialogs
- `src/components/ui/card/index.tsx` — used by contact, layout route, misc components

**Our pages use:**
- `Card.Root` / `Card.Header` / `Card.Title` / `Card.Description` / `Card.Content` (friend's namespace API)
- `<Button render={<a href="..." />}>` instead of `<Button asChild><a>`
- Our shadcn `Badge` (replaces friend's simpler badge)
- Our shadcn `Tooltip` (new, no friend equivalent)

---

## File Map

**New files created:**
- `src/lib/utils.ts` — `cn()` helper (clsx + tailwind-merge)
- `src/lib/github/types.ts` — `ProcessedRepo`, `GitHubRepo` Zod schema + types
- `src/lib/github/server.ts` — `getGithubReposServerFn` (TanStack Start server function)
- `src/lib/github/query.ts` — `githubReposQueryOptions` (React Query queryOptions)
- `src/components/ui/badge.tsx` — replaces friend's badge (shadcn CVA variant badge)
- `src/components/ui/tooltip.tsx` — new (shadcn Radix tooltip)
- `src/components/card.tsx` — framer-motion hover card (portfolio-specific)
- `src/components/navigation.tsx` — top nav (adapted from Next.js)
- `src/components/footer.tsx` — footer (adapted from Next.js)
- `src/components/live-website.tsx` — website grid (adapted from Next.js)
- `src/constants/names.ts` — GitHub repo display name overrides
- `src/constants/projects.ts` — domain + live website list
- `src/constants/socials.tsx` — social link definitions
- `src/types/IGithub.ts` — GitHub API response types
- `src/types/IProject.ts` — project type
- `src/types/ISocials.ts` — social type
- `src/util/mouse.ts` — mouse utility
- `src/lib/metrics.ts` — view count stub
- `src/styles/animations.css` — custom keyframe animations
- `src/routes/_portifolio/repositories/index.tsx` — repositories page
- `src/routes/_portifolio/websites/index.tsx` — websites page

**Files modified:**
- `src/styles/global.css` — replace color vars + font import
- `src/styles/base.css` — replace font family reference
- `src/routes/__root.tsx` — update meta tags
- `src/routes/_portifolio/route.tsx` — replace side-card layout with nav + footer
- `src/routes/_portifolio/index.tsx` — replace with home page content
- `src/routes/_portifolio/projects/index.tsx` — replace with user's projects page

**Files deleted:**
- `src/routes/_portifolio/about/` — does not exist (friend has no about route in file listing)
- `src/routes/_portifolio/links/index.tsx` — remove (replaced by our pages)

---

## Task 1: Install Dependencies

**Files:** `package.json`, `bun.lock`

- [ ] **Step 1: Add new packages**

```bash
cd /home/kiaz/www/personal/portfolio-vite
bun add framer-motion @radix-ui/react-tooltip @radix-ui/react-slot class-variance-authority clsx tailwind-merge tailwindcss-animate @fontsource-variable/inter
```

Expected: packages added to `dependencies` in `package.json`, no errors.

- [ ] **Step 2: Verify install**

```bash
bun run lint
```

Expected: only pre-existing errors (if any), no "module not found" for new packages.

- [ ] **Step 3: Commit**

```bash
git add package.json bun.lock
git commit -m "chore: add shadcn and framer-motion dependencies for migration"
```

---

## Task 2: Update CSS — Colors, Font, Animations

**Files:**
- Modify: `src/styles/global.css`
- Modify: `src/styles/base.css`
- Create: `src/styles/animations.css`

- [ ] **Step 1: Replace `src/styles/global.css`**

Replace the entire file with:

```css
@import "tailwindcss";
@import "@fontsource-variable/inter";

@import "./toast.css";
@import "./base.css";
@import "./utility.css";
@import "./animations.css";

@plugin "tailwindcss-motion";
@plugin "tailwindcss-animate";

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-inter);
  --color-sidebar-ring: var(--sidebar-ring);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar: var(--sidebar);
  --color-chart-5: var(--chart-5);
  --color-chart-4: var(--chart-4);
  --color-chart-3: var(--chart-3);
  --color-chart-2: var(--chart-2);
  --color-chart-1: var(--chart-1);
  --color-ring: var(--ring);
  --color-input: var(--input);
  --color-border: var(--border);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-destructive: var(--destructive);
  --color-accent-foreground: var(--accent-foreground);
  --color-accent: var(--accent);
  --color-muted-foreground: var(--muted-foreground);
  --color-muted: var(--muted);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-secondary: var(--secondary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary: var(--primary);
  --color-popover-foreground: var(--popover-foreground);
  --color-popover: var(--popover);
  --color-card-foreground: var(--card-foreground);
  --color-card: var(--card);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
}

@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));

:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.129 0.042 264.695);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.129 0.042 264.695);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.129 0.042 264.695);
  --primary: oklch(0.208 0.042 265.755);
  --primary-foreground: oklch(0.984 0.003 247.858);
  --secondary: oklch(0.968 0.007 247.896);
  --secondary-foreground: oklch(0.208 0.042 265.755);
  --muted: oklch(0.968 0.007 247.896);
  --muted-foreground: oklch(0.554 0.046 257.417);
  --accent: oklch(0.968 0.007 247.896);
  --accent-foreground: oklch(0.208 0.042 265.755);
  --destructive: oklch(0.577 0.245 27.325);
  --destructive-foreground: oklch(0.577 0.245 27.325);
  --border: oklch(0.929 0.013 255.508);
  --input: oklch(0.929 0.013 255.508);
  --ring: oklch(0.704 0.04 256.788);
  --chart-1: oklch(0.646 0.222 41.116);
  --chart-2: oklch(0.6 0.118 184.704);
  --chart-3: oklch(0.398 0.07 227.392);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);
  --radius: 0.625rem;
  --sidebar: oklch(0.984 0.003 247.858);
  --sidebar-foreground: oklch(0.129 0.042 264.695);
  --sidebar-primary: oklch(0.208 0.042 265.755);
  --sidebar-primary-foreground: oklch(0.984 0.003 247.858);
  --sidebar-accent: oklch(0.968 0.007 247.896);
  --sidebar-accent-foreground: oklch(0.208 0.042 265.755);
  --sidebar-border: oklch(0.929 0.013 255.508);
  --sidebar-ring: oklch(0.704 0.04 256.788);

  --header-height: 4rem;
  --svh-no-header: calc(100svh - var(--header-height));
  --shadow-button-size: 6px;
  --hovered-shadow-button-size: 3px;
}

[data-theme="dark"] {
  --background: oklch(0.129 0.042 264.695);
  --foreground: oklch(0.984 0.003 247.858);
  --card: oklch(0.129 0.042 264.695);
  --card-foreground: oklch(0.984 0.003 247.858);
  --popover: oklch(0.129 0.042 264.695);
  --popover-foreground: oklch(0.984 0.003 247.858);
  --primary: oklch(0.984 0.003 247.858);
  --primary-foreground: oklch(0.208 0.042 265.755);
  --secondary: oklch(0.279 0.041 260.031);
  --secondary-foreground: oklch(0.984 0.003 247.858);
  --muted: oklch(0.279 0.041 260.031);
  --muted-foreground: oklch(0.704 0.04 256.788);
  --accent: oklch(0.279 0.041 260.031);
  --accent-foreground: oklch(0.984 0.003 247.858);
  --destructive: oklch(0.396 0.141 25.723);
  --destructive-foreground: oklch(0.637 0.237 25.331);
  --border: oklch(0.279 0.041 260.031);
  --input: oklch(0.279 0.041 260.031);
  --ring: oklch(0.446 0.043 257.281);
  --chart-1: oklch(0.488 0.243 264.376);
  --chart-2: oklch(0.696 0.17 162.48);
  --chart-3: oklch(0.769 0.188 70.08);
  --chart-4: oklch(0.627 0.265 303.9);
  --chart-5: oklch(0.645 0.246 16.439);
  --sidebar: oklch(0.208 0.042 265.755);
  --sidebar-foreground: oklch(0.984 0.003 247.858);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.984 0.003 247.858);
  --sidebar-accent: oklch(0.279 0.041 260.031);
  --sidebar-accent-foreground: oklch(0.984 0.003 247.858);
  --sidebar-border: oklch(0.279 0.041 260.031);
  --sidebar-ring: oklch(0.446 0.043 257.281);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }

  ::-webkit-scrollbar { @apply w-2; }
  ::-webkit-scrollbar-track { @apply bg-background; }
  ::-webkit-scrollbar-thumb { @apply bg-accent rounded-md; }
  ::-webkit-scrollbar-thumb:hover { @apply bg-accent-foreground; }
}

html {
  font-family: "Inter Variable", ui-sans-serif, system-ui;
  scroll-behavior: smooth;
}

.bg-gradient-radial {
  background-image: radial-gradient(50% 50% at 50% 50%, var(--tw-gradient-stops));
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
```

- [ ] **Step 2: Update `src/styles/base.css`**

Replace `font-family: "Geist Variable"` with `font-family: "Inter Variable"`:

```css
@layer base {
  * {
    @apply border-border outline-ring/50;
    font-family: "Inter Variable", sans-serif;
    font-optical-sizing: auto;
  }

  body {
    @apply bg-background text-foreground relative;
  }

  ::-webkit-scrollbar {
    @apply w-1;
  }

  ::-webkit-scrollbar-track {
    @apply bg-background;
  }
  ::-webkit-scrollbar-thumb {
    @apply bg-accent rounded-md;
  }
  ::-webkit-scrollbar-thumb:hover {
    @apply bg-accent-foreground;
  }
  img {
    @apply pointer-events-none select-none;
  }
}
```

- [ ] **Step 3: Create `src/styles/animations.css`**

```css
@keyframes fade-in {
  0% { opacity: 0%; }
  75% { opacity: 0%; }
  100% { opacity: 100%; }
}

@keyframes fade-left {
  0% { transform: translateX(100%); opacity: 0%; }
  30% { transform: translateX(0%); opacity: 100%; }
  100% { opacity: 0%; }
}

@keyframes fade-right {
  0% { transform: translateX(-100%); opacity: 0%; }
  30% { transform: translateX(0%); opacity: 100%; }
  100% { opacity: 0%; }
}

@keyframes title {
  0% { line-height: 0%; letter-spacing: 0.25em; opacity: 0; }
  25% { line-height: 0%; opacity: 0%; }
  80% { opacity: 100%; }
  100% { line-height: 100%; opacity: 100%; }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fade-in { animation: fade-in 3s ease-in-out forwards; }
.animate-title { animation: title 3s ease-out forwards; }
.animate-fade-left { animation: fade-left 3s ease-in-out forwards; }
.animate-fade-right { animation: fade-right 3s ease-in-out forwards; }
.animate-fadeInUp { animation: fadeInUp 0.6s ease-out; }
```

- [ ] **Step 4: Start dev server and verify the site still loads with new colors**

```bash
bun run dev
```

Expected: site opens, color scheme is now light (white background, dark text) instead of dark green.

- [ ] **Step 5: Commit**

```bash
git add src/styles/
git commit -m "feat: replace CSS tokens with shadcn light/dark theme and Inter font"
```

---

## Task 3: Add `lib/utils.ts`

**Files:**
- Create: `src/lib/utils.ts`

- [ ] **Step 1: Create `src/lib/utils.ts`**

```typescript
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

- [ ] **Step 2: Commit**

```bash
git add src/lib/utils.ts
git commit -m "feat: add cn utility helper"
```

---

## Task 4: Copy Types, Constants, and Utilities

**Files:**
- Create: `src/types/IGithub.ts`
- Create: `src/types/IProject.ts`
- Create: `src/types/ISocials.ts`
- Create: `src/constants/names.ts`
- Create: `src/constants/projects.ts`
- Create: `src/constants/socials.tsx`
- Create: `src/util/mouse.ts`
- Create: `src/lib/metrics.ts`

- [ ] **Step 1: Create `src/types/IGithub.ts`**

```typescript
interface GitHubRepository {
  id: string;
  node_id: string;
  name: string;
  full_name: string;
  private: boolean;
  owner: {
    login: string;
    id: number;
    node_id: string;
    avatar_url: string;
    url: string;
    html_url: string;
    organizations_url: string;
    repos_url: string;
    events_url: string;
    received_events_url: string;
    type: string;
    site_admin: boolean;
  };
  html_url: string;
  description: string | null;
  fork: boolean;
  url: string;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  git_url: string;
  homepage: string | null;
  size: number;
  topics: string[];
  visibility: string;
  watchers: number;
  default_branch: string;
  language: string | null;
  forks_count: number;
  stargazers_count: number;
  watchers_count: number;
}

export interface GitHubSearchResponse {
  total_count: number;
  incomplete_results: boolean;
  items: GitHubRepository[];
}

export default GitHubRepository;
```

- [ ] **Step 2: Create `src/types/IProject.ts`**

```typescript
export interface Socials {
  href: string;
  label: string;
  handle: string;
}
```

- [ ] **Step 3: Create `src/types/ISocials.ts`**

```typescript
import type { ReactNode } from "react";

export interface Socials {
  icon: ReactNode;
  href: string;
  label: string;
  handle: string;
}
```

- [ ] **Step 4: Create `src/constants/names.ts`**

```typescript
export const NAMES: Record<string, string> = {
  "sinmos-finished": "Sistema Integrado de Monitoramento e Segurança Finalizado",
  "sinmos-remastered-next": "Sistema Integrado de Monitoramento e Segurança para WEB",
  "sinmos-remastered-react-native": "Sistema Integrado de Monitoramento e Segurança para MOBILE",
  "sinmos-remastered-api": "RestAPI do Sistema Integrado de Monitoramento e Segurança",
  lucaserm: "Configuração do Github",
  "pomodoro-react-ts": "Pomodoro para WEB",
  "hotel-php": "Sistema de Hotel para WEB",
  "instahub-reactnative": "Instahub para MOBILE",
  "biblioteca-springboot": "Sistema de Biblioteca para WEB",
  "todo-app-express": "Lista de Tarefas",
  "calculadora-js-basica": "Calculadora JS",
  "landing-page-noframewok": "Landing Page sem Framework",
  "exemplo-posts-react": "Posts com React",
  sinmos: "Protótipo do Sistema Integrado de Monitoramento e Segurança",
  skyblog: "SkyBlog: ChatGPT Post Generator",
  "my-docs": "Documentação Pessoal",
  "my-finance": "Projeto para Organização Pessoal das Finanças",
  "my-docs-comedyhub": "Documentação Pessoal - ComedyHub",
  "next-tutorial": "Tutorial para Desenvolvimento em NextJS",
  "java-kiekidelivery": "Sistema de Delivery com Micro Serviços (Java)",
};
```

- [ ] **Step 5: Create `src/constants/projects.ts`**

```typescript
export const domain = "omeninotech.com";

export const projects = [
  { href: `https://example-landing.${domain}`, handle: "Doutrinas Sociais Economicas", label: "Landing Page" },
  { href: `https://landing-page.${domain}`, handle: "Landing Page", label: "Landing Page" },
  { href: `https://calc.${domain}`, handle: "Calculadora", label: "Calculator" },
  { href: `https://comedyblog.${domain}/blog`, handle: "Blog de Notícias do CH", label: "Comedy News Blog" },
  { href: `https://blog.${domain}/blog`, handle: "Blog de Notícias Pessoal", label: "Personal News Blog" },
  { href: `https://pomodoro.${domain}`, handle: "Site para Pomodoro", label: "Pomodoro Timer" },
  { href: `https://finance.${domain}`, handle: "Site para Gerenciamento Financeiro", label: "Financial Management Site" },
];
```

- [ ] **Step 6: Create `src/constants/socials.tsx`**

```tsx
import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import type { Socials } from "@/types/ISocials";

export const socials: Socials[] = [
  { icon: <Linkedin />, href: "https://linkedin.com/in/lucaserm", label: "LinkedIn", handle: "Lucas Macedo" },
  { icon: <Instagram />, href: "https://instagram.com/fvckkiaz", label: "Instagram", handle: "@kiaz" },
  { icon: <Mail />, href: "mailto:REMOVED", label: "Email", handle: "REMOVED" },
  { icon: <Github />, href: "https://github.com/lucaserm", label: "Github", handle: "lucaserm" },
];
```

- [ ] **Step 7: Create `src/util/mouse.ts`**

Copy verbatim from `portfolio-next/src/util/mouse.ts`. Read the file and create it at `src/util/mouse.ts` with identical content.

- [ ] **Step 8: Create `src/lib/metrics.ts`**

```typescript
export async function getViewsCount(): Promise<Record<string, number>> {
  return {
    portfolio: 1234,
    "chat-app": 834,
    "bot-discord": 204,
  };
}
```

- [ ] **Step 9: Verify TypeScript**

```bash
bun run lint
```

Expected: no new TypeScript errors from these files.

- [ ] **Step 10: Commit**

```bash
git add src/types/ src/constants/ src/util/ src/lib/metrics.ts
git commit -m "feat: add types, constants, and utilities from Next.js portfolio"
```

---

## Task 5: Replace Badge Component

**Files:**
- Modify: `src/components/ui/badge.tsx`

The friend's badge is a simple gradient pill with no variants. We replace it with the shadcn CVA badge. The contact page's existing badge usage (`<Badge className="bg-none capitalize transition-colors hover:bg-accent">`) continues to work — the className override takes precedence.

- [ ] **Step 1: Replace `src/components/ui/badge.tsx`**

```tsx
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive: "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90",
        outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span";
  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
```

- [ ] **Step 2: Commit**

```bash
git add src/components/ui/badge.tsx
git commit -m "feat: replace badge with shadcn CVA variant badge"
```

---

## Task 6: Add Tooltip Component

**Files:**
- Create: `src/components/ui/tooltip.tsx`

- [ ] **Step 1: Create `src/components/ui/tooltip.tsx`**

```tsx
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import type * as React from "react";
import { cn } from "@/lib/utils";

function TooltipProvider({
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  );
}

function Tooltip({ ...props }: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return (
    <TooltipProvider>
      <TooltipPrimitive.Root data-slot="tooltip" {...props} />
    </TooltipProvider>
  );
}

function TooltipTrigger({ ...props }: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

function TooltipContent({
  className,
  sideOffset = 0,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          "bg-primary text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit rounded-md px-3 py-1.5 text-xs",
          className,
        )}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className="bg-primary fill-primary z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px]" />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
```

- [ ] **Step 2: Commit**

```bash
git add src/components/ui/tooltip.tsx
git commit -m "feat: add shadcn Radix tooltip component"
```

---

## Task 7: Add Framer-Motion Portfolio Card

**Files:**
- Create: `src/components/card.tsx`

Note: this is `src/components/card.tsx` (not `src/components/ui/card`). No conflict with the friend's `src/components/ui/card/index.tsx`.

- [ ] **Step 1: Create `src/components/card.tsx`**

```tsx
import { motion, useMotionTemplate, useSpring } from "framer-motion";
import type { PropsWithChildren } from "react";

export const Card: React.FC<PropsWithChildren> = ({ children }) => {
  const mouseX = useSpring(0, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(0, { stiffness: 500, damping: 100 });

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const maskImage = useMotionTemplate`radial-gradient(240px at ${mouseX}px ${mouseY}px, white, transparent)`;
  const style = { maskImage, WebkitMaskImage: maskImage };

  return (
    <div
      onMouseMove={onMouseMove}
      className="group relative overflow-hidden rounded-xl border border-zinc-600 duration-700 hover:border-zinc-400/50 hover:bg-zinc-800/10 md:gap-8"
    >
      <div className="pointer-events-none">
        <div className="absolute inset-0 z-0 transition duration-1000 [mask-image:linear-gradient(black,transparent)]" />
        <motion.div
          className="absolute inset-0 z-10 bg-gradient-to-br via-zinc-100/10 opacity-100 transition duration-1000 group-hover:opacity-50"
          style={style}
        />
        <motion.div
          className="absolute inset-0 z-10 opacity-0 mix-blend-overlay transition duration-1000 group-hover:opacity-100"
          style={style}
        />
      </div>
      {children}
    </div>
  );
};
```

- [ ] **Step 2: Commit**

```bash
git add src/components/card.tsx
git commit -m "feat: add framer-motion hover card component"
```

---

## Task 8: Add Navigation Component

**Files:**
- Create: `src/components/navigation.tsx`

The navigation component is large (contains an inline SVG logo). Copy it from the source and make targeted replacements.

- [ ] **Step 1: Copy and adapt `navigation.tsx`**

Read the full file from `portfolio-next/src/components/navigation.tsx`, then create `src/components/navigation.tsx` with these changes:

1. Remove the `"use client";` directive at the top
2. Replace `import Link from "next/link";` with `import { Link } from "@tanstack/react-router";`
3. Replace every `<Link href="` with `<Link to="` (there are 3–4 occurrences)
4. Remove the `type="button"` prop from the logo `<Link>` (TanStack Router's Link doesn't accept this)

The `useState` import and all other code remain identical.

- [ ] **Step 2: Verify TypeScript**

```bash
bun run lint
```

Expected: no errors in `src/components/navigation.tsx`.

- [ ] **Step 3: Commit**

```bash
git add src/components/navigation.tsx
git commit -m "feat: add Navigation component adapted for TanStack Router"
```

---

## Task 9: Add Footer Component

**Files:**
- Create: `src/components/footer.tsx`

- [ ] **Step 1: Create `src/components/footer.tsx`**

Read the full file from `portfolio-next/src/components/footer.tsx`, then create `src/components/footer.tsx` with these changes:

1. Replace `import Link from "next/link";` with `import { Link } from "@tanstack/react-router";`
2. Replace every `<Link href="` with `<Link to="`

All other code (Mail, MapPin, Phone icons, contact info, layout) remains identical.

- [ ] **Step 2: Commit**

```bash
git add src/components/footer.tsx
git commit -m "feat: add Footer component adapted for TanStack Router"
```

---

## Task 10: GitHub Server Function

**Files:**
- Create: `src/lib/github/types.ts`
- Create: `src/lib/github/server.ts`
- Create: `src/lib/github/query.ts`

- [ ] **Step 1: Create `src/lib/github/types.ts`**

```typescript
import { z } from "zod";

export const GitHubRepoSchema = z.object({
  id: z.number(),
  name: z.string(),
  full_name: z.string(),
  description: z.string().nullable(),
  html_url: z.string().url(),
  homepage: z.preprocess(
    (val) => (val === "" ? null : val),
    z.string().url().nullable(),
  ),
  language: z.string().nullable(),
  stargazers_count: z.number(),
  forks_count: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  pushed_at: z.string(),
  archived: z.boolean(),
  disabled: z.boolean(),
  private: z.boolean(),
});

export const GitHubReposArraySchema = z.array(GitHubRepoSchema);

export type GitHubRepo = z.infer<typeof GitHubRepoSchema>;

export interface ProcessedRepo {
  id: number;
  name: string;
  displayName: string;
  description: string | null;
  htmlUrl: string;
  homepageUrl: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
}
```

- [ ] **Step 2: Create `src/lib/github/server.ts`**

```typescript
import { createServerFn } from "@tanstack/react-start";
import { GitHubReposArraySchema, type ProcessedRepo } from "./types";

function formatRepoName(name: string): string {
  return name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export const getGithubReposServerFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<ProcessedRepo[]> => {
    try {
      const response = await fetch(
        "https://api.github.com/users/lucaserm/repos?sort=updated&per_page=50",
        {
          headers: { Accept: "application/vnd.github.v3+json" },
        },
      );

      if (!response.ok) return [];

      const data = await response.json();
      const validatedRepos = GitHubReposArraySchema.parse(data);

      const publicRepos = validatedRepos.filter(
        (repo) => !repo.private && !repo.archived && !repo.disabled,
      );

      const processedRepos: ProcessedRepo[] = publicRepos.map((repo) => ({
        id: repo.id,
        name: repo.name,
        displayName: formatRepoName(repo.name),
        description: repo.description,
        htmlUrl: repo.html_url,
        homepageUrl: repo.homepage,
        language: repo.language,
        stargazersCount: repo.stargazers_count,
        forksCount: repo.forks_count,
        createdAt: repo.created_at,
        updatedAt: repo.updated_at,
        pushedAt: repo.pushed_at,
      }));

      return processedRepos.sort((a, b) => {
        if (b.stargazersCount !== a.stargazersCount) {
          return b.stargazersCount - a.stargazersCount;
        }
        return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime();
      });
    } catch {
      return [];
    }
  },
);
```

- [ ] **Step 3: Create `src/lib/github/query.ts`**

```typescript
import { queryOptions } from "@tanstack/react-query";
import { getGithubReposServerFn } from "./server";

export const githubReposQueryOptions = () =>
  queryOptions({
    queryKey: ["github", "repos"],
    queryFn: () => getGithubReposServerFn(),
    staleTime: 60 * 60 * 1000,
  });
```

- [ ] **Step 4: Verify TypeScript**

```bash
bun run lint
```

Expected: no errors in `src/lib/github/`.

- [ ] **Step 5: Commit**

```bash
git add src/lib/github/
git commit -m "feat: add GitHub repos server function and React Query options"
```

---

## Task 11: Update Root Route

**Files:**
- Modify: `src/routes/__root.tsx`

- [ ] **Step 1: Update meta tags in `__root.tsx`**

In `src/routes/__root.tsx`, find the `head: () => ({` function and replace the `meta` array content with:

```typescript
head: () => ({
  meta: [
    { charSet: "utf-8" },
    { name: "viewport", content: "width=device-width, initial-scale=1" },
    { title: "Lucas Macedo - Full-Stack Developer Portfolio" },
    {
      name: "description",
      content: "Portfolio of Lucas Macedo - Full-Stack Developer specializing in Java, Next.js, and modern web technologies.",
    },
    {
      name: "keywords",
      content: "developer, portfolio, react, nextjs, typescript, full-stack",
    },
    { name: "author", content: "Lucas Macedo" },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "en_US" },
    { property: "og:title", content: "Lucas Macedo - Full-Stack Developer Portfolio" },
    {
      property: "og:description",
      content: "Portfolio showcasing projects and expertise in modern web development.",
    },
    { property: "og:site_name", content: "Lucas Macedo Portfolio" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Lucas Macedo - Full-Stack Developer Portfolio" },
    {
      name: "twitter:description",
      content: "Portfolio showcasing projects and expertise in modern web development.",
    },
    { name: "twitter:creator", content: "@meninodeinfo" },
    { name: "robots", content: "index, follow" },
  ],
  links: [
    { rel: "stylesheet", href: appCss },
    { rel: "icon", href: "/favicon.ico" },
  ],
}),
```

Keep all providers in `RootComponent` and `RootDocument` untouched.

- [ ] **Step 2: Commit**

```bash
git add src/routes/__root.tsx
git commit -m "feat: update root meta tags for Lucas Macedo portfolio"
```

---

## Task 12: Replace Layout Route

**Files:**
- Modify: `src/routes/_portifolio/route.tsx`

- [ ] **Step 1: Replace `src/routes/_portifolio/route.tsx`**

```tsx
import { createFileRoute, Outlet } from "@tanstack/react-router";
import Footer from "@/components/footer";
import Navigation from "@/components/navigation";
import { useMutationTrackPortfolioVisit } from "@/modules/portifolio/analytics/api/track-portfolio-visit";
import { useEffect } from "react";

export const Route = createFileRoute("/_portifolio")({
  component: RouteComponent,
});

function RouteComponent() {
  const { mutate: trackPortfolio } = useMutationTrackPortfolioVisit();

  useEffect(() => {
    const sessionKey = "portfolio-visit-tracked";
    if (window.sessionStorage.getItem(sessionKey) === "1") return;

    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "unknown";

    trackPortfolio({
      path: window.location.pathname,
      referrer: document.referrer || "direct",
      language: navigator.language || "unknown",
      timeZone,
      platform: navigator.platform || "unknown",
      userAgent: navigator.userAgent || "unknown",
    });

    window.sessionStorage.setItem(sessionKey, "1");
  }, [trackPortfolio]);

  return (
    <div className="w-screen overflow-x-hidden">
      <Navigation />
      <main className="mt-16">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
```

Note: `Footer` uses a named export, `Navigation` uses a default export — match the import style to what you wrote in Tasks 8 and 9.

- [ ] **Step 2: Commit**

```bash
git add src/routes/_portifolio/route.tsx
git commit -m "feat: replace side-card layout with top-nav + footer layout"
```

---

## Task 13: Remove Old Routes

**Files:**
- Delete: `src/routes/_portifolio/links/index.tsx`

- [ ] **Step 1: Delete the links route**

```bash
rm src/routes/_portifolio/links/index.tsx
rmdir src/routes/_portifolio/links/
```

- [ ] **Step 2: Regenerate the route tree**

```bash
bun run script:create-route-tree
```

Expected: `src/types/routeTree.generated.ts` is updated and no longer includes `/_portifolio/links/`.

- [ ] **Step 3: Commit**

```bash
git add src/routes/ src/types/routeTree.generated.ts
git commit -m "chore: remove links route (replaced by home/repositories/websites pages)"
```

---

## Task 14: Home Page Route

**Files:**
- Modify: `src/routes/_portifolio/index.tsx`

The existing file contains the friend's home page. Read the full content of `portfolio-next/src/app/page.tsx` and create the TanStack Router version.

- [ ] **Step 1: Replace `src/routes/_portifolio/index.tsx`**

```tsx
import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/_portifolio/")({
  component: RouteComponent,
  head: () => ({
    meta: [
      { title: "Lucas Macedo - Full-Stack Developer Portfolio" },
      {
        name: "description",
        content: "Portfolio of Lucas Macedo - Full-Stack Developer specializing in Java, Next.js, and modern web technologies.",
      },
    ],
  }),
});

function RouteComponent() {
  // Paste the JSX body of the `Home` function from portfolio-next/src/app/page.tsx here.
  // Replace:
  //   import Image from "next/image"  →  use <img> tag
  //   next/image <Image src="..." width={360} height={360} .../>
  //     → <img src="/photo.png" alt="Profile Photo" width={360} height={360} className="h-full w-full rounded-full object-cover" loading="eager" />
  // Remove "use client" (already gone — this is the route file, no directive needed)
  // All other JSX, className, and lucide icon usage stays identical.
}
```

Concretely:
1. Read `portfolio-next/src/app/page.tsx`
2. Remove `"use client"` from the top
3. Take the JSX return value of the `Home` function
4. Wrap it in the `RouteComponent` function above
5. Replace `import Image from "next/image"` usage with a plain `<img src="/photo.png" alt="Profile Photo" width={360} height={360} className="h-full w-full rounded-full object-cover" loading="eager" />`

- [ ] **Step 2: Start dev server and navigate to `/`**

```bash
bun run dev
```

Navigate to `http://localhost:3000`. Expected: home page renders with profile photo, badges, bio text, and social links.

- [ ] **Step 3: Commit**

```bash
git add src/routes/_portifolio/index.tsx
git commit -m "feat: add home page"
```

---

## Task 15: Projects Page Route

**Files:**
- Modify: `src/routes/_portifolio/projects/index.tsx`

- [ ] **Step 1: Replace `src/routes/_portifolio/projects/index.tsx`**

```tsx
import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Smartphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const projects = [
  {
    id: 1,
    title: "ComedyHub App",
    description:
      "A social media application built with React Native. Features include account management, posts, comments and chat.",
    link: "https://play.google.com/store/apps/details?id=br.com.thecomedyhub&hl=pt_BR",
    technologies: ["React Native", "TypeScript"],
    type: "Mobile App",
    icon: Smartphone,
  },
];

export const Route = createFileRoute("/_portifolio/projects/")({
  component: RouteComponent,
  head: () => ({
    meta: [
      { title: "Lucas Macedo - Projects" },
      { name: "description", content: "Other projects by Lucas Macedo." },
    ],
  }),
});

function RouteComponent() {
  return (
    <section className="min-h-screen py-16">
      <div className="container mx-auto px-12">
        <h2 className="mb-12 text-4xl font-bold">Other Projects</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => {
            const IconComponent = project.icon;
            return (
              <Card.Root
                key={project.id}
                className="group transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <Card.Header className="w-full px-6">
                  <div className="flex items-start gap-2">
                    <div className="mr-2 hidden rounded-lg bg-blue-100 p-3 transition-colors group-hover:bg-blue-200 md:flex dark:bg-blue-900/30 dark:group-hover:bg-blue-900/50">
                      <IconComponent className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-2">
                        <Card.Title className="text-lg font-semibold text-slate-800 dark:text-slate-200">
                          {project.title}
                        </Card.Title>
                        <Badge variant="secondary" className="text-xs">
                          {project.type}
                        </Badge>
                      </div>
                      <Card.Description className="text-wrap text-slate-600 dark:text-slate-400">
                        {project.description}
                      </Card.Description>
                    </div>
                  </div>
                </Card.Header>
                <Card.Content>
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-xs transition hover:bg-primary/90"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View Project
                  </a>
                </Card.Content>
              </Card.Root>
            );
          })}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Navigate to `/projects` in the dev server and verify**

Expected: projects grid renders with ComedyHub App card, badge, and link button.

- [ ] **Step 3: Commit**

```bash
git add src/routes/_portifolio/projects/index.tsx
git commit -m "feat: add projects page"
```

---

## Task 16: Repositories Page Route

**Files:**
- Create: `src/routes/_portifolio/repositories/index.tsx`

- [ ] **Step 1: Create `src/routes/_portifolio/repositories/index.tsx`**

```tsx
import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, GitFork, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { NAMES } from "@/constants/names";
import { githubReposQueryOptions } from "@/lib/github/query";

export const Route = createFileRoute("/_portifolio/repositories/")({
  component: RouteComponent,
  head: () => ({
    meta: [
      { title: "Lucas Macedo - GitHub Repositories" },
      { name: "description", content: "GitHub repositories by Lucas Macedo." },
    ],
  }),
});

function RouteComponent() {
  const { data: repos = [], isLoading } = useQuery(githubReposQueryOptions());

  return (
    <section className="min-h-screen py-16">
      <div className="container mx-auto px-12">
        <h2 className="mb-12 text-4xl font-bold">GitHub Repositories</h2>
        {isLoading && (
          <p className="text-muted-foreground">Loading repositories...</p>
        )}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => (
            <Card.Root
              key={repo.id}
              className="group bg-transparent transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <Card.Header>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <Card.Title className="text-lg font-semibold transition-colors group-hover:text-black/70">
                      {NAMES[repo.name] ?? repo.displayName}
                    </Card.Title>
                    <Card.Description className="text-muted-foreground mt-2 line-clamp-3 text-sm">
                      {repo.description || "No description available"}
                    </Card.Description>
                  </div>
                </div>
              </Card.Header>
              <Card.Content>
                <div className="mb-4 flex items-center justify-between">
                  <div className="text-muted-foreground flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4" />
                      <span>{repo.stargazersCount}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <GitFork className="h-4 w-4" />
                      <span>{repo.forksCount}</span>
                    </div>
                  </div>
                  {repo.language && (
                    <Badge variant="secondary" className="text-xs">
                      {repo.language}
                    </Badge>
                  )}
                </div>
                <div className="flex gap-2">
                  <a
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 flex-1 items-center justify-center rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground shadow-xs transition hover:bg-primary/90"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View Code
                  </a>
                  {repo.homepageUrl && (
                    <a
                      href={repo.homepageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center justify-center rounded-md border bg-background px-3 text-xs shadow-xs transition hover:bg-accent hover:text-accent-foreground"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </Card.Content>
            </Card.Root>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Regenerate route tree**

```bash
bun run script:create-route-tree
```

Expected: `routeTree.generated.ts` includes `/_portifolio/repositories/`.

- [ ] **Step 3: Navigate to `/repositories` in the dev server**

Expected: loading state appears briefly, then GitHub repos render in a 3-column grid.

- [ ] **Step 4: Commit**

```bash
git add src/routes/_portifolio/repositories/ src/types/routeTree.generated.ts
git commit -m "feat: add repositories page with GitHub API server function"
```

---

## Task 17: Websites Page and LiveWebsites Component

**Files:**
- Create: `src/components/live-website.tsx`
- Create: `src/routes/_portifolio/websites/index.tsx`

- [ ] **Step 1: Create `src/components/live-website.tsx`**

Read `portfolio-next/src/components/live-website.tsx` and create `src/components/live-website.tsx` with these changes:

1. Remove `import Image from "next/image";`
2. Replace every `<Image src={...} alt={...} width={400} height={200} className="..." />` with `<img src={...} alt={...} width={400} height={200} className="..." loading="lazy" />`
3. Replace `import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";` with `import { Card } from "@/components/ui/card";`
4. Replace `<Card ...>` → `<Card.Root ...>`, `<CardHeader>` → `<Card.Header>`, `<CardTitle>` → `<Card.Title>`, `<CardDescription>` → `<Card.Description>`, `<CardContent>` → `<Card.Content>`
5. Replace `<Button asChild className="w-full"><a href={...} ...>children</a></Button>` with a plain styled anchor:

```tsx
<a
  href={website.url.toString()}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex h-9 w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-xs transition hover:bg-primary/90"
>
  <ExternalLink className="mr-2 h-4 w-4" />
  Visit Website
</a>
```

All other imports (`Badge`, `ExternalLink`, `Globe`, `domain`) and the `websites` data array stay identical.

- [ ] **Step 2: Create `src/routes/_portifolio/websites/index.tsx`**

```tsx
import { createFileRoute } from "@tanstack/react-router";
import LiveWebsites from "@/components/live-website";

export const Route = createFileRoute("/_portifolio/websites/")({
  component: RouteComponent,
  head: () => ({
    meta: [
      { title: "Lucas Macedo - Live Websites" },
      { name: "description", content: "Live websites built by Lucas Macedo." },
    ],
  }),
});

function RouteComponent() {
  return (
    <section className="min-h-screen py-16">
      <div className="container mx-auto px-12">
        <h2 className="mb-12 text-4xl font-bold">Live Websites</h2>
        <LiveWebsites />
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Regenerate route tree**

```bash
bun run script:create-route-tree
```

Expected: `routeTree.generated.ts` includes `/_portifolio/websites/`.

- [ ] **Step 4: Navigate to `/websites` in the dev server**

Expected: grid of website cards with screenshots, badges, and visit buttons.

- [ ] **Step 5: Commit**

```bash
git add src/components/live-website.tsx src/routes/_portifolio/websites/ src/types/routeTree.generated.ts
git commit -m "feat: add websites page and LiveWebsites component"
```

---

## Task 18: Verify and Final Cleanup

- [ ] **Step 1: Run full lint + type check**

```bash
bun run lint
```

Expected: 0 new errors compared to before the migration started. Pre-existing errors in kept friend's modules (if any) are acceptable.

- [ ] **Step 2: Navigate all routes in the dev server**

Check each route:
- `/` — home page with profile, bio, social links
- `/projects` — ComedyHub app card
- `/repositories` — GitHub repos grid (loads from API)
- `/websites` — website cards grid
- `/contact` — friend's contact form, now using your color scheme
- `/time-line` — friend's timeline, now using your color scheme

- [ ] **Step 3: Check dark mode toggle**

Click the theme toggle (from friend's header or wherever it is). Expected: site switches between light and dark variants of your shadcn tokens.

- [ ] **Step 4: Commit anything remaining**

```bash
git add -A
git commit -m "chore: final cleanup after Next.js to Vite migration"
```

---

## Spec Reference

Design doc: `docs/superpowers/specs/2026-05-05-nextjs-to-vite-migration-design.md`
