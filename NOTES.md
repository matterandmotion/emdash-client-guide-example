# Notes for this guide

What agents working on this guide need to know that the website's code and admin don't say.
Keep it current; it belongs to the guide (the kit never replaces it).

## The client

- Who uses the admin, and with which role:
  - Halden's marketing team: two editors with the **Editor** role and one **Administrator**.
- Their words for their pages and content (use them in the guide; admin labels stay as they are):
  - They use the site's own labels: **Home**, **Pricing**, **Contact** pages; **Hero**,
    **Features**, **Testimonials**, **Pricing**, **FAQ**, **Logo wall**, **Text and image**,
    **Stats**, **Call to action**, **Contact options** and **Text** for blocks.
- Anything they must not touch:
  - Nothing in the admin is off-limits beyond the developer areas the playbook names
    (Content Types, API Tokens, Backups, Transfer and the like).

## The website

- What's live, and the branch or commit that matches it:
  - Nothing is deployed. There is no live address, so `site.url` stays empty. The guide describes
    `HEAD` of `../site`.
- Things learned from the code that aren't obvious (with the file they come from):
  - The site is the EmDash **Marketing** starter for the fictional company Halden
    (`site/README.md`, `site/AGENTS.md`).
  - Content is a single `pages` collection; each page's `content` is a blocks field. There are no
    posts, taxonomies, bylines or comments (`site/seed/seed.json`).
  - Pages render at `/{slug}`; the `home` entry renders at `/` and `/home` redirects there
    (`site/src/pages/index.astro`, `site/src/pages/home.astro`, `site/src/pages/[slug].astro`).
  - Four menus: `primary` (header), and `footer_product`, `footer_company`, `footer_support`
    (one footer column each; the column heading is the menu's label). A `primary` item with the
    CSS class `button` renders as a header button (`site/src/layouts/Base.astro`).
  - Site settings: title (header and footer wordmarks, giant footer wordmark) and tagline (footer
    only). The seed's title is "Halden" and its tagline "Energy intelligence for commercial
    buildings" (`site/src/utils/site.ts`, `site/seed/seed.json`).
  - SEO: a page's meta description falls back to its first Hero's subheadline, then the tagline;
    its share image falls back to the first Hero's photo, then the site's default social image.
    Browser titles join page and site titles with a separator from Settings › SEO ("—" in the
    seed) (`site/AGENTS.md`, `site/src/utils/page.ts`, `site/src/layouts/Base.astro`).
  - Repeater limits: pricing 1–3 plans; stats and contact options 1–6; features, testimonials and
    FAQ questions 1–12; logos 1–24; a page up to 20 blocks (`site/seed/seed.json`).
  - Block text rules: `features` and `points` split on newlines; prose fields split into
    paragraphs on blank lines (`site/src/utils/text.ts`, block components).
  - The Hero photo is a 21:9 sheet on desktop (1:1 on narrow screens); Text and image photos are
    4:5. Photos are cropped with `object-fit: cover` (`site/src/components/blocks/Hero.astro`,
    `site/src/components/blocks/Split.astro`).
  - The demo testimonials use initials because the quoted people are fictional; avatars show
    when set (`site/src/components/blocks/Testimonials.astro`, `site/AGENTS.md`).
  - Contact options link through a URL field and accept `/`, `https://`, `mailto:`, `tel:` or `#`
    links (`site/seed/seed.json`).
  - The footer's Light / Dark / System switch is visitor-facing; it is not an admin setting
    (`site/src/layouts/Base.astro`).
- Parts fixed in the design, and who changes them:
  - Layout, typography, colours, the floating header, the footer wordmark, motion and the 404
    page are in the code. Changes go to `developer@example.com` (`site/src/layouts/Base.astro`,
    `site/src/styles/`).

## The guide

- Decisions about structure or wording, and why:
  - The guide follows the client's three pages (Home, Pricing, Contact) plus a reference for the
    blocks, because editors assemble every page from the same blocks.
  - No Languages group: the site is English only.
- Checked in the local copy, not just the code:
  - Edit mode on the website: the page's content is one editable area. Selecting it opens the
    entry in the admin. Only the title of a page without a Hero block is edited in place.
  - Screenshots of the editor's blocks use `selector: "[data-block-key='…']"` with
    `grow: true, block: 'center'`, so the sticky block header doesn't cover the top.
  - Block crops on the website: `pricing` and `contact-options` capture the cards (`.plans`,
    `.contact`); `logo-wall` has `pad: 0`. A wider crop shows a cut-off line of the section above.
- Items marked not applicable or deferred that need more than one line of reason:
  - There are no posts, taxonomies, bylines, comments, forms or multilingual content.
- Sample content: where it came from, and what was changed for privacy:
  - The website's own seed (`site/seed/seed.json`) is the sample; `npm run sample:export` is not
    used because there is no local database. Setup downloads the four seeded Unsplash photos.
  - The seeded people and companies are fictional, and the contact addresses use
    `@halden.example` (reserved for examples).
- Open questions for the developer:
  - None at the time of writing.
