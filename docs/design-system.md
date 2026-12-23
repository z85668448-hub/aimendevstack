# DevCraft Hub — Production UI Design System Specification

> **Document Role:** Single Source of Truth for Stage 2 (UI Builder) and Stage 3 (UI Reviewer)  
> **Stack Context:** Next.js 16.5 (App Router) · React 19 · TypeScript 5.9 · Tailwind CSS v4 (`@import "tailwindcss"`) · Shiki 4 · `lucide-react`  
> **Locales & Writing Modes:** Arabic (`ar`, `dir="rtl"`) · English (`en`, `dir="ltr"`) · French (`fr`, `dir="ltr"`)  
> **Theme Architecture:** **Light Mode Default** (`html[data-theme="light"]` / `:root`) + **Developer Dark Mode Toggle** (`html[data-theme="dark"]`) via `components/ThemeToggle.tsx`  
> **Aesthetic Direction:** High-craft developer editorial & digital product showcase — crisp daylight editorial clarity by default, effortless one-click switch to deep midnight developer dark mode, emerald action clarity, and sky-blue technical accents.

---

## 1. Scope & Hard Guardrails

This specification governs **visual UI, dual-theme tokens, typography, layout, responsiveness, iconography, motion, and accessibility only**.

### Strictly Out of Scope (Do Not Modify)
- **Routing & Middleware:** `proxy.ts`, route segments (`app/[locale]/...`), `generateStaticParams`, locale switching navigation logic in `LanguageSwitcher.tsx`.
- **MDX & Content Engine:** `lib/mdx.ts`, `content/` MDX files, frontmatter parsing, Shiki language/highlighting pipeline.
- **SEO & Crawlers:** `lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts`, JSON-LD payloads, `generateMetadata` functions.
- **Data Sources & Contracts:** `lib/products.ts`, `lib/links.ts`, `lib/i18n.ts` dictionary keys (note: `dictionary.nav.toggleTheme` already exists in AR/EN/FR!), `types/product.ts`, `types/links.ts`, `types/blog.ts`, `types/i18n.ts`.
- **Dependencies:** **Zero** new npm packages. No animation libraries (Framer Motion, GSAP, etc.), no `next-themes` or third-party theme packages, no UI component kits, no external icon CDNs, no runtime image fetches for social logos.

### Files Eligible for Stage 2 (UI Builder) Edits
- `app/globals.css`
- `app/[locale]/layout.tsx`
- `app/[locale]/page.tsx`
- `app/[locale]/blog/page.tsx`
- `app/[locale]/blog/[slug]/page.tsx`
- `app/[locale]/links/page.tsx`
- `app/[locale]/not-found.tsx`
- `components/Navbar.tsx`
- `components/LanguageSwitcher.tsx`
- `components/Footer.tsx`
- `components/ArticleCard.tsx`
- `components/ArticleFilterGrid.tsx`
- `components/ProductPromoCard.tsx`
- `components/AdSlot.tsx`
- `components/CodeBlock.tsx`
- `components/CopyCodeButton.tsx`
- `components/ReadingProgressBar.tsx`
- `components/MdxContent.tsx`
- **New UI files (only two):**
  - `components/SocialBrandIcons.tsx` (local inline SVG social brand logos)
  - `components/ThemeToggle.tsx` (zero-hydration-mismatch Light/Dark mode toggle button in Navbar)

---

## 2. Dual-Theme Token Architecture & Verified WCAG Contrast Matrices

### 2.1 Semantic CSS Custom Properties (`app/globals.css`)

**Mandatory Rule:** All UI components MUST reference semantic CSS custom properties (via Tailwind v4 `@theme inline` color utilities like `bg-canvas`, `bg-surface`, `text-heading`, `text-body`, `text-accent-link`, `text-accent-cta`, `border-subtle`, or `var(--...)`) rather than hardcoded dark hex classes like `bg-[#0B0F19]`, `bg-[#0F172A]`, or `text-[#F8FAFC]`. This guarantees instantaneous, zero-artifact Light/Dark theme switching across every page and component.

> **Exception (Intentional Dual-Mode Constants):**
> 1. Solid Primary Emerald CTA buttons (`--accent-cta: #10B981` + `--text-on-cta: #0B0F19`) stay identical in BOTH Light and Dark modes (`7.55:1` AAA in both).
> 2. `<CodeBlock>` (`pre.shiki`) stays a dark high-contrast developer code surface (`--bg-code: #070B14`, header `--bg-code-header: #0F172A`) in BOTH Light and Dark modes to match Shiki `github-dark-default`, framed with a crisp subtle border (`--border-code`) in Light Mode.
> 3. Inline `<code>` adapts to the surrounding prose surface (`--bg-inline-code`, `--border-inline-code`, `--text-inline-code`) so it reads naturally in both Light and Dark modes.

