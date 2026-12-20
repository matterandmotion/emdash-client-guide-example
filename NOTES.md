# Notes for this guide

What agents working on this guide need to know that the website's code and admin don't say.
Keep it current; it belongs to the guide (the kit never replaces it).

## The client

- Who uses the admin, and with which role:
  - Halden's marketing team: two editors with the **Editor** role and one **Administrator**.
  - They review each other's changes with the editorial comments (EmDash 1.7 and later), so the
    guide documents them in [Comments for colleagues](src/content/docs/start/comments.mdx) and
    the sample keeps a thread on Home.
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
  - Comments for colleagues is its own article (/start/comments/, after the edit-locks one),
    because the team uses it on every page. The sidebar's **Comments** screen stays "nothing to
    manage": it moderates comments from visitors, which this site has none of. Both articles say
    which is which.
- Checked in the local copy, not just the code:
  - Edit mode on the website: the page's content is one editable area. Selecting it opens the
    entry in the admin. Only the title of a page without a Hero block is edited in place.
  - Screenshots of the editor's blocks use `selector: "[data-block-key='…']"` with
    `grow: true, block: 'center'`, so the sticky block header doesn't cover the top.
  - Block crops on the website: `pricing` and `contact-options` capture the cards (`.plans`,
    `.contact`); `logo-wall` has `pad: 0`. A wider crop shows a cut-off line of the section above.
  - EmDash 1.7.0 checks (refresh, December 2026):
    - The Dashboard's Overview card holds the Drafts, Scheduled, Media files and User counts;
      Content sits beside it; Recent Activity has no collection column (one collection). Drafts
      counts pages never published — a pending change on a published page doesn't count (both the
      1.6 and 1.7 shots show 0 with a pending change on Home; the admin-tour bullet now says so).
    - Comments: the bar's speech-bubble button toggles the panel (its label flips to Hide
      comments, verified); a field with threads keeps a numbered chip on its label row; on a
      blocks field that chip overlaps the Expand all/Collapse all control — an EmDash 1.7.0
      layout quirk, visible in start/editor and start/comments-editor, left as it is.
    - The website's Edit-mode badge sits at the top-right corner of the content region, so on
      Home it rests beside the header pill. The badge's popover lazy-loads its interface on the
      first click; the comment shots wait ~4.5 s after the click.
    - Empty short-text fields say "Enter text..."; some fields carry their own hint instead
      ("Add a caption" under a photo, "Text"/"Link" in the Hero's button rows, an empty SEO Title
      shows the page title). Empty long-text hints couldn't be shown on this site: the seed
      leaves no long-text field empty, so the guide only names the short-text hint.
    - Revisions: each version's dot and changes take their author's avatar colour (verified: Dev
      Admin's gold vs the seeded version's grey).
    - Comments on selected text or a picture need a rich text field at the top level of the
      entry. Halden has none: the Text block's Body is inside the Content blocks field, so on
      this site comments go only on the whole page or on a field (checked in the 1.7.0 admin's
      `ContentEditor`, which gives comment support only to top-level rich text fields). The
      comments panel's empty state still suggests selecting text.
    - Drafts on the Dashboard counts pages whose status is Draft: not published and not
      scheduled (the 1.7.0 `getStats` query).
  - EmDash 1.8.0 checks (refresh, December 2026; the site's only change was the EmDash bump):
    - The menu editor is new: **Add items** (sources Pages, Categories, Tags, Listing pages,
      Custom link, Heading), a **⋯** menu per item (Edit, Add item inside, Move up/down,
      Indent, Outdent, Delete), and an Edit box with Label, Link (with **Use the page** for a
      typed address), Open in new tab and CSS classes. The site's layout draws only top-level
      items, each as a link with `item.url`, so Heading and nested items don't work on this site
      (`site/src/layouts/Base.astro`); the guide says so.
    - Settings › Cache exists (Admins); it is named in Areas for the site's developers.
    - The site turns off neither 404 logging (`notFoundLog`) nor any admin area, and none of its
      image fields offers a dark mode variant, so those 1.8 changes are not in the guide beyond
      a line in the field kinds article.
    - Roles: the local copy has one Admin, so no Editor's admin was opened. The review checked
      every role statement against EmDash 1.8.0's admin source (sidebar `minRole`, route guards,
      `Settings.tsx`, `Header.tsx`, the editor's panels) and its permissions (`rbac.ts`). An
      Editor's **Settings** (from their name at the top right) holds only Security and Personal
      (Sidebars, Language); General, Social Links, SEO and Cache are Admin-only.
    - **Listing pages** in Add items offers **All Pages** (`/pages/`). The site has no such page
      (it shows the 404 page), so the guide says not to use it.
    - Dragging a menu row sideways, or the left and right arrow keys, nests it, and nested items
      don't show on this site; the guide says to move rows straight up or down.
- Role rule for new articles: say which role each step is for. Screenshots are taken as an
  Administrator, so every admin shot shows the Administrator's sidebar (Redirects, the Admin
  group and Settings) and, in the editor, the Ownership panel. The admin tour says so once.
  Where an Administrator-only part is what a shot is about (Settings, Users, Redirects, the
  Users count, the Sidebars list), its alt text says so. Where the shot is about something
  Editors use too and the sidebar adds nothing, leave the sidebar out (`selector: 'main'`, or
  the dialog), as the menu shots do. Editors reach their own settings through their name at the
  top right.
- Items marked not applicable or deferred that need more than one line of reason:
  - There are no posts, taxonomies, bylines, visitor comments, forms or multilingual content.
- Sample content: where it came from, and what was changed for privacy:
  - The website's own seed (`site/seed/seed.json`) is the sample; `npm run sample:export` is not
    used because there is no local database. Setup downloads the four seeded Unsplash photos.
  - The seeded people and companies are fictional, and the contact addresses use
    `@halden.example` (reserved for examples).
  - `sample/local-data.mjs` also puts one comment thread on Home's draft headline change (a
    question and a reply, the local copy's own user on both sides), after the pattern in
    `kit/templates/local-data.mjs`.
- Open questions for the developer:
  - None at the time of writing. (Told to the developer with the refresh: the Expand-all overlap
    above, and that the guide's Drafts bullet was corrected.)
