const HOME = ['pages', 'home'];
const PRICING = ['pages', 'pricing'];
const CONTACT = ['pages', 'contact'];
const ABOUT = ['pages', 'about'];

export default [
  { name: 'pages/home', kind: 'site', path: '/' },
  { name: 'pages/pricing', kind: 'site', path: '/pricing' },
  { name: 'pages/contact', kind: 'site', path: '/contact' },
  { name: 'pages/about', kind: 'site', path: '/about' },
  { name: 'pages/admin-home', entry: HOME, actions: [['click', "button:has-text('Expand all')"], ['wait', 600], ['click', 'h1'], ['wait', 200]] },
  { name: 'pages/admin-pricing', entry: PRICING, actions: [['click', "button:has-text('Expand all')"], ['wait', 600], ['click', 'h1'], ['wait', 200]] },
  { name: 'pages/admin-contact', entry: CONTACT, height: 848, actions: [['click', "button:has-text('Expand all')"], ['wait', 600], ['click', 'h1'], ['wait', 200]] },
  { name: 'pages/admin-about', entry: ABOUT },
];
