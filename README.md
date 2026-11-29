# Mohd Junaid — Developer Portfolio

An editorial, manga-inspired personal developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, and **Lenis**.

Designed around a server-first architecture with progressive enhancement, four switchable ink/paper themes (`blood`, `aged`, `indigo`, `moss`), automatic `prefers-reduced-motion` support, and zero-JS fallback navigation.

---

## Tech Stack

- **Framework:** Next.js `16.4.6` (App Router, Turbopack, `cacheComponents: true`)
- **UI & Language:** React `19.3.0`, TypeScript `^5`
- **Styling:** Tailwind CSS `4.3.3` + custom CSS design tokens (`app/globals.css`)
- **Motion & Scroll:** GSAP `^3.15.1` (`ScrollTrigger`), Lenis `^1.3.28`
- **Typography:** `next/font/google` (`Anton`, `Archivo` variable width, `Instrument Serif`, `JetBrains Mono`, `Shippori Mincho`)
- **Package Manager:** `pnpm@12.21.0`
- **Hosting Target:** Vercel

---

## Architecture & Project Structure

```text
app/
├── globals.css           # Design tokens, themes, responsive chapter & animation CSS
├── icon.svg              # Chamfered MJ monogram favicon
├── layout.tsx            # Root layout, Google Fonts, metadata, MotionProvider
├── opengraph-image.tsx   # Static 1200×630 Open Graph preview image
├── page.tsx              # Home page composing all 8 chapters + Person JSON-LD
├── robots.ts             # /robots.txt metadata route
└── sitemap.ts            # /sitemap.xml metadata route

components/
├── layout/               # BootstrapScript, SiteHeader, MobileMenuController, ChapterRail, CursorFx, GrainOverlay, SiteFooter
├── motion/               # MotionProvider, Preloader, HydrationMarker
├── sections/             # HeroShell, WorkShell, StackShell, StoryShell, ExperienceShell, ReceiptsShell, CapabilitiesShell, ContactShell
└── ui/                   # ChapterHeader, TapesDivider, ProjectCard, ProjectShelf, StackLayerCard, StatementBanner, StoryPanelGrid, PolaroidStrip, ExperienceList, ReceiptTicket, CapabilitiesList, CopyEmailButton, MangaVolume3D, ThemeSwitcher, MotionToggle, ContentStatus

data/
├── types.ts              # Typed portfolio schema with VerifiableValue<T> status tracking
└── portfolio.ts          # Single source of truth for personal content, projects, skills, credentials & links

lib/
├── motion/               # config.ts, preferences.ts, gsapRegistry.ts
├── navigation.ts         # Chapter navigation definitions
└── theme.ts              # Theme definitions & session persistence

public/art/               # Original monochrome illustrations & SVGs
```

### Key Engineering Decisions

- **Server-First Rendering:** All section shells (`HeroShell` through `ContactShell`) and `SiteFooter` are React Server Components. Client boundaries are isolated to interactive/browser-only controls (`MotionProvider`, `Preloader`, `ThemeSwitcher`, `MotionToggle`, `CopyEmailButton`, `MobileMenuController`, `HeroBackdrop`, `CursorFx`, `ChapterRail`, `HydrationMarker`).
- **Synchronized Scroll & Motion:** `MotionProvider` drives `Lenis` (`autoRaf: false`) from `gsap.ticker` and cleans up all `ScrollTrigger` instances via `gsap.context()` on unmount or motion toggle.
- **Accessibility & Reduced Motion:** Honors `prefers-reduced-motion: reduce` automatically (`data-motion="off"`), disables `rAF`/Canvas loops and marquees, ensures all `[data-reveal]` targets remain visible (`opacity: 1`), and provides a zero-JS `<details>` mobile menu fallback.

---

## Local Development

```powershell
# 1. Install dependencies (pnpm only)
pnpm install

# 2. Start development server
pnpm dev

# 3. Typecheck, lint, and production build
pnpm exec tsc --noEmit
pnpm lint
pnpm build

# 4. Run production server locally
pnpm start
```

---

## Updating Portfolio Content

All portfolio copy, projects, skills, credentials, and contact links live in [`data/portfolio.ts`](data/portfolio.ts) and follow [`data/types.ts`](data/types.ts).

1. **Identity & Hero:** Edit `portfolioContent.identity` (`handle`, `eyebrow`, `lede`, `now`, `stackSummary`, `availability`).
2. **Projects (`#work`):** Update `portfolioContent.projects` (`role`, `summary`, `stack`, `repoUrl`, `demoUrl`) and change `status` to `'verified'`.
3. **Skills & Statement (`#stack`):** Edit `portfolioContent.skillLayers` and `portfolioContent.statementText`.
4. **Story & Experience (`#story`, `#experience`):** Update `storyPanels`, `offThePage` (add approved photos under `public/art/`), and `experiences`.
5. **Credentials & Capabilities (`#receipts`, `#capabilities`):** Update `receipts` (badge/course titles, dates, `credentialUrl`, and set `status: 'verified'` to switch the stamp from `PENDING` to `RECEIVED`) and `capabilities`.
6. **Contact & Socials (`#contact`):** Set `contact.email.value` (which automatically enables the `mailto:` CTA and `Copy email` button) and populate `LinkedIn` / `Resume` URLs in `contact.socials`.
7. **Animations:** Motion durations, easings, and `ScrollTrigger` pipelines are centralized in [`lib/motion/config.ts`](lib/motion/config.ts) and [`lib/motion/gsapRegistry.ts`](lib/motion/gsapRegistry.ts).

---

## Deployment on Vercel

1. **Push to GitHub:** Review `git status` and commit your changes (`docs/` and `.env*` are intentionally ignored by `.gitignore`).
2. **Import in Vercel:** Connect the GitHub repository in the Vercel dashboard. Vercel detects **Next.js** and `pnpm` (`pnpm-lock.yaml`) automatically.
3. **Configure Environment Variable:** Copy `.env.example` values into Vercel Project Settings → Environment Variables:
   - `NEXT_PUBLIC_SITE_URL` — your production URL (e.g. `https://your-portfolio.vercel.app`), used for `metadataBase`, canonical links, `robots.txt`, and `sitemap.xml`.
4. **Deploy & Verify:** After deployment, verify `/`, `/#contact`, `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, mobile navigation, and reduced-motion behavior on the live URL.
5. **Rollback:** If an issue appears after deployment, use **Vercel → Deployments → Instant Rollback** to the previous healthy deployment, or revert the commit with `git revert <sha>` and push.
