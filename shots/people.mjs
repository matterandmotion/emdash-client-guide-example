export default [
  { name: 'people/users', path: '/_emdash/admin/users' },
  {
    name: 'people/invite',
    path: '/_emdash/admin/users',
    actions: [["click", "button:has-text('Invite User')"], ['wait', 800]],
  },
  { name: 'people/self-signup', path: '/_emdash/admin/settings/allowed-domains' },
];
