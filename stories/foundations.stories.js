import { example, option, text } from './example.js';

export default { title: 'Foundations/Layout and tokens', tags: ['autodocs'] };
export const BodyAndTokens = example('Body & tokens', 'Scoped typography and semantic colours. Use the toolbar to compare themes.', {
  heading: option('Page heading', 'Level one heading.'),
  section: option('Section heading', 'Level two heading.'),
  subheading: option('Component heading', 'Level three heading.')
}, (root, args) => {
  text(root, 'h1', args.heading);
  text(root, 'h2', args.section);
  text(root, 'h3', args.subheading);
});
export const Grid = example('Responsive grid', 'Twelve columns with mobile-first sm, md, lg and xl breakpoints.', {
  span: option('Responsive', 'Override each column width in twelfths.', ['Responsive', '3', '4', '6', '12'])
}, (root, args) => {
  if (['3', '4', '6', '12'].includes(args.span)) {
    root.querySelectorAll('.ds-col').forEach(col => {
      col.className = 'ds-col ds-col--' + args.span;
      col.textContent = args.span + ' / 12';
    });
  }
});
