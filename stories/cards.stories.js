import { cards } from '../demo/catalog.js';
import { example, option, text } from './example.js';
import { action, configureContent, media } from './content.js';

export default { title: 'Content/Cards', tags: ['autodocs'] };

const samples = [
  ['Workspace', 'Review the latest project updates.', '12'],
  ['Library', 'Browse shared resources and templates.', '36'],
  ['Archive', 'Find completed projects and reports.', '48']
];

function card(variant, title, description, extra = {}) {
  return example('Card · ' + variant, 'Use inside a responsive grid. The card fills the available column.', {
    title: option(title, 'Card heading.'), description: option(description, 'Supporting text.'), ...extra
  }, (root, args, context) => {
    configureContent(root, args);
    if (variant === 'stat') text(root, '.ds-card__stat', args.statistic);
    if (context.viewMode !== 'docs') return;
    root.className = 'ds-grid';
    for (const [title, description, statistic] of samples) {
      const sample = cards(variant);
      configureContent(sample, { ...args, title, description });
      if (variant === 'stat') text(sample, '.ds-card__stat', statistic);
      root.append(sample);
    }
    for (const cell of root.children) cell.classList.add('ds-col', 'ds-col--md-6', 'ds-col--lg-4');
  }, () => cards(variant));
}
export const ContentCard = card('content', 'Design foundations', 'Shared typography, spacing and semantic colour.');
export const MediaCard = card('media', 'Nordic landscapes', 'A visual card with an image.', media);
export const StatisticsCard = card('stat', 'Published pages', 'Across active projects', {
  statistic: option('24', 'Formatted statistic, including any units.')
});
export const ActionCard = card('action', 'Start a new project', 'Create a new page from approved building blocks.', action);
