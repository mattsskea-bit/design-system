import { option, text } from './example.js';

export const media = {
  image: option('landscape', 'Bundled image only. No external requests.', ['landscape', 'modular']),
  alt: option('Illustration of Nordic mountains and water', 'Describe the chosen image, or leave empty if decorative.')
};
export const action = {
  action: option('Open example', 'Action text.'),
  link: option('', 'Optional in-page fragment such as #overview. Empty keeps the demo button.')
};
export function configureContent(root, args) {
  text(root, 'h2, h3', args.title);
  text(root, 'p', args.description);
  const image = root.querySelector('img');
  if (image) {
    if (args.image === 'modular') image.src = './media/modular.svg';
    image.alt = args.image === 'modular' && args.alt === media.alt.value ? 'MSS Design System' : args.alt;
  }
  const button = root.querySelector('button');
  if (button) {
    button.textContent = args.action || 'Open example';
    if (/^#[\w-]+$/.test(args.link)) {
      const link = document.createElement('a');
      link.className = button.className;
      link.href = args.link;
      link.textContent = button.textContent;
      button.replaceWith(link);
    }
  }
}
