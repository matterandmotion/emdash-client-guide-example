export default [
  // The lower Settings sections, and the whole sidebar with Content Types, Byline Schema, Plugins
  // and Import.
  { name: 'help/settings', path: '/_emdash/admin/settings', height: 920, actions: [['scroll', 'text=Transfer'], ['wait', 400]] },
  { name: 'help/not-found', kind: 'site', path: '/this-page-does-not-exist' },
];
