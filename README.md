# Adrian Vale — Personal Portfolio

A dark, editorial-style personal website for a product designer & creative developer. Built with Vite, React 19, and TypeScript, with hand-written CSS (no UI framework) and self-hosted fonts.

> **Note:** "Adrian Vale" is a fictional persona created as placeholder content. All copy, projects, metrics, clients, and the testimonial live in one file so you can swap in your own details in minutes — see [Making it yours](#making-it-yours).

## Quick start

Requires Node.js 20.19+ (or 22.12+).

```bash
npm install
npm run dev       # start the dev server at http://localhost:5173
npm run build     # type-check and build to dist/
npm run preview   # serve the production build locally
```

## What's inside

- **Hero** — staggered entrance, oversized display type with serif-italic accents, generated 3D artwork, rotating "open for projects" badge, live Lisbon clock.
- **Client marquee** — infinite scrolling brand strip (pauses on hover, disabled for reduced motion).
- **Selected work** — featured Lumen case plus two grid cards. Each opens a native `<dialog>` case study with overview, challenge, approach, outcome, metrics, and a "Next project" button that cycles through the work.
- **About** — sticky studio photo with location sticker, animated stat counters, services accordion, toolkit pills.
- **Testimonial** — large quote with highlighted phrase.
- **Contact** — orange card with `mailto:` button and a copy-email button (with clipboard fallback and toast feedback).
- **Footer** — navigation, social icons, giant outlined wordmark, live time.

**Interaction details:** sticky nav with scrollspy, active dot and top scroll-progress bar; full-screen mobile menu with focus trap, Escape-to-close and scroll lock; custom cursor with "View" label on project cards (restores the native cursor inside the dialog); scroll-reveal animations; skip link; semantic landmarks and ARIA labels; full `prefers-reduced-motion` support.

## Project structure

```
index.html                  Page shell, meta tags, favicon
public/
  favicon.svg               Orange sparkle mark
  images/*.webp             Optimized artwork (hero, 3 projects, studio)
src/
  main.tsx                  Entry: fonts + global styles
  App.tsx                   Page composition + dialog state
  data/portfolio.ts         ALL editable content (profile, projects, services, socials…)
  components/               Navbar, Hero, Brands, Work, ProjectDialog, About,
                            Testimonial, Contact, Footer, CustomCursor, …
  hooks/                    useLocalTime, useRevealOnScroll
  lib/vars.ts               CSS-variable helper for inline styles
  styles/
    base.css                Design tokens, reset, buttons, reveal states, keyframes
    sections.css            Layout + styling for each page section
    overlays.css            Dialog, mobile menu, toast, cursor, scroll progress
```

## Making it yours

Everything textual lives in [`src/data/portfolio.ts`](src/data/portfolio.ts):

| Export | Controls |
| --- | --- |
| `profile` | Name, role, email, location, time zone, availability, booking note |
| `navLinks` | Section links (must match section `id`s in `src/components/`) |
| `brands` | Client marquee names, styles and marks |
| `projects` | Cards + full case studies (slug, copy, services, 3 metrics, role, timeline, team) |
| `stats` | Animated counters in the About section |
| `services` | Accordion items |
| `tools` | Toolkit pills |
| `testimonial` | Quote, highlighted phrase, author |
| `socials` | Social links (**currently point to generic platform home pages — replace with your own profiles**) |

Also update:

- **Email** in `profile.email` (used by the contact card, mobile menu and footer) and the copy in `Contact.tsx` if your reply time differs.
- **Page title, description and OG tags** in `index.html`. Change `og:image` to an absolute URL once you deploy.
- **Colors and fonts** via CSS variables at the top of `src/styles/base.css` (`--bg`, `--ink`, `--accent`, `--grain`, …). The accent is currently signal orange `#ff5b2e`; changing `--accent` and `--accent-bright` re-themes buttons, highlights, cards and the contact block.
- **Images** in `public/images/` — replace the `.webp` files with your own artwork at the same aspect ratios (hero 4:5, project cards 3:2, studio 4:5). Update the `alt` text in `portfolio.ts` and the `Hero`/`About` components accordingly.

## Tech notes

- **React 19 + TypeScript (strict)** — `npm run build` runs `tsc --noEmit` first, so type errors fail the build.
- **Fonts are bundled locally** via `@fontsource` (Bricolage Grotesque, Manrope, Instrument Serif) — no network requests at runtime.
- **Icons** — a handful of line icons from `lucide-react`; social icons are hand-drawn SVGs in `src/components/SocialIcon.tsx`.
- **No backend** — the contact section uses `mailto:` and the Clipboard API only. To add a real form, point it at a service such as Formspree, Resend, or your own endpoint.

## Deployment

`npm run build` outputs a fully static site to `dist/`. Drop it on any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3…). No redirects or environment variables are required.