```css
/* ==========================================================================
   DEFAULT THEME: LIGHT MODE (:root & html[data-theme="light"])
   ========================================================================== */
:root,
html[data-theme="light"] {
  color-scheme: light;

  /* Core Surfaces */
  --bg-canvas: #F8FAFC;
  --bg-surface: #FFFFFF;
  --bg-surface-elevated: #F1F5F9;
  --bg-nav: rgba(248, 250, 252, 0.88);
  --bg-dropdown: rgba(255, 255, 255, 0.96);
  --bg-ad-slot: rgba(241, 245, 249, 0.72);
  --bg-blockquote: #F1F5F9;

  /* Code Blocks (Always Dark Developer Surface for Shiki github-dark-default) */
  --bg-code: #070B14;
  --bg-code-header: #0F172A;
  --border-code: rgba(15, 23, 42, 0.16);
  --border-code-inner: rgba(148, 163, 184, 0.14);

  /* Inline Code (Theme-Adaptive) */
  --bg-inline-code: #F1F5F9;
  --border-inline-code: rgba(3, 105, 161, 0.22);
  --text-inline-code: #0369A1;

  /* Borders */
  --border-subtle: rgba(15, 23, 42, 0.10);
  --border-strong: rgba(15, 23, 42, 0.18);
  --border-hover-cta: rgba(16, 185, 129, 0.55);
  --border-hover-link: rgba(3, 105, 161, 0.45);

  /* Typography */
  --text-heading: #0F172A;
  --text-body-strong: #334155;
  --text-body: #475569;

  /* Primary CTA Fill (Emerald) + Accessible Emerald Text Accent */
  --accent-cta: #10B981;
  --accent-cta-hover: #34D399;
  --accent-cta-active: #059669;
  --text-on-cta: #0B0F19; /* Dark ink on emerald — NEVER white */
  --accent-cta-text: #047857; /* Accessible emerald text on light surfaces (5.24–5.48:1) */
  --accent-cta-text-hover: #065F46;

  /* Links & Secondary Accent (Accessible Sky on Light) */
  --accent-link: #0369A1;
  --accent-link-hover: #075985;

  /* Soft Pill & Icon-Box Tints */
  --tint-cta-bg: #ECFDF5;
  --tint-cta-border: rgba(4, 120, 87, 0.24);
  --tint-link-bg: #F0F9FF;
  --tint-link-border: rgba(3, 105, 161, 0.24);

  /* Hero Ambient Accents & Card Elevation Shadows */
  --ambient-cta: rgba(16, 185, 129, 0.10);
  --ambient-link: rgba(3, 105, 161, 0.08);
  --shadow-card: 0 1px 2px rgba(15, 23, 42, 0.04);
  --shadow-card-hover:
    0 12px 28px -14px rgba(15, 23, 42, 0.16),
    0 0 0 1px rgba(16, 185, 129, 0.22);

  /* Keyboard Focus */
  --focus-ring: #0369A1;
  --focus-offset-canvas: #F8FAFC;
  --focus-offset-surface: #FFFFFF;
}

/* ==========================================================================
   TOGGLED THEME: DEVELOPER DARK MODE (html[data-theme="dark"])
   Exact requested dark palette preserved verbatim
   ========================================================================== */
html[data-theme="dark"] {
  color-scheme: dark;

  /* Core Surfaces */
  --bg-canvas: #0B0F19;
  --bg-surface: #0F172A;
  --bg-surface-elevated: #162033;
  --bg-nav: rgba(11, 15, 25, 0.85);
  --bg-dropdown: rgba(15, 23, 42, 0.96);
  --bg-ad-slot: rgba(15, 23, 42, 0.50);
  --bg-blockquote: rgba(15, 23, 42, 0.78);

  /* Code Blocks */
  --bg-code: #070B14;
  --bg-code-header: #0F172A;
  --border-code: rgba(148, 163, 184, 0.12);
  --border-code-inner: rgba(148, 163, 184, 0.12);

  /* Inline Code */
  --bg-inline-code: #0F172A;
  --border-inline-code: rgba(56, 189, 248, 0.22);
  --text-inline-code: #38BDF8;

  /* Borders */
  --border-subtle: rgba(148, 163, 184, 0.12);
  --border-strong: rgba(148, 163, 184, 0.22);
  --border-hover-cta: rgba(16, 185, 129, 0.40);
  --border-hover-link: rgba(56, 189, 248, 0.40);

  /* Typography */
  --text-heading: #F8FAFC;
  --text-body-strong: #CBD5E1;
  --text-body: #94A3B8;

  /* Primary CTA Fill (Emerald) + Emerald Text Accent */
  --accent-cta: #10B981;
  --accent-cta-hover: #34D399;
  --accent-cta-active: #059669;
  --text-on-cta: #0B0F19; /* Dark ink on emerald — NEVER white */
  --accent-cta-text: #10B981;
  --accent-cta-text-hover: #34D399;

  /* Links & Secondary Accent (Sky) */
  --accent-link: #38BDF8;
  --accent-link-hover: #7DD3FC;

  /* Soft Pill & Icon-Box Tints */
  --tint-cta-bg: rgba(16, 185, 129, 0.12);
  --tint-cta-border: rgba(16, 185, 129, 0.30);
  --tint-link-bg: rgba(56, 189, 248, 0.10);
  --tint-link-border: rgba(56, 189, 248, 0.28);

  /* Hero Ambient Accents & Card Elevation Shadows */
  --ambient-cta: rgba(16, 185, 129, 0.10);
  --ambient-link: rgba(56, 189, 248, 0.10);
  --shadow-card: none;
  --shadow-card-hover:
    0 14px 32px -16px rgba(16, 185, 129, 0.22),
    0 0 0 1px rgba(56, 189, 248, 0.14);

  /* Keyboard Focus */
  --focus-ring: #38BDF8;
  --focus-offset-canvas: #0B0F19;
  --focus-offset-surface: #0F172A;
}
```

Expose semantic utilities in Tailwind v4 `@theme inline` so components write clean, readable utilities (`bg-canvas`, `bg-surface`, `bg-surface-elevated`, `text-heading`, `text-body`, `text-body-strong`, `text-cta`, `text-on-cta`, `bg-cta`, `bg-cta-hover`, `bg-cta-active`, `text-link`, `text-link-hover`, `border-subtle`, `border-strong`, etc.).

### 2.2 Light Mode WCAG 2.1 Contrast Matrix (Default Theme — Verified)

| Usage Pairing (Light Mode) | Foreground | Background | Contrast Ratio | WCAG 2.1 Status |
| :--- | :--- | :--- | :---: | :--- |
| Heading on Canvas | `#0F172A` | `#F8FAFC` | **17.06 : 1** | AAA (Pass) |
| Heading on Surface Card | `#0F172A` | `#FFFFFF` | **17.85 : 1** | AAA (Pass) |
| Heading on Elevated Surface | `#0F172A` | `#F1F5F9` | **16.30 : 1** | AAA (Pass) |
| Strong Body on Surface | `#334155` | `#FFFFFF` | **10.35 : 1** | AAA (Pass) |
| Body Text on Canvas | `#475569` | `#F8FAFC` | **7.24 : 1** | AAA (Pass) |
| Body Text on Surface Card | `#475569` | `#FFFFFF` | **7.58 : 1** | AAA (Pass) |
| Body Text on Elevated Surface | `#475569` | `#F1F5F9` | **6.92 : 1** | AA+ (Pass) |
| **Primary CTA (Default)** | **`#0B0F19`** | **`#10B981`** | **7.55 : 1** | **AAA (Pass)** |
| **Primary CTA (Hover)** | **`#0B0F19`** | **`#34D399`** | **9.96 : 1** | **AAA (Pass)** |
| **Primary CTA (Active)** | **`#0B0F19`** | **`#059669`** | **5.08 : 1** | **AA (Pass)** |
| Emerald Accent Text on Canvas | `#047857` | `#F8FAFC` | **5.24 : 1** | AA (Pass) |
| Emerald Accent Text on Surface | `#047857` | `#FFFFFF` | **5.48 : 1** | AA (Pass) |
| Emerald Text on Tint Pill (`#ECFDF5`) | `#047857` | `#ECFDF5` | **5.21 : 1** | AA (Pass) |
| Sky Link on Canvas | `#0369A1` | `#F8FAFC` | **5.67 : 1** | AA (Pass) |
| Sky Link on Surface | `#0369A1` | `#FFFFFF` | **5.93 : 1** | AA (Pass) |
| Sky Link Hover on Surface | `#075985` | `#FFFFFF` | **7.56 : 1** | AAA (Pass) |
| Sky Pill Text on Tint Pill (`#F0F9FF`) | `#0369A1` | `#F0F9FF` | **5.57 : 1** | AA (Pass) |
| Inline `<code>` on Light Chip (`#F1F5F9`) | `#0369A1` | `#F1F5F9` | **5.42 : 1** | AA (Pass) |
| Focus Ring (`#0369A1`) on Canvas / Surface | `#0369A1` | `#F8FAFC` / `#FFFFFF` | **5.67–5.93 : 1** | AA+ (Pass) |

