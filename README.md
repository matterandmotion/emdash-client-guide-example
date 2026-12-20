# Halden: Website Guide

The guide for Halden's marketing team: how to update the Halden website in the EmDash admin, page
by page, with screenshots. Built with [Starlight](https://starlight.astro.build) and
[emdash-client-guide-kit](https://github.com/matterandmotion/emdash-client-guide-kit).

**Read it live:** https://emdash-guide-example.matterandmotion.studio

This is a public example of the kit. The website is EmDash's marketing starter (create-emdash
1.6.0, since updated to EmDash 1.7.0 and 1.8.0 and otherwise unchanged), in its own repo:
[emdash-client-guide-example-site](https://github.com/matterandmotion/emdash-client-guide-example-site).
Halden, its customers and its people are the starter's fictional content. There is no real
client and no live site, so nothing here needs access control.

## How it was made

- **Written by GLM 5.4** in [opencode](https://opencode.ai), following [AGENTS.md](AGENTS.md)
  and the kit's playbook: the plan, the articles, the screenshot lists, `coverage.json`.
- **Updated to EmDash 1.7 by GLM 5.3 Flash** in opencode, following the kit's
  [refresh playbook](kit/playbook/07-refresh.md): the new article on comments for colleagues,
  the articles 1.7 changed, and every screenshot retaken.
- **Updated to EmDash 1.8 by Claude Sonnet 5.5** in Claude Code: the kit updated to 0.6.0, the
  menus article rewritten for the new menu editor, what each role sees corrected, and every
  screenshot retaken.
- **Reviewed and finished by Claude** (Opus 5.5) in Claude Code, each time. It checked the
  articles against the EmDash version and the website's code, looked at every screenshot, and
  fixed what was wrong or misleading.

## Working on it

Clone both repos side by side; the guide reads the website from `../site`:

```bash
git clone https://github.com/matterandmotion/emdash-client-guide-example-site site
git clone https://github.com/matterandmotion/emdash-client-guide-example guide
cd guide
npm install
npx playwright install chromium   # once per machine, for screenshots
npm run dev                       # the guide at http://localhost:4322
npm run check                     # builds and checks it; must pass before publishing
```

Agents start at [AGENTS.md](AGENTS.md). This guide's own decisions are in [NOTES.md](NOTES.md).

- The website repo: `../site`, documented at the commit and EmDash version in
  `guide.config.json` → `documented`.
- The local copy of the website (`npm run site`) is where screenshots and field tables come
  from. It never touches the live site.

## When the website changes

See [kit/playbook/07-refresh.md](kit/playbook/07-refresh.md): `npm run site`, `npm run discover`,
update the articles, `npm run shots`, `npm run check`.

## Publishing

This example is public, so it's published without access control: on GitHub Pages, by
`.github/workflows/pages.yml`, each time `main` changes and `npm run check` passes. Its pages
still carry `noindex, nofollow`, as every guide's do.

A client's guide stays private, behind access control. The kit's recommended setup is in
[kit/playbook/08-publishing.md](kit/playbook/08-publishing.md).
