# Template 07: "Engineering"

A light, technical website template for a software studio, developer, SaaS product or IT services company. Monospace type throughout, code-style labels (`[Software Studio}`, `/* comments */`, `studio.isAvailable = true;`), a wireframe 3D shape in the hero, a services diagram you can click through, and one motion system behind every animation.

Start with **[HANDOVER.md](HANDOVER.md)**. It lists everything that has to be filled in or changed before a site goes live.

## What's in it

- **Preloader** (once per visit): two words slide in, a ring and a rolling counter step to 100%, then the panel lifts off the hero. Skipped when animations are off.
- **Page transitions**: striped columns wipe across with the destination's name between the home page, the archive and project pages.
- **Home**
  - hero: a rotating role word, a code line that scrambles on hover, and a geodesic wireframe you can drag to spin
  - technology marquee that snaps the nearest word into brackets on hover
  - services board: services as nodes on a system diagram, with autoplay, a rolling number and a detail panel
  - selected work carousel (a vertical list on phones)
  - "How we work" section
  - footer with a contact button
- **Work archive** (`/work`) with category tabs, and a **project page** per project (`/work/[id]`) with year, fact rows, story, screenshots, a reading progress bar in the project's colour and a link to the next project.
- **Contact panel** that slides in from the header or footer. It emails each enquiry through Gmail (Nodemailer), includes the visitor's name, escapes their input and has a honeypot against spam bots.
- **Accessibility tab** on the right edge (in the menu on phones): `Animations => on/off` and `Readable mode => on/off`. Animations follow the visitor's system setting until they choose.
- **SEO**: metadata per page, JSON-LD (organisation, website, each project with breadcrumbs), `sitemap.xml` and `robots.txt`. Project pages are prerendered when the site is built.

## Tech stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Three.js (React Three Fiber) · Lenis · Nodemailer

## Run locally

```bash
pnpm install
cp .env.example .env   # EMAIL_USER and EMAIL_PASS for the contact form
pnpm dev
```

## Where things live

| What | File |
|---|---|
| Studio name, URL, email, hero text, footer text, social links, navigation | `src/data/site.ts` |
| Services on the board (text, position, links between nodes) | `src/data/services.ts` |
| Marquee words | `src/data/stack.ts` |
| Projects | `src/data/projects.ts` |
| "How we work" text | `src/components/About.tsx` |
| Colours, fonts, eases, code-style classes | `src/styles/globals.css`, `src/app/layout.tsx` |
| Eases and durations used in JavaScript | `src/lib/motion.ts` |
| Animations and readable-mode settings | `src/lib/prefs.tsx` |

## Motion rules

Every animation takes its curve from `src/lib/motion.ts` (`osmo`, `energy`, `fade`, `smooth`, `wipe`) and its duration through `mt()` from `usePrefs()`. When animations are off, `mt()` returns an instant duration, so timelines still finish and fire their callbacks. The root element also gets a `reduced-motion` class that zeroes every CSS duration. Follow the same pattern for anything you add.

One trap: don't put a comment opener (slash followed by star) inside a CSS `content` string. The production CSS minifier loops on it until the build runs out of memory. `src/components/CodeComment.tsx` renders those markers in JSX instead.
