import { example, option } from './example.js';
import { action, configureContent, media } from './content.js';

export default { title: 'Content', tags: ['autodocs'] };

function hero(layout) {
  return example('Hero · ' + layout, 'Responsive banner. Entrance motion is optional and respects reduced motion.', {
    title: option(layout, 'Banner heading.'),
    description: option('Reusable layouts for websites, applications and content-driven pages.', 'Banner text.'),
    ...media, ...action, action: option('Explore layout', 'Action text.'),
    animate: option(true, 'Enable the entrance transition.')
  }, (root, args) => {
    configureContent(root, args);
    root.querySelector('section').classList.toggle('ds-hero--animate', args.animate);
  });
}
export const HeroImageLeft = hero('Image left');
export const HeroImageRight = hero('Image right');
export const HeroTextAbove = hero('Text above image');
export const HeroTextBelow = hero('Text below image');
export const HeroOverlay = hero('Text over image');
export const Iframe = example('Sandboxed iframe', 'Only the approved local example is loaded. Sandbox privileges and referrer policy are fixed.', {
  title: option('Embedded layout example', 'Required accessible name. Blank values restore the default.'),
  loading: option('lazy', 'Browser loading strategy.', ['lazy', 'eager'])
}, (root, args) => {
  const frame = root.querySelector('iframe');
  frame.title = args.title.trim() || frame.title;
  frame.loading = args.loading === 'eager' ? 'eager' : 'lazy';
});