### 2.3 Developer Dark Mode WCAG 2.1 Contrast Matrix (`html[data-theme="dark"]` — Verified)

| Usage Pairing (Dark Mode) | Foreground | Background | Contrast Ratio | WCAG 2.1 Status |
| :--- | :--- | :--- | :---: | :--- |
| Heading on Canvas | `#F8FAFC` | `#0B0F19` | **18.30 : 1** | AAA (Pass) |
| Heading on Surface Card | `#F8FAFC` | `#0F172A` | **17.06 : 1** | AAA (Pass) |
| Heading on Elevated Surface | `#F8FAFC` | `#162033` | **15.58 : 1** | AAA (Pass) |
| Strong Body (`slate-300`) on Surface | `#CBD5E1` | `#0F172A` | **12.02 : 1** | AAA (Pass) |
| Body Text on Canvas | `#94A3B8` | `#0B0F19` | **7.47 : 1** | AAA (Pass) |
| Body Text on Surface Card | `#94A3B8` | `#0F172A` | **6.96 : 1** | AA+ (Pass) |
| Body Text on Elevated Surface | `#94A3B8` | `#162033` | **6.36 : 1** | AA+ (Pass) |
| **Primary CTA (Default)** | **`#0B0F19`** | **`#10B981`** | **7.55 : 1** | **AAA (Pass)** |
| **Primary CTA (Hover)** | **`#0B0F19`** | **`#34D399`** | **9.96 : 1** | **AAA (Pass)** |
| **Primary CTA (Active)** | **`#0B0F19`** | **`#059669`** | **5.08 : 1** | **AA (Pass)** |
| Emerald Accent Text on Canvas | `#10B981` | `#0B0F19` | **7.55 : 1** | AAA (Pass) |
| Emerald Accent Text on Surface | `#10B981` | `#0F172A` | **7.04 : 1** | AAA (Pass) |
| Emerald Pill Text on 10% Tint (`#0F2420`) | `#10B981` | `#0F2420` | **6.40 : 1** | AA+ (Pass) |
| Sky Link on Canvas | `#38BDF8` | `#0B0F19` | **8.94 : 1** | AAA (Pass) |
| Sky Link on Surface | `#38BDF8` | `#0F172A` | **8.33 : 1** | AAA (Pass) |
| Sky Link Hover on Surface | `#7DD3FC` | `#0F172A` | **10.71 : 1** | AAA (Pass) |
| Sky Pill Text on 10% Tint (`#13263E`) | `#38BDF8` | `#13263E` | **7.13 : 1** | AAA (Pass) |
| Code Block Text / Sky Badge on `#070B14` | `#F8FAFC` / `#38BDF8` | `#070B14` | **18.81 / 9.19 : 1** | AAA (Pass) |
| **FORBIDDEN: White on Emerald** | `#F8FAFC` | `#10B981` | **2.42 : 1** | **FAIL — Never use** |
| **FORBIDDEN: `slate-500` on Dark Surface** | `#64748B` | `#0F172A` | **3.75 : 1** | **FAIL — Audit Gap** |

> **Hard Color Rules:**
> 1. Every solid `#10B981` button, active filter pill, or CTA MUST use dark ink `#0B0F19` (`--text-on-cta`). White/light text on emerald is strictly prohibited (`2.42:1`).
> 2. Emerald **text** accents (eyebrows, pill labels, "Read article" links) MUST use `--accent-cta-text` (`#047857` in Light Mode = `5.48:1`, `#10B981` in Dark Mode = `7.04:1`) — never raw `#10B981` text on white!
> 3. Never use `text-slate-500` (`#64748B`) or `text-slate-600` (`#475569`) for readable copy in dark mode. Always use semantic `var(--text-body)`.

---

## 3. Zero-FOUC & Zero-Hydration-Mismatch Theme Mechanism

### 3.1 Pre-Hydration Synchronous Script (`app/[locale]/layout.tsx`)

1. Set default attribute `data-theme="light"` on `<html>` (remove the hardcoded `dark` class from `<html>`), keeping `suppressHydrationWarning`.
2. Render a tiny, zero-dependency inline `<script>` inside `<head>` of `app/[locale]/layout.tsx` that executes synchronously before first paint:

