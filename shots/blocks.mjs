export default [
  { name: 'blocks/hero', kind: 'site', path: '/', selector: '.hero' },
  { name: 'blocks/features', kind: 'site', path: '/', selector: '#platform' },
  // No pad where a section starts right under the one above, which would show cut off.
  { name: 'blocks/logo-wall', kind: 'site', path: '/', selector: '.logos', pad: 0 },
  { name: 'blocks/text-and-image', kind: 'site', path: '/', selector: '#monitoring' },
  { name: 'blocks/stats', kind: 'site', path: '/', selector: '.stats' },
  { name: 'blocks/testimonials', kind: 'site', path: '/', selector: '#customers' },
  { name: 'blocks/faq', kind: 'site', path: '/', selector: '#faq' },
  { name: 'blocks/call-to-action', kind: 'site', path: '/', selector: '.cta' },
  { name: 'blocks/pricing', kind: 'site', path: '/pricing', selector: '.plans' },
  { name: 'blocks/contact-options', kind: 'site', path: '/contact', selector: '.contact' },
  { name: 'blocks/text', kind: 'site', path: '/about', selector: '.text-block' },
];
