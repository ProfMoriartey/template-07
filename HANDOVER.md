# Handover: Template 07 ("Engineering")

This template was taken from an earlier version of a live studio website and cleaned of that studio's content. Studio details and projects are now placeholders. Work through this list before a site built from it goes live.

**Best for:** software and development studios, freelance developers, SaaS or developer-tool products, IT services, hosting and cloud companies, and engineers' portfolios. Anywhere "precise and technical" is the message.
**Less suited to:** restaurants, clinics, shops or other businesses selling to non-technical customers. The all-monospace type and the technology marquee read cold there. Template 08 is the friendlier choice for those.

---

## 1. Must do before launch

### Identity (`src/data/site.ts`)
- [ ] `name`: currently `"Studio Name"`. Shown in the navbar, preloader, About text, footer and page titles.
- [ ] `url`: currently `https://example.com`. Used for canonical links and social previews.
- [ ] `tagline`: used in the browser tab title (`Name | Tagline`).
- [ ] `description`: shown under the hero headline and in search results.
- [ ] `social`: LinkedIn, Twitter and GitHub entries with empty `href`, so nothing shows. Fill in the ones the client uses, delete the rest.
- [ ] Replace `public/favicon.ico` (it's still the original studio's icon).
- [ ] Replace `public/opengraph-image.png` (1200×630). It's a plain placeholder; this is the image shown when the link is shared.

### Copy (written for the original studio; rewrite all of it)
- [ ] **Hero:** headline "Digital Craft &" in `src/components/Hero.tsx`, and the four rotating words in `src/components/RotatingText.tsx`.
- [ ] **Technology marquee:** `src/components/Marquee.tsx` lists the original studio's stack (Next.js, Drizzle ORM, Clerk, Uploadthing and so on). Change it to the client's tools, or to clients/partners.
- [ ] **Service cards:** three cards with titles and descriptions in `src/components/Services.tsx`.
- [ ] **About ("Our Philosophy"):** `src/components/About.tsx`. The first paragraph is a placeholder; the second and third are still the original studio's wording.
- [ ] **Contact section:** heading and paragraph in `src/components/Footer.tsx` ("Let's build something exceptional", "…international digital campaign").
- [ ] **Keywords** in `src/app/layout.tsx` metadata.

### Work (`src/data/projects.ts`)
- [ ] Replace the three **sample projects**: title, one-line description, case-study text, tags, live link.
- [ ] `color` is a Tailwind class (e.g. `bg-blue-600`) that fills the card on hover. Pick one per project, ideally from the client's brand.
- [ ] `display: false` hides a project from the home page grid; it still appears in `/work`.
- [ ] Screenshots: desktop (16:10, e.g. 1600×1000) and mobile (e.g. 780×1688). Put them in `public/` and reference them as `/your-file.png`, or host them remotely and add the host to `images.remotePatterns` in `next.config.js`.
- [ ] Delete `public/placeholder/` once nothing points to it.

### Contact form
- [ ] Set `EMAIL_USER` and `EMAIL_PASS` in the hosting provider's environment variables (see `.env.example`). Use a Gmail **app password**. Enquiries are sent from and to `EMAIL_USER`. Without them the form shows "The contact form isn't set up yet".
- [ ] Send a test enquiry after deploying.
- [ ] The form has a **Name** field that the email doesn't include, so either add it to `src/actions/contact.ts` or remove the field.

### Language switch
- [ ] The footer's English / العربية / Русский switch **only flips the page direction** (left-to-right / right-to-left). It doesn't translate anything. Remove it, or add real translations (e.g. with `next-intl`) before launch.

---

## 2. Should do

- [ ] **Colours and fonts:** black, white and greys in Tailwind classes, Geist and JetBrains Mono loaded in `src/app/layout.tsx`. Add one brand accent colour if the client has one.
- [ ] **Accessibility pass.** This design was built before the later accessibility work on the newer template:
  - the preloader hides the cursor
  - the menu button has no label
  - no animation checks the visitor's reduced-motion setting
  - some grey text may be too light.
  Check with Lighthouse and keyboard-only use.
- [ ] **Performance:** the 3D hero, particles and preloader are heavy on phones. Check Lighthouse on mobile, and consider turning the 3D and particles off on small screens.
- [ ] **SEO basics:** there's no `sitemap.ts` or `robots.ts`. Add them (template 08 has examples).
- [ ] Run `pnpm check` and `pnpm build` before deploying.

## 3. Optional

- [ ] Contact form spam protection (honeypot field and rate limiting; template 08 has both).
- [ ] Testimonials or client logos.
- [ ] Mark this repository as a GitHub template (Settings → General → Template repository).

---

## Checks done in the cleanup

- Removed the original studio's name, domain, client projects, screenshots and image host. Studio details now come from `src/data/site.ts`.
- Removed the unused database setup (Drizzle, Postgres, `start-database.sh`). The site no longer needs `DATABASE_URL`.
- Contact form: visitor input is now escaped in the email, and the form says so clearly when email isn't configured.
- Moved `nodemailer` to the runtime dependencies.
- Nav links now work from the inner pages (`/#work` instead of `#work`).
- Replaced the broken README.
- Not changed: layout, animations, 3D hero, styles.
