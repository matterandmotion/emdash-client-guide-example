const ATRIUM = "button:has-text('halden-atrium.jpg')";

export default [
  // the library takes a moment to list its files: wait for one before the shot
  { name: 'media/library', path: '/_emdash/admin/media', wait: ATRIUM },
  {
    name: 'media/file-details',
    path: '/_emdash/admin/media',
    actions: [['click', ATRIUM], ['wait', 1000]],
  },
  {
    name: 'media/edit-image',
    path: '/_emdash/admin/media',
    actions: [['click', ATRIUM], ['wait', 1000], ["click", "button:has-text('Edit image')"], ['wait', 800]],
  },
  {
    name: 'media/used-in',
    path: '/_emdash/admin/media',
    actions: [['click', ATRIUM], ['wait', 1000], ["click", "button:has-text('Used in')"], ['wait', 800]],
  },
];
