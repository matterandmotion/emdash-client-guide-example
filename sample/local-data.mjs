/**
 * sample/local-data.mjs: data a seed can't hold, added to the LOCAL copy of the website after
 * each fresh seeding (kit/templates/local-data.mjs explains the arguments).
 *
 * It gives the guide's screenshots the states its articles describe:
 * - a draft change on the published Home page, not yet live (drafts, Publish changes, Revisions);
 * - an About page with a Text block, the site's only rich-text field;
 * - a Privacy notice page scheduled to go live later (scheduling, the Calendar, status labels);
 * - a comment thread on Home's draft change (comments for colleagues, EmDash 1.7 and later).
 *
 * The scheduled page goes live by itself once its time passes. When it has, the screenshots of
 * scheduling show the wrong state: run `npm run site -- reset` to make the sample again.
 *
 * Everything here is made up. Nothing is private.
 */

// The rich-text field takes Markdown here: the site's CLI turns it into rich text on the way in.
const ABOUT_TEXT = `
Halden started in 2021 with a simple observation: most buildings already have the meters, controls and sensors they need to run well. What they lack is a way to see all of it at once, and the time to act on it.

Our **building engineers** work alongside facilities teams in offices, hotels and campuses. When a chiller runs overnight or a floor heats an empty office, Halden adjusts the schedule, logs the change and shows what it saved.

## What we hold to

- Measure first. Every recommendation traces back to a meter reading.
- No rip and replace. Halden connects to the BMS and meters you already have.
- Show the saving. Each fix carries the kWh, cost and carbon it avoided.

[Talk to us](/contact) if you want a walkthrough of your own building.

> The first month paid for the year.
`.trim();

const PRIVACY_TEXT = `
Halden reads meter and building data on behalf of the organisations that own or operate a building. This notice explains what we collect, why we collect it, and how long we keep it.

## What we collect

- Meter readings, setpoints and schedules from the systems you connect.
- Contact details for the people who sign in to Halden.
`.trim();

const textBlock = (key, headline, body) => ({ _type: 'marketing_text', _version: 1, _key: key, headline, body });

// The EmDash API, with the admin token (kit/templates/local-data.mjs explains).
const api = (url, token, method, path, body) =>
  fetch(`${url}/_emdash/api${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'X-EmDash-Request': '1' },
    body: body === undefined ? undefined : JSON.stringify(body),
  }).then(async (response) => {
    const json = await response.json().catch(() => null);
    if (!response.ok || json?.success === false) {
      throw new Error(`${method} ${path}: ${response.status} ${JSON.stringify(json?.error ?? json)}`);
    }
    return json?.data ?? json;
  });

export default async function addLocalData({ url, token, emdash, log }) {
  // 1. A draft change on the published Home page: one collapsed block's headline changes, so the
  //    editor looks like the live page but has changes that are not published yet.
  const pages = await emdash('content', 'list', 'pages', '--limit', '20');
  const home = (pages.items ?? []).find((item) => item.slug === 'home');
  if (!home) throw new Error('sample/local-data.mjs: no Home page to put a draft on');
  const current = await emdash('content', 'get', 'pages', home.id, '--raw');
  const content = structuredClone(current.data.content ?? []);
  const logos = content.find((block) => block._type === 'marketing_logos');
  if (logos) logos.headline = 'Trusted by property, hospitality and campus teams worldwide';
  await emdash(
    'content', 'update', 'pages', home.id,
    '--rev', current._rev, '--draft',
    '--data', JSON.stringify({ title: current.data.title, content }),
  );
  log('  a draft change on Home (not published)');

  // 2. An About page with a Text block: paragraphs, a heading, a list, a link and a quote.
  await emdash(
    'content', 'create', 'pages',
    '--slug', 'about',
    '--data', JSON.stringify({ title: 'About', content: [textBlock('about-halden', 'Built for the people who run buildings', ABOUT_TEXT)] }),
  );
  log('  an About page with a Text block (published)');

  // 3. A Privacy notice page, scheduled to go live later. The date stays in the current month
  //    when that leaves at least a day and a half, so the Calendar's current month shows it;
  //    seeded near the end of a month, it is ten days ahead instead.
  const notice = await emdash(
    'content', 'create', 'pages',
    '--slug', 'privacy',
    '--draft',
    '--data', JSON.stringify({ title: 'Privacy notice', content: [textBlock('privacy-note', 'Privacy notice', PRIVACY_TEXT)] }),
  );
  const now = new Date();
  const lastDay = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 0, 9, 0, 0, 0));
  const scheduledAt = lastDay - now > 36 * 3_600_000 ? lastDay : new Date(now.getTime() + 10 * 86_400_000);
  const response = await fetch(`${url}/_emdash/api/content/pages/${notice.id}/schedule`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'X-EmDash-Request': '1' },
    body: JSON.stringify({ scheduledAt: scheduledAt.toISOString(), _rev: notice._rev }),
  });
  if (!response.ok) {
    log(`  could not schedule the Privacy notice page: ${response.status} ${await response.text()}`);
  } else {
    log(`  a Privacy notice page scheduled for ${scheduledAt.toISOString()}`);
  }

  // 4. A comment thread on Home, on the draft change above: an editor asks about the changed
  //    headline, the colleague who made it answers. Editorial comments arrived in EmDash 1.7;
  //    an anchor is { type: 'entry' } or { type: 'field', field: '<field slug>' }. The local
  //    copy's own user writes both sides.
  const thread = await api(url, token, 'POST', `/content/pages/${home.id}/threads`, {
    anchor: { type: 'field', field: 'content' },
    body: "Does 'worldwide' hold? The wall shows the same six companies as before.",
  });
  await api(url, token, 'POST', `/content/pages/${home.id}/threads/${thread.id}/comments`, {
    body: 'It does — Arden Hotels and Westmere have opened sites abroad this year.',
  });
  log('  a comment thread on Home (open, one reply)');
}
