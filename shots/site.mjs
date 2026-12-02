export default [
  { name: 'site/menus', path: '/_emdash/admin/menus' },
  {
    name: 'site/menu-primary',
    path: '/_emdash/admin/menus',
    actions: [['click', "text=Primary Navigation"], ['wait', 1000]],
  },
  { name: 'site/general-settings', path: '/_emdash/admin/settings/general' },
  { name: 'site/social-settings', path: '/_emdash/admin/settings/social' },
  { name: 'site/seo-settings', path: '/_emdash/admin/settings/seo' },
  { name: 'site/redirects', path: '/_emdash/admin/redirects' },
  { name: 'site/entry-seo', entry: ['pages', 'pricing'], panel: 'SEO' },
];