```tsx
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');document.documentElement.dataset.theme=t==='dark'?'dark':'light';}catch(e){document.documentElement.dataset.theme='light';}})();`;
```

- **Default Behavior:** First-time visitors (no `localStorage.getItem('theme')`) **always** start in **Light Mode** (`data-theme="light"`), regardless of OS preference.
- **Persistence:** Only when a user explicitly clicks the theme toggle to Dark Mode does `localStorage.setItem('theme', 'dark')` persist; subsequent page loads apply `data-theme="dark"` synchronously before paint with **zero flash of wrong theme (zero FOUC)**.
- **Safe Fallback:** Wrapped in `try/catch` for restricted storage / private browsing contexts.

### 3.2 `components/ThemeToggle.tsx` (Client Component — Zero Hydration Mismatch)

Place `ThemeToggle` inside `Navbar.tsx` directly beside `LanguageSwitcher`:

- **Props:** `{ label: string }` (receives `dictionary.nav.toggleTheme` — already localized in `ar`, `en`, and `fr` in `lib/i18n.ts`!).
- **Zero-Flicker Pure-CSS Icon Swapping:** Render **both** `Moon` and `Sun` icons from `lucide-react` inside the button and toggle their visibility strictly via CSS rules tied to `html[data-theme="dark"]` (never conditional React state during initial render!):
  - In Light Mode (`data-theme="light"`): show **`Moon`** icon (indicates clicking switches to Dark Mode); hide `Sun`.
  - In Dark Mode (`data-theme="dark"`): show **`Sun`** icon (indicates clicking switches to Light Mode); hide `Moon`.
  - CSS utility classes in `app/globals.css`:
    ```css
    .theme-icon-sun { display: none; }
    .theme-icon-moon { display: block; }
    html[data-theme="dark"] .theme-icon-sun { display: block; }
    html[data-theme="dark"] .theme-icon-moon { display: none; }
    ```
  - Because SSR markup and initial client hydration markup are 100% identical, there is **zero React hydration mismatch** and **zero icon flash**.
- **Click Handler:** Reads current `document.documentElement.dataset.theme === 'dark'`, flips to `'light'` or `'dark'`, writes `document.documentElement.dataset.theme = next`, and persists via `try { localStorage.setItem('theme', next); } catch {}`.
- **Ergonomics & Styling:**
  - `type="button"`, `aria-label={label}`, `title={label}`.
  - Size: `inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg` (`44px × 44px` touch target).
  - Surface: `border border-subtle bg-surface text-heading transition-colors duration-150 hover:border-[var(--border-hover-link)] hover:text-link`.
  - Focus: inherits global `:focus-visible` ring (`2px solid var(--focus-ring)`, `offset: 2px`).

---

## 4. Typography Scale (`clamp()`) & Font Architecture

### 4.1 Font Loading (`app/[locale]/layout.tsx`)

Load all three font families via `next/font/google` with `display: 'swap'`:

| Role | Locale(s) | Google Font | Weights | Subsets | CSS Variable |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Arabic UI & Prose | `ar` | **`Cairo`** | `400, 500, 600, 700` | `['arabic', 'latin']` | `--font-arabic` |
| Latin UI & Prose | `en`, `fr` | **`Inter`** | `400, 500, 600, 700` | `['latin']` | `--font-sans` |
| Code & Technical Meta | All | **`JetBrains_Mono`** | `400, 500, 600` | `['latin']` | `--font-mono` |

> **Audit Gap to Fix in `app/[locale]/layout.tsx`:** Replace `IBM_Plex_Sans_Arabic` with `Cairo` (`import { Cairo, Inter, JetBrains_Mono } from 'next/font/google'`), bind `variable: '--font-arabic'`, remove the hardcoded `dark` class from `<html>`, set `data-theme="light"`, and inject `THEME_INIT_SCRIPT` inside `<head>`.

### 4.2 Fluid Typography Scale (Native CSS `clamp()`)

| Token / Role | CSS `clamp()` Value | Min (390px) | Max (1440px) | Line Height (LTR) | Line Height (`ar` RTL) | Weight | Tracking (LTR / `ar`) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| `--text-display-hero` | `clamp(1.875rem, 3.6vw + 1rem, 3.25rem)` | `30px` | `52px` | `1.14` | `1.32` | `700` | `-0.025em` / `0` |
| `--text-h1-page` | `clamp(1.75rem, 3vw + 1rem, 2.75rem)` | `28px` | `44px` | `1.18` | `1.35` | `700` | `-0.025em` / `0` |
| `--text-h2-section` | `clamp(1.375rem, 2vw + 0.85rem, 2.125rem)` | `22px` | `34px` | `1.25` | `1.38` | `700` | `-0.02em` / `0` |
| `--text-h3-card` | `clamp(1.125rem, 1vw + 0.85rem, 1.375rem)` | `18px` | `22px` | `1.35` | `1.45` | `600` | `-0.015em` / `0` |
| `--text-lead` | `clamp(1rem, 0.65vw + 0.85rem, 1.2rem)` | `16px` | `19.2px` | `1.70` | `1.82` | `400` | `0` / `0` |
| `--text-body` | `clamp(0.9375rem, 0.25vw + 0.875rem, 1.03125rem)` | `15px` | `16.5px` | `1.75` | `1.85` | `400` | `0` / `0` |
| `--text-small` | `0.875rem` (`14px`) | `14px` | `14px` | `1.60` | `1.70` | `400–500` | `0` / `0` |
| `--text-micro` (badges/meta) | `0.75rem` (`12px`) | `12px` | `12px` | `1.40` | `1.50` | `600` | `0.04em` / `0` |
| `--text-code-block` | `clamp(0.8125rem, 0.2vw + 0.75rem, 0.875rem)` | `13px` | `14px` | `1.70` | `1.70` | `400` | `0` |
| `--text-code-inline` | `0.875em` (relative to parent) | `~13px` | `~14.5px` | `inherit` | `inherit` | `400` | `0` |

### 4.3 Arabic RTL Typographic Rules (`html[lang="ar"]`)
1. **Zero negative tracking:** `html[lang="ar"]` MUST force `letter-spacing: 0` on all headings, badges, uppercase eyebrows, and buttons (negative letter-spacing disconnects Arabic cursive glyphs).
2. **Comfortable Arabic line-height:** `1.32–1.45` for headings and `1.85` for body/prose.
3. **Optimal prose measure:** Article prose column capped at `lg:col-span-8` (~`65–72ch`).

### 4.4 Forced LTR Rule for All Code & Technical Handles
All code blocks (`<pre>`, `pre.shiki`, `pre code`), inline code (`<code>`), and technical handles (`@username`, `mailto:`, paths) MUST be isolated in Left-to-Right directionality so Arabic RTL prose never reverses brackets, operators, or slashes:

```css
code,
pre,
pre code,
kbd,
samp {
  font-family: var(--font-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  direction: ltr;
  unicode-bidi: isolate;
}

pre,
pre code {
  text-align: left;
}
```

---

## 5. Spacing Scale, Layout Grid, Breakpoints & Logical CSS

### 5.1 Mobile-First Breakpoints & Container Rhythm

| Viewport Tier | Width | Container Max-Width | Inline Padding | Grid Columns |
| :--- | :---: | :---: | :---: | :--- |
| **Mobile Base** | `390px` (default) | `100%` | `16px` (`px-4`) | `1 col` everywhere |
| **Small Tablet (`sm`)** | `640px` | `100%` | `24px` (`sm:px-6`) | `1–2 cols` (buttons inline, compact cards row) |
| **Tablet (`md`)** | `768px` | `100%` | `24px` (`sm:px-6`) | `2 cols` (products, articles, links channels) |
| **Desktop (`lg`)** | `1024px` | `1152px` (`max-w-6xl`) | `32px` (`lg:px-8`) | `3 cols` (articles), `8/4` split (article + TOC) |
| **Wide Desktop (`xl` / `1440px`)** | `1440px` | `1152px` (`max-w-6xl`, Links `max-w-4xl`) | `32px` (`lg:px-8`) | Centered editorial column with balanced margins |

### 5.2 Spacing Tokens (`4px` Base Grid)

| Semantic Role | Mobile (`390px`) | Tablet/Desktop (`sm:` / `lg:`) |
| :--- | :--- | :--- |
| Page vertical padding | `py-8` (`32px`) | `sm:py-12 lg:py-16` (`48px` / `64px`) |
| Major section vertical gap | `mt-12` (`48px`) | `sm:mt-16 lg:mt-20` (`64px` / `80px`) |
| Section divider top padding | `pt-10` (`40px`) | `lg:pt-14` (`56px`) |
| Hero / Header panel padding | `p-5` (`20px`) | `sm:p-8 lg:p-12` (`32px` / `48px`) |
| Standard Surface Card padding | `p-5` (`20px`) | `sm:p-6` (`24px`) |
| Compact Card padding (`/links`) | `p-4` (`16px`) | `sm:p-5` (`20px`) |
| Card grid gap | `gap-4` (`16px`) | `sm:gap-6` (`24px`) |
| **Minimum Interactive Touch Target** | **`min-h-11` (`44px`)** | **`min-h-11` (`44px`)** on buttons, theme toggle, mobile menu, filter pills, `<summary>` toggles, footer links |

> **390px Navbar Horizontal Width Budget (with ThemeToggle):**
> - Inner width at `390px`: `358px` (`px-4`).
> - Brand (`h-8 w-8 sm:h-9 sm:w-9` icon + `gap-2` + `text-sm sm:text-base truncate`): `~132px`.
> - Right controls (`gap-1.5 sm:gap-2.5`):
>   - `LanguageSwitcher` (`AR|EN|FR`, compact mobile buttons `min-w-[28px] px-1.5 sm:min-w-[34px] sm:px-2` inside `h-11` container): `~106px`.
>   - `ThemeToggle` (`h-11 w-11`): `44px`.
>   - Mobile Menu `<summary>` (`h-11 w-11`): `44px`.
> - Total = `132 + 8 + 106 + 6 + 44 + 6 + 44 = 346px <= 358px` → **Zero wrap, zero overflow on `390px` in AR, EN, and FR!**

### 5.3 Strict Logical CSS Rules (RTL / LTR Parity)

| Allowed Logical Utility / CSS | Forbidden Physical Equivalent | Exception |
| :--- | :--- | :--- |
| `ms-*` / `margin-inline-start` | `ml-*` / `margin-left` | None |
| `me-*` / `margin-inline-end` | `mr-*` / `margin-right` | None |
| `ps-*` / `padding-inline-start` | `pl-*` / `padding-left` | None |
| `pe-*` / `padding-inline-end` | `pr-*` / `padding-right` | None |
| `start-*` / `inset-inline-start` | `left-*` / `left` | None |
| `end-*` / `inset-inline-end` | `right-*` / `right` | None |
| `text-start`, `text-end` | `text-left`, `text-right` | `pre, pre code` (forced `dir="ltr"` + `text-align: left`) |
| `border-s-*`, `border-e-*` | `border-l-*`, `border-r-*` | None |
| `rounded-s-*`, `rounded-e-*` | `rounded-l-*`, `rounded-r-*` | None |
| `rtl:rotate-180` / `rtl:-scale-x-100` | Unflipped directional arrows | Only on directional arrow icons (`ArrowRight`, `ArrowLeft`, `ArrowUpRight`) |

---

## 6. Border Radius & Surface Elevation Tokens

### 6.1 Border Radius Scale

| Token / Class | Value | Assigned Components |
| :--- | :---: | :--- |
| `rounded-md` | `6px` | Inline `<code>` chips, code-block language badge, `CopyCodeButton`, language switcher segment buttons, TOC anchor hover pills |
| `rounded-lg` | `8px` | Icon boxes (`32px–36px`), navbar links, `ThemeToggle`, mobile menu button, secondary compact badges, back-to-blog link |
| `rounded-xl` | `12px` | Primary/secondary CTA buttons, `CodeBlock` container, MDX tables/blockquotes (`rounded-e-xl`), prev/next article nav cards, icon containers (`44px`) |
| `rounded-2xl` | `16px` | `ArticleCard`, `ProductPromoCard` (all 4 variants), `CompactLinkCard`, `AdSlot`, TOC `<details>` panel, 404 panel |
| `rounded-3xl` | `24px` | Home Hero panel, Links Hub header panel |
| `rounded-full` | `9999px` | Eyebrow badges, category tags, price pills, interactive category filter pills |

### 6.2 Dual-Theme Surface Elevation Hierarchy

1. **Level 0 — Page Canvas:** `var(--bg-canvas)` (`#F8FAFC` Light / `#0B0F19` Dark).
2. **Level 1 — Static Surface Panel (`.surface-panel`):** `var(--bg-surface)` (`#FFFFFF` Light / `#0F172A` Dark) + `1px solid var(--border-subtle)` + `box-shadow: var(--shadow-card)`.
3. **Level 2 — Interactive Surface Card (`.surface-card`):** `var(--bg-surface)` + `1px solid var(--border-subtle)` + hover border `var(--border-hover-cta)` + subtle `-2px` Y-lift + `box-shadow: var(--shadow-card-hover)`.
4. **Level 3 — Recessed Technical Code Block:** Always dark `var(--bg-code)` (`#070B14`) with header `var(--bg-code-header)` (`#0F172A`) and outer border `var(--border-code)` so Shiki `github-dark-default` looks razor-sharp in both Light and Dark modes.
5. **Level 4 — Sticky Translucent Chrome:** `background-color: var(--bg-nav); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border-subtle);` for `Navbar`; `background-color: var(--bg-dropdown)` for mobile dropdown drawer.

---

## 7. Interaction States & Motion Policy

### 7.1 Unified Keyboard `:focus-visible` Specification

Keyboard focus rings MUST NEVER be suppressed (explicitly remove `focus:outline-none` from `ArticleCard.tsx`).

Global baseline inside `@layer base` in `app/globals.css`:

```css
:where(a, button, summary, [tabindex]:not([tabindex="-1"])):focus-visible {
  outline: 2px solid var(--focus-ring); /* #0369A1 Light | #38BDF8 Dark */
  outline-offset: 2px;
  border-radius: 0.375rem;
}
```

- **Focus Ring Contrast:** `#0369A1` achieves **5.67–5.93:1** on Light canvas/surface; `#38BDF8` achieves **8.33–8.94:1** on Dark canvas/surface and pops cleanly around `#10B981` emerald CTAs.
- **Card-level `:focus-within`:** `.surface-card:focus-within` highlights `border-color: var(--border-hover-link)` so keyboard navigation clearly tracks active cards.

### 7.2 Hover & Active State Tokens (Dual-Theme Semantic)

| Control Type | Default | Hover | Active / Pressed |
| :--- | :--- | :--- | :--- |
| Primary CTA Button | `bg-[var(--accent-cta)] text-[var(--text-on-cta)]` (`#10B981` / `#0B0F19`) | `hover:bg-[var(--accent-cta-hover)]` (`#34D399`) | `active:bg-[var(--accent-cta-active)]` (`#059669`) |
| Secondary Ghost Button | `border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-heading)]` | `hover:border-[var(--border-hover-link)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--accent-link)]` | `active:opacity-90` |
| Editorial / Accent Link | `text-[var(--accent-link)]` (`#0369A1` Light / `#38BDF8` Dark) | `hover:text-[var(--accent-link-hover)]` (`#075985` / `#7DD3FC`) | `active:opacity-90` |
| Filter Pill (Inactive) | `border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-body)]` | `hover:border-[var(--border-hover-cta)] hover:text-[var(--text-heading)]` | `active:bg-[var(--bg-surface-elevated)]` |
| Filter Pill (Selected) | `border-[var(--accent-cta)] bg-[var(--accent-cta)] text-[var(--text-on-cta)]` | `hover:bg-[var(--accent-cta-hover)]` | `active:bg-[var(--accent-cta-active)]` |
| Surface Card | `border-[var(--border-subtle)] bg-[var(--bg-surface)]` | `border-[var(--border-hover-cta)] -translate-y-0.5` | `active:translate-y-0` |

### 7.3 Pure CSS Transition Tokens & `prefers-reduced-motion` Policy

- **Fast interactive states:** `150ms ease-out`
- **Card hover elevation & chevron rotation:** `200ms ease-out`
- **Zero JS animation libraries.**
- **Reduced Motion Override (`app/globals.css`):**

```css
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }

  .surface-card:hover {
    transform: none;
  }
}
```

---

## 8. Iconography & Local Social Brand SVGs

### 8.1 `lucide-react` UI Icon Rules
Use `lucide-react` **exclusively** for interface, navigation, theme, metadata, and generic contact icons:
- Navigation & Chrome: `Terminal`, `Home`, `BookOpen`, `Link2`, `Menu`, `Globe`, **`Moon`**, **`Sun`**
- Actions & Arrows: `ArrowRight`, `ArrowLeft`, `ArrowUpRight`, `ExternalLink`, `Copy`, `Check`, `ChevronDown`, `Filter`, `List`
- Metadata & Commerce: `Calendar`, `Clock`, `Tag`, `Layers`, `Sparkles`, `Package`, `CheckCircle2`, `Code2`
- Direct Contact: `Mail`, `Briefcase`, `MessageSquare`, `Send`
- Accessibility: Every decorative icon MUST include `aria-hidden="true"`. Directional arrows MUST mirror in RTL (`rtl:rotate-180` for horizontal arrows, `rtl:-scale-x-100` for diagonal `ArrowUpRight`).

### 8.2 Dedicated Local Brand SVG Module (`components/SocialBrandIcons.tsx`)

Create `components/SocialBrandIcons.tsx` replacing the `lucide-react` stand-ins (`GitBranch`, `CirclePlay`, `AtSign`, `Users`) in `app/[locale]/links/page.tsx`:

| Exported Component | Maps to `LinkIconName` | Attributes Contract |
| :--- | :---: | :--- |
| `GitHubBrandIcon` | `'github'` | `viewBox="0 0 24 24"`, `fill="currentColor"`, `aria-hidden="true"`, `focusable="false"`, `{ className?: string }` |
| `YouTubeBrandIcon` | `'youtube'` | Official play-pill rounded silhouette, `viewBox="0 0 24 24"`, `fill="currentColor"`, `aria-hidden="true"`, `focusable="false"` |
| `XBrandIcon` | `'twitter'` | Official X geometric glyph, `viewBox="0 0 24 24"`, `fill="currentColor"`, `aria-hidden="true"`, `focusable="false"` |
| `LinkedInBrandIcon` | `'linkedin'` | Official LinkedIn rounded-square glyph, `viewBox="0 0 24 24"`, `fill="currentColor"`, `aria-hidden="true"`, `focusable="false"` |

- Do **not** alter `LinkIconName` in `types/links.ts` or entries in `lib/links.ts`.

---

## 9. Component-by-Component Implementation Specification (UI Builder Checklist)

### 9.1 `app/globals.css` & `app/[locale]/layout.tsx`
- **Audit Gaps & Theme Updates:**
  1. Replace `IBM_Plex_Sans_Arabic` with **`Cairo`** in `app/[locale]/layout.tsx`.
  2. Remove hardcoded `dark` class on `<html>`; set default `data-theme="light"` with `suppressHydrationWarning`; inject synchronous `THEME_INIT_SCRIPT` inside `<head>` so Light Mode is default and stored `'dark'` applies pre-paint with zero FOUC.
  3. Replace hardcoded `bg-[#0B0F19] text-[#94A3B8]` on `<body>` with semantic `bg-[var(--bg-canvas)] text-[var(--text-body)]` (and themed selection colors).
  4. Define full Light (`:root, html[data-theme="light"]`) and Dark (`html[data-theme="dark"]`) CSS custom properties + `@theme inline` tokens in `app/globals.css`.
  5. Move `.mdx-prose`, `.surface-panel`, `.surface-card`, `.fluid-*` inside `@layer components` using `:where(.mdx-prose)` so Tailwind utilities in embedded `ProductPromoCard` and `AdSlot` win cleanly without `!important` hacks.
  6. Add global `:focus-visible` rule, `code { direction: ltr; unicode-bidi: isolate; }`, `.theme-icon-sun` / `.theme-icon-moon` CSS rules, `html[lang="ar"]` tracking/line-height rules, and full `@media (prefers-reduced-motion: reduce)`.
  7. Upgrade skip-to-content link to `min-h-11` using semantic surface/heading/border tokens.

### 9.2 `components/Navbar.tsx`, `components/ThemeToggle.tsx` & `components/LanguageSwitcher.tsx`
- **Audit Gaps & Theme Updates:**
  1. Create `components/ThemeToggle.tsx` (`'use client'`) using `Moon` + `Sun` from `lucide-react` toggled purely via `.theme-icon-moon` / `.theme-icon-sun` CSS classes (zero hydration mismatch), `h-11 w-11`, `aria-label={dictionary.nav.toggleTheme}`.
  2. Place `ThemeToggle` in `Navbar.tsx` beside `LanguageSwitcher` inside the right controls cluster (`gap-1.5 sm:gap-2.5`).
  3. Migrate all Navbar, mobile dropdown, and LanguageSwitcher classes from hardcoded `#0B0F19` / `#0F172A` / `#F8FAFC` / `#94A3B8` to semantic tokens (`bg-[var(--bg-nav)]`, `bg-[var(--bg-surface)]`, `bg-[var(--bg-dropdown)]`, `text-[var(--text-heading)]`, `text-[var(--text-body)]`, `border-[var(--border-subtle)]`, `text-[var(--accent-cta-text)]`, `text-[var(--accent-link)]`).
  4. Upgrade mobile menu `<summary>` from `h-9 w-9` to `h-11 w-11` (`44px`) and mobile dropdown links to `min-h-11`.
  5. Compact `LanguageSwitcher` mobile padding (`min-w-[28px] px-1.5 sm:min-w-[34px] sm:px-2`, container `h-11`) so Brand + LanguageSwitcher + ThemeToggle + Mobile Menu fit cleanly inside `390px` with zero wrap or overflow. Active locale pill uses `bg-[var(--tint-cta-bg)] text-[var(--accent-cta-text)] border border-[var(--tint-cta-border)]`.

### 9.3 `components/Footer.tsx`
- **Audit Gaps & Theme Updates:**
  1. Migrate all colors to semantic tokens (`bg-[var(--bg-surface)]` or `bg-[var(--bg-surface-elevated)]/60`, `border-[var(--border-subtle)]`, `text-[var(--text-heading)]`, `text-[var(--text-body)]`).
  2. Fix low-contrast `text-slate-500` on `builtWith` → `text-[var(--text-body)]` (`7.24:1` Light / `6.96:1` Dark).
  3. Upgrade footer navigation links and locale pills to `min-h-11` touch height.

### 9.4 Home Page (`app/[locale]/page.tsx`), Blog Index (`app/[locale]/blog/page.tsx`), `ArticleFilterGrid.tsx` & `ArticleCard.tsx`
- **Audit Gaps & Theme Updates:**
  1. **Remove `focus:outline-none`** from title `<Link>` in `ArticleCard.tsx` (critical a11y fix); add clean `:focus-visible` outline via semantic `--focus-ring`.
  2. Migrate all hardcoded dark hex classes across Home, Blog Index, `ArticleFilterGrid`, and `ArticleCard` to semantic theme tokens (`--bg-surface`, `--text-heading`, `--text-body`, `--accent-cta-text`, `--accent-link`, `--tint-cta-*`, `--tint-link-*`, `--ambient-cta`, `--ambient-link`).
  3. Hero panel (`app/[locale]/page.tsx`): `p-5 sm:p-8 lg:p-12`, CTA buttons `min-h-11 w-full sm:w-auto` (Primary emerald `#10B981` + `#0B0F19` dark ink; Secondary ghost button using semantic surface/border/heading tokens).
  4. `ArticleFilterGrid`: Filter pills `min-h-11 px-4 py-2`, selected `bg-[#10B981] text-[#0B0F19] border-[#10B981]`, unselected `bg-[var(--bg-surface)] text-[var(--text-body)] border-[var(--border-subtle)]`; align `Filter` icon box to `h-11 w-11`.
  5. `ArticleCard`: Upgrade `Calendar`/`Clock` icons to `text-[var(--text-body)]`, "Read article" link to `min-h-10 text-[var(--accent-cta-text)] hover:text-[var(--accent-cta-text-hover)]`.

### 9.5 Article Page (`app/[locale]/blog/[slug]/page.tsx`), `MdxContent.tsx`, `CodeBlock.tsx`, `CopyCodeButton.tsx`, `ReadingProgressBar.tsx`
- **Audit Gaps & Theme Updates:**
  1. **Zero-JS Responsive TOC:** Add collapsible `<details>` (closed by default, `min-h-11` `<summary>`, `py-2` links) at top of article with `lg:hidden`, and keep sticky `<details open>` in `<aside>` with `hidden lg:block`.
  2. Migrate article header, back-to-blog button (`min-h-11`), prev/next nav cards (Next card: `text-start sm:text-end`, `justify-start sm:justify-end`), TOC panel, and sidebar links promo box to semantic theme tokens.
  3. **`CodeBlock.tsx` & `CopyCodeButton.tsx`:** Keep dark high-contrast developer code surface (`bg-[var(--bg-code)]` `#070B14`, header `bg-[var(--bg-code-header)]` `#0F172A`, outer border `border-[var(--border-code)]`) in BOTH Light and Dark modes, strictly `dir="ltr"`. Upgrade `CopyCodeButton` to `min-h-9 px-3 py-1.5` with `aria-live="polite"` status and crisp `:focus-visible` ring (`outline-[#38BDF8]` inside the dark code header).
  4. **`MdxContent.tsx`:** Inline `<code>` uses theme-adaptive tokens (`bg-[var(--bg-inline-code)] border-[var(--border-inline-code)] text-[var(--text-inline-code)]`) with `dir="ltr"` + `unicode-bidi: isolate`. Links, blockquotes, tables, and `<details>` use semantic theme tokens. Heading `#` anchors show on `:hover` and `:focus-visible`.
  5. **`ReadingProgressBar.tsx`:** Preserves 3px RTL-aware `#10B981` → `#38BDF8` gradient bar cleanly visible against both Light and Dark sticky navbars.

### 9.6 `components/ProductPromoCard.tsx` (All 4 Variants: `card`, `compact`, `inline`, `end`)
- **Audit Gaps & Theme Updates:**
  1. Remove brittle `!important` prefixes once `.mdx-prose` is layered in `@layer components`.
  2. Migrate card surface, borders, badges (`--tint-cta-*`, `--accent-cta-text`, `--tint-link-*`, `--accent-link`), headings, descriptions, and highlight lists to semantic theme tokens so cards look crisp on both Light (`#FFFFFF` card on `#F8FAFC` canvas) and Dark (`#0F172A` card on `#0B0F19` canvas).
  3. Universal Primary Emerald CTA across all 4 variants: `min-h-11 bg-[#10B981] text-[#0B0F19] hover:bg-[#34D399] active:bg-[#059669]` with `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]` (`w-full` on `card`, `w-full sm:w-auto` on `compact`/`inline`/`end`).

### 9.7 `components/AdSlot.tsx`
- **Audit Gaps & Theme Updates:**
  1. Preserve zero-CLS reserved heights (`leaderboard: min-h-[120px]`, `in-article: min-h-[250px]`, `sidebar: min-h-[250px]`) and `[contain:layout]`.
  2. Migrate to semantic tokens (`bg-[var(--bg-ad-slot)]`, `border-[var(--border-strong)]`, sponsor pill `bg-[var(--bg-surface)] text-[var(--text-body)]`), upgrading `placeholderNote` and `adSlotId` from failing `text-slate-500`/`600` to `text-[var(--text-body)]` (`>= 6.92:1` in both themes).

### 9.8 Links Hub Page (`app/[locale]/links/page.tsx`) & 404 Page (`app/[locale]/not-found.tsx`)
- **Audit Gaps & Theme Updates:**
  1. Replace `GitBranch`, `CirclePlay`, `AtSign`, `Users` in `app/[locale]/links/page.tsx` with `GitHubBrandIcon`, `YouTubeBrandIcon`, `XBrandIcon`, and `LinkedInBrandIcon` from `components/SocialBrandIcons.tsx`.
  2. Upgrade container to `max-w-4xl`, header padding `p-5 sm:p-8`, social & contact sections to responsive `grid-cols-1 gap-3.5 md:grid-cols-2`, and migrate all surfaces/borders/text/icon boxes to semantic dual-theme tokens.
  3. Ensure `CompactLinkCard` has `min-w-0` + `break-words` so handles/titles never overflow at `390px`, `dir="ltr"` on handles, and crisp `:focus-visible` ring.
  4. Migrate `app/[locale]/not-found.tsx` to semantic theme tokens, `min-h-11` CTAs (`#10B981` + `#0B0F19` dark ink primary; semantic ghost secondary).

---

## 10. Stage 3 Verification Criteria (UI Reviewer Checklist — Both Themes!)

Verify every item across **`ar` (RTL), `en` (LTR), and `fr` (LTR)** at **`390px`, `768px`, and `1440px`**, in **BOTH Light Mode (Default) AND Dark Mode (Toggled)**:

1. **Default Theme & Zero-FOUC Toggle Persistence:** Fresh visit (cleared `localStorage`) renders **Light Mode** (`html[data-theme="light"]`, `#F8FAFC` canvas, `#FFFFFF` cards). Clicking `ThemeToggle` switches immediately to **Developer Dark Mode** (`html[data-theme="dark"]`, `#0B0F19` canvas, `#0F172A` cards) and persists across reload with zero flash and zero React hydration console warnings.
2. **Zero Hardcoded-Theme Artifacts:** Switching between Light and Dark shows zero unreadable white-on-white or dark-on-dark text, borders, pills, blockquotes, tables, or footer/navbar elements.
3. **Code Block & Inline Code Separation:** `<CodeBlock>` renders as a crisp dark code card (`#070B14`/`#0F172A`) in both themes; inline `<code>` adapts cleanly (`#F1F5F9`/`#0369A1` in Light; `#0F172A`/`#38BDF8` in Dark); all code is strictly `dir="ltr"` with `unicode-bidi: isolate`.
4. **Zero Horizontal Overflow:** `document.documentElement.scrollWidth <= window.innerWidth` on Home, Blog Index, Article, and Links Hub — including Navbar with Brand + `AR|EN|FR` + `ThemeToggle` + Mobile Menu at `390px`.
5. **Fonts Loaded:** `Cairo` active on `html[lang="ar"]`, `Inter` active on `en`/`fr`, `JetBrains Mono` active on all `<code>` / `<pre>` blocks.
6. **WCAG Contrast Verified in Both Modes:** All emerald CTA buttons use `#0B0F19` dark ink (`7.55:1`); Light Mode emerald accents use `#047857` (`>= 5.21:1`) and links use `#0369A1` (`>= 5.67:1`); Dark Mode links use `#38BDF8` (`>= 8.33:1`) and zero `text-slate-500`/`600` readable copy remains.
7. **Logical CSS & Local Brand SVGs:** Zero physical `ml-`/`mr-`/`pl-`/`pr-`/`left-`/`right-`/`text-left`/`text-right` classes on UI components; `/links` renders local inline SVGs for GitHub, YouTube, X, and LinkedIn with zero external image requests.
8. **Touch, Keyboard & Reduced Motion:** `>= 44px` mobile touch targets (including `ThemeToggle`, mobile menu, filter pills, CTAs), visible `:focus-visible` rings in both themes, `prefers-reduced-motion: reduce` disables lifts/smooth scrolling, and `AdSlot` keeps fixed zero-CLS heights.
9. **Build & Static Checks Clean:** `npm run typecheck`, `npm run lint`, and `npm run build` pass with zero errors or warnings, and zero non-UI files were modified.
