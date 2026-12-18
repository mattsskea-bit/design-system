import { example, option, options, text } from './example.js';

export default { title: 'Navigation', tags: ['autodocs'] };

export const Link = example('Link', 'A native, underlined link. Use a descriptive label and a page fragment or HTTPS destination.', {
  label: option('Explore forms', 'Visible link text.'),
  href: option('#forms', 'Page fragment or HTTPS URL. Invalid values retain the example destination.')
}, (root, args) => {
  text(root, 'a', args.label);
  const href = args.href.trim();
  if (href.startsWith('#') || (URL.canParse(href) && new URL(href).protocol === 'https:')) {
    root.querySelector('a').href = href;
  }
});

const menu = option('Menu', 'Visible name of the mobile menu toggle.');
function links(root, args) {
  const labels = options(args.labels);
  root.querySelectorAll('nav a').forEach((a, i) => {
    if (labels[i]) a.textContent = labels[i];
    if (i + 1 === args.current) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (args.menu) text(root, '.ds-burger span:last-child', args.menu);
}
const current = option(1, 'Current link, counting from 1. Zero removes the indicator.', [0, 1, 2, 3]);
const brand = option('Nordic UI', 'Brand text.');
export const Header = example('Header', 'The burger collapses the navigation below 768px. Escape returns focus to the toggle.', {
  brand, menu, labels: option('Foundations, Forms, Content', 'Three comma-separated labels.'), current
}, (root, args) => {
  text(root, '.ds-header__brand', args.brand);
  links(root, args);
});
export const Footer = example('Footer', 'Responsive footer with a labelled navigation region.', {
  brand, description: option('Shared foundations for your next project.', 'Footer summary.'),
  labels: option('Overview, Forms, Components', 'Three comma-separated labels.'), current
}, (root, args) => {
  text(root, 'strong', args.brand);
  text(root, 'p', args.description);
  links(root, args);
});
export const Breadcrumbs = example('Breadcrumbs', 'An ordered path. The current page is text and uses aria-current.', {
  labels: option('Home, Components, Breadcrumbs', 'Two ancestors and the current page, separated by commas.')
}, (root, args) => {
  const labels = options(args.labels);
  root.querySelectorAll('a, span').forEach((el, i) => { if (labels[i]) el.textContent = labels[i]; });
});
