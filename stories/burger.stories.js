import { example, option, text } from './example.js';

export default { title: 'Navigation/Burger menu', tags: ['autodocs'] };
export const ResponsiveMenu = example('Burger menu',
  'Choose Phone to see the toggle. Call enhanceBurger on the .ds-menu wrapper. Match aria-controls to the navigation ID. Enter or Space toggles and Escape closes. Call the returned cleanup function on removal. Desktop links stay visible.', {
    label: option('Menu', 'Toggle text and accessible name.'),
    navigation: option('Section navigation', 'Accessible navigation landmark name.'),
    firstLink: option('Overview', 'Current link text.'),
    secondLink: option('Forms', 'Second link text.')
  }, (root, args) => {
    text(root, '.ds-burger span:last-child', args.label);
    root.querySelector('nav').setAttribute('aria-label', args.navigation || 'Section navigation');
    text(root, 'a', args.firstLink);
    text(root, 'a:last-child', args.secondLink);
  });
