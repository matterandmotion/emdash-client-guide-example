export default [
  { name: 'site/menus', path: '/_emdash/admin/menus' },
  {
    name: 'site/menu-primary',
    path: '/_emdash/admin/menus',
    actions: [['click', "text=Primary Navigation"], ['wait', 1000]],
  },
  {
    name: 'site/menu-add-items',
    path: '/_emdash/admin/menus',
    actions: [['click', 'text=Primary Navigation'], ['wait', 1000], ['click', "button:has-text('Add items')"], ['wait', 1200]],
  },
  {
    name: 'site/menu-add-sources',
    path: '/_emdash/admin/menus',
    actions: [['click', 'text=Primary Navigation'], ['wait', 1000], ['click', "button:has-text('Add items')"], ['wait', 1200], ['click', "[role='combobox']:has-text('Pages')"], ['wait', 800]],
  },
  {
    name: 'site/menu-item-menu',
    path: '/_emdash/admin/menus',
    actions: [['click', 'text=Primary Navigation'], ['wait', 1000], ['click', "[aria-label='Actions for Pricing']"], ['wait', 800]],
  },
  {
    name: 'site/menu-item-edit',
    path: '/_emdash/admin/menus',
    actions: [['click', 'text=Primary Navigation'], ['wait', 1000], ['click', "[aria-label='Actions for Pricing']"], ['wait', 600], ['click', "[role='menuitem']:has-text('Edit')"], ['wait', 1000]],
  },
  { name: 'site/general-settings', path: '/_emdash/admin/settings/general' },
  { name: 'site/social-settings', path: '/_emdash/admin/settings/social' },
  { name: 'site/seo-settings', path: '/_emdash/admin/settings/seo' },
  { name: 'site/redirects', path: '/_emdash/admin/redirects' },
  { name: 'site/entry-seo', entry: ['pages', 'pricing'], panel: 'SEO' },
];
