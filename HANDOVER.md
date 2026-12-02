# Handover: Template 07 ("Engineering")

Studio details, copy and projects are placeholders. Work through this list before a site built from it goes live.

**Best for:** software and development studios, freelance developers, SaaS or developer-tool products, IT services, hosting and cloud companies, and engineers' portfolios. Anywhere "precise and technical" is the message.
**Less suited to:** restaurants, clinics, shops or other businesses selling to non-technical customers. The monospace type and code-style labels read cold there. Template 08 is the friendlier choice for those.

---

## 1. Must do before launch

### Identity (`src/data/site.ts`)
- [ ] `name`, `url`, `email`, `tagline`, `description`.
- [ ] `hero`: the rotating `roles` and `roleSuffix` (`[Software Studio}`), `welcome`, the `code` line and the word it scrambles into on hover, `headline`, `intro`, `shapeHint`.
- [ ] `loaderWords`: the two words in the preloader.
- [ ] `footer`: headline, text, and `available` (shown as `studio.isAvailable = true;`; set it to `false` when you're booked up).
- [ ] `social`: fill in the ones the client uses. Empty `href`s are hidden.
- [ ] `navLinks` if the sections change.
- [ ] Replace `public/favicon.ico` and `public/opengraph-image.png` (1200×630).

### Services (`src/data/services.ts`)
- [ ] Rewrite every service: `number`, `label` (short, on the node), `title`, `description`, two `facts`.
- [ ] Place the nodes with `x` and `y` (percent of the board) and connect them with `links`. The dashed rows on the board are labelled Client, Application, Data and Operations in `src/components/ServicesBoard.tsx`; change those labels if the client's services group differently. Four to eight services read best.
- [ ] The sentence under "Services" in `ServicesBoard.tsx`.

### Other copy
- [ ] Marquee words in `src/data/stack.ts` (tools, or client and partner names).
- [ ] "How we work" in `src/components/About.tsx`: heading, two paragraphs and the three `principles`.

### Work (`src/data/projects.ts`)
- [ ] Replace the three sample projects. Each needs `year`, `category` (drives the archive tabs), `role`, `client`, `tools`, `team` (can be empty), `headline`, `body` paragraphs and an `accent` colour for the reading progress bar.
- [ ] `featured: false` keeps a project out of the home page carousel; it still appears in `/work`.
- [ ] `link: ""` shows "Link down" instead of a live-site button. `note` adds a line under the title (e.g. who owns the brand content).
- [ ] Screenshots: desktop 16:10 (e.g. 1600×1000) and phone (e.g. 780×1688). Put them in `public/` and reference them as `/your-file.png`, or host them remotely and add the host to `images.remotePatterns` in `next.config.js`.
- [ ] Delete `public/placeholder/` once nothing points to it.

### Contact form
- [ ] Set `EMAIL_USER` and `EMAIL_PASS` in the hosting provider's environment variables (see `.env.example`). Use a Gmail **app password**. Enquiries are sent from and to `EMAIL_USER`, with the visitor as reply-to. Without them the form asks visitors to email directly.
- [ ] Send a test enquiry after deploying.

---

## 2. Should do

- [ ] **Brand colour:** the accent is `--color-signal` in `src/styles/globals.css` (selected nodes, active links, hovers, the transition's leading edge). Change it to the client's colour and check it on both white and the dark services section.
- [ ] **Fonts:** Martian Mono for headings, JetBrains Mono for labels and Geist for paragraphs, loaded in `src/app/layout.tsx`.
- [ ] **Check accessibility** with keyboard only and with Lighthouse. Animations off and readable mode are in the tab on the right edge (in the menu on phones).
- [ ] **Performance:** Three.js loads only after the page, and the shape stops rendering when it's off screen. Check Lighthouse on a mid-range phone anyway.
- [ ] Run `pnpm check` and `pnpm build` before deploying.

## 3. Optional

- [ ] Rate limiting on the contact form (the honeypot catches simple bots only).
- [ ] Testimonials or client logos. The marquee can carry logos as words.
- [ ] Translations. There is no language switch; add one with `next-intl` if the client needs it.
- [ ] Mark this repository as a GitHub template (Settings → General → Template repository).

---

## Changes in this version

Structure and motion ideas came from a teardown of a creative developer's portfolio. None of its content, branding or colours are used.

- Added a shared motion system (`src/lib/motion.ts`, `src/lib/prefs.tsx`): named eases, an animations on/off setting that follows the system setting, and readable mode.
- Added the accessibility tab, a skip link, `main#main`, labelled sections, a proper phone menu, and a focus-trapped contact panel.
- Rebuilt the preloader: once per visit, never with animations off, and the page is inert while it runs.
- Added page transitions, the services board, the marquee snap, the work carousel, archive tabs and the new project page.
- Added JSON-LD, per-project metadata, static project pages, `sitemap.ts` and `robots.ts`.
- Contact: the Name field now reaches the email, input is validated, and there's a honeypot.
- Removed the full-screen particle background (a WebGL canvas behind every page), the unused particle field, the mouse-parallax blobs, the fake language switch (it only flipped text direction), random tag shuffling, the desktop/mobile gallery toggle, shadcn UI pieces, and unused packages (`@studio-freight/react-lenis` replaced by `lenis`, both icon sets, `radix-ui`, `shadcn`, `class-variance-authority`, `clsx`, `tailwind-merge`, `tw-animate-css`).
- The home page's first-load JavaScript went from 407 kB to 180 kB.
