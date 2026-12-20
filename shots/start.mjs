const HOME = ['pages', 'home'];
const PRICING = ['pages', 'pricing'];
const ABOUT = ['pages', 'about'];
const PRIVACY = ['pages', 'privacy'];
const EXPAND = ['click', "button:has-text('Expand all')"];

export default [
  // Tall enough for the whole sidebar, down to Settings.
  { name: 'start/admin-dashboard', path: '/_emdash/admin', height: 920 },
  { name: 'start/pages-list', list: 'pages' },
  { name: 'start/editor', entry: HOME },
  { name: 'start/editor-publish', entry: HOME, panel: 'Publish' },
  { name: 'start/editor-url', entry: PRICING, panel: 'URL & language', pad: -1 },
  { name: 'start/editor-revisions', entry: HOME, panel: 'Revisions', pad: -1, actions: [['click', "text=Revisions"], ['wait', 600]] },
  { name: 'start/editor-scheduled', entry: PRIVACY, panel: 'Publish' },
  { name: 'start/schedule-dialog', entry: HOME, actions: [['click', "button:has-text('Schedule')"], ['wait', 800]] },
  // Ends after the Manage group: the Admin group below is an Administrator's.
  { name: 'start/sidebars', path: '/_emdash/admin/settings/sidebars', height: 786 },
  // Tall enough for the API Tokens card and the whole sidebar.
  { name: 'start/settings', path: '/_emdash/admin/settings', height: 940 },
  { name: 'start/settings-personal', path: '/_emdash/admin/settings', selector: "section:has(h2:has-text('Personal'))" },
  // The current month. sample/local-data.mjs keeps the scheduled page in it when it can, so the
  // shot shows a scheduled entry next to the published ones.
  { name: 'start/calendar', path: '/_emdash/admin/calendar' },
  { name: 'start/site-toolbar', kind: 'site', path: '/', signedIn: true },
  // Edit mode is remembered for the rest of the run once this shot turns it on.
  { name: 'start/site-toolbar-edit', kind: 'site', path: '/', signedIn: true, actions: [['click', 'text=Edit mode'], ['wait', 1500]] },
  // The comment thread the sample puts on Home's draft change (comments.mdx). The badge's
  // popover loads its interface on first click; the waits cover that (1.8 needs the longer ones).
  { name: 'start/comments-editor', entry: HOME, width: 1440, actions: [['click', "[aria-label='Show comments']"], ['wait', 1200], ['click', "text=Does 'worldwide' hold"], ['wait', 800]] },
  { name: 'start/site-toolbar-comments', kind: 'site', path: '/', signedIn: true, editMode: true, width: 1440, actions: [['wait', 3000], ['click', 'button.emdash-cm-trigger'], ['wait', 8000]] },
  { name: 'start/security', path: '/_emdash/admin/settings/security' },
  { name: 'start/add-block', entry: PRICING, height: 1200, actions: [['click', "button:has-text('Add block')"], ['wait', 800]] },
  { name: 'start/add-block-text', entry: PRICING, actions: [['click', "button:has-text('Add block')"], ['wait', 600], ['click', "input[placeholder*='Search']"], ['press', 'T'], ['press', 'e'], ['press', 'x'], ['press', 't'], ['wait', 400], ['press', 'ArrowDown'], ['wait', 400]] },
  { name: 'start/block-menu', entry: PRICING, actions: [['click', "[aria-label='Hero actions']"], ['wait', 800]] },
  { name: 'start/repeater', entry: PRICING, selector: "[data-block-key='pricing-faq']", grow: true, block: 'center', pad: 0, actions: [EXPAND, ['wait', 600], ['click', 'text=What counts as a building?'], ['wait', 800], ['click', 'h1'], ['wait', 200]] },
  { name: 'start/rich-text', entry: ABOUT, actions: [EXPAND, ['wait', 600], ['click', 'h1'], ['scroll', 'text=Body'], ['wait', 800]] },
  { name: 'start/slash-menu', entry: ABOUT, actions: [EXPAND, ['wait', 600], ['scroll', 'text=Body'], ['click', 'text=Halden started in 2021'], ['press', 'Control+End'], ['press', 'Enter'], ['press', '/'], ['wait', 700]] },
  { name: 'start/repeater-add', entry: PRICING, actions: [EXPAND, ['scroll', "button:has-text('Add item')"], ['wait', 800]] },
];
